const express = require("express");
const dotenv = require("dotenv");
const {
  fetchRustInventoryWithPrices,
  fetchSteamMarketPriceCents,
  isValidSteamId64,
  toBoolean,
} = require("./utils/steamInventory");

dotenv.config();

const app = express();
const PORT = Number(process.env.RUST_SKINS_API_PORT || process.env.PORT || 3001);
const RATE_LIMIT_WINDOW_MS = Number(process.env.RUST_SKINS_RATE_LIMIT_WINDOW_MS || 60_000);
const RATE_LIMIT_MAX = Number(process.env.RUST_SKINS_RATE_LIMIT_MAX || 120);

const requestBuckets = new Map();

app.disable("x-powered-by");
app.set("trust proxy", 1);
app.use(express.json({ limit: "256kb" }));

app.use((req, res, next) => {
  const ip = req.ip || req.socket.remoteAddress || "unknown";
  const now = Date.now();
  const bucket = requestBuckets.get(ip) || { count: 0, resetAt: now + RATE_LIMIT_WINDOW_MS };

  if (now > bucket.resetAt) {
    bucket.count = 0;
    bucket.resetAt = now + RATE_LIMIT_WINDOW_MS;
  }

  bucket.count += 1;
  requestBuckets.set(ip, bucket);

  if (bucket.count > RATE_LIMIT_MAX) {
    res.setHeader("Retry-After", Math.ceil((bucket.resetAt - now) / 1000));
    return res.status(429).json({
      success: false,
      error: "Rate limit exceeded",
    });
  }

  next();
});

setInterval(() => {
  const now = Date.now();
  for (const [ip, bucket] of requestBuckets.entries()) {
    if (now > bucket.resetAt) {
      requestBuckets.delete(ip);
    }
  }
}, RATE_LIMIT_WINDOW_MS).unref();

app.use((req, res, next) => {
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("X-Frame-Options", "DENY");
  res.setHeader("Referrer-Policy", "strict-origin-when-cross-origin");
  res.setHeader("Cross-Origin-Resource-Policy", "same-site");
  next();
});

app.get("/health", (_req, res) => {
  res.json({
    success: true,
    service: "rust-skins-api",
    uptime_seconds: Math.round(process.uptime()),
    timestamp: new Date().toISOString(),
  });
});

app.get("/api/inventory/:steamid", async (req, res) => {
  const steamId = String(req.params.steamid || "").trim();
  const appId = Number(req.query.appid || 252490);
  const contextId = Number(req.query.contextid || 2);
  const currency = Number(req.query.currency || 1);
  const includeUntradable = toBoolean(req.query.include_untradable, false);
  const includeUnmarketable = toBoolean(req.query.include_unmarketable, false);

  if (!isValidSteamId64(steamId)) {
    return res.status(400).json({
      success: false,
      error: "Invalid steamid. Expected a 17-digit SteamID64.",
    });
  }

  if (!Number.isInteger(appId) || appId <= 0 || !Number.isInteger(contextId) || contextId < 0) {
    return res.status(400).json({
      success: false,
      error: "Invalid appid/contextid.",
    });
  }

  try {
    const inventory = await fetchRustInventoryWithPrices({
      steamId,
      appId,
      contextId,
      currency,
      includeUntradable,
      includeUnmarketable,
    });

    return res.json({
      success: true,
      data: {
        steamid: inventory.steamid,
        appid: inventory.appid,
        contextid: inventory.contextid,
        currency: inventory.currency,
        fetched_at: inventory.fetched_at,
        total_items: inventory.total_items,
        priced_items: inventory.priced_items,
        items: inventory.items,
      },
    });
  } catch (error) {
    return res.status(502).json({
      success: false,
      error: "Failed to fetch Steam inventory",
      details: error.message,
    });
  }
});

app.get("/api/price", async (req, res) => {
  const marketHashName = String(req.query.market_hash_name || "").trim();
  const currency = Number(req.query.currency || 1);

  if (!marketHashName) {
    return res.status(400).json({
      success: false,
      error: "market_hash_name query parameter is required",
    });
  }

  try {
    const priceCents = await fetchSteamMarketPriceCents(marketHashName, currency);
    return res.json({
      success: true,
      data: {
        market_hash_name: marketHashName,
        currency,
        price_cents: priceCents,
      },
    });
  } catch (error) {
    return res.status(502).json({
      success: false,
      error: "Failed to fetch market price",
      details: error.message,
    });
  }
});

app.use((error, _req, res, _next) => {
  console.error("Unhandled API error:", error);
  res.status(500).json({
    success: false,
    error: "Internal server error",
  });
});

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`[rust-skins-api] listening on port ${PORT}`);
  });
}

module.exports = app;

