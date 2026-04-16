const https = require("https");

const DEFAULT_TIMEOUT_MS = 15000;
const DEFAULT_PRICE_CACHE_TTL_MS = Number(process.env.PRICE_CACHE_TTL_MS || 5 * 60 * 1000);
const DEFAULT_PRICE_CONCURRENCY = Number(process.env.PRICE_FETCH_CONCURRENCY || 6);
const USER_AGENT =
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36";
const ACCEPT_LANGUAGE = "en-US,en;q=0.9";

const priceCache = new Map();

function isValidSteamId64(value) {
  return /^\d{17}$/.test(String(value || "").trim());
}

function toBoolean(value, fallback = false) {
  if (typeof value === "boolean") return value;
  if (typeof value !== "string") return fallback;
  const normalized = value.trim().toLowerCase();
  if (["1", "true", "yes", "y", "on"].includes(normalized)) return true;
  if (["0", "false", "no", "n", "off"].includes(normalized)) return false;
  return fallback;
}

function parseSteamPriceToCents(rawValue) {
  if (!rawValue || typeof rawValue !== "string") return null;

  let normalized = rawValue
    .replace(/[^0-9.,]/g, "")
    .replace(/\s+/g, "")
    .trim();

  if (!normalized) return null;

  if (normalized.includes(",") && normalized.includes(".")) {
    normalized = normalized.replace(/,/g, "");
  } else if (normalized.includes(",") && !normalized.includes(".")) {
    normalized = normalized.replace(",", ".");
  }

  const parsed = Number.parseFloat(normalized);
  if (!Number.isFinite(parsed) || parsed <= 0) return null;
  return Math.round(parsed * 100);
}

function isSuccessFlag(value) {
  return value === true || value === 1 || value === "1";
}

function httpsGetJson(url, timeoutMs = DEFAULT_TIMEOUT_MS, extraHeaders = {}) {
  return new Promise((resolve, reject) => {
    const request = https.get(
      url,
      {
        headers: {
          "User-Agent": USER_AGENT,
          Accept: "application/json, text/plain, */*",
          "Accept-Language": ACCEPT_LANGUAGE,
          Referer: "https://steamcommunity.com/",
          ...extraHeaders,
        },
      },
      (response) => {
        let body = "";
        response.on("data", (chunk) => {
          body += chunk;
        });
        response.on("end", () => {
          if (response.statusCode < 200 || response.statusCode >= 300) {
            const error = new Error(`HTTP ${response.statusCode} for ${url}`);
            error.statusCode = response.statusCode;
            error.url = url;
            error.body = body;
            error.bodyPreview = body.slice(0, 500);
            reject(error);
            return;
          }

          try {
            resolve(JSON.parse(body));
          } catch (error) {
            const parseError = new Error(`Invalid JSON from ${url}: ${error.message}`);
            parseError.url = url;
            parseError.bodyPreview = body.slice(0, 500);
            reject(parseError);
          }
        });
      }
    );

    request.setTimeout(timeoutMs, () => {
      request.destroy(new Error(`Request timeout after ${timeoutMs}ms: ${url}`));
    });
    request.on("error", reject);
  });
}

function getDescriptionIndex(descriptions = []) {
  const index = new Map();
  for (const description of descriptions) {
    index.set(`${description.classid}_${description.instanceid}`, description);
  }
  return index;
}

function extractRarity(tags = []) {
  const rarity = tags.find((tag) => tag.category === "Rarity")?.localized_tag_name;
  return rarity || "Unknown";
}

function mapInventoryAssets(assets = [], descriptions = []) {
  const descriptionIndex = getDescriptionIndex(descriptions);

  return assets.map((asset) => {
    const description = descriptionIndex.get(`${asset.classid}_${asset.instanceid}`) || {};
    const iconPath = description.icon_url || "";
    const amount = Number.parseInt(asset.amount, 10) || 1;

    return {
      assetid: asset.assetid,
      classid: asset.classid,
      instanceid: asset.instanceid,
      amount,
      name: description.market_name || description.name || "Unknown Item",
      market_hash_name: description.market_hash_name || description.market_name || description.name || "Unknown Item",
      image: iconPath
        ? `https://community.cloudflare.steamstatic.com/economy/image/${iconPath}`
        : null,
      tradable: Number(description.tradable) === 1,
      marketable: Number(description.marketable) === 1,
      type: description.type || "",
      rarity: extractRarity(description.tags || []),
      commodity: Number(description.commodity) === 1 || description.commodity === true,
    };
  });
}

function buildInventoryUrls({ steamId, appId, contextId, language }) {
  const base = `https://steamcommunity.com/inventory/${steamId}/${appId}/${contextId}/`;
  const l = encodeURIComponent(language);

  return [
    `${base}?l=${l}&count=5000`,
    `${base}?l=${l}&count=2000`,
    `${base}?l=${l}&count=1000`,
    `${base}?l=${l}`,
    base,
  ];
}

async function fetchSteamInventoryRaw({
  steamId,
  appId = 252490,
  contextId = 2,
  language = "english",
}) {
  const urls = buildInventoryUrls({ steamId, appId, contextId, language });
  let lastError = null;

  for (const url of urls) {
    try {
      const data = await httpsGetJson(url);
      const hasInventoryArrays = Array.isArray(data?.assets) || Array.isArray(data?.descriptions);
      const successful = isSuccessFlag(data?.success) || hasInventoryArrays;

      if (!successful) {
        return { success: false, assets: [], descriptions: [], raw: data, request_url: url };
      }

      return {
        success: true,
        assets: Array.isArray(data.assets) ? data.assets : [],
        descriptions: Array.isArray(data.descriptions) ? data.descriptions : [],
        raw: data,
        request_url: url,
      };
    } catch (error) {
      lastError = error;
      if (error && error.statusCode === 400) {
        continue;
      }
      throw error;
    }
  }

  if (lastError) {
    const combinedError = new Error(
      `Steam inventory request failed after ${urls.length} attempts. Last error: ${lastError.message}`
    );
    combinedError.statusCode = lastError.statusCode;
    combinedError.url = lastError.url;
    combinedError.bodyPreview = lastError.bodyPreview;
    throw combinedError;
  }

  return { success: false, assets: [], descriptions: [], raw: null };
}

async function fetchSteamMarketPriceCents(marketHashName, currency = 1) {
  if (!marketHashName) return null;
  const cacheKey = `${currency}:${marketHashName}`;
  const now = Date.now();
  const cached = priceCache.get(cacheKey);
  if (cached && cached.expiresAt > now) {
    return cached.value;
  }

  const url = `https://steamcommunity.com/market/priceoverview/?appid=252490&currency=${currency}&market_hash_name=${encodeURIComponent(
    marketHashName
  )}`;

  try {
    const data = await httpsGetJson(url);
    const price = parseSteamPriceToCents(data?.lowest_price || data?.median_price || "");
    priceCache.set(cacheKey, {
      value: price,
      expiresAt: now + DEFAULT_PRICE_CACHE_TTL_MS,
    });
    return price;
  } catch (_error) {
    priceCache.set(cacheKey, {
      value: null,
      expiresAt: now + 60 * 1000,
    });
    return null;
  }
}

async function mapWithConcurrency(items, mapper, concurrency = DEFAULT_PRICE_CONCURRENCY) {
  if (!Array.isArray(items) || items.length === 0) return [];

  const safeConcurrency = Math.max(1, Math.min(concurrency, items.length));
  const results = new Array(items.length);
  let nextIndex = 0;

  async function worker() {
    while (nextIndex < items.length) {
      const currentIndex = nextIndex++;
      results[currentIndex] = await mapper(items[currentIndex], currentIndex);
    }
  }

  await Promise.all(Array.from({ length: safeConcurrency }, () => worker()));
  return results;
}

async function fetchRustInventoryWithPrices({
  steamId,
  appId = 252490,
  contextId = 2,
  currency = 1,
  includeUntradable = false,
  includeUnmarketable = false,
  priceConcurrency = DEFAULT_PRICE_CONCURRENCY,
}) {
  const rawInventory = await fetchSteamInventoryRaw({ steamId, appId, contextId });
  const mappedItems = mapInventoryAssets(rawInventory.assets, rawInventory.descriptions)
    .filter((item) => (includeUntradable ? true : item.tradable))
    .filter((item) => (includeUnmarketable ? true : item.marketable));

  const uniqueMarketHashNames = [
    ...new Set(mappedItems.filter((item) => item.marketable).map((item) => item.market_hash_name)),
  ];

  const pricePairs = await mapWithConcurrency(
    uniqueMarketHashNames,
    async (marketHashName) => [marketHashName, await fetchSteamMarketPriceCents(marketHashName, currency)],
    priceConcurrency
  );
  const priceMap = new Map(pricePairs);

  const pricedItems = mappedItems.map((item) => ({
    ...item,
    price_cents: item.marketable ? priceMap.get(item.market_hash_name) ?? null : null,
  }));

  return {
    steamid: steamId,
    appid: appId,
    contextid: contextId,
    currency,
    fetched_at: new Date().toISOString(),
    total_items: pricedItems.length,
    priced_items: pricedItems.filter((item) => item.price_cents !== null).length,
    items: pricedItems,
    raw: rawInventory.raw,
  };
}

module.exports = {
  fetchRustInventoryWithPrices,
  fetchSteamInventoryRaw,
  fetchSteamMarketPriceCents,
  isValidSteamId64,
  toBoolean,
};
