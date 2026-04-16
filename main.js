const _0x25819d = _0x3353;
(function(_0x3653f0, _0x327bc0) {
    const _0x22252d = _0x3353
      , _0x3c6d8d = _0x3653f0();
    while (!![]) {
        try {
            const _0x4b604b = -parseInt(_0x22252d(0x289)) / 0x1 * (-parseInt(_0x22252d(0x504)) / 0x2) + parseInt(_0x22252d(0x271)) / 0x3 * (-parseInt(_0x22252d(0x23a)) / 0x4) + -parseInt(_0x22252d(0x330)) / 0x5 * (parseInt(_0x22252d(0x48e)) / 0x6) + parseInt(_0x22252d(0x1ba)) / 0x7 + parseInt(_0x22252d(0x34b)) / 0x8 + -parseInt(_0x22252d(0x48d)) / 0x9 * (-parseInt(_0x22252d(0x617)) / 0xa) + parseInt(_0x22252d(0x369)) / 0xb;
            if (_0x4b604b === _0x327bc0)
                break;
            else
                _0x3c6d8d['push'](_0x3c6d8d['shift']());
        } catch (_0xa1c6dc) {
            _0x3c6d8d['push'](_0x3c6d8d['shift']());
        }
    }
}(_0x1749, 0x20906));
let current_location = _0x25819d(0x4bb)
  , jackpot_total = 0x0
  , battle_total = 0x0
  , inventory_data = []
  , inventory_time = Date[_0x25819d(0x27c)]() - 0x3c * 0x3e8
  , inventory_select = []
  , inventory_select_total = 0x0
  , game_selected_total = 0x0
  , position_selected = 0x1
  , game_selected = 0x0
  , active_games = {}
  , game_in_view = 0x0
  , game_in_view_inventory = 0x0
  , jackpot_in_view = 0x0
  , steamid = null
  , jackpot_countdown = ![]
  , inv_sort = _0x25819d(0x1c3)
  , site_inventory_select = []
  , site_inventory_select_total = 0x0
  , site_inventory_data = []
  , audio_on = ![]
  , audio_off = ![]
  , time_offset = 0x0
  , jackpot_trade_lock = ![]
  , battle_trade_lock = ![]
  , giveaway_trade_lock = ![]
  , jackpot_skip = !![]
  , jackpot_inprogress = ![]
  , my_history_page = 0x0
  , fair_gamemode = 'jackpot'
  , user_history_sort = _0x25819d(0x4f6)
  , ban_duration_ = 0x0
  , affiliate_url = 'rustprofit.com/r/'
  , shop_page = _0x25819d(0x5f0)
  , doubledown_position_selected = 0x1
  , doubledown_players = 0x2
  , doubledown_confirm = ![]
  , doubledown_inprogress = ![]
  , is_user_banned = ![]
  , battle_token = 0x0
  , jackpot_token = 0x0
  , user_balance = 0x0
  , shop_history_page = 0x0
  , audio_off_2 = ![]
  , latest_websocket_battle_id = 0x0
  , latest_websocket_jackpot_id = 0x0
  , reserve_resize = 0x0
  , reserve_resize2 = 0x0
  , jackpot_popup_id = 0x0
  , game_total_____ = 0x5af3107a3fff
  , battles_viewcount = 0x0
  , ranks = [{
    'level': 0x1,
    'rank': 'cloth',
    'exp': 0x0
}, {
    'level': 0x2,
    'rank': _0x25819d(0x291),
    'exp': 0x1388
}, {
    'level': 0x3,
    'rank': 'stone',
    'exp': 0x3a98
}, {
    'level': 0x4,
    'rank': _0x25819d(0x4a7),
    'exp': 0xc350
}, {
    'level': 0x5,
    'rank': _0x25819d(0x1eb),
    'exp': 0x30d40
}, {
    'level': 0x6,
    'rank': _0x25819d(0x3da),
    'exp': 0xf4240
}]
  , ranks_d = {
    0x1: _0x25819d(0x3f2),
    0x2: _0x25819d(0x291),
    0x3: _0x25819d(0x4a1),
    0x4: _0x25819d(0x4a7),
    0x5: _0x25819d(0x1eb),
    0x6: 'high\x20quality\x20metal'
}
  , ranks_d2 = {
    0x1: _0x25819d(0x31f),
    0x2: _0x25819d(0x43e),
    0x3: 'Stone',
    0x4: _0x25819d(0x5d8),
    0x5: _0x25819d(0x1eb),
    0x6: _0x25819d(0x3da)
};
function getCookie(_0x18f3b1) {
    const _0x1e603f = _0x25819d
      , _0x3a825b = ';\x20' + document[_0x1e603f(0x3f6)]
      , _0x19e4ff = _0x3a825b[_0x1e603f(0x243)](';\x20' + _0x18f3b1 + '=');
    if (_0x19e4ff['length'] === 0x2)
        return _0x19e4ff['pop']()[_0x1e603f(0x243)](';')[_0x1e603f(0x37a)]();
}
function connect() {
    const _0x3313c8 = _0x25819d;
    let _0x2d403e = getCookie(_0x3313c8(0x338))
      , _0x260b86 = '';
    _0x2d403e === undefined ? _0x260b86 = '' : _0x260b86 = _0x3313c8(0x179) + _0x2d403e;
    var _0x2e8c36 = new WebSocket(_0x3313c8(0x2b4) + _0x260b86);
    _0x2e8c36[_0x3313c8(0x2db)] = function(_0x57e500) {
        const _0x40b73c = _0x3313c8;
        _0x57e500 = JSON[_0x40b73c(0x4dc)](_0x57e500[_0x40b73c(0x206)]);
        if (_0x57e500[0x0] === 'update\x20game') {
            if (_0x57e500[_0x40b73c(0x374)] < latest_websocket_battle_id)
                return null;
            latest_websocket_battle_id = _0x57e500[_0x40b73c(0x374)];
        }
        if (_0x57e500[0x0] === _0x40b73c(0x59d)) {
            if (_0x57e500['id_'] < latest_websocket_jackpot_id)
                return null;
            latest_websocket_jackpot_id = _0x57e500[_0x40b73c(0x374)];
        }
        _0x57e500 = _0x57e500['data'];
        _0x57e500[0x0] === _0x40b73c(0x27e) && Notification(_0x40b73c(0x30f), _0x40b73c(0x49a));
        _0x57e500[0x0] === 'PendingTrade' && (current_location === _0x40b73c(0x4bb) && PendingTrades(_0x57e500[0x1]));
        if (_0x57e500[0x0] === _0x40b73c(0x328)) {
            if (current_location === _0x40b73c(0x20d))
                for (let _0x2fdb44 = 0x0; _0x2fdb44 < _0x57e500[0x1][_0x40b73c(0x469)]; _0x2fdb44++) {
                    active_games[_0x57e500[0x1]['id_']] = _0x57e500[0x1],
                    DisplayGame(_0x57e500[0x1][_0x2fdb44]);
                }
        }
        if (_0x57e500[0x0] === _0x40b73c(0x306)) {
            let _0x40471e = document['getElementsByClassName']('balance');
            for (let _0x3568b9 = 0x0; _0x3568b9 < _0x40471e[_0x40b73c(0x469)]; _0x3568b9++) {
                _0x40471e[_0x3568b9][_0x40b73c(0x31e)] = '$' + (_0x57e500[0x1] / 0x64)['toFixed'](0x2);
            }
        }
        _0x57e500[0x0] === _0x40b73c(0x36f) && Stats(_0x57e500[0x1]),
        _0x57e500[0x0] === _0x40b73c(0x242) && (document[_0x40b73c(0x425)](_0x40b73c(0x53b))[_0x40b73c(0x455)] = _0x40b73c(0x3e1) + '$' + (_0x57e500[0x1][_0x40b73c(0x232)] / 0x64)[_0x40b73c(0x3ac)](0x2) + _0x40b73c(0x45d)),
        _0x57e500[0x0] === _0x40b73c(0x5ae) && UserHistory(_0x57e500[0x1]),
        _0x57e500[0x0] === _0x40b73c(0x5d3) && (_0x57e500[0x1] === 'success' ? Notification('Trade\x20Url\x20Set', _0x40b73c(0x49a)) : Notification(_0x57e500[0x1], 'red')),
        _0x57e500[0x0] === 'Join\x20Giveaway' && (_0x57e500[0x1] === _0x40b73c(0x484) ? (Notification(_0x40b73c(0x3bc), _0x40b73c(0x49a)),
        document['getElementById'](_0x40b73c(0x28d))[_0x40b73c(0x31e)] = 'Joined') : (Notification(_0x57e500[0x1], _0x40b73c(0x2be)),
        document['getElementById']('join_giveaway')[_0x40b73c(0x31e)] = _0x40b73c(0x1f0))),
        _0x57e500[0x0] === 'Giveaway' && Giveaway(_0x57e500[0x1]),
        _0x57e500[0x0] === _0x40b73c(0x3a0) && (_0x57e500[0x1][_0x40b73c(0x1ee)] === 'battles' && (game_in_view === _0x57e500[0x1][_0x40b73c(0x3ef)] && (document['getElementById'](_0x40b73c(0x554))['innerText'] = _0x57e500[0x1][_0x40b73c(0x539)]),
        _0x57e500[0x1]['game_id']in active_games && (active_games[_0x57e500[0x1][_0x40b73c(0x3ef)]]['live_count'] = _0x57e500[0x1][_0x40b73c(0x539)])),
        _0x57e500[0x1][_0x40b73c(0x1ee)] === 'jackpot' && (jackpot_in_view === _0x57e500[0x1][_0x40b73c(0x3ef)] && (document['getElementById'](_0x40b73c(0x4bb))['innerText'] = _0x57e500[0x1][_0x40b73c(0x539)]))),
        _0x57e500[0x0] === _0x40b73c(0x2c3) && (document[_0x40b73c(0x425)](_0x40b73c(0x186) + _0x57e500[0x1]['id'] + '_participants')[_0x40b73c(0x31e)] = _0x57e500[0x1]['total']),
        _0x57e500[0x0] === 'giveaway\x20time' && (document['getElementById']('giveaway_' + _0x57e500[0x1]['id'] + _0x40b73c(0x601))[_0x40b73c(0x31e)] = _0x57e500[0x1]['time']),
        _0x57e500[0x0] === 'online' && (current_location !== _0x40b73c(0x1f4) && (document[_0x40b73c(0x425)](_0x40b73c(0x3d9))['innerText'] = _0x57e500[0x1])),
        _0x57e500[0x0] === _0x40b73c(0x429) && RollGiveaway(_0x57e500[0x1]),
        _0x57e500[0x0] === _0x40b73c(0x4df) && Giveaway(),
        _0x57e500[0x0] === 'Trade' && TradeOffer(_0x57e500[0x1]),
        _0x57e500[0x0] === _0x40b73c(0x44d) && (current_location === _0x40b73c(0x20d) && DisplayGame(_0x57e500[0x1])),
        _0x57e500[0x0] === _0x40b73c(0x481) && (current_location === _0x40b73c(0x20d) && (fade(document[_0x40b73c(0x425)]('game_' + _0x57e500[0x1])),
        document[_0x40b73c(0x425)](_0x40b73c(0x443) + _0x57e500[0x1])[_0x40b73c(0x236)]())),
        _0x57e500[0x0] === 'update\x20game' && (current_location === _0x40b73c(0x20d) && (_0x57e500[0x1]['status'] === 0x2 ? (fade(document['getElementById'](_0x40b73c(0x443) + _0x57e500[0x1][_0x40b73c(0x374)])),
        DisplayGame(_0x57e500[0x1], !![]),
        active_games[_0x57e500[0x1]['id_']] = _0x57e500[0x1]) : (active_games[_0x57e500[0x1][_0x40b73c(0x374)]] = _0x57e500[0x1],
        DisplayGame(_0x57e500[0x1])),
        game_in_view === _0x57e500[0x1][_0x40b73c(0x374)] && ViewBattle(_0x57e500[0x1][_0x40b73c(0x374)], ![]))),
        _0x57e500[0x0] === _0x40b73c(0x467) && InventoryM(_0x57e500[0x1]),
        _0x57e500[0x0] === _0x40b73c(0x5e3) && DisplayChatW(_0x57e500[0x1]),
        _0x57e500[0x0] === _0x40b73c(0x17e) && Stats(_0x57e500[0x1]),
        _0x57e500[0x0] === _0x40b73c(0x619) && (current_location === _0x40b73c(0x20d) && (_0x57e500[0x1][_0x40b73c(0x374)] === game_in_view && (document[_0x40b73c(0x425)](_0x40b73c(0x42b))[_0x40b73c(0x31e)] = _0x40b73c(0x493) + _0x57e500[0x1]['time'] + _0x40b73c(0x2ef)),
        document[_0x40b73c(0x425)]('roll_countdown_' + _0x57e500[0x1][_0x40b73c(0x374)])[_0x40b73c(0x31e)] = _0x40b73c(0x42d) + _0x57e500[0x1][_0x40b73c(0x363)],
        document[_0x40b73c(0x425)](_0x40b73c(0x608) + _0x57e500[0x1][_0x40b73c(0x374)])[_0x40b73c(0x31e)] = _0x40b73c(0x42d) + _0x57e500[0x1][_0x40b73c(0x363)])),
        _0x57e500[0x0] === _0x40b73c(0x21b) && (current_location === _0x40b73c(0x20d) && JackpotTimerS(_0x57e500[0x1]['id_'], _0x57e500[0x1]['pos'], 0x5a, _0x57e500[0x1][_0x40b73c(0x363)])),
        _0x57e500[0x0] === 'update\x20jackpot' && (current_location === _0x40b73c(0x4bb) && ViewJackpot(_0x57e500[0x1])),
        _0x57e500[0x0] === 'double\x20down' && DoubleDownPopup(_0x57e500[0x1], _0x57e500[0x2]),
        _0x57e500[0x0] === _0x40b73c(0x2a6) && ViewBattle(_0x57e500[0x1]);
    }
    ,
    _0x2e8c36['onopen'] = function() {}
    ,
    _0x2e8c36[_0x3313c8(0x365)] = function() {
        const _0x3c62c6 = _0x3313c8;
        window[_0x3c62c6(0x568)][_0x3c62c6(0x585)]();
    }
    ,
    _0x2e8c36['onerror'] = function() {
        const _0x1e05b8 = _0x3313c8;
        window['location'][_0x1e05b8(0x585)]();
    }
    ;
}
connect();
async function TimeDiff(_0x4cf461) {
    const _0x5f5c9d = _0x25819d;
    var _0x5d5efa = new Date()
      , _0x1ad3be = new Date(_0x5d5efa[_0x5f5c9d(0x344)]() + _0x5d5efa[_0x5f5c9d(0x356)]() * 0xea60);
    let _0x28e4aa = (_0x1ad3be - new Date(_0x4cf461)) / 0xea60;
    if (_0x28e4aa > 0x3c) {
        let _0x283f2c = _0x28e4aa / 0x3c;
        return _0x283f2c > 0x18 ? Math[_0x5f5c9d(0x263)](_0x283f2c / 0x18) + _0x5f5c9d(0x410) : Math[_0x5f5c9d(0x263)](_0x283f2c) + _0x5f5c9d(0x183);
    }
    return Math[_0x5f5c9d(0x263)](_0x28e4aa) + '\x20minutes\x20ago';
}
async function TimeDiff2(_0x89be99) {
    const _0x4c6545 = _0x25819d;
    var _0x2811e3 = new Date()
      , _0x23b02f = new Date(_0x2811e3[_0x4c6545(0x344)]() + _0x2811e3['getTimezoneOffset']() * 0xea60);
    let _0x388f50 = (_0x23b02f - new Date(_0x89be99)) / 0xea60;
    if (_0x388f50 > 0x3c) {
        let _0x459d2b = _0x388f50 / 0x3c;
        return _0x459d2b > 0x18 ? Math[_0x4c6545(0x263)](_0x459d2b / 0x18) + 'd\x20ago' : Math[_0x4c6545(0x263)](_0x459d2b) + _0x4c6545(0x517);
    }
    return Math[_0x4c6545(0x263)](_0x388f50) + _0x4c6545(0x3d8);
}
async function SignIn() {
    const _0x1bb088 = _0x25819d;
    let _0x29f2a5 = new bootstrap[(_0x1bb088(0x488))](document[_0x1bb088(0x425)](_0x1bb088(0x625)),{});
    _0x29f2a5[_0x1bb088(0x1ff)]();
}
async function Rewards() {
    const _0x50f8d1 = _0x25819d;
    let _0x26d3ec = new bootstrap['Modal'](document['getElementById'](_0x50f8d1(0x1c9)),{});
    _0x26d3ec[_0x50f8d1(0x1ff)]();
}
async function CloseAllModals() {
    const _0xe8745a = _0x25819d;
    document[_0xe8745a(0x425)](_0xe8745a(0x278))['click'](),
    document[_0xe8745a(0x425)](_0xe8745a(0x324))[_0xe8745a(0x296)](),
    document[_0xe8745a(0x425)](_0xe8745a(0x50c))['click'](),
    document['getElementById']('ViewBattleClose')[_0xe8745a(0x296)](),
    document[_0xe8745a(0x425)]('TradeOfferClose2')[_0xe8745a(0x296)](),
    document['getElementById'](_0xe8745a(0x21a))[_0xe8745a(0x296)](),
    document['getElementById'](_0xe8745a(0x3d4))[_0xe8745a(0x296)](),
    document[_0xe8745a(0x425)](_0xe8745a(0x43f))[_0xe8745a(0x296)](),
    document[_0xe8745a(0x425)]('giftcards_close')[_0xe8745a(0x296)](),
    document['getElementById'](_0xe8745a(0x28b))[_0xe8745a(0x296)](),
    document[_0xe8745a(0x425)](_0xe8745a(0x51d))[_0xe8745a(0x296)](),
    document['getElementById'](_0xe8745a(0x2aa))[_0xe8745a(0x296)](),
    document['getElementById']('connect_close')['click'](),
    document[_0xe8745a(0x425)](_0xe8745a(0x5a2))[_0xe8745a(0x296)](),
    document[_0xe8745a(0x425)](_0xe8745a(0x49e))['click'](),
    document[_0xe8745a(0x425)](_0xe8745a(0x5c3))[_0xe8745a(0x296)](),
    document['getElementById'](_0xe8745a(0x62b))[_0xe8745a(0x296)]();
}
async function User() {
    const _0x3c4d82 = _0x25819d;
    let _0x5dd66e = await fetch('/api/user')
      , _0x3a4c5a = await _0x5dd66e['json']();
    _0x3a4c5a = _0x3a4c5a[_0x3c4d82(0x206)],
    steamid = _0x3a4c5a[_0x3c4d82(0x4fc)];
    let _0x1b3967 = document[_0x3c4d82(0x221)]('user_name');
    for (let _0xd726a9 = 0x0; _0xd726a9 < _0x1b3967[_0x3c4d82(0x469)]; _0xd726a9++) {
        _0x1b3967[_0xd726a9]['innerText'] = _0x3a4c5a['username'];
    }
    let _0x4d8385 = document[_0x3c4d82(0x221)](_0x3c4d82(0x327));
    for (let _0x45cb09 = 0x0; _0x45cb09 < _0x4d8385[_0x3c4d82(0x469)]; _0x45cb09++) {
        _0x4d8385[_0x45cb09][_0x3c4d82(0x25a)] = 'https://avatars.steamstatic.com/' + _0x3a4c5a[_0x3c4d82(0x29a)] + _0x3c4d82(0x442);
    }
    // This logic correctly updates all elements with the class 'balance'
    let balanceElements = document.getElementsByClassName('balance');
    for (let i = 0; i < balanceElements.length; i++) {
        balanceElements[i].innerText = '$' + (_0x3a4c5a.balance / 100).toFixed(2);
    }
    _0x3a4c5a[_0x3c4d82(0x3e6)] === !![] ? document['getElementById'](_0x3c4d82(0x21c))[_0x3c4d82(0x31e)] = 'Double\x20Down:\x20On' : document['getElementById']('double_down_message')[_0x3c4d82(0x31e)] = _0x3c4d82(0x41f),
    _0x3a4c5a['won'] - _0x3a4c5a[_0x3c4d82(0x199)] >= 0x0 ? (document[_0x3c4d82(0x425)](_0x3c4d82(0x220))[_0x3c4d82(0x379)][_0x3c4d82(0x514)] = _0x3c4d82(0x317),
    document[_0x3c4d82(0x425)]('user_profit')[_0x3c4d82(0x31e)] = '$' + ((_0x3a4c5a['won'] - _0x3a4c5a[_0x3c4d82(0x199)]) / 0x64)[_0x3c4d82(0x3ac)](0x2)) : (document[_0x3c4d82(0x425)]('user_profit')['style']['color'] = 'darkred',
    document[_0x3c4d82(0x425)](_0x3c4d82(0x220))[_0x3c4d82(0x31e)] = '-$' + ((_0x3a4c5a[_0x3c4d82(0x2a5)] - _0x3a4c5a[_0x3c4d82(0x199)]) / -0x64)[_0x3c4d82(0x3ac)](0x2)),
    _0x3a4c5a['trade_url'] === null ? document[_0x3c4d82(0x425)](_0x3c4d82(0x1bf))[_0x3c4d82(0x4ef)] = _0x3c4d82(0x5d7) : document[_0x3c4d82(0x425)](_0x3c4d82(0x1bf))[_0x3c4d82(0x4ef)] = _0x3a4c5a['trade_url'],
    _0x3a4c5a[_0x3c4d82(0x347)][_0x3c4d82(0x55d)] === !![] && (document[_0x3c4d82(0x425)](_0x3c4d82(0x524))[_0x3c4d82(0x509)] = _0x3c4d82(0x25b),
    document[_0x3c4d82(0x425)](_0x3c4d82(0x524))[_0x3c4d82(0x31e)] = 'Verified',
    document['getElementById'](_0x3c4d82(0x524))[_0x3c4d82(0x379)][_0x3c4d82(0x1d0)] = 'rgb(113\x20250\x20140\x20/\x2050%)'),
    _0x3a4c5a[_0x3c4d82(0x347)][_0x3c4d82(0x5b8)] === !![] && (document['getElementById'](_0x3c4d82(0x268))[_0x3c4d82(0x509)] = 'btn\x20hover_w2\x20disabled',
    document[_0x3c4d82(0x425)](_0x3c4d82(0x268))[_0x3c4d82(0x31e)] = 'Verified',
    document['getElementById'](_0x3c4d82(0x268))[_0x3c4d82(0x379)]['backgroundColor'] = _0x3c4d82(0x2bb)),
    _0x3a4c5a[_0x3c4d82(0x347)][_0x3c4d82(0x44e)] === !![] && (document[_0x3c4d82(0x425)]('verify_r_btn3')[_0x3c4d82(0x509)] = _0x3c4d82(0x25b),
    document['getElementById'](_0x3c4d82(0x3c6))[_0x3c4d82(0x31e)] = _0x3c4d82(0x31d),
    document[_0x3c4d82(0x425)](_0x3c4d82(0x3c6))[_0x3c4d82(0x379)]['backgroundColor'] = _0x3c4d82(0x2bb),
    document['getElementById'](_0x3c4d82(0x60b))['style'][_0x3c4d82(0x1d0)] = _0x3c4d82(0x2bb),
    document[_0x3c4d82(0x425)]('fully_verified')['style']['display'] = ''),
    document[_0x3c4d82(0x425)](_0x3c4d82(0x4d0))['innerHTML'] = _0x3c4d82(0x50e) + ranks_d2[_0x3a4c5a[_0x3c4d82(0x396)][_0x3c4d82(0x396)]] + _0x3c4d82(0x259) + _0x3c4d82(0x58b) + ranks_d[_0x3a4c5a['level'][_0x3c4d82(0x396)]] + '.webp\x22\x20style=\x22height:\x2035px;\x20width:\x2035px\x22>\x0a' + _0x3c4d82(0x4bd),
    document[_0x3c4d82(0x425)]('next_rank')[_0x3c4d82(0x455)] = _0x3c4d82(0x50e) + ranks_d2[_0x3a4c5a[_0x3c4d82(0x396)]['level'] + 0x1] + '\x20Rank\x22>\x0a' + _0x3c4d82(0x58b) + ranks_d[_0x3a4c5a[_0x3c4d82(0x396)][_0x3c4d82(0x396)] + 0x1] + _0x3c4d82(0x613) + _0x3c4d82(0x4bd),
    LevelProgressBar(_0x3a4c5a[_0x3c4d82(0x396)][_0x3c4d82(0x1fc)], _0x3a4c5a[_0x3c4d82(0x396)]['level']);
}
async function LevelProgressBar(_0x4a45e9, _0x6761b0) {
    const _0x170a0d = _0x25819d;
    let _0x54e5b0 = window[_0x170a0d(0x331)][_0x170a0d(0x2c7)]
      , _0x26085c = 0x23;
    if (_0x54e5b0 < 0x334) {
        let _0x45f0a9 = Number((0x334 - _0x54e5b0) / 0x14);
        _0x26085c = 0x23 - _0x45f0a9;
    }
    let _0x2e6b2c = Number(_0x26085c * _0x4a45e9 / ranks[_0x6761b0][_0x170a0d(0x1fc)]);
    console[_0x170a0d(0x53a)](_0x54e5b0, _0x26085c, _0x2e6b2c);
    let _0x337512 = '';
    for (let _0x3be72b = 0x0; _0x3be72b < _0x2e6b2c; _0x3be72b++) {
        _0x337512 = _0x337512 + _0x170a0d(0x261) + _0x170a0d(0x591) + '\x0a' + _0x170a0d(0x354) + _0x170a0d(0x46e);
    }
    for (let _0x1d4fb4 = 0x0; _0x1d4fb4 < _0x26085c - _0x2e6b2c; _0x1d4fb4++) {
        _0x337512 = _0x337512 + _0x170a0d(0x261) + _0x170a0d(0x480) + '\x0a' + _0x170a0d(0x354) + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>';
    }
    document[_0x170a0d(0x425)]('progress_bar')[_0x170a0d(0x455)] = '<div\x20data-bs-custom-class=\x22custom-tooltip\x22\x20data-bs-toggle=\x22tooltip\x22\x20data-bs-placement=\x22top\x22\x20data-bs-html=\x22true\x22\x20data-bs-title=\x22' + (0x64 * _0x4a45e9 / ranks[_0x6761b0][_0x170a0d(0x1fc)])[_0x170a0d(0x3ac)](0x2) + _0x170a0d(0x4c7) + _0x337512 + _0x170a0d(0x450),
    EnableToolTips(_0x170a0d(0x4f3));
}
async function Giveaway() {
    const _0x43c782 = _0x25819d;
    let _0x4dc153 = await fetch('/api/giveaways')
      , _0x3d4ba2 = await _0x4dc153[_0x43c782(0x2ee)]();
    for (let _0x51a9d9 = 0x0; _0x51a9d9 < _0x3d4ba2[_0x43c782(0x206)][_0x43c782(0x469)]; _0x51a9d9++) {
        let _0x1df53a = _0x3d4ba2[_0x43c782(0x206)][_0x51a9d9];
        document[_0x43c782(0x425)](_0x43c782(0x466))['innerHTML'] = document[_0x43c782(0x425)]('giveaways')[_0x43c782(0x455)] + _0x43c782(0x333) + _0x1df53a[_0x43c782(0x374)] + _0x43c782(0x2e4) + _0x43c782(0x595) + _0x43c782(0x558) + _0x43c782(0x1ad) + _0x43c782(0x5d6) + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a' + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20id=\x22giveaway_' + _0x1df53a[_0x43c782(0x374)] + _0x43c782(0x4da) + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20style=\x22display:flex;\x20padding:\x2015px\x2015px;\x20flex-direction:\x20row;\x20align-items:\x20center;\x20justify-content:\x20center;\x22>\x0a' + _0x43c782(0x212) + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div>\x0a' + _0x43c782(0x192) + _0x1df53a[_0x43c782(0x374)] + '_image\x22>\x0a' + '\x0a' + _0x43c782(0x354) + _0x43c782(0x495) + _0x1df53a['id_'] + '_price\x22>$11.62</div>\x0a' + _0x43c782(0x2d6) + _0x43c782(0x4bd) + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20style=\x22margin-top:\x205px;\x20width:\x20100%\x22>\x0a' + _0x43c782(0x219) + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20Currently\x20<a\x20id=\x22giveaway_' + _0x1df53a['id_'] + _0x43c782(0x32b) + _0x43c782(0x2d6) + _0x43c782(0x2fa) + _0x1df53a[_0x43c782(0x374)] + _0x43c782(0x34d) + _0x1df53a[_0x43c782(0x374)] + _0x43c782(0x247) + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20Join\x0a' + _0x43c782(0x2d6) + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20style=\x22font-size:\x2016px;\x20margin-top:\x202px\x22>\x0a' + _0x43c782(0x5fc) + _0x1df53a[_0x43c782(0x374)] + _0x43c782(0x308) + _0x1df53a[_0x43c782(0x541)] + _0x43c782(0x420) + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a' + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a' + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a' + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a' + _0x43c782(0x4c8) + _0x1df53a[_0x43c782(0x374)] + _0x43c782(0x405) + _0x43c782(0x54b) + '\x0a' + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a' + _0x43c782(0x334) + _0x1df53a[_0x43c782(0x374)] + _0x43c782(0x299) + _0x43c782(0x3c8) + _0x43c782(0x3aa) + _0x43c782(0x2d0) + _0x1df53a[_0x43c782(0x374)] + _0x43c782(0x61b) + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20' + _0x43c782(0x3c8) + _0x43c782(0x461) + _0x43c782(0x23b) + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>',
        document['getElementById'](_0x43c782(0x186) + _0x1df53a[_0x43c782(0x374)])[_0x43c782(0x379)]['display'] = '',
        document[_0x43c782(0x425)](_0x43c782(0x186) + _0x1df53a['id_'] + _0x43c782(0x22f))[_0x43c782(0x31e)] = Object[_0x43c782(0x17a)](_0x1df53a[_0x43c782(0x36a)])['length'],
        document[_0x43c782(0x425)](_0x43c782(0x186) + _0x1df53a[_0x43c782(0x374)] + _0x43c782(0x5bb))[_0x43c782(0x31e)] = '$' + (_0x1df53a[_0x43c782(0x206)]['price'] / 0x64)[_0x43c782(0x3ac)](0x2);
        let _0x16088a = _0x43c782(0x626) + _0x1df53a[_0x43c782(0x206)][_0x43c782(0x374)] + _0x43c782(0x29d);
        document[_0x43c782(0x425)](_0x43c782(0x186) + _0x1df53a['id_'] + _0x43c782(0x173))[_0x43c782(0x455)] = _0x43c782(0x246) + _0x1df53a['data'][_0x43c782(0x290)] + _0x43c782(0x549) + _0x16088a + '\x22>',
        RGiveaway(_0x1df53a[_0x43c782(0x374)], _0x1df53a[_0x43c782(0x56f)]);
        const _0x1adb89 = document[_0x43c782(0x36c)]('[data-bs-toggle=\x22tooltip\x22]')
          , _0x2cfb66 = [..._0x1adb89][_0x43c782(0x477)](_0x11784a => new bootstrap['Tooltip'](_0x11784a));
        await new Promise(_0x3c415d => setTimeout(_0x3c415d, 0x1f4));
        for (var _0x286090 in _0x1df53a[_0x43c782(0x36a)]) {
            _0x286090 === steamid && (document['getElementById']('join_' + _0x1df53a[_0x43c782(0x374)] + _0x43c782(0x4e3))[_0x43c782(0x31e)] = _0x43c782(0x1f0));
        }
    }
}
async function SaveTradeUrl() {
    const _0x18b48d = _0x25819d;
    let _0x54d941 = await fetch(_0x18b48d(0x311), {
        'headers': {
            'Accept': _0x18b48d(0x55e),
            'Content-Type': _0x18b48d(0x55e)
        },
        'method': _0x18b48d(0x24e),
        'body': JSON['stringify']({
            'trade_url': document[_0x18b48d(0x425)]('trade_url')['value']
        })
    })
      , _0x260c6e = await _0x54d941[_0x18b48d(0x2ee)]();
    _0x260c6e[_0x18b48d(0x484)] === !![] ? Notification(_0x18b48d(0x511), _0x18b48d(0x49a)) : Notification(_0x260c6e['data'], 'red');
}
async function Stats(_0x21fd39) {
    const _0x5aca36 = _0x25819d;
    document[_0x5aca36(0x425)]('battle_stats')[_0x5aca36(0x455)] = _0x5aca36(0x315) + '$' + (_0x21fd39[_0x5aca36(0x232)] / 0x64)[_0x5aca36(0x3ac)](0x2) + _0x5aca36(0x45d),
    battle_total = '$' + (_0x21fd39['total'] / 0x64)['toFixed'](0x2),
    current_location === _0x5aca36(0x20d) && (document[_0x5aca36(0x425)](_0x5aca36(0x44a))['innerText'] = (_0x21fd39[_0x5aca36(0x232)] / 0x64)[_0x5aca36(0x3ac)](0x2),
    document[_0x5aca36(0x555)] = '$' + (_0x21fd39[_0x5aca36(0x232)] / 0x64)['toFixed'](0x2) + '\x20-\x20Battle\x20-\x20RaidBet.com',
    document['getElementById'](_0x5aca36(0x1cf))[_0x5aca36(0x31e)] = _0x21fd39[_0x5aca36(0x5e0)]);
}
async function StatsI() {
    const _0x13a48c = _0x25819d;
    let _0x508e19 = await fetch(_0x13a48c(0x490))
      , _0x109738 = await _0x508e19['json']();
    document[_0x13a48c(0x425)]('battle_stats')['innerHTML'] = _0x13a48c(0x315) + '$' + (_0x109738[_0x13a48c(0x206)][_0x13a48c(0x20d)] / 0x64)[_0x13a48c(0x3ac)](0x2) + _0x13a48c(0x45d),
    document['getElementById'](_0x13a48c(0x53b))['innerHTML'] = _0x13a48c(0x3e1) + '$' + (_0x109738[_0x13a48c(0x206)][_0x13a48c(0x4bb)] / 0x64)['toFixed'](0x2) + _0x13a48c(0x45d);
}
async function SelfBan() {
    const _0x45d609 = _0x25819d;
    CloseAllModals(),
    BanUserCheck();
    let _0x125ea2 = new bootstrap[(_0x45d609(0x488))](document['getElementById'](_0x45d609(0x1cc)),{});
    _0x125ea2[_0x45d609(0x1ff)]();
}
async function UserHistoryNext(_0x23c3eb) {
    my_history_page = my_history_page + 0x1,
    UserHistory();
}
async function UserHistoryBack(_0x2a59de) {
    my_history_page = my_history_page - 0x1,
    my_history_page < 0x0 && (my_history_page = 0x0),
    UserHistory();
}
async function GameCopy(_0x59ff68, _0x5e9501) {
    const _0x7f969c = _0x25819d;
    _0x59ff68 === _0x7f969c(0x4bb) && navigator['clipboard'][_0x7f969c(0x3d5)](_0x7f969c(0x623) + _0x59ff68 + '=' + _0x5e9501),
    _0x59ff68 === _0x7f969c(0x483) && navigator[_0x7f969c(0x231)][_0x7f969c(0x3d5)](_0x7f969c(0x623) + _0x59ff68 + '=' + _0x5e9501),
    _0x59ff68 === _0x7f969c(0x20d) && navigator[_0x7f969c(0x231)][_0x7f969c(0x3d5)](_0x7f969c(0x310) + _0x59ff68 + '=' + _0x5e9501),
    Notification(_0x7f969c(0x5bc), _0x7f969c(0x49a));
}
async function Affiliate() {
    const _0x4030c6 = _0x25819d;
    CloseAllModals(),
    AffiliateData(),
    AffiliateHistory();
    let _0x1ea11f = new bootstrap['Modal'](document[_0x4030c6(0x425)](_0x4030c6(0x618)),{});
    _0x1ea11f[_0x4030c6(0x1ff)](),
    await new Promise(_0x24990d => setTimeout(_0x24990d, 0xfa));
}
function parseURLParams(_0x502536) {
    const _0x275a7a = _0x25819d;
    var _0x2db794 = _0x502536[_0x275a7a(0x29f)]('?') + 0x1, _0x7537a6 = _0x502536[_0x275a7a(0x29f)]('#') + 0x1 || _0x502536[_0x275a7a(0x469)] + 0x1, _0x384a81 = _0x502536[_0x275a7a(0x61f)](_0x2db794, _0x7537a6 - 0x1), _0x3f97aa = _0x384a81[_0x275a7a(0x4fa)](/\+/g, '\x20')[_0x275a7a(0x243)]('&'), _0x40eb4e = {}, _0xf050c3, _0x57cea5, _0x5b1db4, _0x31d1da;
    if (_0x384a81 === _0x502536 || _0x384a81 === '')
        return;
    for (_0xf050c3 = 0x0; _0xf050c3 < _0x3f97aa[_0x275a7a(0x469)]; _0xf050c3++) {
        _0x31d1da = _0x3f97aa[_0xf050c3]['split']('=', 0x2),
        _0x57cea5 = decodeURIComponent(_0x31d1da[0x0]),
        _0x5b1db4 = decodeURIComponent(_0x31d1da[0x1]);
        if (!_0x40eb4e[_0x275a7a(0x20e)](_0x57cea5))
            _0x40eb4e[_0x57cea5] = [];
        _0x40eb4e[_0x57cea5][_0x275a7a(0x1d1)](_0x31d1da[_0x275a7a(0x469)] === 0x2 ? _0x5b1db4 : null);
    }
    return _0x40eb4e;
}
async function GamePopUp() {
    const _0x2ec40f = _0x25819d;
    let _0x2814a1 = window[_0x2ec40f(0x568)][_0x2ec40f(0x241)];
    console[_0x2ec40f(0x53a)](_0x2814a1);
    _0x2814a1 === _0x2ec40f(0x2c8) && ProvablyFair();
    _0x2814a1 === _0x2ec40f(0x4e6) && TOS();
    _0x2814a1 === _0x2ec40f(0x2af) && Affiliate();
    _0x2814a1 === _0x2ec40f(0x4d1) && Support();
    _0x2814a1 === _0x2ec40f(0x5cd) && Profile();
    let _0x5e798a = window['location'][_0x2ec40f(0x3e3)]
      , _0x14f526 = parseURLParams(_0x5e798a);
    if (_0x14f526 === undefined)
        return null;
    _0x2ec40f(0x4bb)in _0x14f526 && JackpotPopup(_0x14f526[_0x2ec40f(0x4bb)][0x0]),
    'battles'in _0x14f526 && ViewBattle(_0x14f526[_0x2ec40f(0x20d)][0x0]),
    _0x2ec40f(0x483)in _0x14f526 && GiveawayPopup(_0x14f526['giveaway'][0x0]),
    _0x2ec40f(0x3ae)in _0x14f526 && (_0x14f526['verify'][0x0] === _0x2ec40f(0x211) && (document['getElementById'](_0x2ec40f(0x524))[_0x2ec40f(0x509)] = _0x2ec40f(0x25b),
    document[_0x2ec40f(0x425)](_0x2ec40f(0x524))[_0x2ec40f(0x31e)] = _0x2ec40f(0x25d),
    document[_0x2ec40f(0x425)](_0x2ec40f(0x524))[_0x2ec40f(0x379)][_0x2ec40f(0x1d0)] = _0x2ec40f(0x2bb),
    Notification(_0x2ec40f(0x25d), _0x2ec40f(0x49a))),
    Verify());
}
async function UserHistorySwap(_0x4c3707, _0x4055a4) {
    const _0x539306 = _0x25819d;
    _0x4c3707 === _0x539306(0x363) && (user_history_sort === 'time_asc' ? user_history_sort = _0x539306(0x5b6) : user_history_sort === _0x539306(0x5b6) ? user_history_sort = 'time_asc' : user_history_sort = _0x539306(0x4f6)),
    _0x4c3707 === 'total' && (user_history_sort === _0x539306(0x48f) ? user_history_sort = 'total_desc' : user_history_sort === _0x539306(0x3be) ? user_history_sort = _0x539306(0x48f) : user_history_sort = 'total_desc'),
    _0x4c3707 === 'chance' && (user_history_sort === _0x539306(0x322) ? user_history_sort = 'chance_desc' : user_history_sort === 'chance_desc' ? user_history_sort = _0x539306(0x322) : user_history_sort = _0x539306(0x322)),
    UserHistory();
}
async function UserHistory() {
    const _0x18c775 = _0x25819d;
    let _0x25e08f = _0x18c775(0x1de)
      , _0x15e67f = _0x18c775(0x529)
      , _0x5833e3 = ''
      , _0x4b54b4 = '\x20'
      , _0x36e5a7 = ''
      , _0x53a998 = ''
      , _0x5e235b = _0x18c775(0x3d0) + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<th\x20style=\x22background-color:\x20#5471b9;\x20font-size:\x2015px\x22>Winner</th>\x0a' + _0x18c775(0x198) + _0x4b54b4 + '</th>\x0a' + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<th\x20style=\x22background-color:\x20#5471b9;\x20font-size:\x2015px\x22>Chance' + _0x36e5a7 + '</th>\x0a' + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<th\x20style=\x22background-color:\x20#5471b9;\x20font-size:\x2015px\x22>Game\x20View</th>\x0a' + _0x18c775(0x55c) + _0x18c775(0x37b) + _0x53a998 + _0x18c775(0x3e9) + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<th\x20style=\x22background-color:\x20#5471b9;\x20font-size:\x2015px\x22>Share</th>\x0a' + _0x18c775(0x3dd);
    document[_0x18c775(0x425)](_0x18c775(0x42e))[_0x18c775(0x455)] = _0x18c775(0x233) + _0x5e235b + '</tbody>';
    let _0x470234 = my_history_page
      , _0x12786f = await fetch(_0x18c775(0x172), {
        'headers': {
            'Accept': _0x18c775(0x55e),
            'Content-Type': 'application/json'
        },
        'method': 'POST',
        'body': JSON[_0x18c775(0x182)]({
            'page': my_history_page
        })
    })
      , _0x58d3b4 = (await _0x12786f[_0x18c775(0x2ee)]())['data'];
    _0x58d3b4[_0x18c775(0x469)] === 0x0 && (my_history_page !== 0x0 && (my_history_page = my_history_page - 0x1,
    UserHistory()));
    if (_0x470234 !== my_history_page)
        return null;
    document[_0x18c775(0x425)](_0x18c775(0x1b3))['innerHTML'] = '(' + Number(my_history_page + 0x1) + ')' + _0x18c775(0x3f7);
    _0x58d3b4['length'] === 0x0 && (_0x5e235b = _0x5e235b + _0x18c775(0x464));
    for (let _0x458cfb = 0x0; _0x458cfb < _0x58d3b4['length']; ++_0x458cfb) {
        if (_0x58d3b4[_0x458cfb][_0x18c775(0x1ee)] === 'battle') {
            let _0x4b6c10 = {}
              , _0x3bf45b = 0x0
              , _0xd7727b = 0x0
              , _0xae92b1 = {}
              , _0x4a72ef = ''
              , _0x4ee2ef = window[_0x18c775(0x331)]['width']
              , _0x8eb533 = 0x1e;
            _0x4ee2ef < 0x258 && (_0x8eb533 = 0x1e);
            for (let _0x90735d = 0x1; _0x90735d < _0x58d3b4[_0x458cfb]['data'][_0x18c775(0x62d)] + 0x1; ++_0x90735d) {
                _0x58d3b4[_0x458cfb]['data']['status'] !== 0x5 && (_0x4a72ef = _0x4a72ef + _0x18c775(0x47e) + _0x18c775(0x343) + _0x8eb533 + _0x18c775(0x4e5) + _0x8eb533 + _0x18c775(0x3d1) + _0x58d3b4[_0x458cfb][_0x18c775(0x206)]['player_' + _0x90735d + _0x18c775(0x48b)][_0x18c775(0x29a)] + _0x18c775(0x627) + _0x18c775(0x586)),
                _0x4b6c10[_0x58d3b4[_0x458cfb][_0x18c775(0x206)]['player_' + _0x90735d + _0x18c775(0x48b)][_0x18c775(0x4fc)]] = _0x58d3b4[_0x458cfb][_0x18c775(0x206)]['player_' + _0x90735d + _0x18c775(0x48b)],
                _0xae92b1[_0x90735d - 0x1] = _0x58d3b4[_0x458cfb][_0x18c775(0x206)]['player_' + _0x90735d + _0x18c775(0x48b)],
                _0x3bf45b = _0x3bf45b + _0x58d3b4[_0x458cfb]['data'][_0x18c775(0x4f8) + _0x90735d + '_total'],
                _0x58d3b4[_0x458cfb][_0x18c775(0x206)][_0x18c775(0x505)][_0x18c775(0x424)] + 0x1 === _0x90735d && (_0xd7727b = _0xd7727b + _0x58d3b4[_0x458cfb][_0x18c775(0x206)][_0x18c775(0x4f8) + _0x90735d + _0x18c775(0x2a1)]);
            }
            let _0x4e8da0 = '';
            if (_0x58d3b4[_0x458cfb]['data'][_0x18c775(0x2f5)]in _0x4b6c10)
                _0x4e8da0 = _0x4b6c10[_0x58d3b4[_0x458cfb][_0x18c775(0x206)][_0x18c775(0x2f5)]][_0x18c775(0x39a)];
            else {}
            let _0xd23488 = await TimeDiff2(_0x58d3b4[_0x458cfb][_0x18c775(0x206)][_0x18c775(0x35a)]);
            _0x4a72ef = _0x18c775(0x38e) + _0x4a72ef + _0x18c775(0x3f5);
            let _0x3fe49f = _0x18c775(0x416) + _0x58d3b4[_0x458cfb][_0x18c775(0x206)]['id_'] + _0x18c775(0x4a0);
            if (_0x58d3b4[_0x458cfb][_0x18c775(0x206)][_0x18c775(0x2f5)] === steamid) {
                _0x3fe49f = '<td\x20style=\x22background-color:\x20#6e6e6e\x22\x20onclick=\x22ViewBattle(' + _0x58d3b4[_0x458cfb][_0x18c775(0x206)][_0x18c775(0x374)] + _0x18c775(0x4d3);
                _0x58d3b4[_0x458cfb]['data'][_0x18c775(0x491)] === 0x0 && (_0x3fe49f = '<td\x20style=\x22background-color:\x20#6e6e6e\x22\x20><a\x20style=\x22font-weight:\x20bold;\x20color:\x20darkgreen\x22>Pending...</a></td>');
                _0x58d3b4[_0x458cfb]['data'][_0x18c775(0x491)] === 0x1 && (_0x3fe49f = _0x18c775(0x428) + _0x58d3b4[_0x458cfb][_0x18c775(0x206)]['tradeofferid'] + _0x18c775(0x3e2));
                _0x58d3b4[_0x458cfb]['data'][_0x18c775(0x491)] === 0x2 && (_0x3fe49f = _0x18c775(0x448) + _0x58d3b4[_0x458cfb][_0x18c775(0x206)][_0x18c775(0x374)] + _0x18c775(0x35c));
                if (_0x58d3b4[_0x458cfb][_0x18c775(0x206)]['trade_complete'] === 0x3) {}
                _0x58d3b4[_0x458cfb][_0x18c775(0x206)]['doubledown_staus'] === 0x3 && (_0x3fe49f = '<td\x20style=\x22background-color:\x20#6e6e6e\x22\x20onclick=\x22ViewBattle(' + _0x58d3b4[_0x458cfb][_0x18c775(0x206)][_0x18c775(0x374)] + _0x18c775(0x4ae));
            } else
                _0x3fe49f = _0x18c775(0x416) + _0x58d3b4[_0x458cfb][_0x18c775(0x206)][_0x18c775(0x374)] + ')\x22><a\x20style=\x22font-weight:\x20bold;\x20color:\x20darkred\x22>Lost</a></td>';
            _0x58d3b4[_0x458cfb]['data'][_0x18c775(0x423)] === 0x5 && (_0x3fe49f = _0x18c775(0x416) + _0x58d3b4[_0x458cfb]['data']['id_'] + _0x18c775(0x624)),
            console[_0x18c775(0x53a)](_0x58d3b4[_0x458cfb][_0x18c775(0x206)]),
            _0x5e235b = _0x5e235b + _0x18c775(0x472) + _0x58d3b4[_0x458cfb][_0x18c775(0x206)][_0x18c775(0x374)] + _0x18c775(0x4de) + _0x4e8da0 + _0x18c775(0x245) + _0x58d3b4[_0x458cfb][_0x18c775(0x206)]['id_'] + _0x18c775(0x58c) + (_0x3bf45b / 0x64)[_0x18c775(0x3ac)](0x2) + _0x18c775(0x245) + _0x58d3b4[_0x458cfb][_0x18c775(0x206)]['id_'] + ')\x22\x20style=\x22background-color:\x20#6e6e6e\x22>' + (_0xd7727b / _0x3bf45b * 0x64)[_0x18c775(0x3ac)](0x2) + _0x18c775(0x54c) + _0x58d3b4[_0x458cfb][_0x18c775(0x206)][_0x18c775(0x374)] + ')\x22\x20style=\x22background-color:\x20#6e6e6e;\x20max-height:\x2037px;\x20width:\x20175px;\x20min-width:\x20175px\x22>' + _0x4a72ef + _0x18c775(0x43a) + _0x3fe49f + _0x18c775(0x416) + _0x58d3b4[_0x458cfb][_0x18c775(0x206)][_0x18c775(0x374)] + ')\x22>' + _0xd23488 + '</td><td\x20onclick=\x22GameCopy(\x27battles\x27,\x20' + _0x58d3b4[_0x458cfb][_0x18c775(0x206)][_0x18c775(0x374)] + ')\x22\x20style=\x22background-color:\x20#6e6e6e;\x20width:\x2030px\x22><svg\x20style=\x22height:\x2025px\x22\x20viewBox=\x220\x200\x2024\x2024\x22\x20fill=\x22none\x22\x20xmlns=\x22http://www.w3.org/2000/svg\x22><g\x20id=\x22SVGRepo_bgCarrier\x22\x20stroke-width=\x220\x22></g><g\x20id=\x22SVGRepo_tracerCarrier\x22\x20stroke-linecap=\x22round\x22\x20stroke-linejoin=\x22round\x22></g><g\x20id=\x22SVGRepo_iconCarrier\x22>\x20<path\x20d=\x22M10.0464\x2014C8.54044\x2012.4882\x208.67609\x209.90087\x2010.3494\x208.22108L15.197\x203.35462C16.8703\x201.67483\x2019.4476\x201.53865\x2020.9536\x203.05046C22.4596\x204.56228\x2022.3239\x207.14956\x2020.6506\x208.82935L18.2268\x2011.2626\x22\x20stroke=\x22white\x22\x20stroke-width=\x221.5\x22\x20stroke-linecap=\x22round\x22></path>\x20<path\x20d=\x22M13.9536\x2010C15.4596\x2011.5118\x2015.3239\x2014.0991\x2013.6506\x2015.7789L11.2268\x2018.2121L8.80299\x2020.6454C7.12969\x2022.3252\x204.55237\x2022.4613\x203.0464\x2020.9495C1.54043\x2019.4377\x201.67609\x2016.8504\x203.34939\x2015.1706L5.77323\x2012.7373\x22\x20stroke=\x22white\x22\x20stroke-width=\x221.5\x22\x20stroke-linecap=\x22round\x22></path>\x20</g></svg></td></tr>\x0a';
        }
        if (_0x58d3b4[_0x458cfb][_0x18c775(0x1ee)] === _0x18c775(0x4bb)) {
            let _0x3d1ceb = 0x0
              , _0x34b5e1 = {}
              , _0x516406 = ''
              , _0xe39f20 = 0x0;
            for (let _0x1f4385 = 0x0; _0x1f4385 < _0x58d3b4[_0x458cfb][_0x18c775(0x206)]['items'][_0x18c775(0x469)]; ++_0x1f4385) {
                _0x3d1ceb = _0x3d1ceb + _0x58d3b4[_0x458cfb][_0x18c775(0x206)][_0x18c775(0x22d)][_0x1f4385][_0x18c775(0x232)],
                _0x34b5e1[_0x58d3b4[_0x458cfb][_0x18c775(0x206)][_0x18c775(0x22d)][_0x1f4385][_0x18c775(0x4fc)][_0x18c775(0x4fc)]] = _0x58d3b4[_0x458cfb][_0x18c775(0x206)][_0x18c775(0x22d)][_0x1f4385][_0x18c775(0x4fc)][_0x18c775(0x39a)];
            }
            for (let _0x13c2c2 = 0x0; _0x13c2c2 < _0x58d3b4[_0x458cfb][_0x18c775(0x206)][_0x18c775(0x505)][_0x18c775(0x206)]['length']; ++_0x13c2c2) {
                let _0x222498 = 0xaf * _0x58d3b4[_0x458cfb]['data'][_0x18c775(0x505)][_0x18c775(0x206)][_0x13c2c2][_0x18c775(0x56a)] / _0x58d3b4[_0x458cfb][_0x18c775(0x206)]['roll'][_0x18c775(0x2b1)];
                _0x516406 = _0x516406 + '<div\x20style=\x22height:\x2025px;\x20max-width:\x20' + _0x222498 + _0x18c775(0x42c) + _0x58d3b4[_0x458cfb]['data']['roll'][_0x18c775(0x206)][_0x13c2c2]['color'] + _0x18c775(0x594);
            }
            _0x516406 = _0x516406 = _0x18c775(0x53f) + _0x516406 + _0x18c775(0x450);
            let _0x4e5333 = await TimeDiff2(_0x58d3b4[_0x458cfb][_0x18c775(0x206)]['completed_date'])
              , _0x177080 = '<td\x20style=\x22background-color:\x20#6e6e6e\x22\x20onclick=\x22JackpotPopup(' + _0x58d3b4[_0x458cfb]['data'][_0x18c775(0x374)] + _0x18c775(0x4a0);
            if (_0x58d3b4[_0x458cfb][_0x18c775(0x206)][_0x18c775(0x2f5)] === steamid) {
                _0x177080 = _0x18c775(0x34c) + _0x58d3b4[_0x458cfb][_0x18c775(0x206)][_0x18c775(0x374)] + _0x18c775(0x4d3);
                _0x58d3b4[_0x458cfb][_0x18c775(0x206)][_0x18c775(0x491)] === 0x0 && (_0x177080 = _0x18c775(0x34c) + _0x58d3b4[_0x458cfb]['data'][_0x18c775(0x374)] + _0x18c775(0x4a6));
                _0x58d3b4[_0x458cfb][_0x18c775(0x206)][_0x18c775(0x491)] === 0x1 && (_0x177080 = _0x18c775(0x428) + _0x58d3b4[_0x458cfb][_0x18c775(0x206)][_0x18c775(0x548)] + _0x18c775(0x3e2));
                _0x58d3b4[_0x458cfb][_0x18c775(0x206)][_0x18c775(0x491)] === 0x2 && (_0x177080 = _0x18c775(0x2a2) + _0x58d3b4[_0x458cfb][_0x18c775(0x206)][_0x18c775(0x374)] + _0x18c775(0x35c));
                if (_0x58d3b4[_0x458cfb][_0x18c775(0x206)][_0x18c775(0x491)] === 0x3) {}
                _0x58d3b4[_0x458cfb][_0x18c775(0x206)][_0x18c775(0x366)] === 0x3 && (_0x177080 = _0x18c775(0x428) + _0x58d3b4[_0x458cfb][_0x18c775(0x206)][_0x18c775(0x548)] + ')\x22><a\x20style=\x22font-weight:\x20bold;\x20color:\x20darkgreen\x22>Double\x20Down</a></td>');
            } else
                _0x177080 = _0x18c775(0x34c) + _0x58d3b4[_0x458cfb][_0x18c775(0x206)][_0x18c775(0x374)] + _0x18c775(0x4a0);
            _0x5e235b = _0x5e235b + _0x18c775(0x544) + _0x58d3b4[_0x458cfb][_0x18c775(0x206)][_0x18c775(0x374)] + _0x18c775(0x4de) + _0x34b5e1[_0x58d3b4[_0x458cfb][_0x18c775(0x206)]['winner']] + _0x18c775(0x5ef) + _0x58d3b4[_0x458cfb][_0x18c775(0x206)][_0x18c775(0x374)] + _0x18c775(0x58c) + (_0x3d1ceb / 0x64)[_0x18c775(0x3ac)](0x2) + _0x18c775(0x5ef) + _0x58d3b4[_0x458cfb][_0x18c775(0x206)][_0x18c775(0x374)] + _0x18c775(0x4de) + (_0x58d3b4[_0x458cfb][_0x18c775(0x206)]['roll']['winner_total'] / _0x3d1ceb * 0x64)[_0x18c775(0x3ac)](0x2) + _0x18c775(0x47a) + _0x58d3b4[_0x458cfb][_0x18c775(0x206)][_0x18c775(0x374)] + _0x18c775(0x351) + _0x516406 + _0x18c775(0x43a) + _0x177080 + _0x18c775(0x34c) + _0x58d3b4[_0x458cfb][_0x18c775(0x206)][_0x18c775(0x374)] + ')\x22>' + _0x4e5333 + '</td><td\x20onclick=\x22GameCopy(\x27jackpot\x27,\x20' + _0x58d3b4[_0x458cfb][_0x18c775(0x206)][_0x18c775(0x374)] + ')\x22\x20style=\x22background-color:\x20#6e6e6e;\x20width:\x2030px\x22><svg\x20style=\x22height:\x2025px\x22\x20viewBox=\x220\x200\x2024\x2024\x22\x20fill=\x22none\x22\x20xmlns=\x22http://www.w3.org/2000/svg\x22><g\x20id=\x22SVGRepo_bgCarrier\x22\x20stroke-width=\x220\x22></g><g\x20id=\x22SVGRepo_tracerCarrier\x22\x20stroke-linecap=\x22round\x22\x20stroke-linejoin=\x22round\x22></g><g\x20id=\x22SVGRepo_iconCarrier\x22>\x20<path\x20d=\x22M10.0464\x2014C8.54044\x2012.4882\x208.67609\x209.90087\x2010.3494\x208.22108L15.197\x203.35462C16.8703\x201.67483\x2019.4476\x201.53865\x2020.9536\x203.05046C22.4596\x204.56228\x2022.3239\x207.14956\x2020.6506\x208.82935L18.2268\x2011.2626\x22\x20stroke=\x22white\x22\x20stroke-width=\x221.5\x22\x20stroke-linecap=\x22round\x22></path>\x20<path\x20d=\x22M13.9536\x2010C15.4596\x2011.5118\x2015.3239\x2014.0991\x2013.6506\x2015.7789L11.2268\x2018.2121L8.80299\x2020.6454C7.12969\x2022.3252\x204.55237\x2022.4613\x203.0464\x2020.9495C1.54043\x2019.4377\x201.67609\x2016.8504\x203.34939\x2015.1706L5.77323\x2012.7373\x22\x20stroke=\x22white\x22\x20stroke-width=\x221.5\x22\x20stroke-linecap=\x22round\x22></path>\x20</g></svg></td></tr>\x0a';
        }
        if (_0x58d3b4[_0x458cfb][_0x18c775(0x1ee)] === _0x18c775(0x483)) {
            let _0x16bc03 = await TimeDiff2(_0x58d3b4[_0x458cfb][_0x18c775(0x206)][_0x18c775(0x35a)])
              , _0x3878b6 = _0x18c775(0x1ca) + _0x58d3b4[_0x458cfb]['data'][_0x18c775(0x374)] + _0x18c775(0x4a0);
            if (_0x58d3b4[_0x458cfb][_0x18c775(0x206)][_0x18c775(0x2f5)] === steamid) {
                _0x3878b6 = _0x18c775(0x1ca) + _0x58d3b4[_0x458cfb][_0x18c775(0x206)]['id_'] + _0x18c775(0x4d3);
                _0x58d3b4[_0x458cfb][_0x18c775(0x206)][_0x18c775(0x491)] === 0x0 && (_0x3878b6 = '<td\x20style=\x22background-color:\x20#6e6e6e\x22\x20onclick=\x22GiveawayPopup(' + _0x58d3b4[_0x458cfb][_0x18c775(0x206)][_0x18c775(0x374)] + _0x18c775(0x463));
                _0x58d3b4[_0x458cfb][_0x18c775(0x206)]['trade_complete'] === 0x1 && (_0x3878b6 = _0x18c775(0x428) + _0x58d3b4[_0x458cfb]['data']['tradeofferid'] + _0x18c775(0x3e2));
                _0x58d3b4[_0x458cfb][_0x18c775(0x206)][_0x18c775(0x491)] === 0x2 && (_0x3878b6 = '<td\x20style=\x22background-color:\x20#6e6e6e\x22\x20onclick=\x22ResendGiveaway(' + _0x58d3b4[_0x458cfb][_0x18c775(0x206)][_0x18c775(0x374)] + _0x18c775(0x35c));
                if (_0x58d3b4[_0x458cfb][_0x18c775(0x206)][_0x18c775(0x491)] === 0x3) {}
            } else
                _0x3878b6 = '<td\x20style=\x22background-color:\x20#6e6e6e\x22\x20onclick=\x22GiveawayPopup(' + _0x58d3b4[_0x458cfb][_0x18c775(0x206)]['id_'] + _0x18c775(0x4a0);
            _0x5e235b = _0x5e235b + _0x18c775(0x244) + _0x58d3b4[_0x458cfb][_0x18c775(0x206)][_0x18c775(0x374)] + _0x18c775(0x180) + _0x58d3b4[_0x458cfb][_0x18c775(0x206)][_0x18c775(0x505)][_0x18c775(0x615)] + _0x18c775(0x46a) + _0x58d3b4[_0x458cfb][_0x18c775(0x206)][_0x18c775(0x374)] + _0x18c775(0x283) + (_0x58d3b4[_0x458cfb]['data']['total'] / 0x64)[_0x18c775(0x3ac)](0x2) + '</td><td\x20style=\x22background-color:\x20#6e6e6e\x22\x20onclick=\x22GiveawayPopup(' + _0x58d3b4[_0x458cfb][_0x18c775(0x206)][_0x18c775(0x374)] + _0x18c775(0x180) + (0x1 / Object['keys'](_0x58d3b4[_0x458cfb][_0x18c775(0x206)]['participants'])[_0x18c775(0x469)] * 0x64)[_0x18c775(0x3ac)](0x2) + _0x18c775(0x52f) + _0x58d3b4[_0x458cfb][_0x18c775(0x206)]['id_'] + ')\x22>Giveaway</td>' + _0x3878b6 + _0x18c775(0x1ca) + _0x58d3b4[_0x458cfb]['data'][_0x18c775(0x374)] + _0x18c775(0x180) + _0x16bc03 + _0x18c775(0x50f) + _0x58d3b4[_0x458cfb]['data'][_0x18c775(0x374)] + _0x18c775(0x342);
        }
    }
    document[_0x18c775(0x425)]('user_history')[_0x18c775(0x455)] = _0x18c775(0x233) + _0x5e235b + _0x18c775(0x1b1);
}
async function GiveawayPopup(_0x651f6a) {
    const _0x329ae6 = _0x25819d;
    CloseAllModals();
    let _0x1d485f = new bootstrap['Modal'](document[_0x329ae6(0x425)]('Giveaway'),{});
    _0x1d485f[_0x329ae6(0x1ff)](),
    document['getElementById']('GiveawayTitle')[_0x329ae6(0x31e)] = _0x329ae6(0x540) + _0x651f6a;
    let _0x37082c = await fetch('/api/get_giveaway', {
        'headers': {
            'Accept': _0x329ae6(0x55e),
            'Content-Type': 'application/json'
        },
        'method': _0x329ae6(0x24e),
        'body': JSON['stringify']({
            'id_': _0x651f6a
        })
    })
      , _0x5a42a7 = (await _0x37082c[_0x329ae6(0x2ee)]())[_0x329ae6(0x206)];
    document[_0x329ae6(0x425)]('giveaway_loader')[_0x329ae6(0x379)][_0x329ae6(0x4bf)] = _0x329ae6(0x508),
    document[_0x329ae6(0x425)](_0x329ae6(0x45c))['style']['display'] = _0x329ae6(0x508);
    if (_0x5a42a7 === null)
        return document[_0x329ae6(0x425)]('giftcards_error')[_0x329ae6(0x379)]['display'] = '',
        null;
    let _0x168dd0 = _0x5a42a7;
    document['getElementById'](_0x329ae6(0x45c))[_0x329ae6(0x379)][_0x329ae6(0x4bf)] = '',
    document['getElementById']('giveaways2')[_0x329ae6(0x455)] = _0x329ae6(0x333) + _0x168dd0[_0x329ae6(0x374)] + _0x329ae6(0x4b0) + _0x329ae6(0x4fd) + _0x329ae6(0x415) + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20style=\x22font-size:\x2018px;\x20padding:\x205px;\x20font-weight:\x20bold;\x20background-color:\x20rgba(84,\x20113,\x20185,\x200.7);\x20position:\x20relative\x22>\x0a' + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20Flash\x20Giveaway' + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a' + _0x329ae6(0x4c8) + _0x168dd0[_0x329ae6(0x374)] + _0x329ae6(0x5c5) + _0x329ae6(0x48c) + _0x329ae6(0x212) + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div>\x0a' + _0x329ae6(0x192) + _0x168dd0['id_'] + _0x329ae6(0x553) + '\x0a' + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a' + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20style=\x22font-weight:\x20bold;\x20font-size:\x2016px\x22\x20id=\x22giveaway_' + _0x168dd0['id_'] + '_price2\x22>$11.62</div>\x0a' + _0x329ae6(0x2d6) + _0x329ae6(0x4bd) + _0x329ae6(0x59c) + _0x329ae6(0x219) + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20Currently\x20<a\x20id=\x22giveaway_' + _0x168dd0[_0x329ae6(0x374)] + '_participants2\x22\x20style=\x22text-decoration:\x20none\x22></a>\x20participants\x0a' + _0x329ae6(0x2d6) + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20id=\x22join_' + _0x168dd0[_0x329ae6(0x374)] + _0x329ae6(0x34d) + _0x168dd0[_0x329ae6(0x374)] + _0x329ae6(0x247) + _0x329ae6(0x361) + _0x329ae6(0x2d6) + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20style=\x22font-size:\x2016px;\x20margin-top:\x202px\x22>\x0a' + _0x329ae6(0x5fc) + _0x168dd0['id_'] + _0x329ae6(0x19a) + _0x168dd0[_0x329ae6(0x541)] + _0x329ae6(0x420) + _0x329ae6(0x2d6) + _0x329ae6(0x4bd) + _0x329ae6(0x3c8) + _0x329ae6(0x3aa) + _0x329ae6(0x4c8) + _0x168dd0['id_'] + _0x329ae6(0x3c7) + _0x329ae6(0x54b) + '\x0a' + _0x329ae6(0x3c8) + _0x329ae6(0x334) + _0x168dd0[_0x329ae6(0x374)] + '_line2\x22>\x0a' + _0x329ae6(0x3c8) + _0x329ae6(0x3aa) + _0x329ae6(0x1cd) + _0x168dd0[_0x329ae6(0x374)] + _0x329ae6(0x27d) + _0x329ae6(0x1f9) + _0x329ae6(0x3c8) + '<div>\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20style=\x22width:\x20100%;\x20text-align:\x20center;\x20padding:\x2010px;\x20padding-top:\x2025px;\x20font-size:\x2014px;\x20font-weight:\x20bold\x22>\x0a' + _0x329ae6(0x185) + _0x329ae6(0x620) + _0x329ae6(0x5ba) + '\x0a' + _0x329ae6(0x60c) + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20id=\x22giveaway_ticket2\x22></div>\x0a' + _0x329ae6(0x5bf) + '\x0a' + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a' + _0x329ae6(0x47f),
    _0x329ae6(0x461) + _0x329ae6(0x23b) + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>',
    document[_0x329ae6(0x425)]('giveaway_link')['style'][_0x329ae6(0x4bf)] = '',
    document[_0x329ae6(0x425)](_0x329ae6(0x316))[_0x329ae6(0x455)] = '<svg\x20onclick=\x22GameCopy(\x27giveaway\x27,\x20' + _0x168dd0[_0x329ae6(0x374)] + ')\x22\x20style=\x22height:\x2025px;\x20cursor:\x20pointer\x22\x20viewBox=\x220\x200\x2024\x2024\x22\x20fill=\x22none\x22\x20xmlns=\x22http://www.w3.org/2000/svg\x22><g\x20id=\x22SVGRepo_bgCarrier\x22\x20stroke-width=\x220\x22></g><g\x20id=\x22SVGRepo_tracerCarrier\x22\x20stroke-linecap=\x22round\x22\x20stroke-linejoin=\x22round\x22></g><g\x20id=\x22SVGRepo_iconCarrier\x22>\x20<path\x20d=\x22M10.0464\x2014C8.54044\x2012.4882\x208.67609\x209.90087\x2010.3494\x208.22108L15.197\x203.35462C16.8703\x201.67483\x2019.4476\x201.53865\x2020.9536\x203.05046C22.4596\x204.56228\x2022.3239\x207.14956\x2020.6506\x208.82935L18.2268\x2011.2626\x22\x20stroke=\x22white\x22\x20stroke-width=\x221.5\x22\x20stroke-linecap=\x22round\x22></path>\x20<path\x20d=\x22M13.9536\x2010C15.4596\x2011.5118\x2015.3239\x2014.0991\x2013.6506\x2015.7789L11.2268\x2018.2121L8.80299\x2020.6454C7.12969\x2022.3252\x204.55237\x2022.4613\x203.0464\x2020.9495C1.54043\x2019.4377\x201.67609\x2016.8504\x203.34939\x2015.1706L5.77323\x2012.7373\x22\x20stroke=\x22white\x22\x20stroke-width=\x221.5\x22\x20stroke-linecap=\x22round\x22></path>\x20</g></svg>\x0a',
    document['getElementById'](_0x329ae6(0x186) + _0x168dd0[_0x329ae6(0x374)] + '_2')[_0x329ae6(0x379)][_0x329ae6(0x4bf)] = '',
    document[_0x329ae6(0x425)](_0x329ae6(0x186) + _0x168dd0[_0x329ae6(0x374)] + _0x329ae6(0x457))[_0x329ae6(0x31e)] = Object[_0x329ae6(0x17a)](_0x168dd0[_0x329ae6(0x36a)])[_0x329ae6(0x469)],
    document[_0x329ae6(0x425)](_0x329ae6(0x186) + _0x168dd0[_0x329ae6(0x374)] + '_price2')[_0x329ae6(0x31e)] = '$' + (_0x168dd0[_0x329ae6(0x206)][_0x329ae6(0x17f)] / 0x64)[_0x329ae6(0x3ac)](0x2);
    let _0x31f8ef = _0x329ae6(0x626) + _0x168dd0[_0x329ae6(0x206)]['id_'] + _0x329ae6(0x29d);
    document[_0x329ae6(0x425)](_0x329ae6(0x186) + _0x168dd0[_0x329ae6(0x374)] + _0x329ae6(0x194))[_0x329ae6(0x455)] = _0x329ae6(0x246) + _0x168dd0[_0x329ae6(0x206)][_0x329ae6(0x290)] + _0x329ae6(0x549) + _0x31f8ef + '\x22>',
    RGiveaway2(_0x168dd0[_0x329ae6(0x374)], _0x168dd0[_0x329ae6(0x56f)]),
    EnableToolTips(_0x329ae6(0x466));
    let _0x57b0ff = [];
    for (let _0x2219ca = 0x0; _0x2219ca < _0x168dd0['roll'][_0x329ae6(0x3a2)][_0x329ae6(0x469)]; _0x2219ca++) {
        _0x57b0ff[_0x329ae6(0x1d1)]('<div\x20class=\x22roll_game\x22\x20\x20style=\x22font-size:\x2018px;\x20width:\x20100%;\x20text-align:\x20center;\x20outline:\x201px\x20solid\x20#5471b9\x22>\x0a' + _0x329ae6(0x496) + _0x168dd0[_0x329ae6(0x505)][_0x329ae6(0x3a2)][_0x2219ca] + _0x329ae6(0x18f) + _0x329ae6(0x1aa));
    }
    let _0x56c8e3 = 0x19 + _0x168dd0[_0x329ae6(0x505)][_0x329ae6(0x5d5)] * 7.5
      , _0x34ab8f = _0x329ae6(0x454) + _0x56c8e3 + _0x329ae6(0x265);
    for (let _0x475443 = 0x0; _0x475443 < _0x168dd0[_0x329ae6(0x505)][_0x329ae6(0x27b)][_0x329ae6(0x469)]; _0x475443++) {
        _0x34ab8f = _0x34ab8f + _0x57b0ff[_0x168dd0['roll'][_0x329ae6(0x27b)][_0x475443]];
    }
    document['getElementById'](_0x329ae6(0x186) + _0x168dd0[_0x329ae6(0x374)] + _0x329ae6(0x468))['innerHTML'] = _0x34ab8f,
    document[_0x329ae6(0x425)]('giveaway_' + _0x168dd0[_0x329ae6(0x374)] + '_roll2')[_0x329ae6(0x379)][_0x329ae6(0x4bf)] = _0x329ae6(0x4ed),
    document[_0x329ae6(0x425)](_0x329ae6(0x186) + _0x168dd0[_0x329ae6(0x374)] + _0x329ae6(0x4c6))[_0x329ae6(0x379)][_0x329ae6(0x4bf)] = '',
    document['getElementById'](_0x329ae6(0x57b))[_0x329ae6(0x455)] = _0x329ae6(0x401) + _0x168dd0['server_random_hashed'] + '</a>',
    document[_0x329ae6(0x425)](_0x329ae6(0x447))['innerText'] = _0x329ae6(0x4c9) + _0x168dd0[_0x329ae6(0x374)],
    await new Promise(_0x297b7b => setTimeout(_0x297b7b, 0xea6)),
    document[_0x329ae6(0x425)](_0x329ae6(0x2e3))[_0x329ae6(0x455)] = _0x329ae6(0x2d1) + await TimeDiff(_0x168dd0[_0x329ae6(0x35a)]) + _0x329ae6(0x45d),
    document[_0x329ae6(0x425)](_0x329ae6(0x445))[_0x329ae6(0x455)] = _0x329ae6(0x573) + _0x168dd0['server_random'] + '-' + _0x168dd0[_0x329ae6(0x44f)] + '</a>',
    document[_0x329ae6(0x425)]('giveaway_verify2')['style'][_0x329ae6(0x4bf)] = '',
    document[_0x329ae6(0x425)](_0x329ae6(0x2f1))[_0x329ae6(0x455)] = _0x329ae6(0x2d8) + _0x168dd0[_0x329ae6(0x206)][_0x329ae6(0x374)] + _0x329ae6(0x5c7),
    document['getElementById'](_0x329ae6(0x186) + _0x168dd0[_0x329ae6(0x374)] + _0x329ae6(0x39d))['innerText'] = _0x329ae6(0x589) + _0x168dd0[_0x329ae6(0x505)]['winner_username'],
    document[_0x329ae6(0x425)](_0x329ae6(0x5e8))[_0x329ae6(0x31e)] = 'Ticket:\x20' + _0x168dd0[_0x329ae6(0x300)];
}
async function PendingTrades(_0x5723ed) {
    const _0x46d316 = _0x25819d;
    let _0x451ae8 = [];
    if (_0x5723ed === undefined) {
        let _0x5c8f15 = await fetch(_0x46d316(0x2f4));
        _0x451ae8 = (await _0x5c8f15[_0x46d316(0x2ee)]())[_0x46d316(0x206)];
    } else
        _0x451ae8 = _0x5723ed;
    let _0x2313dc = '';
    for (let _0x57af8d = 0x0; _0x57af8d < _0x451ae8['length']; _0x57af8d++) {
        _0x2313dc = _0x2313dc + _0x46d316(0x2e7) + _0x46d316(0x1f5) + _0x451ae8[_0x57af8d][_0x46d316(0x39a)] + _0x46d316(0x1c4) + _0x46d316(0x399) + _0x451ae8[_0x57af8d][_0x46d316(0x29a)] + '_full.jpg\x22\x20style=\x22height:\x2030px;\x20width:\x2030px;\x20border-radius:\x2050%\x22>\x0a' + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a' + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>';
    }
    document[_0x46d316(0x425)]('jackpot_pending_trades')['innerHTML'] = _0x2313dc,
    EnableToolTips(_0x46d316(0x528));
}
async function Games() {
    const _0x541de3 = _0x25819d;
    let _0x58c418 = await fetch(_0x541de3(0x4b2))
      , _0xd70a1d = await _0x58c418[_0x541de3(0x2ee)]();
    document[_0x541de3(0x425)]('battle_total')[_0x541de3(0x31e)] = (_0xd70a1d[_0x541de3(0x206)][_0x541de3(0x232)] / 0x64)['toFixed'](0x2),
    battle_total = '$' + (_0xd70a1d[_0x541de3(0x206)][_0x541de3(0x232)] / 0x64)[_0x541de3(0x3ac)](0x2),
    document[_0x541de3(0x425)](_0x541de3(0x3b2))[_0x541de3(0x455)] = _0x541de3(0x315) + '$' + (_0xd70a1d[_0x541de3(0x206)][_0x541de3(0x232)] / 0x64)[_0x541de3(0x3ac)](0x2) + '</a>',
    document[_0x541de3(0x425)]('battle_len')[_0x541de3(0x31e)] = _0xd70a1d['data'][_0x541de3(0x5e0)],
    document[_0x541de3(0x555)] = '$' + (_0xd70a1d['data'][_0x541de3(0x232)] / 0x64)[_0x541de3(0x3ac)](0x2) + _0x541de3(0x40e);
    for (let _0x1320f5 = 0x0; _0x1320f5 < _0xd70a1d[_0x541de3(0x206)][_0x541de3(0x206)][_0x541de3(0x469)]; _0x1320f5++) {
        DisplayGame(_0xd70a1d[_0x541de3(0x206)][_0x541de3(0x206)][_0x1320f5], undefined, !![]),
        active_games[_0xd70a1d[_0x541de3(0x206)][_0x541de3(0x206)][_0x1320f5][_0x541de3(0x374)]] = _0xd70a1d[_0x541de3(0x206)][_0x541de3(0x206)][_0x1320f5];
    }
}
async function DisplayGame(_0x3cf33e, _0x7e6d2, _0x501b5d) {
    const _0x8aeed9 = _0x25819d;
    let _0x4ba24a = 0x0
      , _0x3ca1bb = ''
      , _0x3e1582 = ''
      , _0x382dd0 = {}
      , _0x5a2000 = {}
      , _0x5c9e73 = [];
    for (let _0xe63491 = 0x1; _0xe63491 < _0x3cf33e[_0x8aeed9(0x62d)] + 0x1; ++_0xe63491) {
        _0x3cf33e['player_' + _0xe63491 + _0x8aeed9(0x20b)] === 0x0 && (_0x3cf33e[_0x8aeed9(0x423)] === 0x3 ? _0x3ca1bb = _0x3ca1bb + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20style=\x22margin:\x203px\x22>\x0a' + _0x8aeed9(0x40f) + _0x8aeed9(0x586) : _0x3ca1bb = _0x3ca1bb + _0x8aeed9(0x394) + _0x8aeed9(0x2a0) + Number(_0xe63491) + ',\x20' + _0x3cf33e['id_'] + ',\x20' + _0x3cf33e[_0x8aeed9(0x232)] + _0x8aeed9(0x2cf) + _0x8aeed9(0x586));
        _0x3cf33e[_0x8aeed9(0x4f8) + _0xe63491 + _0x8aeed9(0x20b)] === 0x1 && (_0x4ba24a = _0x4ba24a + 0x1,
        _0x3ca1bb = _0x3ca1bb + _0x8aeed9(0x41e) + _0x8aeed9(0x1b9) + _0x3cf33e['id_'] + _0x8aeed9(0x21e) + _0xe63491 + _0x8aeed9(0x22e) + _0x8aeed9(0x5dd) + _0x3cf33e[_0x8aeed9(0x4f8) + _0xe63491 + '_data'][_0x8aeed9(0x29a)] + _0x8aeed9(0x627) + _0x8aeed9(0x586),
        _0x5c9e73['push']([_0x3cf33e['player_' + _0xe63491 + _0x8aeed9(0x3f9)], _0x3cf33e[_0x8aeed9(0x374)], _0xe63491]));
        if (_0x3cf33e[_0x8aeed9(0x4f8) + _0xe63491 + _0x8aeed9(0x20b)] === 0x2) {
            _0x4ba24a = _0x4ba24a + 0x1,
            _0x3ca1bb = _0x3ca1bb + _0x8aeed9(0x394) + _0x8aeed9(0x3a8) + _0x8aeed9(0x5dd) + _0x3cf33e[_0x8aeed9(0x4f8) + _0xe63491 + _0x8aeed9(0x48b)][_0x8aeed9(0x29a)] + '_full.jpg\x22>\x0a' + _0x8aeed9(0x586);
            let _0x167328 = _0x3cf33e['roll']['winner_n'];
            _0x167328 = _0x167328 + 0x1,
            _0x5a2000 = _0x3cf33e[_0x8aeed9(0x4f8) + _0x167328 + _0x8aeed9(0x48b)];
        }
        for (let _0x4f0a1d = 0x0; _0x4f0a1d < _0x3cf33e[_0x8aeed9(0x4f8) + _0xe63491 + '_items'][_0x8aeed9(0x469)]; ++_0x4f0a1d) {
            _0x3cf33e[_0x8aeed9(0x4f8) + _0xe63491 + _0x8aeed9(0x1bb)][_0x4f0a1d][_0x8aeed9(0x17f)]in _0x382dd0 ? _0x382dd0[_0x3cf33e[_0x8aeed9(0x4f8) + _0xe63491 + _0x8aeed9(0x1bb)][_0x4f0a1d][_0x8aeed9(0x17f)]][_0x8aeed9(0x1d1)](_0x3cf33e[_0x8aeed9(0x4f8) + _0xe63491 + _0x8aeed9(0x1bb)][_0x4f0a1d]) : _0x382dd0[_0x3cf33e[_0x8aeed9(0x4f8) + _0xe63491 + _0x8aeed9(0x1bb)][_0x4f0a1d][_0x8aeed9(0x17f)]] = [_0x3cf33e[_0x8aeed9(0x4f8) + _0xe63491 + _0x8aeed9(0x1bb)][_0x4f0a1d]];
        }
    }
    let _0x4d7916 = Object[_0x8aeed9(0x17a)](_0x382dd0);
    _0x4d7916 = _0x4d7916[_0x8aeed9(0x477)](function(_0x3b687d) {
        return parseInt(_0x3b687d, 0xa);
    }),
    _0x4d7916['sort'](function(_0x5f23c1, _0x570e26) {
        return _0x570e26 - _0x5f23c1;
    });
    let _0x1aa272 = 0x0
      , _0x31ab5b = 0x0;
    for (let _0x29ff41 = 0x0; _0x29ff41 < _0x4d7916[_0x8aeed9(0x469)]; ++_0x29ff41) {
        for (let _0x22fa1f = 0x0; _0x22fa1f < _0x382dd0[_0x4d7916[_0x29ff41]]['length']; ++_0x22fa1f) {
            _0x31ab5b = _0x31ab5b + 0x1;
            if (_0x1aa272 === 0x5)
                continue;
            _0x3e1582 = _0x3e1582 + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20data-bs-custom-class=\x22custom-tooltip\x22\x20data-bs-toggle=\x22tooltip\x22\x20data-bs-html=\x22true\x22\x20title=\x22<b>' + _0x382dd0[_0x4d7916[_0x29ff41]][_0x22fa1f][_0x8aeed9(0x290)] + '\x20|\x20$' + +(_0x382dd0[_0x4d7916[_0x29ff41]][_0x22fa1f][_0x8aeed9(0x17f)] / 0x64)[_0x8aeed9(0x3ac)](0x2) + _0x8aeed9(0x1c4) + _0x8aeed9(0x1a7) + _0x382dd0[_0x4d7916[_0x29ff41]][_0x22fa1f][_0x8aeed9(0x374)] + _0x8aeed9(0x2bc) + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a',
            _0x1aa272 = _0x1aa272 + 0x1;
        }
    }
    _0x1aa272 === 0x5 && (_0x31ab5b > 0x5 && (_0x3e1582 = _0x3e1582 + _0x8aeed9(0x5b7) + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20style=\x22max-height:\x2020px;\x20min-height:\x200px;\x20height:\x202vw\x22>\x0a' + '\x0a' + _0x8aeed9(0x1fe) + _0x8aeed9(0x3dc) + _0x8aeed9(0x301) + (_0x31ab5b - 0x5) + _0x8aeed9(0x460) + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a' + _0x8aeed9(0x586)));
    let _0x450478 = ''
      , _0x583934 = _0x8aeed9(0x5f8);
    _0x3cf33e['is_doubledown'] === !![] && (_0x583934 = 'rgba(84,\x20113,\x20185,\x200.3)');
    let _0xbb9a51 = !![];
    document[_0x8aeed9(0x425)]('game_' + _0x3cf33e[_0x8aeed9(0x374)]) === null && (_0xbb9a51 = ![]);
    _0x7e6d2 === !![] && (_0xbb9a51 = ![]);
    if (_0xbb9a51 === !![]) {
        if (_0x4ba24a === _0x3cf33e[_0x8aeed9(0x62d)]) {
            let _0x2a8971 = '';
            _0x3cf33e['status'] === 0x0 && (_0x2a8971 = _0x8aeed9(0x414) + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20Joining' + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>' + _0x8aeed9(0x4c5) + _0x8aeed9(0x57a) + _0x8aeed9(0x3f3)),
            _0x3cf33e[_0x8aeed9(0x423)] === 0x1 && (_0x2a8971 = _0x8aeed9(0x204) + _0x3cf33e[_0x8aeed9(0x374)] + '\x22>' + _0x8aeed9(0x2cc) + _0x8aeed9(0x3f3) + _0x8aeed9(0x492) + _0x3cf33e['id_'] + '\x22>' + _0x8aeed9(0x2cc) + _0x8aeed9(0x3f3)),
            _0x3cf33e[_0x8aeed9(0x423)] === 0x2 && (_0x2a8971 = _0x8aeed9(0x414) + _0x8aeed9(0x3db) + _0x8aeed9(0x3f3) + '<div\x20class=\x22btn\x20hover_w2\x20big_nav\x22\x20style=\x22min-width:\x20100px;\x20font-size:\x2015px;\x20color:\x20white;\x20font-weight:\x20bold\x22>' + _0x8aeed9(0x3db) + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>'),
            _0x450478 = _0x8aeed9(0x348) + _0x583934 + _0x8aeed9(0x563) + _0x8aeed9(0x387) + _0x8aeed9(0x451) + _0x3ca1bb + '\x0a' + _0x8aeed9(0x354) + _0x8aeed9(0x216) + '\x0a' + _0x8aeed9(0x354) + _0x8aeed9(0x41d) + _0x3e1582 + _0x8aeed9(0x354) + _0x8aeed9(0x294) + _0x8aeed9(0x4b5) + _0x8aeed9(0x5b4) + (_0x3cf33e[_0x8aeed9(0x232)] / 0x64)[_0x8aeed9(0x3ac)](0x2) + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a' + _0x8aeed9(0x375) + '\x0a' + _0x8aeed9(0x270) + _0x8aeed9(0x4ad) + _0x3cf33e[_0x8aeed9(0x374)] + _0x8aeed9(0x247) + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20View\x0a' + _0x8aeed9(0x270) + _0x8aeed9(0x4c2) + _0x3cf33e[_0x8aeed9(0x374)] + _0x8aeed9(0x247) + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20View\x0a' + _0x8aeed9(0x270) + _0x8aeed9(0x4a8) + '\x0a' + _0x8aeed9(0x270) + _0x2a8971 + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a' + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a' + _0x8aeed9(0x43c);
        } else {
            let _0x4a37f0 = '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22btn\x20hover_w2\x20small_nav\x22\x20style=\x22border:\x201px\x20solid\x20#5471b9;\x20background-color:\x20rgba(84,\x20113,\x20185,\x200.7);\x20width:\x2080px;\x20font-size:\x2015px;\x20font-weight:\x20bold\x22\x20onclick=\x22InventoryPos(\x27next\x27,\x20' + _0x3cf33e[_0x8aeed9(0x374)] + ',\x20' + _0x3cf33e[_0x8aeed9(0x232)] + _0x8aeed9(0x247) + _0x8aeed9(0x255) + _0x8aeed9(0x270) + _0x8aeed9(0x1ef) + _0x3cf33e[_0x8aeed9(0x374)] + ',\x20' + _0x3cf33e[_0x8aeed9(0x232)] + _0x8aeed9(0x247) + _0x8aeed9(0x255) + _0x8aeed9(0x270);
            _0x3cf33e[_0x8aeed9(0x423)] === 0x3 && (_0x4a37f0 = _0x8aeed9(0x414) + _0x8aeed9(0x3db) + _0x8aeed9(0x3f3) + _0x8aeed9(0x4c5) + _0x8aeed9(0x3db) + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>'),
            _0x450478 = _0x8aeed9(0x348) + _0x583934 + _0x8aeed9(0x563) + _0x8aeed9(0x4f1) + _0x8aeed9(0x451) + _0x3ca1bb + '\x0a' + _0x8aeed9(0x354) + _0x8aeed9(0x216) + '\x0a' + _0x8aeed9(0x354) + _0x8aeed9(0x5a9) + _0x3e1582 + _0x8aeed9(0x354) + _0x8aeed9(0x294) + _0x8aeed9(0x1a6) + _0x8aeed9(0x5b4) + (_0x3cf33e[_0x8aeed9(0x232)] / 0x64)[_0x8aeed9(0x3ac)](0x2) + _0x8aeed9(0x270) + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20style=\x22padding:\x204px\x22>\x0a' + '\x0a' + _0x8aeed9(0x270) + _0x8aeed9(0x4ad) + _0x3cf33e['id_'] + _0x8aeed9(0x247) + _0x8aeed9(0x2ac) + _0x8aeed9(0x270) + _0x8aeed9(0x4c2) + _0x3cf33e['id_'] + _0x8aeed9(0x247) + _0x8aeed9(0x2ac) + _0x8aeed9(0x270) + _0x8aeed9(0x4a8) + '\x0a' + _0x8aeed9(0x270) + _0x4a37f0 + _0x8aeed9(0x354) + _0x8aeed9(0x2d6) + _0x8aeed9(0x43c);
        }
    } else {
        if (_0x4ba24a === _0x3cf33e['entries']) {
            let _0x54b42d = '';
            _0x3cf33e[_0x8aeed9(0x423)] === 0x0 && (_0x54b42d = '<div\x20class=\x22btn\x20hover_w2\x20small_nav\x22\x20style=\x22min-width:\x20100px;\x20font-size:\x2015px;\x20color:\x20white;\x20font-weight:\x20bold\x22>' + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20Joining' + _0x8aeed9(0x3f3) + _0x8aeed9(0x4c5) + _0x8aeed9(0x57a) + _0x8aeed9(0x3f3)),
            _0x3cf33e[_0x8aeed9(0x423)] === 0x1 && (_0x54b42d = _0x8aeed9(0x204) + _0x3cf33e[_0x8aeed9(0x374)] + '\x22>' + _0x8aeed9(0x2cc) + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>' + '<div\x20class=\x22btn\x20hover_w2\x20big_nav\x22\x20style=\x22min-width:\x20100px;\x20font-size:\x2015px;\x20color:\x20white;\x20font-weight:\x20bold\x22\x20id=\x22roll_countdown_' + _0x3cf33e[_0x8aeed9(0x374)] + '\x22>' + _0x8aeed9(0x2cc) + _0x8aeed9(0x3f3)),
            _0x3cf33e[_0x8aeed9(0x423)] === 0x2 && (_0x54b42d = _0x8aeed9(0x4b1) + '<div\x20style=\x22margin:\x203px;\x20position:\x20absolute\x22>\x0a' + _0x8aeed9(0x3a8) + _0x8aeed9(0x5dd) + _0x5a2000[_0x8aeed9(0x29a)] + '_full.jpg\x22>\x0a' + _0x8aeed9(0x621) + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div></div>' + '<div\x20class=\x22medium_nav\x22><div\x20class=\x22hover_w2\x22\x20style=\x22min-width:\x20100px;\x20min-height:\x2070px;\x20font-size:\x2015px;\x20color:\x20white;\x20font-weight:\x20bold;\x20justify-content:\x20center;\x20justify-items:\x20center;\x20display:\x20flex\x22>' + _0x8aeed9(0x567) + _0x8aeed9(0x3a8) + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<img\x20style=\x22max-height:\x2065px;\x20min-height:\x2045px;\x20height:\x2010vw;\x20border-radius:\x2050%\x22\x20src=\x22https://avatars.steamstatic.com/' + _0x5a2000[_0x8aeed9(0x29a)] + '_full.jpg\x22>\x0a' + _0x8aeed9(0x621) + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div></div>'),
            _0x450478 = _0x8aeed9(0x191) + _0x3cf33e['id_'] + _0x8aeed9(0x27a) + _0x8aeed9(0x329) + _0x583934 + _0x8aeed9(0x563) + _0x8aeed9(0x387) + _0x8aeed9(0x451) + _0x3ca1bb + '\x0a' + _0x8aeed9(0x354) + _0x8aeed9(0x216) + '\x0a' + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a' + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20style=\x22display:\x20flex;\x20padding-top:\x2010px;\x20padding-bottom:\x2010px;\x20justify-content:\x20center\x22\x20class=\x22\x20width_50_100\x22>\x0a' + _0x3e1582 + _0x8aeed9(0x354) + _0x8aeed9(0x187) + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20style=\x22padding:\x203px;\x20color:\x20white;\x20margin-top:\x206px;\x20font-size:\x2018px;\x20font-weight:\x20bold\x22>\x0a' + _0x8aeed9(0x5b4) + (_0x3cf33e[_0x8aeed9(0x232)] / 0x64)[_0x8aeed9(0x3ac)](0x2) + _0x8aeed9(0x270) + _0x8aeed9(0x375) + '\x0a' + _0x8aeed9(0x270) + _0x8aeed9(0x4ad) + _0x3cf33e[_0x8aeed9(0x374)] + _0x8aeed9(0x247) + _0x8aeed9(0x2ac) + _0x8aeed9(0x270) + _0x8aeed9(0x4c2) + _0x3cf33e[_0x8aeed9(0x374)] + _0x8aeed9(0x247) + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20View\x0a' + _0x8aeed9(0x270) + _0x8aeed9(0x4a8) + '\x0a' + _0x8aeed9(0x270) + _0x54b42d + _0x8aeed9(0x354) + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a' + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div></div>\x0a' + _0x8aeed9(0x1aa);
        } else {
            let _0xaffbdc = _0x8aeed9(0x1f7) + _0x3cf33e[_0x8aeed9(0x374)] + ',\x20' + _0x3cf33e[_0x8aeed9(0x232)] + _0x8aeed9(0x247) + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20Join\x0a' + _0x8aeed9(0x270) + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22btn\x20hover_w2\x20big_nav\x22\x20style=\x22border:\x201px\x20solid\x20#5471b9;\x20background-color:\x20rgba(84,\x20113,\x20185,\x200.7);\x20width:\x20100px;\x20font-size:\x2016px;\x20font-weight:\x20bold;\x20padding:\x207px\x22\x20onclick=\x22InventoryPos(\x27next\x27,\x20' + _0x3cf33e[_0x8aeed9(0x374)] + ',\x20' + _0x3cf33e['total'] + ')\x22>\x0a' + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20Join\x0a' + _0x8aeed9(0x270);
            _0x3cf33e[_0x8aeed9(0x423)] === 0x3 && (_0xaffbdc = '<div\x20class=\x22btn\x20hover_w2\x20small_nav\x22\x20style=\x22min-width:\x20100px;\x20font-size:\x2015px;\x20color:\x20white;\x20font-weight:\x20bold\x22>' + _0x8aeed9(0x3db) + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>' + '<div\x20class=\x22btn\x20hover_w2\x20big_nav\x22\x20style=\x22min-width:\x20100px;\x20font-size:\x2015px;\x20color:\x20white;\x20font-weight:\x20bold\x22>' + _0x8aeed9(0x3db) + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>'),
            _0x450478 = '<div\x20style=\x22padding-top:\x2010px;\x20opacity:\x200\x22\x20id=\x22game_' + _0x3cf33e[_0x8aeed9(0x374)] + _0x8aeed9(0x27a) + _0x8aeed9(0x329) + _0x583934 + _0x8aeed9(0x563) + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22flex_or_block2\x22\x20style=\x22align-items:\x20center;justify-content:\x20center;\x20height:\x20100%;\x20min-height:\x2090px;\x20padding:\x2010px\x2010px\x22>\x0a' + _0x8aeed9(0x451) + _0x3ca1bb + '\x0a' + _0x8aeed9(0x354) + _0x8aeed9(0x216) + '\x0a' + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a' + _0x8aeed9(0x5a9) + _0x3e1582 + _0x8aeed9(0x354) + _0x8aeed9(0x294) + _0x8aeed9(0x1a6) + _0x8aeed9(0x5b4) + (_0x3cf33e[_0x8aeed9(0x232)] / 0x64)[_0x8aeed9(0x3ac)](0x2) + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a' + _0x8aeed9(0x375) + '\x0a' + _0x8aeed9(0x270) + _0x8aeed9(0x4ad) + _0x3cf33e['id_'] + _0x8aeed9(0x247) + _0x8aeed9(0x2ac) + _0x8aeed9(0x270) + _0x8aeed9(0x4c2) + _0x3cf33e[_0x8aeed9(0x374)] + _0x8aeed9(0x247) + _0x8aeed9(0x2ac) + _0x8aeed9(0x270) + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20style=\x22padding:\x203px\x22>\x0a' + '\x0a' + _0x8aeed9(0x270) + _0xaffbdc + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a' + _0x8aeed9(0x2d6) + _0x8aeed9(0x43c) + _0x8aeed9(0x1aa);
        }
    }
    let _0x511526 = '';
    for (let _0x1aa6e1 = 0x1; _0x1aa6e1 < _0x3cf33e[_0x8aeed9(0x62d)] + 0x1; ++_0x1aa6e1) {
        _0x3cf33e[_0x8aeed9(0x4f8) + _0x1aa6e1 + _0x8aeed9(0x20b)] === 0x0 && (_0x511526 = _0x511526 + '<div\x20style=\x22margin:\x203px;\x20justify-content:\x20center;\x20display:\x20flex\x22\x20id=\x22position_select' + Number(_0x1aa6e1) + '\x22\x20onclick=\x22PositionSelect(' + Number(_0x1aa6e1) + _0x8aeed9(0x180) + '<div\x20class=\x22hover_green\x22\x20style=\x22height:\x2085px;\x20width:\x2085px;\x20border-radius:\x2050%;\x20border:\x202px\x20solid\x20rgba(84,\x20113,\x20185,\x200.7);\x20cursor:\x20pointer\x22></div>' + '</div>'),
        _0x3cf33e['player_' + _0x1aa6e1 + _0x8aeed9(0x20b)] === 0x1 && (_0x511526 = _0x511526 + _0x8aeed9(0x269) + Number(_0x1aa6e1) + _0x8aeed9(0x27a) + _0x8aeed9(0x538) + _0x3cf33e[_0x8aeed9(0x374)] + _0x8aeed9(0x21e) + _0x1aa6e1 + _0x8aeed9(0x5ec) + _0x8aeed9(0x267) + _0x3cf33e[_0x8aeed9(0x4f8) + _0x1aa6e1 + _0x8aeed9(0x48b)]['avatar'] + _0x8aeed9(0x627) + _0x8aeed9(0x46d)),
        _0x3cf33e[_0x8aeed9(0x4f8) + _0x1aa6e1 + _0x8aeed9(0x20b)] === 0x2 && (_0x511526 = _0x511526 + _0x8aeed9(0x269) + Number(_0x1aa6e1) + _0x8aeed9(0x27a) + _0x8aeed9(0x476) + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<img\x20style=\x22height:\x2085px;\x20border-radius:\x2050%\x22\x20src=\x22https://avatars.steamstatic.com/' + _0x3cf33e[_0x8aeed9(0x4f8) + _0x1aa6e1 + _0x8aeed9(0x48b)][_0x8aeed9(0x29a)] + _0x8aeed9(0x627) + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>');
    }
    game_in_view_inventory === _0x3cf33e[_0x8aeed9(0x374)] && (document['getElementById'](_0x8aeed9(0x418))[_0x8aeed9(0x455)] = _0x511526);
    if (_0xbb9a51 === !![])
        document[_0x8aeed9(0x425)](_0x8aeed9(0x443) + _0x3cf33e['id_'])[_0x8aeed9(0x455)] = _0x450478;
    else {
        if (_0x3cf33e[_0x8aeed9(0x423)] === 0x2) {
            RecentBattles(!![], _0x501b5d, _0x3cf33e[_0x8aeed9(0x374)]);
            if (_0x7e6d2 === !![]) {
                await new Promise(_0x17fb42 => setTimeout(_0x17fb42, 0x96));
                try {
                    document['getElementById'](_0x8aeed9(0x443) + _0x3cf33e[_0x8aeed9(0x374)])['remove']();
                } catch {}
                document[_0x8aeed9(0x425)](_0x8aeed9(0x3d2))['innerHTML'] = document[_0x8aeed9(0x425)]('battles_exp')[_0x8aeed9(0x455)] + _0x450478,
                unfade(_0x3cf33e[_0x8aeed9(0x374)]);
            } else
                document[_0x8aeed9(0x425)](_0x8aeed9(0x3d2))[_0x8aeed9(0x455)] = document[_0x8aeed9(0x425)]('battles_exp')[_0x8aeed9(0x455)] + _0x450478,
                unfade(_0x3cf33e[_0x8aeed9(0x374)]);
        } else
            document[_0x8aeed9(0x425)](_0x8aeed9(0x20d))['innerHTML'] = document['getElementById'](_0x8aeed9(0x20d))[_0x8aeed9(0x455)] + _0x450478,
            unfade(_0x3cf33e[_0x8aeed9(0x374)]);
    }
    active_games[_0x3cf33e[_0x8aeed9(0x374)]] = _0x3cf33e;
    for (let _0x15b07d = 0x0; _0x15b07d < _0x5c9e73['length']; ++_0x15b07d) {
        RGames(_0x5c9e73[_0x15b07d][0x0], _0x5c9e73[_0x15b07d][0x1], _0x5c9e73[_0x15b07d][0x2]);
    }
    EnableToolTips(_0x8aeed9(0x20d)),
    EnableToolTips(_0x8aeed9(0x3d2));
}
async function EnableToolTips(_0x4f4723) {
    const _0x2138a3 = _0x25819d;
    let _0x72940f = document['getElementById'](_0x4f4723)[_0x2138a3(0x221)](_0x2138a3(0x336));
    _0x4f4723 === _0x2138a3(0x38d) && (_0x72940f = document[_0x2138a3(0x35b)][_0x2138a3(0x221)](_0x2138a3(0x336)));
    for (let _0x526f34 = 0x0; _0x526f34 < _0x72940f['length']; ++_0x526f34) {
        _0x72940f[_0x526f34][_0x2138a3(0x236)]();
    }
    var _0x15233f = [][_0x2138a3(0x61f)][_0x2138a3(0x612)](document[_0x2138a3(0x425)](_0x4f4723)[_0x2138a3(0x36c)](_0x2138a3(0x18d)))
      , _0x453864 = _0x15233f[_0x2138a3(0x477)](function(_0x5628b3) {
        const _0x1764cc = _0x2138a3;
        if (_0x4f4723 === 'jackpot_wheel_images')
            return new bootstrap[(_0x1764cc(0x426))](_0x5628b3,{
                'placement': _0x1764cc(0x5bd),
                'fallbackPlacements': [_0x1764cc(0x5bd), 'bottom', _0x1764cc(0x5a8), 'right'],
                'selector': ![]
            });
        if (_0x4f4723 === _0x1764cc(0x552))
            return new bootstrap[(_0x1764cc(0x426))](_0x5628b3,{
                'placement': 'top',
                'fallbackPlacements': ['top', _0x1764cc(0x4e1), _0x1764cc(0x5a8), _0x1764cc(0x3e5)],
                'selector': ![]
            });
        if (_0x4f4723 === _0x1764cc(0x528))
            return new bootstrap['Tooltip'](_0x5628b3,{
                'placement': _0x1764cc(0x5bd),
                'fallbackPlacements': [_0x1764cc(0x5bd), _0x1764cc(0x4e1), _0x1764cc(0x5a8), _0x1764cc(0x3e5)],
                'selector': ![]
            });
        return new bootstrap[(_0x1764cc(0x426))](_0x5628b3,{
            'container': _0x5628b3,
            'placement': _0x1764cc(0x5bd),
            'fallbackPlacements': [_0x1764cc(0x5bd), 'right', _0x1764cc(0x5a8), _0x1764cc(0x4e1)],
            'selector': ![]
        });
    });
}
async function DisplayChatW(_0x5ba708) {
    const _0x559baf = _0x25819d;
    let _0x965c74 = document['getElementById'](_0x559baf(0x4b6))[_0x559baf(0x455)];
    if (_0x5ba708[_0x559baf(0x4fc)] === _0x559baf(0x2c1)) {
        if (_0x5ba708[_0x559baf(0x62a)] === _0x559baf(0x534))
            return await DisplayChat();
        _0x965c74 = _0x965c74 + _0x559baf(0x4d4) + _0x559baf(0x2dd) + _0x559baf(0x5c2) + _0x559baf(0x225) + _0x559baf(0x1fe) + '\x0a' + _0x559baf(0x279) + _0x559baf(0x237) + _0x559baf(0x373) + _0x559baf(0x59e) + '\x0a' + _0x559baf(0x47d) + '\x20\x20/*\x20This\x20is\x20the\x20dangerous\x20one\x20in\x20WebKit,\x20as\x20it\x20breaks\x20things\x20wherever\x20*/\x0a' + _0x559baf(0x557) + _0x559baf(0x462) + '\x20\x20word-break:\x20break-word\x22>\x0a' + _0x559baf(0x40b) + _0x5ba708[_0x559baf(0x62a)] + '\x0a' + _0x559baf(0x1ce) + _0x559baf(0x270) + _0x559baf(0x46d);
    } else
        _0x5ba708[_0x559baf(0x5c9)] === !![] ? _0x965c74 = _0x965c74 + _0x559baf(0x4d4) + _0x559baf(0x2dd) + _0x559baf(0x4cd) + _0x559baf(0x560) + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a' + _0x559baf(0x408) + (_0x5ba708[_0x559baf(0x199)] / 0x64)['toFixed'](0x2) + _0x559baf(0x1c4) + _0x559baf(0x584) + _0x5ba708[_0x559baf(0x4fc)] + '\x22\x20target=\x22_blank\x22><img\x20src=\x22https://avatars.steamstatic.com/' + _0x5ba708[_0x559baf(0x29a)] + _0x559baf(0x272) + _0x559baf(0x1fe) + '\x0a' + _0x559baf(0x279) + _0x559baf(0x584) + _0x5ba708[_0x559baf(0x4fc)] + _0x559baf(0x26f) + _0x5ba708[_0x559baf(0x39a)] + '</a>:' + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<a\x20style=\x22font-size:\x2015px;\x20font-weight:\x20unset;\x20color:\x20white;\x20overflow-wrap:\x20break-word;\x0a' + _0x559baf(0x59e) + '\x0a' + _0x559baf(0x47d) + _0x559baf(0x465) + _0x559baf(0x557) + _0x559baf(0x462) + _0x559baf(0x266) + _0x559baf(0x40b) + _0x5ba708[_0x559baf(0x62a)] + '\x0a' + _0x559baf(0x1ce) + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a' + _0x559baf(0x46d) : _0x965c74 = _0x965c74 + _0x559baf(0x4d4) + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20style=\x22width:\x20100%;\x20display:\x20flex\x22>\x0a' + _0x559baf(0x32d) + ranks_d2[_0x5ba708[_0x559baf(0x396)]] + _0x559baf(0x293) + _0x559baf(0x29c) + ranks_d[_0x5ba708['level']] + _0x559baf(0x390) + _0x559baf(0x1fe) + _0x559baf(0x408) + (_0x5ba708[_0x559baf(0x199)] / 0x64)[_0x559baf(0x3ac)](0x2) + _0x559baf(0x1c4) + _0x559baf(0x584) + _0x5ba708[_0x559baf(0x4fc)] + _0x559baf(0x50a) + _0x5ba708[_0x559baf(0x29a)] + _0x559baf(0x4a9) + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a' + '\x0a' + _0x559baf(0x279) + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<a\x20href=\x22https://steamcommunity.com/profiles/' + _0x5ba708[_0x559baf(0x4fc)] + '\x22\x20target=\x22_blank\x22\x20style=\x22color:\x20white;\x20text-decoration:\x20none;\x20font-weight:\x20bold\x22>' + _0x5ba708[_0x559baf(0x39a)] + _0x559baf(0x17c) + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<a\x20style=\x22font-size:\x2015px;\x20font-weight:\x20unset;\x20color:\x20white;\x20overflow-wrap:\x20break-word;\x0a' + '\x20\x20word-wrap:\x20break-word;\x0a' + '\x0a' + _0x559baf(0x47d) + _0x559baf(0x465) + _0x559baf(0x557) + '\x20\x20/*\x20Instead\x20use\x20this\x20non-standard\x20one:\x20*/\x0a' + _0x559baf(0x266) + _0x559baf(0x40b) + _0x5ba708[_0x559baf(0x62a)] + '\x0a' + _0x559baf(0x1ce) + _0x559baf(0x270) + _0x559baf(0x46d);
    document[_0x559baf(0x425)](_0x559baf(0x4b6))[_0x559baf(0x455)] = _0x965c74,
    await new Promise(_0x13aa6d => setTimeout(_0x13aa6d, 0xa));
    var _0x4e1c23 = document[_0x559baf(0x425)](_0x559baf(0x4b6));
    _0x4e1c23[_0x559baf(0x600)] = _0x4e1c23[_0x559baf(0x2f8)],
    EnableToolTips(_0x559baf(0x4b6));
}
async function DisplayChat() {
    const _0x5c1f85 = _0x25819d;
    let _0xdbbada = await fetch(_0x5c1f85(0x5be))
      , _0xe4a264 = await _0xdbbada[_0x5c1f85(0x2ee)]()
      , _0x136ac9 = _0xe4a264['data']
      , _0x535cda = '';
    for (let _0x55b27c = 0x0; _0x55b27c < _0x136ac9[_0x5c1f85(0x469)]; _0x55b27c++) {
        if (_0x136ac9[_0x55b27c][_0x5c1f85(0x4fc)] === _0x5c1f85(0x2c1)) {
            if (_0x136ac9[_0x55b27c]['message'] === _0x5c1f85(0x534)) {
                _0x535cda = '';
                continue;
            }
            _0x535cda = _0x535cda + _0x5c1f85(0x4d4) + _0x5c1f85(0x2dd) + _0x5c1f85(0x5c2) + _0x5c1f85(0x225) + _0x5c1f85(0x1fe) + '\x0a' + _0x5c1f85(0x279) + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<a\x20style=\x22color:\x20red;\x20text-decoration:\x20none;\x20font-weight:\x20bold;\x20cursor:\x20pointer\x22\x20data-bs-custom-class=\x22custom-tooltip\x22\x20data-bs-toggle=\x22tooltip\x22\x20data-bs-html=\x22true\x22\x20title=\x22<b>Admin</b>\x22>Admin</a>:' + _0x5c1f85(0x373) + '\x20\x20word-wrap:\x20break-word;\x0a' + '\x0a' + _0x5c1f85(0x47d) + _0x5c1f85(0x465) + _0x5c1f85(0x557) + '\x20\x20/*\x20Instead\x20use\x20this\x20non-standard\x20one:\x20*/\x0a' + '\x20\x20word-break:\x20break-word\x22>\x0a' + _0x5c1f85(0x40b) + _0x136ac9[_0x55b27c][_0x5c1f85(0x62a)] + '\x0a' + _0x5c1f85(0x1ce) + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a' + _0x5c1f85(0x46d);
        } else
            _0x136ac9[_0x55b27c][_0x5c1f85(0x5c9)] === !![] ? _0x535cda = _0x535cda + _0x5c1f85(0x4d4) + _0x5c1f85(0x2dd) + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20style=\x22cursor:\x20pointer\x22\x20onclick=\x22$crisp.push([\x27do\x27,\x20\x27chat:show\x27]);$crisp.push([\x27do\x27,\x20\x27chat:open\x27]);\x22\x20data-bs-custom-class=\x22custom-tooltip\x22\x20data-bs-toggle=\x22tooltip\x22\x20data-bs-html=\x22true\x22\x20title=\x22<b>Moderator</b>\x22>\x0a' + _0x5c1f85(0x560) + _0x5c1f85(0x1fe) + _0x5c1f85(0x408) + (_0x136ac9[_0x55b27c][_0x5c1f85(0x199)] / 0x64)[_0x5c1f85(0x3ac)](0x2) + _0x5c1f85(0x1c4) + _0x5c1f85(0x584) + _0x136ac9[_0x55b27c]['owner'] + _0x5c1f85(0x50a) + _0x136ac9[_0x55b27c]['avatar'] + _0x5c1f85(0x272) + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a' + '\x0a' + _0x5c1f85(0x279) + _0x5c1f85(0x584) + _0x136ac9[_0x55b27c][_0x5c1f85(0x4fc)] + '\x22\x20target=\x22_blank\x22\x20style=\x22color:\x20#1e7c30;\x20text-decoration:\x20none;\x20font-weight:\x20bold\x22>' + _0x136ac9[_0x55b27c][_0x5c1f85(0x39a)] + _0x5c1f85(0x17c) + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<a\x20style=\x22font-size:\x2015px;\x20font-weight:\x20unset;\x20color:\x20white;\x20overflow-wrap:\x20break-word;\x0a' + '\x20\x20word-wrap:\x20break-word;\x0a' + '\x0a' + _0x5c1f85(0x47d) + _0x5c1f85(0x465) + '\x20\x20word-break:\x20break-all;\x0a' + _0x5c1f85(0x462) + _0x5c1f85(0x266) + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20' + _0x136ac9[_0x55b27c]['message'] + '\x0a' + _0x5c1f85(0x1ce) + _0x5c1f85(0x270) + _0x5c1f85(0x46d) : _0x535cda = _0x535cda + '<div\x20style=\x22padding:\x203px\x2010px\x22>\x0a' + _0x5c1f85(0x2dd) + _0x5c1f85(0x32d) + ranks_d2[_0x136ac9[_0x55b27c][_0x5c1f85(0x396)]] + _0x5c1f85(0x293) + _0x5c1f85(0x29c) + ranks_d[_0x136ac9[_0x55b27c][_0x5c1f85(0x396)]] + _0x5c1f85(0x390) + _0x5c1f85(0x1fe) + _0x5c1f85(0x408) + (_0x136ac9[_0x55b27c][_0x5c1f85(0x199)] / 0x64)[_0x5c1f85(0x3ac)](0x2) + _0x5c1f85(0x1c4) + _0x5c1f85(0x584) + _0x136ac9[_0x55b27c][_0x5c1f85(0x4fc)] + _0x5c1f85(0x50a) + _0x136ac9[_0x55b27c]['avatar'] + '_full.jpg\x22\x20style=\x22height:\x2030px;\x20border:\x202px\x20solid\x20#5471B9FF\x22></a>' + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a' + '\x0a' + _0x5c1f85(0x279) + _0x5c1f85(0x584) + _0x136ac9[_0x55b27c]['owner'] + _0x5c1f85(0x434) + _0x136ac9[_0x55b27c][_0x5c1f85(0x39a)] + _0x5c1f85(0x17c) + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<a\x20style=\x22font-size:\x2015px;\x20font-weight:\x20unset;\x20color:\x20white;\x20overflow-wrap:\x20break-word;\x0a' + '\x20\x20word-wrap:\x20break-word;\x0a' + '\x0a' + _0x5c1f85(0x47d) + _0x5c1f85(0x465) + '\x20\x20word-break:\x20break-all;\x0a' + _0x5c1f85(0x462) + '\x20\x20word-break:\x20break-word\x22>\x0a' + _0x5c1f85(0x40b) + _0x136ac9[_0x55b27c][_0x5c1f85(0x62a)] + '\x0a' + _0x5c1f85(0x1ce) + _0x5c1f85(0x270) + _0x5c1f85(0x46d);
    }
    document[_0x5c1f85(0x425)]('chat')['innerHTML'] = _0x535cda,
    await new Promise(_0x4f8c48 => setTimeout(_0x4f8c48, 0xa));
    var _0x28629e = document['getElementById'](_0x5c1f85(0x4b6));
    _0x28629e[_0x5c1f85(0x600)] = _0x28629e['scrollHeight'],
    EnableToolTips(_0x5c1f85(0x4b6));
}
async function SendChatMessage() {
    const _0x4857ca = _0x25819d;
    let _0x44dcbc = document['getElementById']('chat_ox')
      , _0x2fe7a8 = _0x44dcbc[_0x4857ca(0x452)];
    _0x44dcbc[_0x4857ca(0x452)] = '';
    if (_0x2fe7a8 === '')
        return null;
    let _0x492264 = await fetch('/api/message', {
        'headers': {
            'Accept': _0x4857ca(0x55e),
            'Content-Type': _0x4857ca(0x55e)
        },
        'method': _0x4857ca(0x24e),
        'body': JSON[_0x4857ca(0x182)]({
            'message': _0x2fe7a8
        })
    })
      , _0x47cff1 = await _0x492264[_0x4857ca(0x2ee)]();
    _0x47cff1[_0x4857ca(0x484)] === ![] && Notification(_0x47cff1[_0x4857ca(0x206)], _0x4857ca(0x2be));
}
function sendMessage(_0x7e90b6) {
    const _0x158348 = _0x25819d;
    ws[_0x158348(0x349)](JSON[_0x158348(0x182)](_0x7e90b6));
}
async function Link2(_0x4bc7ad) {
    const _0x4962b1 = _0x25819d;
    window[_0x4962b1(0x568)][_0x4962b1(0x3e3)] = _0x4bc7ad;
}
async function Link(_0x540eba) {
    const _0x273ba3 = _0x25819d;
    _0x540eba === 'jackpot' && (window[_0x273ba3(0x568)] = '/'),
    _0x540eba === _0x273ba3(0x1fd) && (window[_0x273ba3(0x568)] = _0x273ba3(0x421)),
    _0x540eba === _0x273ba3(0x1f4) && (window[_0x273ba3(0x568)] = _0x273ba3(0x559)),
    _0x540eba === _0x273ba3(0x1f8) && (window[_0x273ba3(0x568)] = '/upgrade');
}
async function unfade(_0x513587) {
    const _0x4243bd = _0x25819d;
    let _0x21c3e3 = !![]
      , _0x3abd6e = 0x0;
    while (_0x21c3e3 === !![]) {
        if (_0x3abd6e >= 0x1)
            return null;
        document[_0x4243bd(0x425)](_0x4243bd(0x443) + _0x513587)['style']['opacity'] = _0x3abd6e[_0x4243bd(0x41c)](),
        _0x3abd6e = _0x3abd6e + 0.11,
        await new Promise(_0x110c04 => setTimeout(_0x110c04, 0x19));
    }
}
function fade(_0x5f48cf) {
    var _0x55da19 = 0x1;
    if (_0x5f48cf === null)
        return null;
    var _0x159799 = setInterval(function() {
        const _0x349a39 = _0x3353;
        _0x55da19 <= 0.1 && (clearInterval(_0x159799),
        _0x5f48cf[_0x349a39(0x236)]()),
        _0x5f48cf[_0x349a39(0x379)]['opacity'] = _0x55da19,
        _0x5f48cf['style'][_0x349a39(0x440)] = _0x349a39(0x432) + _0x55da19 * 0x64 + ')',
        _0x55da19 -= _0x55da19 * 0.1;
    }, 0xa);
}
function fade2(_0x395e49) {
    var _0x36350c = 0x1
      , _0x4fc3be = setInterval(function() {
        const _0x318717 = _0x3353;
        _0x36350c <= 0.1 && (clearInterval(_0x4fc3be),
        _0x395e49[_0x318717(0x236)]()),
        _0x395e49[_0x318717(0x379)]['opacity'] = _0x36350c,
        _0x395e49[_0x318717(0x379)]['filter'] = 'alpha(opacity=' + _0x36350c * 0x64 + ')',
        _0x36350c -= _0x36350c * 0.1;
    }, 0xa);
}
async function BattleReplay(_0x3bc8f0) {
    const _0x2b7a9f = _0x25819d;
    let _0x591fb2 = document['getElementById'](_0x2b7a9f(0x35e))[_0x2b7a9f(0x455)];
    document['getElementById'](_0x2b7a9f(0x35e))['innerHTML'] = _0x591fb2;
}
async function JackpotTimerS(_0x320043, _0x1cdae8, _0x568f0b, _0x117a9b) {
    const _0x1bb571 = _0x25819d;
    if (_0x117a9b < 0x0)
        return JackpotTimerS(0x3c, 0x3c),
        null;
    let _0x1e3989 = 304.5 / _0x568f0b
      , _0x25859f = 304.5 - _0x1e3989 * _0x117a9b
      , _0x5ecb19 = document[_0x1bb571(0x221)]('game_' + _0x320043 + '_user_' + _0x1cdae8);
    for (let _0x227188 = 0x0; _0x227188 < _0x5ecb19['length']; ++_0x227188) {
        _0x5ecb19[_0x227188][_0x1bb571(0x379)][_0x1bb571(0x622)] = '-' + _0x25859f;
    }
    await new Promise(_0x29c6af => setTimeout(_0x29c6af, 0x3e8));
}
async function JackpotTimerR(_0x49643a, _0x44dc40) {
    const _0x16c1ca = _0x25819d;
    let _0x20171a = 304.5 / _0x49643a
      , _0xe3c750 = 304.5 - _0x20171a * _0x44dc40
      , _0xe94209 = document[_0x16c1ca(0x221)](_0x16c1ca(0x5a0));
    for (let _0x451e82 = 0x0; _0x451e82 < _0xe94209[_0x16c1ca(0x469)]; ++_0x451e82) {
        _0xe94209[_0x451e82][_0x16c1ca(0x379)][_0x16c1ca(0x622)] = '-' + _0xe3c750;
    }
}
async function JackpotTimerG(_0x116ad1, _0x4d0dc4, _0x4e5892, _0x948259) {
    const _0x4eaed9 = _0x25819d;
    let _0x1a73fc = 304.5 / _0x116ad1
      , _0x1449b9 = 304.5 - _0x1a73fc * _0x4d0dc4
      , _0x189dbe = document[_0x4eaed9(0x221)](_0x4eaed9(0x443) + _0x4e5892 + _0x4eaed9(0x21e) + _0x948259);
    if (_0x189dbe[_0x4eaed9(0x469)] === 0x0)
        return null;
    for (let _0x552be9 = 0x0; _0x552be9 < _0x189dbe[_0x4eaed9(0x469)]; ++_0x552be9) {
        _0x189dbe[_0x552be9]['style'][_0x4eaed9(0x622)] = '-' + _0x1449b9;
    }
}
async function R(_0x307f87) {
    const _0x38d802 = _0x25819d;
    let _0x4edcc6 = !![];
    while (_0x4edcc6 === !![]) {
        var _0x27e0bb = new Date()
          , _0x1a85d6 = Date[_0x38d802(0x4e9)](_0x27e0bb[_0x38d802(0x1ea)](), _0x27e0bb[_0x38d802(0x433)](), _0x27e0bb['getUTCDate'](), _0x27e0bb[_0x38d802(0x355)](), _0x27e0bb['getUTCMinutes'](), _0x27e0bb[_0x38d802(0x2a4)](), _0x27e0bb[_0x38d802(0x2c6)]());
        let _0x5acbec = Math[_0x38d802(0x263)]((0x79 - ((_0x1a85d6 - time_offset) / 0x3e8 - _0x307f87)) * 0xa);
        if (_0x5acbec < 0x0)
            return document[_0x38d802(0x425)](_0x38d802(0x5a0))[_0x38d802(0x31e)] = '0',
            document[_0x38d802(0x425)](_0x38d802(0x215))[_0x38d802(0x379)][_0x38d802(0x622)] = _0x38d802(0x4cf),
            jackpot_skip = !![],
            null;
        document[_0x38d802(0x425)](_0x38d802(0x215))[_0x38d802(0x379)][_0x38d802(0x622)] = 304.844 - -304.844 * (_0x5acbec / 0x4b0);
        if (_0x5acbec > 0x4b0) {
            document[_0x38d802(0x425)]('jackpot_timer')[_0x38d802(0x31e)] = 0x78[_0x38d802(0x3ac)](0x0),
            await new Promise(_0x2f885b => setTimeout(_0x2f885b, 0x64));
            continue;
        } else
            document['getElementById'](_0x38d802(0x5a0))[_0x38d802(0x31e)] = (_0x5acbec / 0xa)['toFixed'](0x1);
        JackpotTimerR(0x2ee0, _0x5acbec * 0xa),
        await new Promise(_0x50503b => setTimeout(_0x50503b, 0x64));
    }
}
async function RGames(_0x752fac, _0x14b010, _0x1b1854) {
    const _0xffa869 = _0x25819d;
    let _0x4868f7 = !![];
    while (_0x4868f7 === !![]) {
        var _0x19fe92 = new Date()
          , _0x1bdc58 = Date[_0xffa869(0x4e9)](_0x19fe92[_0xffa869(0x1ea)](), _0x19fe92['getUTCMonth'](), _0x19fe92['getUTCDate'](), _0x19fe92[_0xffa869(0x355)](), _0x19fe92[_0xffa869(0x54a)](), _0x19fe92[_0xffa869(0x2a4)](), _0x19fe92[_0xffa869(0x2c6)]());
        let _0x29deb6 = Math[_0xffa869(0x263)]((0x5a - ((_0x1bdc58 - time_offset) / 0x3e8 - _0x752fac)) * 0xa);
        if (_0x29deb6 < 0x0)
            return null;
        if (_0x29deb6 > 0x2328)
            continue;
        let _0x41225d = document[_0xffa869(0x221)]('game_' + _0x14b010 + '_user_' + _0x1b1854);
        if (_0x41225d[_0xffa869(0x469)] === 0x0)
            return null;
        JackpotTimerG(0x2328, _0x29deb6 * 0xa, _0x14b010, _0x1b1854),
        await new Promise(_0x167918 => setTimeout(_0x167918, 0x64));
    }
}
async function RGiveaway(_0x1187cd, _0xf29e3e) {
    const _0x56d448 = _0x25819d;
    let _0xbf2f2 = !![];
    while (_0xbf2f2 === !![]) {
        var _0x3d7134 = new Date()
          , _0x1b5f3e = Date[_0x56d448(0x4e9)](_0x3d7134[_0x56d448(0x1ea)](), _0x3d7134['getUTCMonth'](), _0x3d7134[_0x56d448(0x214)](), _0x3d7134[_0x56d448(0x355)](), _0x3d7134[_0x56d448(0x54a)](), _0x3d7134['getUTCSeconds'](), _0x3d7134[_0x56d448(0x2c6)]());
        let _0x3736fa = Math[_0x56d448(0x263)]((_0xf29e3e - (_0x1b5f3e - time_offset) / 0x3e8) * 0xa);
        if (_0x3736fa < 0x0)
            return document[_0x56d448(0x425)](_0x56d448(0x186) + _0x1187cd + _0x56d448(0x601))[_0x56d448(0x31e)] = '0',
            null;
        document['getElementById']('giveaway_' + _0x1187cd + _0x56d448(0x601))[_0x56d448(0x31e)] = (_0x3736fa / 0xa)[_0x56d448(0x3ac)](0x1),
        await new Promise(_0xac5be4 => setTimeout(_0xac5be4, 0x64));
    }
}
async function RGiveaway2(_0x155e70, _0x1d4c46) {
    const _0x13b270 = _0x25819d;
    let _0xc038bc = !![];
    while (_0xc038bc === !![]) {
        var _0x49e019 = new Date()
          , _0x327163 = Date[_0x13b270(0x4e9)](_0x49e019['getUTCFullYear'](), _0x49e019[_0x13b270(0x433)](), _0x49e019[_0x13b270(0x214)](), _0x49e019[_0x13b270(0x355)](), _0x49e019[_0x13b270(0x54a)](), _0x49e019[_0x13b270(0x2a4)](), _0x49e019[_0x13b270(0x2c6)]());
        let _0x4ba5b8 = Math[_0x13b270(0x263)]((_0x1d4c46 - (_0x327163 - time_offset) / 0x3e8) * 0xa);
        if (_0x4ba5b8 < 0x0)
            return document[_0x13b270(0x425)](_0x13b270(0x186) + _0x155e70 + _0x13b270(0x458))[_0x13b270(0x31e)] = '0',
            document[_0x13b270(0x425)](_0x13b270(0x616) + _0x155e70 + '_giveaway')[_0x13b270(0x31e)] = _0x13b270(0x49c),
            null;
        document[_0x13b270(0x425)](_0x13b270(0x186) + _0x155e70 + _0x13b270(0x458))[_0x13b270(0x31e)] = (_0x4ba5b8 / 0xa)['toFixed'](0x1),
        await new Promise(_0x245f5c => setTimeout(_0x245f5c, 0x64));
    }
}
async function Time() {
    const _0x1d7444 = _0x25819d;
    let _0x15f57c = await fetch(_0x1d7444(0x295))
      , _0x233e33 = await _0x15f57c['json']();
    var _0x15a38d = new Date()
      , _0x331518 = Date[_0x1d7444(0x4e9)](_0x15a38d[_0x1d7444(0x1ea)](), _0x15a38d[_0x1d7444(0x433)](), _0x15a38d[_0x1d7444(0x214)](), _0x15a38d['getUTCHours'](), _0x15a38d[_0x1d7444(0x54a)](), _0x15a38d[_0x1d7444(0x2a4)](), _0x15a38d[_0x1d7444(0x2c6)]());
    let _0x4a2f4c = Math[_0x1d7444(0x263)](_0x331518 - _0x233e33);
    time_offset = _0x4a2f4c;
}
async function ResizeFunc() {
    const _0x3b6648 = _0x25819d;
    let _0xf25eaa = window[_0x3b6648(0x331)]['height']
      , _0x9d684e = window['screen']['width'];
    if (current_location === _0x3b6648(0x4bb)) {
        _0x9d684e > 0x258 ? reserve_resize2 !== !![] && (reserve_resize2 = !![],
        document['getElementById'](_0x3b6648(0x486))['innerHTML'] = _0x3b6648(0x5eb) + '\x0a' + '\x0a' + _0x3b6648(0x1d2) + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<span\x20id=\x22jackpot_spinner\x22>\x0a' + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<span\x20class=\x22JackpotRing_spinner4\x22\x20id=\x22jackpot_sinner_main\x22\x20style=\x22height:\x20430px;\x20width:\x201px;\x20position:\x20absolute;\x20margin-top:\x20-39px;\x20z-index:\x20999\x22>\x0a' + _0x3b6648(0x3d7) + _0x3b6648(0x400) + _0x3b6648(0x2f6) + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<svg\x20style=\x22height:\x20350px;\x20width:\x20350px;\x20margin-left:\x20-175px;\x20z-index:\x2098;\x20position:absolute;\x20overflow:\x20visible\x22\x20viewBox=\x220\x200\x20100\x20100\x22><path\x20d=\x22M\x2050,50\x20m\x200,-48.5\x20a\x2048.5,48.5\x200\x201\x201\x200,97\x20a\x2048.5,48.5\x200\x201\x201\x200,-97\x22\x20stroke=\x22\x22\x20stroke-width=\x220\x22\x20fill=\x22rgba(31,31,31,\x201)\x22\x20style=\x22stroke-dasharray:\x20304.844,\x20304.844;\x20stroke-dashoffset:\x200\x22></path></svg>\x0a' + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<svg\x20style=\x22height:\x20350px;\x20width:\x20350px;\x20margin-left:\x20-175px;\x20z-index:\x2099;\x20position:absolute;\x20overflow:\x20visible\x22\x20viewBox=\x220\x200\x20100\x20100\x22><path\x20\x20d=\x22M\x2050,50\x20m\x200,-48.5\x20a\x2048.5,48.5\x200\x201\x201\x200,97\x20a\x2048.5,48.5\x200\x201\x201\x200,-97\x22\x20stroke=\x22black\x22\x20stroke-width=\x221\x22\x20fill=\x22rgba(31,31,31,\x201)\x22\x20style=\x22stroke-dasharray:\x20304.844,\x20304.844;\x20stroke-dashoffset:\x200\x22></path></svg>\x0a' + _0x3b6648(0x5a6) + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<span\x20id=\x22jackpot_wheel\x22>\x0a' + '\x0a' + _0x3b6648(0x2f6) + _0x3b6648(0x2b3) + _0x3b6648(0x1b5) + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</span>' + _0x3b6648(0x4ea) + _0x3b6648(0x2d6) + _0x3b6648(0x3e4) + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20style=\x22height:\x20450px;\x20width:\x20450px;\x20margin-top:\x20-50px;\x20z-index:\x2098;\x20position:absolute;\x20overflow:\x20visible;\x20border-radius:\x2050%;\x20border:\x203px\x20solid\x20black\x22\x20></div>\x0a' + _0x3b6648(0x2d6) + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20style=\x22display:\x20flex;\x20justify-content:\x20center;\x20width:\x20100%\x22>\x0a' + _0x3b6648(0x2d2) + _0x3b6648(0x2d6) + '\x0a' + _0x3b6648(0x3c5) + _0x3b6648(0x205) + _0x3b6648(0x52d) + _0x3b6648(0x500) + _0x3b6648(0x5ee) + '\x0a' + _0x3b6648(0x586) + _0x3b6648(0x354) + _0x3b6648(0x2d6) + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20style=\x22display:\x20flex;\x20justify-content:\x20center;\x20width:\x20100%\x22>\x0a' + _0x3b6648(0x274) + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a' + _0x3b6648(0x171) + _0x3b6648(0x2df) + _0x3b6648(0x177) + _0x3b6648(0x354) + _0x3b6648(0x2d6) + _0x3b6648(0x4bd) + '\x0a' + '\x0a' + _0x3b6648(0x402),
        ViewJackpot()) : reserve_resize2 !== ![] && (reserve_resize2 = ![],
        document[_0x3b6648(0x425)]('jackpot_data')[_0x3b6648(0x455)] = _0x3b6648(0x337) + '\x0a' + '\x0a' + _0x3b6648(0x29b) + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<span\x20id=\x22jackpot_spinner\x22>\x0a' + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<span\x20class=\x22JackpotRing_spinner4\x22\x20id=\x22jackpot_sinner_main\x22\x20style=\x22height:\x20300px;\x20width:\x201px;\x20position:\x20absolute;\x20margin-top:\x20-25px;\x20z-index:\x20999\x22>\x0a' + _0x3b6648(0x578) + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</span>\x0a' + _0x3b6648(0x2f6) + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<svg\x20style=\x22height:\x20250px;\x20width:\x20250px;\x20margin-left:\x20-125px;\x20z-index:\x2098;\x20position:absolute;\x20overflow:\x20visible\x22\x20viewBox=\x220\x200\x20100\x20100\x22><path\x20d=\x22M\x2050,50\x20m\x200,-48.5\x20a\x2048.5,48.5\x200\x201\x201\x200,97\x20a\x2048.5,48.5\x200\x201\x201\x200,-97\x22\x20stroke=\x22\x22\x20stroke-width=\x220\x22\x20fill=\x22rgba(31,31,31,\x201)\x22\x20style=\x22stroke-dasharray:\x20304.844,\x20304.844;\x20stroke-dashoffset:\x200\x22></path></svg>\x0a' + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<svg\x20style=\x22height:\x20250px;\x20width:\x20250;\x20margin-left:\x20-125px;\x20z-index:\x2099;\x20position:absolute;\x20overflow:\x20visible\x22\x20viewBox=\x220\x200\x20100\x20100\x22><path\x20\x20d=\x22M\x2050,50\x20m\x200,-48.5\x20a\x2048.5,48.5\x200\x201\x201\x200,97\x20a\x2048.5,48.5\x200\x201\x201\x200,-97\x22\x20stroke=\x22black\x22\x20stroke-width=\x221\x22\x20fill=\x22rgba(31,31,31,\x201)\x22\x20style=\x22stroke-dasharray:\x20304.844,\x20304.844;\x20stroke-dashoffset:\x200\x22></path></svg>\x0a' + _0x3b6648(0x543) + _0x3b6648(0x3b8) + _0x3b6648(0x252) + '\x0a' + _0x3b6648(0x2f6) + _0x3b6648(0x2b7) + _0x3b6648(0x2d6) + _0x3b6648(0x5d2) + _0x3b6648(0x518) + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</span>' + _0x3b6648(0x3e4) + _0x3b6648(0x5ac) + _0x3b6648(0x2d6) + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20style=\x22display:\x20flex;\x20justify-content:\x20center;\x20width:\x20100%\x22>\x0a' + _0x3b6648(0x503) + _0x3b6648(0x2d6) + '\x0a' + _0x3b6648(0x5f2) + _0x3b6648(0x202) + _0x3b6648(0x52d) + _0x3b6648(0x500) + _0x3b6648(0x5ee) + '\x0a' + _0x3b6648(0x586) + _0x3b6648(0x354) + _0x3b6648(0x2d6) + _0x3b6648(0x4bd) + _0x3b6648(0x1df) + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22top_25_105\x22\x20style=\x22width:\x2098%;\x20position:\x20absolute;\x20\x20background-color:\x20rgba(31,31,31,\x200.9);\x20outline:\x204px\x20solid\x20rgba(84,\x20113,\x20185,\x200.3);\x20height:\x20100px;\x20z-index:\x203\x22>\x0a' + _0x3b6648(0x2d6) + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22top_25_105\x22\x20style=\x22width:\x2098%;\x20position:\x20absolute;\x20\x20background-color:\x20rgba(31,31,31,\x200.9);\x20border:\x206px\x20solid\x20rgba(84,\x20113,\x20185,\x200.9);\x20height:\x20100px;\x20z-index:\x204\x22>\x0a' + _0x3b6648(0x409) + _0x3b6648(0x210) + _0x3b6648(0x2d6) + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a' + '\x0a' + '\x0a' + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a' + _0x3b6648(0x1ec),
        ViewJackpot());
        console[_0x3b6648(0x53a)](reserve_resize);
        let _0x2407c5 = ![];
        if (_0x9d684e < 0x578) {
            reserve_resize === !![] && (_0x2407c5 = !![]);
            reserve_resize = !![];
            if (_0x2407c5 === ![]) {
                console[_0x3b6648(0x53a)]('aaaaaaaa1');
                let _0x5cc552 = document[_0x3b6648(0x425)](_0x3b6648(0x4bb))[_0x3b6648(0x455)]
                  , _0x1e0ebb = document[_0x3b6648(0x425)]('jackpot_side')[_0x3b6648(0x455)];
                document[_0x3b6648(0x425)](_0x3b6648(0x4bb))['innerHTML'] = _0x1e0ebb,
                document['getElementById'](_0x3b6648(0x2fb))['innerHTML'] = _0x5cc552;
            }
        }
        if (_0x9d684e >= 0x578) {
            reserve_resize === ![] && (_0x2407c5 = !![]);
            reserve_resize === 0x0 && (reserve_resize = ![],
            _0x2407c5 = !![]);
            if (_0x2407c5 === ![]) {
                console['log'](_0x3b6648(0x33f));
                let _0x347b03 = document[_0x3b6648(0x425)](_0x3b6648(0x4bb))[_0x3b6648(0x455)]
                  , _0x55023d = document[_0x3b6648(0x425)](_0x3b6648(0x2fb))[_0x3b6648(0x455)];
                document[_0x3b6648(0x425)]('jackpot')[_0x3b6648(0x455)] = _0x55023d,
                document[_0x3b6648(0x425)](_0x3b6648(0x2fb))[_0x3b6648(0x455)] = _0x347b03;
            }
            reserve_resize = ![];
        }
    }
    _0x9d684e > 0x258 ? document[_0x3b6648(0x425)](_0x3b6648(0x537))['innerHTML'] = _0x3b6648(0x2ab) + '\x0a' + '\x0a' + _0x3b6648(0x1d2) + _0x3b6648(0x38c) + _0x3b6648(0x297) + _0x3b6648(0x3d7) + _0x3b6648(0x400) + _0x3b6648(0x2f6) + _0x3b6648(0x4b7) + _0x3b6648(0x5cb) + _0x3b6648(0x4d7) + _0x3b6648(0x28e) + '\x0a' + _0x3b6648(0x2f6) + _0x3b6648(0x2ba) + _0x3b6648(0x2d6) + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<span\x20style=\x22position:\x20absolute;transform:\x20translateX(-50%);left:\x2052%;\x20top:\x2010px;\x20z-index:\x2099;\x20opacity:\x200.5;\x20display:\x20none\x22>\x0a' + _0x3b6648(0x1b5) + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</span>' + _0x3b6648(0x3e4) + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20style=\x22height:\x20450px;\x20width:\x20450px;\x20margin-top:\x20-50px;\x20z-index:\x2098;\x20position:absolute;\x20overflow:\x20visible;\x20border-radius:\x2050%;\x20border:\x203px\x20solid\x20black\x22\x20></div>\x0a' + _0x3b6648(0x2d6) + _0x3b6648(0x3d3) + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20style=\x22height:\x20456px;\x20width:\x20456px;\x20margin-top:\x20-53px;\x20z-index:\x2098;\x20position:absolute;\x20overflow:\x20visible;\x20border-radius:\x2050%;\x20border:\x203px\x20solid\x20rgba(84,\x20113,\x20185,\x200.3)\x22\x20></div>\x0a' + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a' + '\x0a' + _0x3b6648(0x407) + _0x3b6648(0x392) + _0x3b6648(0x52d) + _0x3b6648(0x500) + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20id=\x22jackpot_timer_bar2\x22\x20style=\x22width:\x20100%;\x20background-color:\x20#5471b9;\x20height:\x20100%\x22>\x0a' + '\x0a' + _0x3b6648(0x586) + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a' + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a' + _0x3b6648(0x3e4) + _0x3b6648(0x274) + _0x3b6648(0x354) + _0x3b6648(0x171) + _0x3b6648(0x16e) + _0x3b6648(0x1e9) + _0x3b6648(0x354) + _0x3b6648(0x2d6) + _0x3b6648(0x4bd) + '\x0a' + '\x0a' + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>' : document[_0x3b6648(0x425)](_0x3b6648(0x537))[_0x3b6648(0x455)] = _0x3b6648(0x337) + '\x0a' + '\x0a' + _0x3b6648(0x29b) + _0x3b6648(0x38c) + _0x3b6648(0x5a7) + _0x3b6648(0x578) + _0x3b6648(0x400) + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</span>\x0a' + _0x3b6648(0x40a) + _0x3b6648(0x2eb) + _0x3b6648(0x372) + _0x3b6648(0x28e) + _0x3b6648(0x252) + '\x0a' + _0x3b6648(0x2f6) + _0x3b6648(0x3bd) + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a' + _0x3b6648(0x2b3) + _0x3b6648(0x518) + _0x3b6648(0x2fd) + _0x3b6648(0x3e4) + _0x3b6648(0x5ac) + _0x3b6648(0x2d6) + _0x3b6648(0x3d3) + _0x3b6648(0x503) + _0x3b6648(0x2d6) + '\x0a' + _0x3b6648(0x5ca) + _0x3b6648(0x5ea) + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20style=\x22position:\x20absolute;top:\x2051%;transform:\x20translateX(-50%);left:\x2050%;\x20font-size:\x2018px;color:\x20gray;font-weight:\x20bold;\x20z-index:\x2099;\x20display:\x20none\x22>\x0a' + _0x3b6648(0x500) + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20id=\x22jackpot_timer_bar2\x22\x20style=\x22width:\x20100%;\x20background-color:\x20#5471b9;\x20height:\x20100%\x22>\x0a' + '\x0a' + _0x3b6648(0x586) + _0x3b6648(0x354) + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a' + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a' + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20style=\x22display:\x20flex;\x20justify-content:\x20center;\x20width:\x20100%\x22>\x0a' + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22top_25_105\x22\x20style=\x22width:\x2098%;\x20position:\x20absolute;\x20\x20background-color:\x20rgba(31,31,31,\x200.9);\x20outline:\x204px\x20solid\x20rgba(84,\x20113,\x20185,\x200.3);\x20height:\x20100px;\x20z-index:\x203\x22>\x0a' + _0x3b6648(0x2d6) + _0x3b6648(0x48a) + _0x3b6648(0x1da) + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<span\x20style=\x22position:\x20absolute;top:\x2031%;right:\x205%;font-size:\x2025px;color:\x20white;font-weight:\x20bold;\x20z-index:\x208\x22\x20id=\x22jackpot_len2\x22>0/200</span>\x0a' + _0x3b6648(0x2d6) + _0x3b6648(0x4bd) + '\x0a' + '\x0a' + _0x3b6648(0x3c8) + _0x3b6648(0x1ec);
    let _0x5ebdd5 = document['getElementById'](_0x3b6648(0x340));
    if (_0x5ebdd5[_0x3b6648(0x381)]['contains'](_0x3b6648(0x1ff)) === !![])
        JackpotPopup(jackpot_popup_id, ![]);
    else
        return null;
}
async function ReferralLink() {
    const _0x283f12 = _0x25819d;
    let _0x13c43b = getCookie('referral');
    console[_0x283f12(0x53a)](_0x13c43b);
    if (_0x13c43b !== undefined) {
        let _0x4d2efa = await fetch(_0x283f12(0x49b), {
            'headers': {
                'Accept': 'application/json',
                'Content-Type': 'application/json'
            },
            'method': _0x283f12(0x24e),
            'body': JSON[_0x283f12(0x182)]({
                'affiliate': _0x13c43b
            })
        })
          , _0x4f35e4 = await _0x4d2efa[_0x283f12(0x2ee)]();
        if (_0x4f35e4[_0x283f12(0x484)] === !![])
            Notification(_0x283f12(0x335), _0x283f12(0x49a));
        else {}
    }
}
var perfEntries = performance[_0x25819d(0x59f)](_0x25819d(0x226));
perfEntries[0x0][_0x25819d(0x282)] === 'back_forward' && location['reload']();
window[_0x25819d(0x4a4)]('load', async function() {
    const _0x28f78f = _0x25819d;
    ReferralLink(),
    Time();
    var _0xb4f7c8 = document[_0x28f78f(0x425)](_0x28f78f(0x264));
    _0xb4f7c8['addEventListener']('keypress', function(_0x5f290f) {
        const _0x1bf65f = _0x28f78f;
        _0x5f290f[_0x1bf65f(0x292)] === 'Enter' && (_0x5f290f[_0x1bf65f(0x520)](),
        document[_0x1bf65f(0x425)](_0x1bf65f(0x2d7))[_0x1bf65f(0x296)]());
    });
    var _0x27eb9b = document[_0x28f78f(0x425)]('myRange3');
    document[_0x28f78f(0x425)]('myRange3')[_0x28f78f(0x452)] = _0x28f78f(0x33d),
    _0x27eb9b[_0x28f78f(0x1af)] = function() {
        const _0x4b9758 = _0x28f78f;
        let _0xac74ae = Math['round'](Number(this[_0x4b9758(0x452)] / 0x64));
        Number(_0xac74ae) < 0x2 && (_0xac74ae = 0x2,
        this['value'] = _0x4b9758(0x590));
        let _0x5ee4e6 = '';
        doubledown_players = _0xac74ae;
        for (let _0x550e43 = 0x0; _0x550e43 < _0xac74ae; ++_0x550e43) {
            let _0x17e6d2 = _0x550e43 + 0x1;
            _0x5ee4e6 = _0x5ee4e6 + _0x4b9758(0x22c) + _0x17e6d2 + _0x4b9758(0x35f) + _0x17e6d2 + ')\x22>\x0a' + _0x4b9758(0x1cb) + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>';
        }
        document[_0x4b9758(0x425)](_0x4b9758(0x30a))[_0x4b9758(0x455)] = _0x5ee4e6,
        _0xac74ae < doubledown_position_selected ? DoubleDownPositionSelect(0x1) : DoubleDownPositionSelect(doubledown_position_selected);
    }
    ;
    if (window[_0x28f78f(0x568)]['pathname'] === '/') {
        current_location = _0x28f78f(0x4bb),
        User(),
        JackpotRecent(),
        Balance(),
        DisplayChat(),
        Giveaway(),
        PendingTrades();
        var _0x9ed466 = document[_0x28f78f(0x425)](_0x28f78f(0x61d));
        _0x9ed466['addEventListener'](_0x28f78f(0x4a3), function(_0x1e4488) {
            const _0x42cc2f = _0x28f78f;
            _0x1e4488['key'] === _0x42cc2f(0x3cb) && (_0x1e4488[_0x42cc2f(0x520)](),
            document[_0x42cc2f(0x425)](_0x42cc2f(0x603))[_0x42cc2f(0x296)]());
        });
    }
    if (window['location'][_0x28f78f(0x241)] === '/affiliate') {
        current_location = _0x28f78f(0x4bb),
        User(),
        JackpotRecent(),
        Balance(),
        DisplayChat(),
        Giveaway(),
        PendingTrades();
        var _0x9ed466 = document['getElementById'](_0x28f78f(0x61d));
        _0x9ed466['addEventListener'](_0x28f78f(0x4a3), function(_0x3dd417) {
            const _0xbad405 = _0x28f78f;
            _0x3dd417[_0xbad405(0x292)] === 'Enter' && (_0x3dd417[_0xbad405(0x520)](),
            document[_0xbad405(0x425)](_0xbad405(0x603))[_0xbad405(0x296)]());
        });
    }
    if (window[_0x28f78f(0x568)][_0x28f78f(0x241)] === '/profile') {
        current_location = _0x28f78f(0x4bb),
        User(),
        JackpotRecent(),
        Balance(),
        DisplayChat(),
        Giveaway(),
        PendingTrades();
        var _0x9ed466 = document[_0x28f78f(0x425)](_0x28f78f(0x61d));
        _0x9ed466['addEventListener'](_0x28f78f(0x4a3), function(_0x4bb780) {
            const _0x7da207 = _0x28f78f;
            _0x4bb780[_0x7da207(0x292)] === _0x7da207(0x3cb) && (_0x4bb780['preventDefault'](),
            document[_0x7da207(0x425)](_0x7da207(0x603))['click']());
        });
    }
    if (window['location'][_0x28f78f(0x241)] === _0x28f78f(0x2c8)) {
        current_location = _0x28f78f(0x4bb),
        User(),
        JackpotRecent(),
        Balance(),
        DisplayChat(),
        Giveaway(),
        PendingTrades();
        var _0x9ed466 = document['getElementById'](_0x28f78f(0x61d));
        _0x9ed466[_0x28f78f(0x4a4)](_0x28f78f(0x4a3), function(_0xd41ce7) {
            const _0x54ff40 = _0x28f78f;
            _0xd41ce7['key'] === _0x54ff40(0x3cb) && (_0xd41ce7['preventDefault'](),
            document['getElementById'](_0x54ff40(0x603))[_0x54ff40(0x296)]());
        });
    }
    if (window[_0x28f78f(0x568)][_0x28f78f(0x241)] === '/support') {
        current_location = 'jackpot',
        User(),
        JackpotRecent(),
        Balance(),
        DisplayChat(),
        Giveaway(),
        PendingTrades();
        var _0x9ed466 = document['getElementById'](_0x28f78f(0x61d));
        _0x9ed466[_0x28f78f(0x4a4)](_0x28f78f(0x4a3), function(_0x7bf8ed) {
            const _0xc65063 = _0x28f78f;
            _0x7bf8ed['key'] === _0xc65063(0x3cb) && (_0x7bf8ed[_0xc65063(0x520)](),
            document[_0xc65063(0x425)]('chat_send')[_0xc65063(0x296)]());
        });
    }
    if (window[_0x28f78f(0x568)][_0x28f78f(0x241)] === '/terms-of-service') {
        current_location = 'jackpot',
        User(),
        JackpotRecent(),
        Balance(),
        DisplayChat(),
        Giveaway(),
        PendingTrades();
        var _0x9ed466 = document[_0x28f78f(0x425)](_0x28f78f(0x61d));
        _0x9ed466[_0x28f78f(0x4a4)](_0x28f78f(0x4a3), function(_0xf7b3) {
            const _0x2e1459 = _0x28f78f;
            _0xf7b3[_0x2e1459(0x292)] === 'Enter' && (_0xf7b3[_0x2e1459(0x520)](),
            document[_0x2e1459(0x425)]('chat_send')[_0x2e1459(0x296)]());
        });
    }
    if (window[_0x28f78f(0x568)][_0x28f78f(0x241)] === _0x28f78f(0x421)) {
        current_location = 'battles',
        User(),
        Games(),
        Balance(),
        DisplayChat(),
        Giveaway(),
        RecentBattles(![]);
        var _0xa54b09 = document['getElementById'](_0x28f78f(0x475));
        _0xa54b09['oninput'] = function() {
            const _0xc38f1b = _0x28f78f;
            let _0x362457 = Math[_0xc38f1b(0x263)](Number(this[_0xc38f1b(0x452)] / 0x64));
            Number(_0x362457) < 0x2 && (_0x362457 = 0x2,
            this['value'] = _0xc38f1b(0x590));
            let _0x3e1269 = '';
            for (let _0x4cc958 = 0x0; _0x4cc958 < _0x362457; ++_0x4cc958) {
                let _0x47d75d = _0x4cc958 + 0x1;
                _0x3e1269 = _0x3e1269 + '<div\x20style=\x22margin:\x203px;\x20justify-content:\x20center;\x20display:\x20flex\x22\x20id=\x22position_select' + _0x47d75d + _0xc38f1b(0x1e4) + _0x47d75d + _0xc38f1b(0x247) + _0xc38f1b(0x1cb) + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>';
            }
            document['getElementById'](_0xc38f1b(0x418))[_0xc38f1b(0x455)] = _0x3e1269,
            _0x362457 < position_selected ? PositionSelect(0x1) : PositionSelect(position_selected);
        }
        ;
        var _0x9ed466 = document['getElementById']('chat_ox');
        _0x9ed466[_0x28f78f(0x4a4)](_0x28f78f(0x4a3), function(_0x42e1c8) {
            const _0x2d8214 = _0x28f78f;
            _0x42e1c8[_0x2d8214(0x292)] === _0x2d8214(0x3cb) && (_0x42e1c8[_0x2d8214(0x520)](),
            document[_0x2d8214(0x425)](_0x2d8214(0x603))[_0x2d8214(0x296)]());
        });
    }
    if (window['location'][_0x28f78f(0x241)] === '/store') {
        current_location = _0x28f78f(0x1f4),
        User(),
        Balance(),
        SiteInventory(),
        SiteInventoryPositionSelect(0x1);
        var _0x2cf422 = document[_0x28f78f(0x425)](_0x28f78f(0x25f));
        _0x2cf422[_0x28f78f(0x1af)] = function() {
            const _0x114737 = _0x28f78f;
            let _0x2dc7f1 = Math[_0x114737(0x263)](Number(this[_0x114737(0x452)] / 0x64));
            Number(_0x2dc7f1) < 0x2 && (_0x2dc7f1 = 0x2,
            this[_0x114737(0x452)] = _0x114737(0x590));
            let _0x5c54c7 = '';
            for (let _0x407b39 = 0x0; _0x407b39 < _0x2dc7f1; ++_0x407b39) {
                let _0x4ec31c = _0x407b39 + 0x1;
                _0x5c54c7 = _0x5c54c7 + _0x114737(0x4e0) + _0x4ec31c + _0x114737(0x60d) + _0x4ec31c + ')\x22>\x0a' + _0x114737(0x523) + _0x114737(0x275);
            }
            document['getElementById'](_0x114737(0x4f2))[_0x114737(0x455)] = _0x5c54c7,
            _0x2dc7f1 < position_selected ? SiteInventoryPositionSelect(0x1) : SiteInventoryPositionSelect(position_selected);
        }
        ;
    }
    StatsI(),
    ResizeFunc(),
    GamePopUp(),
    EnableToolTips(_0x28f78f(0x466));
    let _0x4f428c = localStorage['getItem']('audio');
    audio_off_2 = ![],
    _0x4f428c === _0x28f78f(0x3af) && (audio_off = !![],
    audio_off_2 = !![]),
    audio_off === !![] ? document[_0x28f78f(0x425)](_0x28f78f(0x1c6))[_0x28f78f(0x455)] = _0x28f78f(0x411) : document['getElementById'](_0x28f78f(0x1c6))[_0x28f78f(0x455)] = _0x28f78f(0x545),
    audio_off = !![],
    window[_0x28f78f(0x4a4)](_0x28f78f(0x296), AudioCheck),
    noIdlingHere(),
    window[_0x28f78f(0x4a4)](_0x28f78f(0x391), ResizeFunc),
    window[_0x28f78f(0x4a4)]('resize', ChatForceDown);
});
async function ChatForceDown() {
    const _0xb824ab = _0x25819d;
    var _0x5b451a = document[_0xb824ab(0x425)](_0xb824ab(0x4b6));
    _0x5b451a[_0xb824ab(0x600)] = _0x5b451a['scrollHeight'];
}
async function AudioCheck() {
    const _0x56e550 = _0x25819d;
    console[_0x56e550(0x53a)](audio_off_2),
    audio_off_2 === ![] && (audio_off = ![]),
    window[_0x56e550(0x24f)](_0x56e550(0x296), AudioCheck);
}
function noIdlingHere() {
    const _0x288718 = _0x25819d;
    function _0x480341() {
        const _0x3462fb = _0x3353;
        window[_0x3462fb(0x568)][_0x3462fb(0x585)]();
    }
    let _0xb07b77;
    function _0x6a347f() {
        clearTimeout(_0xb07b77),
        _0xb07b77 = setTimeout(_0x480341, 0x493e0);
    }
    window[_0x288718(0x4a4)]('load', _0x6a347f, !![]),
    window['addEventListener'](_0x288718(0x386), _0x6a347f, !![]),
    window[_0x288718(0x4a4)](_0x288718(0x3ea), _0x6a347f, !![]),
    window['addEventListener']('touchstart', _0x6a347f, !![]),
    window['addEventListener'](_0x288718(0x42a), _0x6a347f, !![]),
    window[_0x288718(0x4a4)]('click', _0x6a347f, !![]),
    window[_0x288718(0x4a4)](_0x288718(0x1d9), _0x6a347f, !![]),
    window[_0x288718(0x4a4)](_0x288718(0x513), _0x6a347f, !![]),
    window['addEventListener'](_0x288718(0x23f), _0x6a347f, !![]);
}
noIdlingHere();
const Utils = {
    'parsePx': _0x35cae6 => parseFloat(_0x35cae6['replace'](/px/, '')),
    'getRandomInRange': (_0x556871, _0x75e593, _0x2ee53e=0x0) => {
        const _0x27f346 = _0x25819d
          , _0x496c29 = Math[_0x27f346(0x4c4)](0xa, _0x2ee53e)
          , _0x2591c4 = Math[_0x27f346(0x309)]() * (_0x75e593 - _0x556871) + _0x556871;
        return Math[_0x27f346(0x3b4)](_0x2591c4 * _0x496c29) / _0x496c29;
    }
    ,
    'getRandomItem': _0x562dfb => _0x562dfb[Math[_0x25819d(0x3b4)](Math[_0x25819d(0x309)]() * _0x562dfb['length'])],
    'getScaleFactor': () => Math[_0x25819d(0x53a)](window[_0x25819d(0x4ce)]) / Math[_0x25819d(0x53a)](0x780),
    'debounce': (_0xf977c1, _0x559af5) => {
        let _0x155c1b;
        return (..._0x429af0) => {
            clearTimeout(_0x155c1b),
            _0x155c1b = setTimeout( () => _0xf977c1(..._0x429af0), _0x559af5);
        }
        ;
    }
}
  , DEG_TO_RAD = Math['PI'] / 0xb4;
var defaultConfettiConfig = {
    'confettiesNumber': 0xfa,
    'confettiRadius': 0x6,
    'confettiColors': [_0x25819d(0x38a), _0x25819d(0x2f2)],
    'emojies': [],
    'svgIcon': null
};
class Confetti {
    constructor({initialPosition: _0x463d16, direction: _0x17067b, radius: _0x334edd, colors: _0x1e2e6e, emojis: _0x26c459, svgIcon: _0x127c40}) {
        const _0x3b7635 = _0x25819d
          , _0x57cadd = Utils[_0x3b7635(0x57c)](0.9, 1.7, 0x3) * Utils['getScaleFactor']();
        this[_0x3b7635(0x260)] = {
            'x': _0x57cadd,
            'y': _0x57cadd
        },
        this['finalSpeedX'] = Utils[_0x3b7635(0x57c)](0.2, 0.6, 0x3),
        this[_0x3b7635(0x5d0)] = _0x26c459[_0x3b7635(0x469)] || _0x127c40 ? 0.01 : Utils[_0x3b7635(0x57c)](0.03, 0.07, 0x3) * Utils[_0x3b7635(0x596)](),
        this['dragCoefficient'] = Utils[_0x3b7635(0x57c)](0.0005, 0.0009, 0x6),
        this[_0x3b7635(0x3a9)] = {
            'x': _0x334edd,
            'y': _0x334edd
        },
        this['initialRadius'] = _0x334edd,
        this[_0x3b7635(0x3b7)] = _0x17067b === _0x3b7635(0x5a8) ? Utils['getRandomInRange'](0x0, 0.2, 0x3) : Utils[_0x3b7635(0x57c)](-0.2, 0x0, 0x3),
        this[_0x3b7635(0x58e)] = Utils[_0x3b7635(0x57c)](0x0, 0x2 * Math['PI']),
        this['radiusYDirection'] = _0x3b7635(0x1dd);
        const _0x231203 = _0x17067b === _0x3b7635(0x5a8) ? Utils[_0x3b7635(0x57c)](0x52, 0xf) * DEG_TO_RAD : Utils[_0x3b7635(0x57c)](-0xf, -0x52) * DEG_TO_RAD;
        this['absCos'] = Math[_0x3b7635(0x190)](Math[_0x3b7635(0x419)](_0x231203)),
        this[_0x3b7635(0x32e)] = Math['abs'](Math[_0x3b7635(0x609)](_0x231203));
        const _0x1e45d8 = Utils[_0x3b7635(0x57c)](-0x96, 0x0)
          , _0x231c9d = {
            'x': _0x463d16['x'] + (_0x17067b === 'left' ? -_0x1e45d8 : _0x1e45d8) * this['absCos'],
            'y': _0x463d16['y'] - _0x1e45d8 * this[_0x3b7635(0x32e)]
        };
        this['positio// Main JavaScript file
let current_location = 'battles'
  , jackpot_total = 0x0
  , battle_total = 0x0
  , inventory_data = []
  , inventory_time = Date[_0x25819d(0x27c)]() - 0x3c * 0x3e8
  , inventory_select = []
  , inventory_select_total = 0x0
  , game_selected_total = 0x0
  , position_selected = 0x1
  , game_selected = 0x0
  , active_games = {}
  , game_in_view = 0x0
  , game_in_view_inventory = 0x0
  , jackpot_in_view = 0x0
  , steamid = null
  , jackpot_countdown = ![]
  , inv_sort = _0x25819d(0x1c3)
  , site_inventory_select = []
  , site_inventory_select_total = 0x0
  , site_inventory_data = []
  , audio_on = ![]
  , audio_off = ![]
  , time_offset = 0x0
  , jackpot_trade_lock = ![]
  , battle_trade_lock = ![]
  , giveaway_trade_lock = ![]
  , jackpot_skip = !![]
  , jackpot_inprogress = ![]
  , my_history_page = 0x0
  , fair_gamemode = 'jackpot'
  , user_history_sort = _0x25819d(0x4f6)
  , ban_duration_ = 0x0
  , affiliate_url = 'rustprofit.com/r/'
  , shop_page = _0x25819d(0x5f0)
  , doubledown_position_selected = 0x1
  , doubledown_players = 0x2
  , doubledown_confirm = ![]
  , doubledown_inprogress = ![]
  , is_user_banned = ![]
  , battle_token = 0x0
  , jackpot_token = 0x0
  , user_balance = 0x0
  , shop_history_page = 0x0
  , audio_off_2 = ![]
  , latest_websocket_battle_id = 0x0
  , latest_websocket_jackpot_id = 0x0
  , reserve_resize = 0x0
  , reserve_resize2 = 0x0
  , jackpot_popup_id = 0x0
  , game_total_____ = 0x5af3107a3fff
  , battles_viewcount = 0x0
  , ranks = [{
    'level': 0x1,
    'rank': 'cloth',
    'exp': 0x0
}, {
    'level': 0x2,
    'rank': _0x25819d(0x291),
    'exp': 0x1388
}, {
    'level': 0x3,
    'rank': 'stone',
    'exp': 0x3a98
}, {
    'level': 0x4,
    'rank': _0x25819d(0x4a7),
    'exp': 0xc350
}, {
    'level': 0x5,
    'rank': _0x25819d(0x1eb),
    'exp': 0x30d40
}, {
    'level': 0x6,
    'rank': _0x25819d(0x3da),
    'exp': 0xf4240
}]
  , ranks_d = {
    0x1: _0x25819d(0x3f2),
    0x2: _0x25819d(0x291),
    0x3: _0x25819d(0x4a1),
    0x4: _0x25819d(0x4a7),
    0x5: _0x25819d(0x1eb),
    0x6: 'high\x20quality\x20metal'
}
  , ranks_d2 = {
    0x1: _0x25819d(0x31f),
    0x2: _0x25819d(0x43e),
    0x3: 'Stone',
    0x4: _0x25819d(0x5d8),
    0x5: _0x25819d(0x1eb),
    0x6: _0x25819d(0x3da)
};
function getCookie(_0x18f3b1) {
    const _0x1e603f = _0x25819d
      , _0x3a825b = ';\x20' + document[_0x1e603f(0x3f6)]
      , _0x19e4ff = _0x3a825b[_0x1e603f(0x243)](';\x20' + _0x18f3b1 + '=');
    if (_0x19e4ff['length'] === 0x2)
        return _0x19e4ff['pop']()[_0x1e603f(0x243)](';')[_0x1e603f(0x37a)]();
}
function connect() {
    const _0x3313c8 = _0x25819d;
    let _0x2d403e = getCookie(_0x3313c8(0x338))
      , _0x260b86 = '';
    _0x2d403e === undefined ? _0x260b86 = '' : _0x260b86 = _0x3313c8(0x179) + _0x2d403e;
    var _0x2e8c36 = new WebSocket(_0x3313c8(0x2b4) + _0x260b86);
    _0x2e8c36[_0x3313c8(0x2db)] = function(_0x57e500) {
        const _0x40b73c = _0x3313c8;
        _0x57e500 = JSON[_0x40b73c(0x4dc)](_0x57e500[_0x40b73c(0x206)]);
        if (_0x57e500[0x0] === 'update\x20game') {
            if (_0x57e500[_0x40b73c(0x374)] < latest_websocket_battle_id)
                return null;
            latest_websocket_battle_id = _0x57e500[_0x40b73c(0x374)];
        }
        if (_0x57e500[0x0] === _0x40b73c(0x59d)) {
            if (_0x57e500['id_'] < latest_websocket_jackpot_id)
                return null;
            latest_websocket_jackpot_id = _0x57e500[_0x40b73c(0x374)];
        }
        _0x57e500 = _0x57e500['data'];
        _0x57e500[0x0] === _0x40b73c(0x27e) && Notification(_0x40b73c(0x30f), _0x40b73c(0x49a));
        _0x57e500[0x0] === 'PendingTrade' && (current_location === _0x40b73c(0x4bb) && PendingTrades(_0x57e500[0x1]));
        if (_0x57e500[0x0] === _0x40b73c(0x328)) {
            if (current_location === _0x40b73c(0x20d))
                for (let _0x2fdb44 = 0x0; _0x2fdb44 < _0x57e500[0x1][_0x40b73c(0x469)]; _0x2fdb44++) {
                    active_games[_0x57e500[0x1]['id_']] = _0x57e500[0x1],
                    DisplayGame(_0x57e500[0x1][_0x2fdb44]);
                }
        }
        if (_0x57e500[0x0] === _0x40b73c(0x306)) {
            let _0x40471e = document['getElementsByClassName']('balance');
            for (let _0x3568b9 = 0x0; _0x3568b9 < _0x40471e[_0x40b73c(0x469)]; _0x3568b9++) {
                _0x40471e[_0x3568b9][_0x40b73c(0x31e)] = '$' + (_0x57e500[0x1] / 0x64)['toFixed'](0x2);
            }
        }
        _0x57e500[0x0] === _0x40b73c(0x36f) && Stats(_0x57e500[0x1]),
        _0x57e500[0x0] === _0x40b73c(0x242) && (document[_0x40b73c(0x425)](_0x40b73c(0x53b))[_0x40b73c(0x455)] = _0x40b73c(0x3e1) + '$' + (_0x57e500[0x1][_0x40b73c(0x232)] / 0x64)[_0x40b73c(0x3ac)](0x2) + _0x40b73c(0x45d)),
        _0x57e500[0x0] === _0x40b73c(0x5ae) && UserHistory(_0x57e500[0x1]),
        _0x57e500[0x0] === _0x40b73c(0x5d3) && (_0x57e500[0x1] === 'success' ? Notification('Trade\x20Url\x20Set', _0x40b73c(0x49a)) : Notification(_0x57e500[0x1], 'red')),
        _0x57e500[0x0] === 'Join\x20Giveaway' && (_0x57e500[0x1] === _0x40b73c(0x484) ? (Notification(_0x40b73c(0x3bc), _0x40b73c(0x49a)),
        document['getElementById'](_0x40b73c(0x28d))[_0x40b73c(0x31e)] = 'Joined') : (Notification(_0x57e500[0x1], _0x40b73c(0x2be)),
        document['getElementById']('join_giveaway')[_0x40b73c(0x31e)] = _0x40b73c(0x1f0))),
        _0x57e500[0x0] === 'Giveaway' && Giveaway(_0x57e500[0x1]),
        _0x57e500[0x0] === _0x40b73c(0x3a0) && (_0x57e500[0x1][_0x40b73c(0x1ee)] === 'battles' && (game_in_view === _0x57e500[0x1][_0x40b73c(0x3ef)] && (document['getElementById'](_0x40b73c(0x554))['innerText'] = _0x57e500[0x1][_0x40b73c(0x539)]),
        _0x57e500[0x1]['game_id']in active_games && (active_games[_0x57e500[0x1][_0x40b73c(0x3ef)]]['live_count'] = _0x57e500[0x1][_0x40b73c(0x539)])),
        _0x57e500[0x1][_0x40b73c(0x1ee)] === 'jackpot' && (jackpot_in_view === _0x57e500[0x1][_0x40b73c(0x3ef)] && (document['getElementById'](_0x40b73c(0x4bb))['innerText'] = _0x57e500[0x1][_0x40b73c(0x539)]))),
        _0x57e500[0x0] === _0x40b73c(0x2c3) && (document[_0x40b73c(0x425)](_0x40b73c(0x186) + _0x57e500[0x1]['id'] + '_participants')[_0x40b73c(0x31e)] = _0x57e500[0x1]['total']),
        _0x57e500[0x0] === 'giveaway\x20time' && (document['getElementById']('giveaway_' + _0x57e500[0x1]['id'] + _0x40b73c(0x601))[_0x40b73c(0x31e)] = _0x57e500[0x1]['time']),
        _0x57e500[0x0] === 'online' && (current_location !== _0x40b73c(0x1f4) && (document[_0x40b73c(0x425)](_0x40b73c(0x3d9))['innerText'] = _0x57e500[0x1])),
        _0x57e500[0x0] === _0x40b73c(0x429) && RollGiveaway(_0x57e500[0x1]),
        _0x57e500[0x0] === _0x40b73c(0x4df) && Giveaway(),
        _0x57e500[0x0] === 'Trade' && TradeOffer(_0x57e500[0x1]),
        _0x57e500[0x0] === _0x40b73c(0x44d) && (current_location === _0x40b73c(0x20d) && DisplayGame(_0x57e500[0x1])),
        _0x57e500[0x0] === _0x40b73c(0x481) && (current_location === _0x40b73c(0x20d) && (fade(document[_0x40b73c(0x425)]('game_' + _0x57e500[0x1])),
        document[_0x40b73c(0x425)](_0x40b73c(0x443) + _0x57e500[0x1])[_0x40b73c(0x236)]())),
        _0x57e500[0x0] === 'update\x20game' && (current_location === _0x40b73c(0x20d) && (_0x57e500[0x1]['status'] === 0x2 ? (fade(document['getElementById'](_0x40b73c(0x443) + _0x57e500[0x1][_0x40b73c(0x374)])),
        DisplayGame(_0x57e500[0x1], !![]),
        active_games[_0x57e500[0x1]['id_']] = _0x57e500[0x1]) : (active_games[_0x57e500[0x1][_0x40b73c(0x374)]] = _0x57e500[0x1],
        DisplayGame(_0x57e500[0x1])),
        game_in_view === _0x57e500[0x1][_0x40b73c(0x374)] && ViewBattle(_0x57e500[0x1][_0x40b73c(0x374)], ![]))),
        _0x57e500[0x0] === _0x40b73c(0x467) && InventoryM(_0x57e500[0x1]),
        _0x57e500[0x0] === _0x40b73c(0x5e3) && DisplayChatW(_0x57e500[0x1]),
        _0x57e500[0x0] === _0x40b73c(0x17e) && Stats(_0x57e500[0x1]),
        _0x57e500[0x0] === _0x40b73c(0x619) && (current_location === _0x40b73c(0x20d) && (_0x57e500[0x1][_0x40b73c(0x374)] === game_in_view && (document[_0x40b73c(0x425)](_0x40b73c(0x42b))[_0x40b73c(0x31e)] = _0x40b73c(0x493) + _0x57e500[0x1]['time'] + _0x40b73c(0x2ef)),
        document[_0x40b73c(0x425)]('roll_countdown_' + _0x57e500[0x1][_0x40b73c(0x374)])[_0x40b73c(0x31e)] = _0x40b73c(0x42d) + _0x57e500[0x1][_0x40b73c(0x363)],
        document[_0x40b73c(0x425)](_0x40b73c(0x608) + _0x57e500[0x1][_0x40b73c(0x374)])[_0x40b73c(0x31e)] = _0x40b73c(0x42d) + _0x57e500[0x1][_0x40b73c(0x363)])),
        _0x57e500[0x0] === _0x40b73c(0x21b) && (current_location === _0x40b73c(0x20d) && JackpotTimerS(_0x57e500[0x1]['id_'], _0x57e500[0x1]['pos'], 0x5a, _0x57e500[0x1][_0x40b73c(0x363)])),
        _0x57e500[0x0] === 'update\x20jackpot' && (current_location === _0x40b73c(0x4bb) && ViewJackpot(_0x57e500[0x1])),
        _0x57e500[0x0] === 'double\x20down' && DoubleDownPopup(_0x57e500[0x1], _0x57e500[0x2]),
        _0x57e500[0x0] === _0x40b73c(0x2a6) && ViewBattle(_0x57e500[0x1]);
    }
    ,
    _0x2e8c36['onopen'] = function() {}
    ,
    _0x2e8c36[_0x3313c8(0x365)] = function() {
        const _0x3c62c6 = _0x3313c8;
        window[_0x3c62c6(0x568)][_0x3c62c6(0x585)]();
    }
    ,
    _0x2e8c36['onerror'] = function() {
        const _0x1e05b8 = _0x3313c8;
        window['location'][_0x1e05b8(0x585)]();
    }
    ;
}
connect();
async function TimeDiff(_0x4cf461) {
    const _0x5f5c9d = _0x25819d;
    var _0x5d5efa = new Date()
      , _0x1ad3be = new Date(_0x5d5efa[_0x5f5c9d(0x344)]() + _0x5d5efa[_0x5f5c9d(0x356)]() * 0xea60);
    let _0x28e4aa = (_0x1ad3be - new Date(_0x4cf461)) / 0xea60;
    if (_0x28e4aa > 0x3c) {
        let _0x283f2c = _0x28e4aa / 0x3c;
        return _0x283f2c > 0x18 ? Math[_0x5f5c9d(0x263)](_0x283f2c / 0x18) + _0x5f5c9d(0x410) : Math[_0x5f5c9d(0x263)](_0x283f2c) + _0x5f5c9d(0x183);
    }
    return Math[_0x5f5c9d(0x263)](_0x28e4aa) + '\x20minutes\x20ago';
}
async function TimeDiff2(_0x89be99) {
    const _0x4c6545 = _0x25819d;
    var _0x2811e3 = new Date()
      , _0x23b02f = new Date(_0x2811e3[_0x4c6545(0x344)]() + _0x2811e3['getTimezoneOffset']() * 0xea60);
    let _0x388f50 = (_0x23b02f - new Date(_0x89be99)) / 0xea60;
    if (_0x388f50 > 0x3c) {
        let _0x459d2b = _0x388f50 / 0x3c;
        return _0x459d2b > 0x18 ? Math[_0x4c6545(0x263)](_0x459d2b / 0x18) + 'd\x20ago' : Math[_0x4c6545(0x263)](_0x459d2b) + _0x4c6545(0x517);
    }
    return Math[_0x4c6545(0x263)](_0x388f50) + _0x4c6545(0x3d8);
}
async function SignIn() {
    const _0x1bb088 = _0x25819d;
    let _0x29f2a5 = new bootstrap[(_0x1bb088(0x488))](document[_0x1bb088(0x425)](_0x1bb088(0x625)),{});
    _0x29f2a5[_0x1bb088(0x1ff)]();
}
async function Rewards() {
    const _0x50f8d1 = _0x25819d;
    let _0x26d3ec = new bootstrap['Modal'](document['getElementById'](_0x50f8d1(0x1c9)),{});
    _0x26d3ec[_0x50f8d1(0x1ff)]();
}
async function CloseAllModals() {
    const _0xe8745a = _0x25819d;
    document[_0xe8745a(0x425)](_0xe8745a(0x278))['click'](),
    document[_0xe8745a(0x425)](_0xe8745a(0x324))[_0xe8745a(0x296)](),
    document[_0xe8745a(0x425)](_0xe8745a(0x50c))['click'](),
    document['getElementById']('ViewBattleClose')[_0xe8745a(0x296)](),
    document[_0xe8745a(0x425)]('TradeOfferClose2')[_0xe8745a(0x296)](),
    document['getElementById'](_0xe8745a(0x21a))[_0xe8745a(0x296)](),
    document['getElementById'](_0xe8745a(0x3d4))[_0xe8745a(0x296)](),
    document[_0xe8745a(0x425)](_0xe8745a(0x43f))[_0xe8745a(0x296)](),
    document[_0xe8745a(0x425)]('giftcards_close')[_0xe8745a(0x296)](),
    document['getElementById'](_0xe8745a(0x28b))[_0xe8745a(0x296)](),
    document[_0xe8745a(0x425)](_0xe8745a(0x51d))[_0xe8745a(0x296)](),
    document['getElementById'](_0xe8745a(0x2aa))[_0xe8745a(0x296)](),
    document['getElementById']('connect_close')['click'](),
    document[_0xe8745a(0x425)](_0xe8745a(0x5a2))[_0xe8745a(0x296)](),
    document[_0xe8745a(0x425)](_0xe8745a(0x49e))['click'](),
    document[_0xe8745a(0x425)](_0xe8745a(0x5c3))[_0xe8745a(0x296)](),
    document['getElementById'](_0xe8745a(0x62b))[_0xe8745a(0x296)]();
}
async function User() {
    const _0x3c4d82 = _0x25819d;
    let _0x5dd66e = await fetch('/api/user')
      , _0x3a4c5a = await _0x5dd66e['json']();
    _0x3a4c5a = _0x3a4c5a[_0x3c4d82(0x206)],
    steamid = _0x3a4c5a[_0x3c4d82(0x4fc)];
    let _0x1b3967 = document[_0x3c4d82(0x221)]('user_name');
    for (let _0xd726a9 = 0x0; _0xd726a9 < _0x1b3967[_0x3c4d82(0x469)]; _0xd726a9++) {
        _0x1b3967[_0xd726a9]['innerText'] = _0x3a4c5a['username'];
    }
    let _0x4d8385 = document[_0x3c4d82(0x221)](_0x3c4d82(0x327));
    for (let _0x45cb09 = 0x0; _0x45cb09 < _0x4d8385[_0x3c4d82(0x469)]; _0x45cb09++) {
        _0x4d8385[_0x45cb09][_0x3c4d82(0x25a)] = 'https://avatars.steamstatic.com/' + _0x3a4c5a[_0x3c4d82(0x29a)] + _0x3c4d82(0x442);
    }
    document[_0x3c4d82(0x425)](_0x3c4d82(0x3ab))[_0x3c4d82(0x31e)] = '$' + (_0x3a4c5a[_0x3c4d82(0x2a5)] / 0x64)['toFixed'](0x2),
    document[_0x3c4d82(0x425)](_0x3c4d82(0x38f))[_0x3c4d82(0x31e)] = '$' + (_0x3a4c5a[_0x3c4d82(0x199)] / 0x64)['toFixed'](0x2),
    _0x3a4c5a[_0x3c4d82(0x3e6)] === !![] ? document['getElementById'](_0x3c4d82(0x21c))[_0x3c4d82(0x31e)] = 'Double\x20Down:\x20On' : document['getElementById']('double_down_message')[_0x3c4d82(0x31e)] = _0x3c4d82(0x41f),
    _0x3a4c5a['won'] - _0x3a4c5a[_0x3c4d82(0x199)] >= 0x0 ? (document[_0x3c4d82(0x425)](_0x3c4d82(0x220))[_0x3c4d82(0x379)][_0x3c4d82(0x514)] = _0x3c4d82(0x317),
    document[_0x3c4d82(0x425)]('user_profit')[_0x3c4d82(0x31e)] = '$' + ((_0x3a4c5a['won'] - _0x3a4c5a[_0x3c4d82(0x199)]) / 0x64)[_0x3c4d82(0x3ac)](0x2)) : (document[_0x3c4d82(0x425)]('user_profit')['style']['color'] = 'darkred',
    document[_0x3c4d82(0x425)](_0x3c4d82(0x220))[_0x3c4d82(0x31e)] = '-$' + ((_0x3a4c5a[_0x3c4d82(0x2a5)] - _0x3a4c5a[_0x3c4d82(0x199)]) / -0x64)[_0x3c4d82(0x3ac)](0x2)),
    _0x3a4c5a['trade_url'] === null ? document[_0x3c4d82(0x425)](_0x3c4d82(0x1bf))[_0x3c4d82(0x4ef)] = _0x3c4d82(0x5d7) : document[_0x3c4d82(0x425)](_0x3c4d82(0x1bf))[_0x3c4d82(0x4ef)] = _0x3a4c5a['trade_url'],
    _0x3a4c5a[_0x3c4d82(0x347)][_0x3c4d82(0x55d)] === !![] && (document[_0x3c4d82(0x425)](_0x3c4d82(0x524))[_0x3c4d82(0x509)] = _0x3c4d82(0x25b),
    document[_0x3c4d82(0x425)](_0x3c4d82(0x524))[_0x3c4d82(0x31e)] = 'Verified',
    document['getElementById'](_0x3c4d82(0x524))[_0x3c4d82(0x379)][_0x3c4d82(0x1d0)] = 'rgb(113\x20250\x20140\x20/\x2050%)'),
    _0x3a4c5a[_0x3c4d82(0x347)][_0x3c4d82(0x5b8)] === !![] && (document['getElementById'](_0x3c4d82(0x268))[_0x3c4d82(0x509)] = 'btn\x20hover_w2\x20disabled',
    document[_0x3c4d82(0x425)](_0x3c4d82(0x268))[_0x3c4d82(0x31e)] = 'Verified',
    document['getElementById'](_0x3c4d82(0x268))[_0x3c4d82(0x379)]['backgroundColor'] = _0x3c4d82(0x2bb)),
    _0x3a4c5a[_0x3c4d82(0x347)][_0x3c4d82(0x44e)] === !![] && (document[_0x3c4d82(0x425)]('verify_r_btn3')[_0x3c4d82(0x509)] = _0x3c4d82(0x25b),
    document['getElementById'](_0x3c4d82(0x3c6))[_0x3c4d82(0x31e)] = _0x3c4d82(0x31d),
    document[_0x3c4d82(0x425)](_0x3c4d82(0x3c6))[_0x3c4d82(0x379)]['backgroundColor'] = _0x3c4d82(0x2bb),
    document['getElementById'](_0x3c4d82(0x60b))['style'][_0x3c4d82(0x1d0)] = _0x3c4d82(0x2bb),
    document[_0x3c4d82(0x425)]('fully_verified')['style']['display'] = ''),
    document[_0x3c4d82(0x425)](_0x3c4d82(0x4d0))['innerHTML'] = _0x3c4d82(0x50e) + ranks_d2[_0x3a4c5a[_0x3c4d82(0x396)][_0x3c4d82(0x396)]] + _0x3c4d82(0x259) + _0x3c4d82(0x58b) + ranks_d[_0x3a4c5a['level'][_0x3c4d82(0x396)]] + '.webp\x22\x20style=\x22height:\x2035px;\x20width:\x2035px\x22>\x0a' + _0x3c4d82(0x4bd),
    document[_0x3c4d82(0x425)]('next_rank')[_0x3c4d82(0x455)] = _0x3c4d82(0x50e) + ranks_d2[_0x3a4c5a[_0x3c4d82(0x396)]['level'] + 0x1] + '\x20Rank\x22>\x0a' + _0x3c4d82(0x58b) + ranks_d[_0x3a4c5a[_0x3c4d82(0x396)][_0x3c4d82(0x396)] + 0x1] + _0x3c4d82(0x613) + _0x3c4d82(0x4bd),
    LevelProgressBar(_0x3a4c5a[_0x3c4d82(0x396)][_0x3c4d82(0x1fc)], _0x3a4c5a[_0x3c4d82(0x396)]['level']);
}
async function LevelProgressBar(_0x4a45e9, _0x6761b0) {
    const _0x170a0d = _0x25819d;
    let _0x54e5b0 = window[_0x170a0d(0x331)][_0x170a0d(0x2c7)]
      , _0x26085c = 0x23;
    if (_0x54e5b0 < 0x334) {
        let _0x45f0a9 = Number((0x334 - _0x54e5b0) / 0x14);
        _0x26085c = 0x23 - _0x45f0a9;
    }
    let _0x2e6b2c = Number(_0x26085c * _0x4a45e9 / ranks[_0x6761b0][_0x170a0d(0x1fc)]);
    console[_0x170a0d(0x53a)](_0x54e5b0, _0x26085c, _0x2e6b2c);
    let _0x337512 = '';
    for (let _0x3be72b = 0x0; _0x3be72b < _0x2e6b2c; _0x3be72b++) {
        _0x337512 = _0x337512 + _0x170a0d(0x261) + _0x170a0d(0x591) + '\x0a' + _0x170a0d(0x354) + _0x170a0d(0x46e);
    }
    for (let _0x1d4fb4 = 0x0; _0x1d4fb4 < _0x26085c - _0x2e6b2c; _0x1d4fb4++) {
        _0x337512 = _0x337512 + _0x170a0d(0x261) + _0x170a0d(0x480) + '\x0a' + _0x170a0d(0x354) + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>';
    }
    document[_0x170a0d(0x425)]('progress_bar')[_0x170a0d(0x455)] = '<div\x20data-bs-custom-class=\x22custom-tooltip\x22\x20data-bs-toggle=\x22tooltip\x22\x20data-bs-placement=\x22top\x22\x20data-bs-html=\x22true\x22\x20data-bs-title=\x22' + (0x64 * _0x4a45e9 / ranks[_0x6761b0][_0x170a0d(0x1fc)])[_0x170a0d(0x3ac)](0x2) + _0x170a0d(0x4c7) + _0x337512 + _0x170a0d(0x450),
    EnableToolTips(_0x170a0d(0x4f3));
}
async function Giveaway() {
    const _0x43c782 = _0x25819d;
    let _0x4dc153 = await fetch('/api/giveaways')
      , _0x3d4ba2 = await _0x4dc153[_0x43c782(0x2ee)]();
    for (let _0x51a9d9 = 0x0; _0x51a9d9 < _0x3d4ba2[_0x43c782(0x206)][_0x43c782(0x469)]; _0x51a9d9++) {
        let _0x1df53a = _0x3d4ba2[_0x43c782(0x206)][_0x51a9d9];
        document[_0x43c782(0x425)](_0x43c782(0x466))['innerHTML'] = document[_0x43c782(0x425)]('giveaways')[_0x43c782(0x455)] + _0x43c782(0x333) + _0x1df53a[_0x43c782(0x374)] + _0x43c782(0x2e4) + _0x43c782(0x595) + _0x43c782(0x558) + _0x43c782(0x1ad) + _0x43c782(0x5d6) + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a' + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20id=\x22giveaway_' + _0x1df53a[_0x43c782(0x374)] + _0x43c782(0x4da) + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20style=\x22display:flex;\x20padding:\x2015px\x2015px;\x20flex-direction:\x20row;\x20align-items:\x20center;\x20justify-content:\x20center;\x22>\x0a' + _0x43c782(0x212) + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div>\x0a' + _0x43c782(0x192) + _0x1df53a[_0x43c782(0x374)] + '_image\x22>\x0a' + '\x0a' + _0x43c782(0x354) + _0x43c782(0x495) + _0x1df53a['id_'] + '_price\x22>$11.62</div>\x0a' + _0x43c782(0x2d6) + _0x43c782(0x4bd) + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20style=\x22margin-top:\x205px;\x20width:\x20100%\x22>\x0a' + _0x43c782(0x219) + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20Currently\x20<a\x20id=\x22giveaway_' + _0x1df53a['id_'] + _0x43c782(0x32b) + _0x43c782(0x2d6) + _0x43c782(0x2fa) + _0x1df53a[_0x43c782(0x374)] + _0x43c782(0x34d) + _0x1df53a[_0x43c782(0x374)] + _0x43c782(0x247) + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20Join\x0a' + _0x43c782(0x2d6) + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20style=\x22font-size:\x2016px;\x20margin-top:\x202px\x22>\x0a' + _0x43c782(0x5fc) + _0x1df53a[_0x43c782(0x374)] + _0x43c782(0x308) + _0x1df53a[_0x43c782(0x541)] + _0x43c782(0x420) + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a' + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a' + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a' + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a' + _0x43c782(0x4c8) + _0x1df53a[_0x43c782(0x374)] + _0x43c782(0x405) + _0x43c782(0x54b) + '\x0a' + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a' + _0x43c782(0x334) + _0x1df53a[_0x43c782(0x374)] + _0x43c782(0x299) + _0x43c782(0x3c8) + _0x43c782(0x3aa) + _0x43c782(0x2d0) + _0x1df53a[_0x43c782(0x374)] + _0x43c782(0x61b) + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20' + _0x43c782(0x3c8) + _0x43c782(0x461) + _0x43c782(0x23b) + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>',
        document['getElementById'](_0x43c782(0x186) + _0x1df53a[_0x43c782(0x374)])[_0x43c782(0x379)]['display'] = '',
        document[_0x43c782(0x425)](_0x43c782(0x186) + _0x1df53a['id_'] + _0x43c782(0x22f))[_0x43c782(0x31e)] = Object[_0x43c782(0x17a)](_0x1df53a[_0x43c782(0x36a)])['length'],
        document[_0x43c782(0x425)](_0x43c782(0x186) + _0x1df53a[_0x43c782(0x374)] + _0x43c782(0x5bb))[_0x43c782(0x31e)] = '$' + (_0x1df53a[_0x43c782(0x206)]['price'] / 0x64)[_0x43c782(0x3ac)](0x2);
        let _0x16088a = _0x43c782(0x626) + _0x1df53a[_0x43c782(0x206)][_0x43c782(0x374)] + _0x43c782(0x29d);
        document[_0x43c782(0x425)](_0x43c782(0x186) + _0x1df53a['id_'] + _0x43c782(0x173))[_0x43c782(0x455)] = _0x43c782(0x246) + _0x1df53a['data'][_0x43c782(0x290)] + _0x43c782(0x549) + _0x16088a + '\x22>',
        RGiveaway(_0x1df53a[_0x43c782(0x374)], _0x1df53a[_0x43c782(0x56f)]);
        const _0x1adb89 = document[_0x43c782(0x36c)]('[data-bs-toggle=\x22tooltip\x22]')
          , _0x2cfb66 = [..._0x1adb89][_0x43c782(0x477)](_0x11784a => new bootstrap['Tooltip'](_0x11784a));
        await new Promise(_0x3c415d => setTimeout(_0x3c415d, 0x1f4));
        for (var _0x286090 in _0x1df53a[_0x43c782(0x36a)]) {
            _0x286090 === steamid && (document['getElementById']('join_' + _0x1df53a[_0x43c782(0x374)] + _0x43c782(0x4e3))[_0x43c782(0x31e)] = _0x43c782(0x1f0));
        }
    }
}
async function SaveTradeUrl() {
    const _0x18b48d = _0x25819d;
    let _0x54d941 = await fetch(_0x18b48d(0x311), {
        'headers': {
            'Accept': _0x18b48d(0x55e),
            'Content-Type': _0x18b48d(0x55e)
        },
        'method': _0x18b48d(0x24e),
        'body': JSON['stringify']({
            'trade_url': document[_0x18b48d(0x425)]('trade_url')['value']
        })
    })
      , _0x260c6e = await _0x54d941[_0x18b48d(0x2ee)]();
    _0x260c6e[_0x18b48d(0x484)] === !![] ? Notification(_0x18b48d(0x511), _0x18b48d(0x49a)) : Notification(_0x260c6e['data'], 'red');
}
async function Stats(_0x21fd39) {
    const _0x5aca36 = _0x25819d;
    document[_0x5aca36(0x425)]('battle_stats')[_0x5aca36(0x455)] = _0x5aca36(0x315) + '$' + (_0x21fd39[_0x5aca36(0x232)] / 0x64)[_0x5aca36(0x3ac)](0x2) + _0x5aca36(0x45d),
    battle_total = '$' + (_0x21fd39['total'] / 0x64)['toFixed'](0x2),
    current_location === _0x5aca36(0x20d) && (document[_0x5aca36(0x425)](_0x5aca36(0x44a))['innerText'] = (_0x21fd39[_0x5aca36(0x232)] / 0x64)[_0x5aca36(0x3ac)](0x2),
    document[_0x5aca36(0x555)] = '$' + (_0x21fd39[_0x5aca36(0x232)] / 0x64)['toFixed'](0x2) + '\x20-\x20Battle\x20-\x20RaidBet.com',
    document['getElementById'](_0x5aca36(0x1cf))[_0x5aca36(0x31e)] = _0x21fd39[_0x5aca36(0x5e0)]);
}
async function StatsI() {
    const _0x13a48c = _0x25819d;
    let _0x508e19 = await fetch(_0x13a48c(0x490))
      , _0x109738 = await _0x508e19['json']();
    document[_0x13a48c(0x425)]('battle_stats')['innerHTML'] = _0x13a48c(0x315) + '$' + (_0x109738[_0x13a48c(0x206)][_0x13a48c(0x20d)] / 0x64)[_0x13a48c(0x3ac)](0x2) + _0x13a48c(0x45d),
    document['getElementById'](_0x13a48c(0x53b))['innerHTML'] = _0x13a48c(0x3e1) + '$' + (_0x109738[_0x13a48c(0x206)][_0x13a48c(0x4bb)] / 0x64)['toFixed'](0x2) + _0x13a48c(0x45d);
}
async function SelfBan() {
    const _0x45d609 = _0x25819d;
    CloseAllModals(),
    BanUserCheck();
    let _0x125ea2 = new bootstrap[(_0x45d609(0x488))](document['getElementById'](_0x45d609(0x1cc)),{});
    _0x125ea2[_0x45d609(0x1ff)]();
}
async function UserHistoryNext(_0x23c3eb) {
    my_history_page = my_history_page + 0x1,
    UserHistory();
}
async function UserHistoryBack(_0x2a59de) {
    my_history_page = my_history_page - 0x1,
    my_history_page < 0x0 && (my_history_page = 0x0),
    UserHistory();
}
async function GameCopy(_0x59ff68, _0x5e9501) {
    const _0x7f969c = _0x25819d;
    _0x59ff68 === _0x7f969c(0x4bb) && navigator['clipboard'][_0x7f969c(0x3d5)](_0x7f969c(0x623) + _0x59ff68 + '=' + _0x5e9501),
    _0x59ff68 === _0x7f969c(0x483) && navigator[_0x7f969c(0x231)][_0x7f969c(0x3d5)](_0x7f969c(0x623) + _0x59ff68 + '=' + _0x5e9501),
    _0x59ff68 === _0x7f969c(0x20d) && navigator[_0x7f969c(0x231)][_0x7f969c(0x3d5)](_0x7f969c(0x310) + _0x59ff68 + '=' + _0x5e9501),
    Notification(_0x7f969c(0x5bc), _0x7f969c(0x49a));
}
async function Affiliate() {
    const _0x4030c6 = _0x25819d;
    CloseAllModals(),
    AffiliateData(),
    AffiliateHistory();
    let _0x1ea11f = new bootstrap['Modal'](document[_0x4030c6(0x425)](_0x4030c6(0x618)),{});
    _0x1ea11f[_0x4030c6(0x1ff)](),
    await new Promise(_0x24990d => setTimeout(_0x24990d, 0xfa));
}
function parseURLParams(_0x502536) {
    const _0x275a7a = _0x25819d;
    var _0x2db794 = _0x502536[_0x275a7a(0x29f)]('?') + 0x1, _0x7537a6 = _0x502536[_0x275a7a(0x29f)]('#') + 0x1 || _0x502536[_0x275a7a(0x469)] + 0x1, _0x384a81 = _0x502536[_0x275a7a(0x61f)](_0x2db794, _0x7537a6 - 0x1), _0x3f97aa = _0x384a81[_0x275a7a(0x4fa)](/\+/g, '\x20')[_0x275a7a(0x243)]('&'), _0x40eb4e = {}, _0xf050c3, _0x57cea5, _0x5b1db4, _0x31d1da;
    if (_0x384a81 === _0x502536 || _0x384a81 === '')
        return;
    for (_0xf050c3 = 0x0; _0xf050c3 < _0x3f97aa[_0x275a7a(0x469)]; _0xf050c3++) {
        _0x31d1da = _0x3f97aa[_0xf050c3]['split']('=', 0x2),
        _0x57cea5 = decodeURIComponent(_0x31d1da[0x0]),
        _0x5b1db4 = decodeURIComponent(_0x31d1da[0x1]);
        if (!_0x40eb4e[_0x275a7a(0x20e)](_0x57cea5))
            _0x40eb4e[_0x57cea5] = [];
        _0x40eb4e[_0x57cea5][_0x275a7a(0x1d1)](_0x31d1da[_0x275a7a(0x469)] === 0x2 ? _0x5b1db4 : null);
    }
    return _0x40eb4e;
}
async function GamePopUp() {
    const _0x2ec40f = _0x25819d;
    let _0x2814a1 = window[_0x2ec40f(0x568)][_0x2ec40f(0x241)];
    console[_0x2ec40f(0x53a)](_0x2814a1);
    _0x2814a1 === _0x2ec40f(0x2c8) && ProvablyFair();
    _0x2814a1 === _0x2ec40f(0x4e6) && TOS();
    _0x2814a1 === _0x2ec40f(0x2af) && Affiliate();
    _0x2814a1 === _0x2ec40f(0x4d1) && Support();
    _0x2814a1 === _0x2ec40f(0x5cd) && Profile();
    let _0x5e798a = window['location'][_0x2ec40f(0x3e3)]
      , _0x14f526 = parseURLParams(_0x5e798a);
    if (_0x14f526 === undefined)
        return null;
    _0x2ec40f(0x4bb)in _0x14f526 && JackpotPopup(_0x14f526[_0x2ec40f(0x4bb)][0x0]),
    'battles'in _0x14f526 && ViewBattle(_0x14f526[_0x2ec40f(0x20d)][0x0]),
    _0x2ec40f(0x483)in _0x14f526 && GiveawayPopup(_0x14f526['giveaway'][0x0]),
    _0x2ec40f(0x3ae)in _0x14f526 && (_0x14f526['verify'][0x0] === _0x2ec40f(0x211) && (document['getElementById'](_0x2ec40f(0x524))[_0x2ec40f(0x509)] = _0x2ec40f(0x25b),
    document[_0x2ec40f(0x425)](_0x2ec40f(0x524))[_0x2ec40f(0x31e)] = _0x2ec40f(0x25d),
    document[_0x2ec40f(0x425)](_0x2ec40f(0x524))[_0x2ec40f(0x379)][_0x2ec40f(0x1d0)] = _0x2ec40f(0x2bb),
    Notification(_0x2ec40f(0x25d), _0x2ec40f(0x49a))),
    Verify());
}
async function UserHistorySwap(_0x4c3707, _0x4055a4) {
    const _0x539306 = _0x25819d;
    _0x4c3707 === _0x539306(0x363) && (user_history_sort === 'time_asc' ? user_history_sort = _0x539306(0x5b6) : user_history_sort === _0x539306(0x5b6) ? user_history_sort = 'time_asc' : user_history_sort = _0x539306(0x4f6)),
    _0x4c3707 === 'total' && (user_history_sort === _0x539306(0x48f) ? user_history_sort = 'total_desc' : user_history_sort === _0x539306(0x3be) ? user_history_sort = _0x539306(0x48f) : user_history_sort = 'total_desc'),
    _0x4c3707 === 'chance' && (user_history_sort === _0x539306(0x322) ? user_history_sort = 'chance_desc' : user_history_sort === 'chance_desc' ? user_history_sort = _0x539306(0x322) : user_history_sort = _0x539306(0x322)),
    UserHistory();
}
async function UserHistory() {
    const _0x18c775 = _0x25819d;
    let _0x25e08f = _0x18c775(0x1de)
      , _0x15e67f = _0x18c775(0x529)
      , _0x5833e3 = ''
      , _0x4b54b4 = '\x20'
      , _0x36e5a7 = ''
      , _0x53a998 = ''
      , _0x5e235b = _0x18c775(0x3d0) + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<th\x20style=\x22background-color:\x20#5471b9;\x20font-size:\x2015px\x22>Winner</th>\x0a' + _0x18c775(0x198) + _0x4b54b4 + '</th>\x0a' + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<th\x20style=\x22background-color:\x20#5471b9;\x20font-size:\x2015px\x22>Chance' + _0x36e5a7 + '</th>\x0a' + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<th\x20style=\x22background-color:\x20#5471b9;\x20font-size:\x2015px\x22>Game\x20View</th>\x0a' + _0x18c775(0x55c) + _0x18c775(0x37b) + _0x53a998 + _0x18c775(0x3e9) + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<th\x20style=\x22background-color:\x20#5471b9;\x20font-size:\x2015px\x22>Share</th>\x0a' + _0x18c775(0x3dd);
    document[_0x18c775(0x425)](_0x18c775(0x42e))[_0x18c775(0x455)] = _0x18c775(0x233) + _0x5e235b + '</tbody>';
    let _0x470234 = my_history_page
      , _0x12786f = await fetch(_0x18c775(0x172), {
        'headers': {
            'Accept': _0x18c775(0x55e),
            'Content-Type': 'application/json'
        },
        'method': 'POST',
        'body': JSON[_0x18c775(0x182)]({
            'page': my_history_page
        })
    })
      , _0x58d3b4 = (await _0x12786f[_0x18c775(0x2ee)]())['data'];
    _0x58d3b4[_0x18c775(0x469)] === 0x0 && (my_history_page !== 0x0 && (my_history_page = my_history_page - 0x1,
    UserHistory()));
    if (_0x470234 !== my_history_page)
        return null;
    document[_0x18c775(0x425)](_0x18c775(0x1b3))['innerHTML'] = '(' + Number(my_history_page + 0x1) + ')' + _0x18c775(0x3f7);
    _0x58d3b4['length'] === 0x0 && (_0x5e235b = _0x5e235b + _0x18c775(0x464));
    for (let _0x458cfb = 0x0; _0x458cfb < _0x58d3b4['length']; ++_0x458cfb) {
        if (_0x58d3b4[_0x458cfb][_0x18c775(0x1ee)] === 'battle') {
            let _0x4b6c10 = {}
              , _0x3bf45b = 0x0
              , _0xd7727b = 0x0
              , _0xae92b1 = {}
              , _0x4a72ef = ''
              , _0x4ee2ef = window[_0x18c775(0x331)]['width']
              , _0x8eb533 = 0x1e;
            _0x4ee2ef < 0x258 && (_0x8eb533 = 0x1e);
            for (let _0x90735d = 0x1; _0x90735d < _0x58d3b4[_0x458cfb]['data'][_0x18c775(0x62d)] + 0x1; ++_0x90735d) {
                _0x58d3b4[_0x458cfb]['data']['status'] !== 0x5 && (_0x4a72ef = _0x4a72ef + _0x18c775(0x47e) + _0x18c775(0x343) + _0x8eb533 + _0x18c775(0x4e5) + _0x8eb533 + _0x18c775(0x3d1) + _0x58d3b4[_0x458cfb][_0x18c775(0x206)]['player_' + _0x90735d + _0x18c775(0x48b)][_0x18c775(0x29a)] + _0x18c775(0x627) + _0x18c775(0x586)),
                _0x4b6c10[_0x58d3b4[_0x458cfb][_0x18c775(0x206)]['player_' + _0x90735d + _0x18c775(0x48b)][_0x18c775(0x4fc)]] = _0x58d3b4[_0x458cfb][_0x18c775(0x206)]['player_' + _0x90735d + _0x18c775(0x48b)],
                _0xae92b1[_0x90735d - 0x1] = _0x58d3b4[_0x458cfb][_0x18c775(0x206)]['player_' + _0x90735d + _0x18c775(0x48b)],
                _0x3bf45b = _0x3bf45b + _0x58d3b4[_0x458cfb]['data'][_0x18c775(0x4f8) + _0x90735d + '_total'],
                _0x58d3b4[_0x458cfb][_0x18c775(0x206)][_0x18c775(0x505)][_0x18c775(0x424)] + 0x1 === _0x90735d && (_0xd7727b = _0xd7727b + _0x58d3b4[_0x458cfb][_0x18c775(0x206)][_0x18c775(0x4f8) + _0x90735d + _0x18c775(0x2a1)]);
            }
            let _0x4e8da0 = '';
            if (_0x58d3b4[_0x458cfb]['data'][_0x18c775(0x2f5)]in _0x4b6c10)
                _0x4e8da0 = _0x4b6c10[_0x58d3b4[_0x458cfb][_0x18c775(0x206)][_0x18c775(0x2f5)]][_0x18c775(0x39a)];
            else {}
            let _0xd23488 = await TimeDiff2(_0x58d3b4[_0x458cfb][_0x18c775(0x206)][_0x18c775(0x35a)]);
            _0x4a72ef = _0x18c775(0x38e) + _0x4a72ef + _0x18c775(0x3f5);
            let _0x3fe49f = _0x18c775(0x416) + _0x58d3b4[_0x458cfb][_0x18c775(0x206)]['id_'] + _0x18c775(0x4a0);
            if (_0x58d3b4[_0x458cfb][_0x18c775(0x206)][_0x18c775(0x2f5)] === steamid) {
                _0x3fe49f = '<td\x20style=\x22background-color:\x20#6e6e6e\x22\x20onclick=\x22ViewBattle(' + _0x58d3b4[_0x458cfb][_0x18c775(0x206)][_0x18c775(0x374)] + _0x18c775(0x4d3);
                _0x58d3b4[_0x458cfb]['data'][_0x18c775(0x491)] === 0x0 && (_0x3fe49f = '<td\x20style=\x22background-color:\x20#6e6e6e\x22\x20><a\x20style=\x22font-weight:\x20bold;\x20color:\x20darkgreen\x22>Pending...</a></td>');
                _0x58d3b4[_0x458cfb]['data'][_0x18c775(0x491)] === 0x1 && (_0x3fe49f = _0x18c775(0x428) + _0x58d3b4[_0x458cfb][_0x18c775(0x206)]['tradeofferid'] + _0x18c775(0x3e2));
                _0x58d3b4[_0x458cfb]['data'][_0x18c775(0x491)] === 0x2 && (_0x3fe49f = _0x18c775(0x448) + _0x58d3b4[_0x458cfb][_0x18c775(0x206)][_0x18c775(0x374)] + _0x18c775(0x35c));
                if (_0x58d3b4[_0x458cfb][_0x18c775(0x206)]['trade_complete'] === 0x3) {}
                _0x58d3b4[_0x458cfb][_0x18c775(0x206)]['doubledown_staus'] === 0x3 && (_0x3fe49f = '<td\x20style=\x22background-color:\x20#6e6e6e\x22\x20onclick=\x22ViewBattle(' + _0x58d3b4[_0x458cfb][_0x18c775(0x206)][_0x18c775(0x374)] + _0x18c775(0x4ae));
            } else
                _0x3fe49f = _0x18c775(0x416) + _0x58d3b4[_0x458cfb][_0x18c775(0x206)][_0x18c775(0x374)] + ')\x22><a\x20style=\x22font-weight:\x20bold;\x20color:\x20darkred\x22>Lost</a></td>';
            _0x58d3b4[_0x458cfb]['data'][_0x18c775(0x423)] === 0x5 && (_0x3fe49f = _0x18c775(0x416) + _0x58d3b4[_0x458cfb]['data']['id_'] + _0x18c775(0x624)),
            console[_0x18c775(0x53a)](_0x58d3b4[_0x458cfb][_0x18c775(0x206)]),
            _0x5e235b = _0x5e235b + _0x18c775(0x472) + _0x58d3b4[_0x458cfb][_0x18c775(0x206)][_0x18c775(0x374)] + _0x18c775(0x4de) + _0x4e8da0 + _0x18c775(0x245) + _0x58d3b4[_0x458cfb][_0x18c775(0x206)]['id_'] + _0x18c775(0x58c) + (_0x3bf45b / 0x64)[_0x18c775(0x3ac)](0x2) + _0x18c775(0x245) + _0x58d3b4[_0x458cfb][_0x18c775(0x206)]['id_'] + ')\x22\x20style=\x22background-color:\x20#6e6e6e\x22>' + (_0xd7727b / _0x3bf45b * 0x64)[_0x18c775(0x3ac)](0x2) + _0x18c775(0x54c) + _0x58d3b4[_0x458cfb][_0x18c775(0x206)][_0x18c775(0x374)] + ')\x22\x20style=\x22background-color:\x20#6e6e6e;\x20max-height:\x2037px;\x20width:\x20175px;\x20min-width:\x20175px\x22>' + _0x4a72ef + _0x18c775(0x43a) + _0x3fe49f + _0x18c775(0x416) + _0x58d3b4[_0x458cfb][_0x18c775(0x206)][_0x18c775(0x374)] + ')\x22>' + _0xd23488 + '</td><td\x20onclick=\x22GameCopy(\x27battles\x27,\x20' + _0x58d3b4[_0x458cfb][_0x18c775(0x206)][_0x18c775(0x374)] + ')\x22\x20style=\x22background-color:\x20#6e6e6e;\x20width:\x2030px\x22><svg\x20style=\x22height:\x2025px\x22\x20viewBox=\x220\x200\x2024\x2024\x22\x20fill=\x22none\x22\x20xmlns=\x22http://www.w3.org/2000/svg\x22><g\x20id=\x22SVGRepo_bgCarrier\x22\x20stroke-width=\x220\x22></g><g\x20id=\x22SVGRepo_tracerCarrier\x22\x20stroke-linecap=\x22round\x22\x20stroke-linejoin=\x22round\x22></g><g\x20id=\x22SVGRepo_iconCarrier\x22>\x20<path\x20d=\x22M10.0464\x2014C8.54044\x2012.4882\x208.67609\x209.90087\x2010.3494\x208.22108L15.197\x203.35462C16.8703\x201.67483\x2019.4476\x201.53865\x2020.9536\x203.05046C22.4596\x204.56228\x2022.3239\x207.14956\x2020.6506\x208.82935L18.2268\x2011.2626\x22\x20stroke=\x22white\x22\x20stroke-width=\x221.5\x22\x20stroke-linecap=\x22round\x22></path>\x20<path\x20d=\x22M13.9536\x2010C15.4596\x2011.5118\x2015.3239\x2014.0991\x2013.6506\x2015.7789L11.2268\x2018.2121L8.80299\x2020.6454C7.12969\x2022.3252\x204.55237\x2022.4613\x203.0464\x2020.9495C1.54043\x2019.4377\x201.67609\x2016.8504\x203.34939\x2015.1706L5.77323\x2012.7373\x22\x20stroke=\x22white\x22\x20stroke-width=\x221.5\x22\x20stroke-linecap=\x22round\x22></path>\x20</g></svg></td></tr>\x0a';
        }
        if (_0x58d3b4[_0x458cfb][_0x18c775(0x1ee)] === _0x18c775(0x4bb)) {
            let _0x3d1ceb = 0x0
              , _0x34b5e1 = {}
              , _0x516406 = ''
              , _0xe39f20 = 0x0;
            for (let _0x1f4385 = 0x0; _0x1f4385 < _0x58d3b4[_0x458cfb][_0x18c775(0x206)]['items'][_0x18c775(0x469)]; ++_0x1f4385) {
                _0x3d1ceb = _0x3d1ceb + _0x58d3b4[_0x458cfb][_0x18c775(0x206)][_0x18c775(0x22d)][_0x1f4385][_0x18c775(0x232)],
                _0x34b5e1[_0x58d3b4[_0x458cfb][_0x18c775(0x206)][_0x18c775(0x22d)][_0x1f4385][_0x18c775(0x4fc)][_0x18c775(0x4fc)]] = _0x58d3b4[_0x458cfb][_0x18c775(0x206)][_0x18c775(0x22d)][_0x1f4385][_0x18c775(0x4fc)][_0x18c775(0x39a)];
            }
            for (let _0x13c2c2 = 0x0; _0x13c2c2 < _0x58d3b4[_0x458cfb][_0x18c775(0x206)][_0x18c775(0x505)][_0x18c775(0x206)]['length']; ++_0x13c2c2) {
                let _0x222498 = 0xaf * _0x58d3b4[_0x458cfb]['data'][_0x18c775(0x505)][_0x18c775(0x206)][_0x13c2c2][_0x18c775(0x56a)] / _0x58d3b4[_0x458cfb][_0x18c775(0x206)]['roll'][_0x18c775(0x2b1)];
                _0x516406 = _0x516406 + '<div\x20style=\x22height:\x2025px;\x20max-width:\x20' + _0x222498 + _0x18c775(0x42c) + _0x58d3b4[_0x458cfb]['data']['roll'][_0x18c775(0x206)][_0x13c2c2]['color'] + _0x18c775(0x594);
            }
            _0x516406 = _0x516406 = _0x18c775(0x53f) + _0x516406 + _0x18c775(0x450);
            let _0x4e5333 = await TimeDiff2(_0x58d3b4[_0x458cfb][_0x18c775(0x206)]['completed_date'])
              , _0x177080 = '<td\x20style=\x22background-color:\x20#6e6e6e\x22\x20onclick=\x22JackpotPopup(' + _0x58d3b4[_0x458cfb]['data'][_0x18c775(0x374)] + _0x18c775(0x4a0);
            if (_0x58d3b4[_0x458cfb][_0x18c775(0x206)][_0x18c775(0x2f5)] === steamid) {
                _0x177080 = _0x18c775(0x34c) + _0x58d3b4[_0x458cfb][_0x18c775(0x206)][_0x18c775(0x374)] + _0x18c775(0x4d3);
                _0x58d3b4[_0x458cfb][_0x18c775(0x206)][_0x18c775(0x491)] === 0x0 && (_0x177080 = _0x18c775(0x34c) + _0x58d3b4[_0x458cfb]['data'][_0x18c775(0x374)] + _0x18c775(0x4a6));
                _0x58d3b4[_0x458cfb][_0x18c775(0x206)][_0x18c775(0x491)] === 0x1 && (_0x177080 = _0x18c775(0x428) + _0x58d3b4[_0x458cfb][_0x18c775(0x206)][_0x18c775(0x548)] + _0x18c775(0x3e2));
                _0x58d3b4[_0x458cfb][_0x18c775(0x206)][_0x18c775(0x491)] === 0x2 && (_0x177080 = _0x18c775(0x2a2) + _0x58d3b4[_0x458cfb][_0x18c775(0x206)][_0x18c775(0x374)] + _0x18c775(0x35c));
                if (_0x58d3b4[_0x458cfb][_0x18c775(0x206)][_0x18c775(0x491)] === 0x3) {}
                _0x58d3b4[_0x458cfb][_0x18c775(0x206)][_0x18c775(0x366)] === 0x3 && (_0x177080 = _0x18c775(0x428) + _0x58d3b4[_0x458cfb][_0x18c775(0x206)][_0x18c775(0x548)] + ')\x22><a\x20style=\x22font-weight:\x20bold;\x20color:\x20darkgreen\x22>Double\x20Down</a></td>');
            } else
                _0x177080 = _0x18c775(0x34c) + _0x58d3b4[_0x458cfb][_0x18c775(0x206)][_0x18c775(0x374)] + _0x18c775(0x4a0);
            _0x5e235b = _0x5e235b + _0x18c775(0x544) + _0x58d3b4[_0x458cfb][_0x18c775(0x206)][_0x18c775(0x374)] + _0x18c775(0x4de) + _0x34b5e1[_0x58d3b4[_0x458cfb][_0x18c775(0x206)]['winner']] + _0x18c775(0x5ef) + _0x58d3b4[_0x458cfb][_0x18c775(0x206)][_0x18c775(0x374)] + _0x18c775(0x58c) + (_0x3d1ceb / 0x64)[_0x18c775(0x3ac)](0x2) + _0x18c775(0x5ef) + _0x58d3b4[_0x458cfb][_0x18c775(0x206)][_0x18c775(0x374)] + _0x18c775(0x4de) + (_0x58d3b4[_0x458cfb][_0x18c775(0x206)]['roll']['winner_total'] / _0x3d1ceb * 0x64)[_0x18c775(0x3ac)](0x2) + _0x18c775(0x47a) + _0x58d3b4[_0x458cfb][_0x18c775(0x206)][_0x18c775(0x374)] + _0x18c775(0x351) + _0x516406 + _0x18c775(0x43a) + _0x177080 + _0x18c775(0x34c) + _0x58d3b4[_0x458cfb][_0x18c775(0x206)][_0x18c775(0x374)] + ')\x22>' + _0x4e5333 + '</td><td\x20onclick=\x22GameCopy(\x27jackpot\x27,\x20' + _0x58d3b4[_0x458cfb][_0x18c775(0x206)][_0x18c775(0x374)] + ')\x22\x20style=\x22background-color:\x20#6e6e6e;\x20width:\x2030px\x22><svg\x20style=\x22height:\x2025px\x22\x20viewBox=\x220\x200\x2024\x2024\x22\x20fill=\x22none\x22\x20xmlns=\x22http://www.w3.org/2000/svg\x22><g\x20id=\x22SVGRepo_bgCarrier\x22\x20stroke-width=\x220\x22></g><g\x20id=\x22SVGRepo_tracerCarrier\x22\x20stroke-linecap=\x22round\x22\x20stroke-linejoin=\x22round\x22></g><g\x20id=\x22SVGRepo_iconCarrier\x22>\x20<path\x20d=\x22M10.0464\x2014C8.54044\x2012.4882\x208.67609\x209.90087\x2010.3494\x208.22108L15.197\x203.35462C16.8703\x201.67483\x2019.4476\x201.53865\x2020.9536\x203.05046C22.4596\x204.56228\x2022.3239\x207.14956\x2020.6506\x208.82935L18.2268\x2011.2626\x22\x20stroke=\x22white\x22\x20stroke-width=\x221.5\x22\x20stroke-linecap=\x22round\x22></path>\x20<path\x20d=\x22M13.9536\x2010C15.4596\x2011.5118\x2015.3239\x2014.0991\x2013.6506\x2015.7789L11.2268\x2018.2121L8.80299\x2020.6454C7.12969\x2022.3252\x204.55237\x2022.4613\x203.0464\x2020.9495C1.54043\x2019.4377\x201.67609\x2016.8504\x203.34939\x2015.1706L5.77323\x2012.7373\x22\x20stroke=\x22white\x22\x20stroke-width=\x221.5\x22\x20stroke-linecap=\x22round\x22></path>\x20</g></svg></td></tr>\x0a';
        }
        if (_0x58d3b4[_0x458cfb][_0x18c775(0x1ee)] === _0x18c775(0x483)) {
            let _0x16bc03 = await TimeDiff2(_0x58d3b4[_0x458cfb][_0x18c775(0x206)][_0x18c775(0x35a)])
              , _0x3878b6 = _0x18c775(0x1ca) + _0x58d3b4[_0x458cfb]['data'][_0x18c775(0x374)] + _0x18c775(0x4a0);
            if (_0x58d3b4[_0x458cfb][_0x18c775(0x206)][_0x18c775(0x2f5)] === steamid) {
                _0x3878b6 = _0x18c775(0x1ca) + _0x58d3b4[_0x458cfb][_0x18c775(0x206)]['id_'] + _0x18c775(0x4d3);
                _0x58d3b4[_0x458cfb][_0x18c775(0x206)][_0x18c775(0x491)] === 0x0 && (_0x3878b6 = '<td\x20style=\x22background-color:\x20#6e6e6e\x22\x20onclick=\x22GiveawayPopup(' + _0x58d3b4[_0x458cfb][_0x18c775(0x206)][_0x18c775(0x374)] + _0x18c775(0x463));
                _0x58d3b4[_0x458cfb][_0x18c775(0x206)]['trade_complete'] === 0x1 && (_0x3878b6 = _0x18c775(0x428) + _0x58d3b4[_0x458cfb]['data']['tradeofferid'] + _0x18c775(0x3e2));
                _0x58d3b4[_0x458cfb][_0x18c775(0x206)][_0x18c775(0x491)] === 0x2 && (_0x3878b6 = '<td\x20style=\x22background-color:\x20#6e6e6e\x22\x20onclick=\x22ResendGiveaway(' + _0x58d3b4[_0x458cfb][_0x18c775(0x206)][_0x18c775(0x374)] + _0x18c775(0x35c));
                if (_0x58d3b4[_0x458cfb][_0x18c775(0x206)][_0x18c775(0x491)] === 0x3) {}
            } else
                _0x3878b6 = '<td\x20style=\x22background-color:\x20#6e6e6e\x22\x20onclick=\x22GiveawayPopup(' + _0x58d3b4[_0x458cfb][_0x18c775(0x206)]['id_'] + _0x18c775(0x4a0);
            _0x5e235b = _0x5e235b + _0x18c775(0x244) + _0x58d3b4[_0x458cfb][_0x18c775(0x206)][_0x18c775(0x374)] + _0x18c775(0x180) + _0x58d3b4[_0x458cfb][_0x18c775(0x206)][_0x18c775(0x505)][_0x18c775(0x615)] + _0x18c775(0x46a) + _0x58d3b4[_0x458cfb][_0x18c775(0x206)][_0x18c775(0x374)] + _0x18c775(0x283) + (_0x58d3b4[_0x458cfb]['data']['total'] / 0x64)[_0x18c775(0x3ac)](0x2) + '</td><td\x20style=\x22background-color:\x20#6e6e6e\x22\x20onclick=\x22GiveawayPopup(' + _0x58d3b4[_0x458cfb][_0x18c775(0x206)][_0x18c775(0x374)] + _0x18c775(0x180) + (0x1 / Object['keys'](_0x58d3b4[_0x458cfb][_0x18c775(0x206)]['participants'])[_0x18c775(0x469)] * 0x64)[_0x18c775(0x3ac)](0x2) + _0x18c775(0x52f) + _0x58d3b4[_0x458cfb][_0x18c775(0x206)]['id_'] + ')\x22>Giveaway</td>' + _0x3878b6 + _0x18c775(0x1ca) + _0x58d3b4[_0x458cfb]['data'][_0x18c775(0x374)] + _0x18c775(0x180) + _0x16bc03 + _0x18c775(0x50f) + _0x58d3b4[_0x458cfb]['data'][_0x18c775(0x374)] + _0x18c775(0x342);
        }
    }
    document[_0x18c775(0x425)]('user_history')[_0x18c775(0x455)] = _0x18c775(0x233) + _0x5e235b + _0x18c775(0x1b1);
}
async function GiveawayPopup(_0x651f6a) {
    const _0x329ae6 = _0x25819d;
    CloseAllModals();
    let _0x1d485f = new bootstrap['Modal'](document[_0x329ae6(0x425)]('Giveaway'),{});
    _0x1d485f[_0x329ae6(0x1ff)](),
    document['getElementById']('GiveawayTitle')[_0x329ae6(0x31e)] = _0x329ae6(0x540) + _0x651f6a;
    let _0x37082c = await fetch('/api/get_giveaway', {
        'headers': {
            'Accept': _0x329ae6(0x55e),
            'Content-Type': 'application/json'
        },
        'method': _0x329ae6(0x24e),
        'body': JSON['stringify']({
            'id_': _0x651f6a
        })
    })
      , _0x5a42a7 = (await _0x37082c[_0x329ae6(0x2ee)]())[_0x329ae6(0x206)];
    document[_0x329ae6(0x425)]('giveaway_loader')[_0x329ae6(0x379)][_0x329ae6(0x4bf)] = _0x329ae6(0x508),
    document[_0x329ae6(0x425)](_0x329ae6(0x45c))['style']['display'] = _0x329ae6(0x508);
    if (_0x5a42a7 === null)
        return document[_0x329ae6(0x425)]('giftcards_error')[_0x329ae6(0x379)]['display'] = '',
        null;
    let _0x168dd0 = _0x5a42a7;
    document['getElementById'](_0x329ae6(0x45c))[_0x329ae6(0x379)][_0x329ae6(0x4bf)] = '',
    document['getElementById']('giveaways2')[_0x329ae6(0x455)] = _0x329ae6(0x333) + _0x168dd0[_0x329ae6(0x374)] + _0x329ae6(0x4b0) + _0x329ae6(0x4fd) + _0x329ae6(0x415) + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20style=\x22font-size:\x2018px;\x20padding:\x205px;\x20font-weight:\x20bold;\x20background-color:\x20rgba(84,\x20113,\x20185,\x200.7);\x20position:\x20relative\x22>\x0a' + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20Flash\x20Giveaway' + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a' + _0x329ae6(0x4c8) + _0x168dd0[_0x329ae6(0x374)] + _0x329ae6(0x5c5) + _0x329ae6(0x48c) + _0x329ae6(0x212) + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div>\x0a' + _0x329ae6(0x192) + _0x168dd0['id_'] + _0x329ae6(0x553) + '\x0a' + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a' + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20style=\x22font-weight:\x20bold;\x20font-size:\x2016px\x22\x20id=\x22giveaway_' + _0x168dd0['id_'] + '_price2\x22>$11.62</div>\x0a' + _0x329ae6(0x2d6) + _0x329ae6(0x4bd) + _0x329ae6(0x59c) + _0x329ae6(0x219) + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20Currently\x20<a\x20id=\x22giveaway_' + _0x168dd0[_0x329ae6(0x374)] + '_participants2\x22\x20style=\x22text-decoration:\x20none\x22></a>\x20participants\x0a' + _0x329ae6(0x2d6) + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20id=\x22join_' + _0x168dd0[_0x329ae6(0x374)] + _0x329ae6(0x34d) + _0x168dd0[_0x329ae6(0x374)] + _0x329ae6(0x247) + _0x329ae6(0x361) + _0x329ae6(0x2d6) + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20style=\x22font-size:\x2016px;\x20margin-top:\x202px\x22>\x0a' + _0x329ae6(0x5fc) + _0x168dd0['id_'] + _0x329ae6(0x19a) + _0x168dd0[_0x329ae6(0x541)] + _0x329ae6(0x420) + _0x329ae6(0x2d6) + _0x329ae6(0x4bd) + _0x329ae6(0x3c8) + _0x329ae6(0x3aa) + _0x329ae6(0x4c8) + _0x168dd0['id_'] + _0x329ae6(0x3c7) + _0x329ae6(0x54b) + '\x0a' + _0x329ae6(0x3c8) + _0x329ae6(0x334) + _0x168dd0[_0x329ae6(0x374)] + '_line2\x22>\x0a' + _0x329ae6(0x3c8) + _0x329ae6(0x3aa) + _0x329ae6(0x1cd) + _0x168dd0[_0x329ae6(0x374)] + _0x329ae6(0x27d) + _0x329ae6(0x1f9) + _0x329ae6(0x3c8) + '<div>\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20style=\x22width:\x20100%;\x20text-align:\x20center;\x20padding:\x2010px;\x20padding-top:\x2025px;\x20font-size:\x2014px;\x20font-weight:\x20bold\x22>\x0a' + _0x329ae6(0x185) + _0x329ae6(0x620) + _0x329ae6(0x5ba) + '\x0a' + _0x329ae6(0x60c) + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20id=\x22giveaway_ticket2\x22></div>\x0a' + _0x329ae6(0x5bf) + '\x0a' + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a' + _0x329ae6(0x47f),
    _0x329ae6(0x461) + _0x329ae6(0x23b) + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>',
    document[_0x329ae6(0x425)]('giveaway_link')['style'][_0x329ae6(0x4bf)] = '',
    document[_0x329ae6(0x425)](_0x329ae6(0x316))[_0x329ae6(0x455)] = '<svg\x20onclick=\x22GameCopy(\x27giveaway\x27,\x20' + _0x168dd0[_0x329ae6(0x374)] + ')\x22\x20style=\x22height:\x2025px;\x20cursor:\x20pointer\x22\x20viewBox=\x220\x200\x2024\x2024\x22\x20fill=\x22none\x22\x20xmlns=\x22http://www.w3.org/2000/svg\x22><g\x20id=\x22SVGRepo_bgCarrier\x22\x20stroke-width=\x220\x22></g><g\x20id=\x22SVGRepo_tracerCarrier\x22\x20stroke-linecap=\x22round\x22\x20stroke-linejoin=\x22round\x22></g><g\x20id=\x22SVGRepo_iconCarrier\x22>\x20<path\x20d=\x22M10.0464\x2014C8.54044\x2012.4882\x208.67609\x209.90087\x2010.3494\x208.22108L15.197\x203.35462C16.8703\x201.67483\x2019.4476\x201.53865\x2020.9536\x203.05046C22.4596\x204.56228\x2022.3239\x207.14956\x2020.6506\x208.82935L18.2268\x2011.2626\x22\x20stroke=\x22white\x22\x20stroke-width=\x221.5\x22\x20stroke-linecap=\x22round\x22></path>\x20<path\x20d=\x22M13.9536\x2010C15.4596\x2011.5118\x2015.3239\x2014.0991\x2013.6506\x2015.7789L11.2268\x2018.2121L8.80299\x2020.6454C7.12969\x2022.3252\x204.55237\x2022.4613\x203.0464\x2020.9495C1.54043\x2019.4377\x201.67609\x2016.8504\x203.34939\x2015.1706L5.77323\x2012.7373\x22\x20stroke=\x22white\x22\x20stroke-width=\x221.5\x22\x20stroke-linecap=\x22round\x22></path>\x20</g></svg>\x0a',
    document['getElementById'](_0x329ae6(0x186) + _0x168dd0[_0x329ae6(0x374)] + '_2')[_0x329ae6(0x379)][_0x329ae6(0x4bf)] = '',
    document[_0x329ae6(0x425)](_0x329ae6(0x186) + _0x168dd0[_0x329ae6(0x374)] + _0x329ae6(0x457))[_0x329ae6(0x31e)] = Object[_0x329ae6(0x17a)](_0x168dd0[_0x329ae6(0x36a)])[_0x329ae6(0x469)],
    document[_0x329ae6(0x425)](_0x329ae6(0x186) + _0x168dd0[_0x329ae6(0x374)] + '_price2')[_0x329ae6(0x31e)] = '$' + (_0x168dd0[_0x329ae6(0x206)][_0x329ae6(0x17f)] / 0x64)[_0x329ae6(0x3ac)](0x2);
    let _0x31f8ef = _0x329ae6(0x626) + _0x168dd0[_0x329ae6(0x206)]['id_'] + _0x329ae6(0x29d);
    document[_0x329ae6(0x425)](_0x329ae6(0x186) + _0x168dd0[_0x329ae6(0x374)] + _0x329ae6(0x194))[_0x329ae6(0x455)] = _0x329ae6(0x246) + _0x168dd0[_0x329ae6(0x206)][_0x329ae6(0x290)] + _0x329ae6(0x549) + _0x31f8ef + '\x22>',
    RGiveaway2(_0x168dd0[_0x329ae6(0x374)], _0x168dd0[_0x329ae6(0x56f)]),
    EnableToolTips(_0x329ae6(0x466));
    let _0x57b0ff = [];
    for (let _0x2219ca = 0x0; _0x2219ca < _0x168dd0['roll'][_0x329ae6(0x3a2)][_0x329ae6(0x469)]; _0x2219ca++) {
        _0x57b0ff[_0x329ae6(0x1d1)]('<div\x20class=\x22roll_game\x22\x20\x20style=\x22font-size:\x2018px;\x20width:\x20100%;\x20text-align:\x20center;\x20outline:\x201px\x20solid\x20#5471b9\x22>\x0a' + _0x329ae6(0x496) + _0x168dd0[_0x329ae6(0x505)][_0x329ae6(0x3a2)][_0x2219ca] + _0x329ae6(0x18f) + _0x329ae6(0x1aa));
    }
    let _0x56c8e3 = 0x19 + _0x168dd0[_0x329ae6(0x505)][_0x329ae6(0x5d5)] * 7.5
      , _0x34ab8f = _0x329ae6(0x454) + _0x56c8e3 + _0x329ae6(0x265);
    for (let _0x475443 = 0x0; _0x475443 < _0x168dd0[_0x329ae6(0x505)][_0x329ae6(0x27b)][_0x329ae6(0x469)]; _0x475443++) {
        _0x34ab8f = _0x34ab8f + _0x57b0ff[_0x168dd0['roll'][_0x329ae6(0x27b)][_0x475443]];
    }
    document['getElementById'](_0x329ae6(0x186) + _0x168dd0[_0x329ae6(0x374)] + _0x329ae6(0x468))['innerHTML'] = _0x34ab8f,
    document[_0x329ae6(0x425)]('giveaway_' + _0x168dd0[_0x329ae6(0x374)] + '_roll2')[_0x329ae6(0x379)][_0x329ae6(0x4bf)] = _0x329ae6(0x4ed),
    document[_0x329ae6(0x425)](_0x329ae6(0x186) + _0x168dd0[_0x329ae6(0x374)] + _0x329ae6(0x4c6))[_0x329ae6(0x379)][_0x329ae6(0x4bf)] = '',
    document['getElementById'](_0x329ae6(0x57b))[_0x329ae6(0x455)] = _0x329ae6(0x401) + _0x168dd0['server_random_hashed'] + '</a>',
    document[_0x329ae6(0x425)](_0x329ae6(0x447))['innerText'] = _0x329ae6(0x4c9) + _0x168dd0[_0x329ae6(0x374)],
    await new Promise(_0x297b7b => setTimeout(_0x297b7b, 0xea6)),
    document[_0x329ae6(0x425)](_0x329ae6(0x2e3))[_0x329ae6(0x455)] = _0x329ae6(0x2d1) + await TimeDiff(_0x168dd0[_0x329ae6(0x35a)]) + _0x329ae6(0x45d),
    document[_0x329ae6(0x425)](_0x329ae6(0x445))[_0x329ae6(0x455)] = _0x329ae6(0x573) + _0x168dd0['server_random'] + '-' + _0x168dd0[_0x329ae6(0x44f)] + '</a>',
    document[_0x329ae6(0x425)]('giveaway_verify2')['style'][_0x329ae6(0x4bf)] = '',
    document[_0x329ae6(0x425)](_0x329ae6(0x2f1))[_0x329ae6(0x455)] = _0x329ae6(0x2d8) + _0x168dd0[_0x329ae6(0x206)][_0x329ae6(0x374)] + _0x329ae6(0x5c7),
    document['getElementById'](_0x329ae6(0x186) + _0x168dd0[_0x329ae6(0x374)] + _0x329ae6(0x39d))['innerText'] = _0x329ae6(0x589) + _0x168dd0[_0x329ae6(0x505)]['winner_username'],
    document[_0x329ae6(0x425)](_0x329ae6(0x5e8))[_0x329ae6(0x31e)] = 'Ticket:\x20' + _0x168dd0[_0x329ae6(0x300)];
}
async function PendingTrades(_0x5723ed) {
    const _0x46d316 = _0x25819d;
    let _0x451ae8 = [];
    if (_0x5723ed === undefined) {
        let _0x5c8f15 = await fetch(_0x46d316(0x2f4));
        _0x451ae8 = (await _0x5c8f15[_0x46d316(0x2ee)]())[_0x46d316(0x206)];
    } else
        _0x451ae8 = _0x5723ed;
    let _0x2313dc = '';
    for (let _0x57af8d = 0x0; _0x57af8d < _0x451ae8['length']; _0x57af8d++) {
        _0x2313dc = _0x2313dc + _0x46d316(0x2e7) + _0x46d316(0x1f5) + _0x451ae8[_0x57af8d][_0x46d316(0x39a)] + _0x46d316(0x1c4) + _0x46d316(0x399) + _0x451ae8[_0x57af8d][_0x46d316(0x29a)] + '_full.jpg\x22\x20style=\x22height:\x2030px;\x20width:\x2030px;\x20border-radius:\x2050%\x22>\x0a' + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a' + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>';
    }
    document[_0x46d316(0x425)]('jackpot_pending_trades')['innerHTML'] = _0x2313dc,
    EnableToolTips(_0x46d316(0x528));
}
async function Games() {
    const _0x541de3 = _0x25819d;
    let _0x58c418 = await fetch(_0x541de3(0x4b2))
      , _0xd70a1d = await _0x58c418[_0x541de3(0x2ee)]();
    document[_0x541de3(0x425)]('battle_total')[_0x541de3(0x31e)] = (_0xd70a1d[_0x541de3(0x206)][_0x541de3(0x232)] / 0x64)['toFixed'](0x2),
    battle_total = '$' + (_0xd70a1d[_0x541de3(0x206)][_0x541de3(0x232)] / 0x64)[_0x541de3(0x3ac)](0x2),
    document[_0x541de3(0x425)](_0x541de3(0x3b2))[_0x541de3(0x455)] = _0x541de3(0x315) + '$' + (_0xd70a1d[_0x541de3(0x206)][_0x541de3(0x232)] / 0x64)[_0x541de3(0x3ac)](0x2) + '</a>',
    document[_0x541de3(0x425)]('battle_len')[_0x541de3(0x31e)] = _0xd70a1d['data'][_0x541de3(0x5e0)],
    document[_0x541de3(0x555)] = '$' + (_0xd70a1d['data'][_0x541de3(0x232)] / 0x64)[_0x541de3(0x3ac)](0x2) + _0x541de3(0x40e);
    for (let _0x1320f5 = 0x0; _0x1320f5 < _0xd70a1d[_0x541de3(0x206)][_0x541de3(0x206)][_0x541de3(0x469)]; _0x1320f5++) {
        DisplayGame(_0xd70a1d[_0x541de3(0x206)][_0x541de3(0x206)][_0x1320f5], undefined, !![]),
        active_games[_0xd70a1d[_0x541de3(0x206)][_0x541de3(0x206)][_0x1320f5][_0x541de3(0x374)]] = _0xd70a1d[_0x541de3(0x206)][_0x541de3(0x206)][_0x1320f5];
    }
}
async function DisplayGame(_0x3cf33e, _0x7e6d2, _0x501b5d) {
    const _0x8aeed9 = _0x25819d;
    let _0x4ba24a = 0x0
      , _0x3ca1bb = ''
      , _0x3e1582 = ''
      , _0x382dd0 = {}
      , _0x5a2000 = {}
      , _0x5c9e73 = [];
    for (let _0xe63491 = 0x1; _0xe63491 < _0x3cf33e[_0x8aeed9(0x62d)] + 0x1; ++_0xe63491) {
        _0x3cf33e['player_' + _0xe63491 + _0x8aeed9(0x20b)] === 0x0 && (_0x3cf33e[_0x8aeed9(0x423)] === 0x3 ? _0x3ca1bb = _0x3ca1bb + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20style=\x22margin:\x203px\x22>\x0a' + _0x8aeed9(0x40f) + _0x8aeed9(0x586) : _0x3ca1bb = _0x3ca1bb + _0x8aeed9(0x394) + _0x8aeed9(0x2a0) + Number(_0xe63491) + ',\x20' + _0x3cf33e['id_'] + ',\x20' + _0x3cf33e[_0x8aeed9(0x232)] + _0x8aeed9(0x2cf) + _0x8aeed9(0x586));
        _0x3cf33e[_0x8aeed9(0x4f8) + _0xe63491 + _0x8aeed9(0x20b)] === 0x1 && (_0x4ba24a = _0x4ba24a + 0x1,
        _0x3ca1bb = _0x3ca1bb + _0x8aeed9(0x41e) + _0x8aeed9(0x1b9) + _0x3cf33e['id_'] + _0x8aeed9(0x21e) + _0xe63491 + _0x8aeed9(0x22e) + _0x8aeed9(0x5dd) + _0x3cf33e[_0x8aeed9(0x4f8) + _0xe63491 + '_data'][_0x8aeed9(0x29a)] + _0x8aeed9(0x627) + _0x8aeed9(0x586),
        _0x5c9e73['push']([_0x3cf33e['player_' + _0xe63491 + _0x8aeed9(0x3f9)], _0x3cf33e[_0x8aeed9(0x374)], _0xe63491]));
        if (_0x3cf33e[_0x8aeed9(0x4f8) + _0xe63491 + _0x8aeed9(0x20b)] === 0x2) {
            _0x4ba24a = _0x4ba24a + 0x1,
            _0x3ca1bb = _0x3ca1bb + _0x8aeed9(0x394) + _0x8aeed9(0x3a8) + _0x8aeed9(0x5dd) + _0x3cf33e[_0x8aeed9(0x4f8) + _0xe63491 + _0x8aeed9(0x48b)][_0x8aeed9(0x29a)] + '_full.jpg\x22>\x0a' + _0x8aeed9(0x586);
            let _0x167328 = _0x3cf33e['roll']['winner_n'];
            _0x167328 = _0x167328 + 0x1,
            _0x5a2000 = _0x3cf33e[_0x8aeed9(0x4f8) + _0x167328 + _0x8aeed9(0x48b)];
        }
        for (let _0x4f0a1d = 0x0; _0x4f0a1d < _0x3cf33e[_0x8aeed9(0x4f8) + _0xe63491 + '_items'][_0x8aeed9(0x469)]; ++_0x4f0a1d) {
            _0x3cf33e[_0x8aeed9(0x4f8) + _0xe63491 + _0x8aeed9(0x1bb)][_0x4f0a1d][_0x8aeed9(0x17f)]in _0x382dd0 ? _0x382dd0[_0x3cf33e[_0x8aeed9(0x4f8) + _0xe63491 + _0x8aeed9(0x1bb)][_0x4f0a1d][_0x8aeed9(0x17f)]][_0x8aeed9(0x1d1)](_0x3cf33e[_0x8aeed9(0x4f8) + _0xe63491 + _0x8aeed9(0x1bb)][_0x4f0a1d]) : _0x382dd0[_0x3cf33e[_0x8aeed9(0x4f8) + _0xe63491 + _0x8aeed9(0x1bb)][_0x4f0a1d][_0x8aeed9(0x17f)]] = [_0x3cf33e[_0x8aeed9(0x4f8) + _0xe63491 + _0x8aeed9(0x1bb)][_0x4f0a1d]];
        }
    }
    let _0x4d7916 = Object[_0x8aeed9(0x17a)](_0x382dd0);
    _0x4d7916 = _0x4d7916[_0x8aeed9(0x477)](function(_0x3b687d) {
        return parseInt(_0x3b687d, 0xa);
    }),
    _0x4d7916['sort'](function(_0x5f23c1, _0x570e26) {
        return _0x570e26 - _0x5f23c1;
    });
    let _0x1aa272 = 0x0
      , _0x31ab5b = 0x0;
    for (let _0x29ff41 = 0x0; _0x29ff41 < _0x4d7916[_0x8aeed9(0x469)]; ++_0x29ff41) {
        for (let _0x22fa1f = 0x0; _0x22fa1f < _0x382dd0[_0x4d7916[_0x29ff41]]['length']; ++_0x22fa1f) {
            _0x31ab5b = _0x31ab5b + 0x1;
            if (_0x1aa272 === 0x5)
                continue;
            _0x3e1582 = _0x3e1582 + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20data-bs-custom-class=\x22custom-tooltip\x22\x20data-bs-toggle=\x22tooltip\x22\x20data-bs-html=\x22true\x22\x20title=\x22<b>' + _0x382dd0[_0x4d7916[_0x29ff41]][_0x22fa1f][_0x8aeed9(0x290)] + '\x20|\x20$' + +(_0x382dd0[_0x4d7916[_0x29ff41]][_0x22fa1f][_0x8aeed9(0x17f)] / 0x64)[_0x8aeed9(0x3ac)](0x2) + _0x8aeed9(0x1c4) + _0x8aeed9(0x1a7) + _0x382dd0[_0x4d7916[_0x29ff41]][_0x22fa1f][_0x8aeed9(0x374)] + _0x8aeed9(0x2bc) + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a',
            _0x1aa272 = _0x1aa272 + 0x1;
        }
    }
    _0x1aa272 === 0x5 && (_0x31ab5b > 0x5 && (_0x3e1582 = _0x3e1582 + _0x8aeed9(0x5b7) + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20style=\x22max-height:\x2020px;\x20min-height:\x200px;\x20height:\x202vw\x22>\x0a' + '\x0a' + _0x8aeed9(0x1fe) + _0x8aeed9(0x3dc) + _0x8aeed9(0x301) + (_0x31ab5b - 0x5) + _0x8aeed9(0x460) + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a' + _0x8aeed9(0x586)));
    let _0x450478 = ''
      , _0x583934 = _0x8aeed9(0x5f8);
    _0x3cf33e['is_doubledown'] === !![] && (_0x583934 = 'rgba(84,\x20113,\x20185,\x200.3)');
    let _0xbb9a51 = !![];
    document[_0x8aeed9(0x425)]('game_' + _0x3cf33e[_0x8aeed9(0x374)]) === null && (_0xbb9a51 = ![]);
    _0x7e6d2 === !![] && (_0xbb9a51 = ![]);
    if (_0xbb9a51 === !![]) {
        if (_0x4ba24a === _0x3cf33e[_0x8aeed9(0x62d)]) {
            let _0x2a8971 = '';
            _0x3cf33e['status'] === 0x0 && (_0x2a8971 = _0x8aeed9(0x414) + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20Joining' + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>' + _0x8aeed9(0x4c5) + _0x8aeed9(0x57a) + _0x8aeed9(0x3f3)),
            _0x3cf33e[_0x8aeed9(0x423)] === 0x1 && (_0x2a8971 = _0x8aeed9(0x204) + _0x3cf33e[_0x8aeed9(0x374)] + '\x22>' + _0x8aeed9(0x2cc) + _0x8aeed9(0x3f3) + _0x8aeed9(0x492) + _0x3cf33e['id_'] + '\x22>' + _0x8aeed9(0x2cc) + _0x8aeed9(0x3f3)),
            _0x3cf33e[_0x8aeed9(0x423)] === 0x2 && (_0x2a8971 = _0x8aeed9(0x414) + _0x8aeed9(0x3db) + _0x8aeed9(0x3f3) + '<div\x20class=\x22btn\x20hover_w2\x20big_nav\x22\x20style=\x22min-width:\x20100px;\x20font-size:\x2015px;\x20color:\x20white;\x20font-weight:\x20bold\x22>' + _0x8aeed9(0x3db) + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>'),
            _0x450478 = _0x8aeed9(0x348) + _0x583934 + _0x8aeed9(0x563) + _0x8aeed9(0x387) + _0x8aeed9(0x451) + _0x3ca1bb + '\x0a' + _0x8aeed9(0x354) + _0x8aeed9(0x216) + '\x0a' + _0x8aeed9(0x354) + _0x8aeed9(0x41d) + _0x3e1582 + _0x8aeed9(0x354) + _0x8aeed9(0x294) + _0x8aeed9(0x4b5) + _0x8aeed9(0x5b4) + (_0x3cf33e[_0x8aeed9(0x232)] / 0x64)[_0x8aeed9(0x3ac)](0x2) + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a' + _0x8aeed9(0x375) + '\x0a' + _0x8aeed9(0x270) + _0x8aeed9(0x4ad) + _0x3cf33e[_0x8aeed9(0x374)] + _0x8aeed9(0x247) + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20View\x0a' + _0x8aeed9(0x270) + _0x8aeed9(0x4c2) + _0x3cf33e[_0x8aeed9(0x374)] + _0x8aeed9(0x247) + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20View\x0a' + _0x8aeed9(0x270) + _0x8aeed9(0x4a8) + '\x0a' + _0x8aeed9(0x270) + _0x2a8971 + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a' + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a' + _0x8aeed9(0x43c);
        } else {
            let _0x4a37f0 = '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22btn\x20hover_w2\x20small_nav\x22\x20style=\x22border:\x201px\x20solid\x20#5471b9;\x20background-color:\x20rgba(84,\x20113,\x20185,\x200.7);\x20width:\x2080px;\x20font-size:\x2015px;\x20font-weight:\x20bold\x22\x20onclick=\x22InventoryPos(\x27next\x27,\x20' + _0x3cf33e[_0x8aeed9(0x374)] + ',\x20' + _0x3cf33e[_0x8aeed9(0x232)] + _0x8aeed9(0x247) + _0x8aeed9(0x255) + _0x8aeed9(0x270) + _0x8aeed9(0x1ef) + _0x3cf33e[_0x8aeed9(0x374)] + ',\x20' + _0x3cf33e[_0x8aeed9(0x232)] + _0x8aeed9(0x247) + _0x8aeed9(0x255) + _0x8aeed9(0x270);
            _0x3cf33e[_0x8aeed9(0x423)] === 0x3 && (_0x4a37f0 = _0x8aeed9(0x414) + _0x8aeed9(0x3db) + _0x8aeed9(0x3f3) + _0x8aeed9(0x4c5) + _0x8aeed9(0x3db) + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>'),
            _0x450478 = _0x8aeed9(0x348) + _0x583934 + _0x8aeed9(0x563) + _0x8aeed9(0x4f1) + _0x8aeed9(0x451) + _0x3ca1bb + '\x0a' + _0x8aeed9(0x354) + _0x8aeed9(0x216) + '\x0a' + _0x8aeed9(0x354) + _0x8aeed9(0x5a9) + _0x3e1582 + _0x8aeed9(0x354) + _0x8aeed9(0x294) + _0x8aeed9(0x1a6) + _0x8aeed9(0x5b4) + (_0x3cf33e[_0x8aeed9(0x232)] / 0x64)[_0x8aeed9(0x3ac)](0x2) + _0x8aeed9(0x270) + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20style=\x22padding:\x204px\x22>\x0a' + '\x0a' + _0x8aeed9(0x270) + _0x8aeed9(0x4ad) + _0x3cf33e['id_'] + _0x8aeed9(0x247) + _0x8aeed9(0x2ac) + _0x8aeed9(0x270) + _0x8aeed9(0x4c2) + _0x3cf33e['id_'] + _0x8aeed9(0x247) + _0x8aeed9(0x2ac) + _0x8aeed9(0x270) + _0x8aeed9(0x4a8) + '\x0a' + _0x8aeed9(0x270) + _0x4a37f0 + _0x8aeed9(0x354) + _0x8aeed9(0x2d6) + _0x8aeed9(0x43c);
        }
    } else {
        if (_0x4ba24a === _0x3cf33e['entries']) {
            let _0x54b42d = '';
            _0x3cf33e[_0x8aeed9(0x423)] === 0x0 && (_0x54b42d = '<div\x20class=\x22btn\x20hover_w2\x20small_nav\x22\x20style=\x22min-width:\x20100px;\x20font-size:\x2015px;\x20color:\x20white;\x20font-weight:\x20bold\x22>' + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20Joining' + _0x8aeed9(0x3f3) + _0x8aeed9(0x4c5) + _0x8aeed9(0x57a) + _0x8aeed9(0x3f3)),
            _0x3cf33e[_0x8aeed9(0x423)] === 0x1 && (_0x54b42d = _0x8aeed9(0x204) + _0x3cf33e[_0x8aeed9(0x374)] + '\x22>' + _0x8aeed9(0x2cc) + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>' + '<div\x20class=\x22btn\x20hover_w2\x20big_nav\x22\x20style=\x22min-width:\x20100px;\x20font-size:\x2015px;\x20color:\x20white;\x20font-weight:\x20bold\x22\x20id=\x22roll_countdown_' + _0x3cf33e[_0x8aeed9(0x374)] + '\x22>' + _0x8aeed9(0x2cc) + _0x8aeed9(0x3f3)),
            _0x3cf33e[_0x8aeed9(0x423)] === 0x2 && (_0x54b42d = _0x8aeed9(0x4b1) + '<div\x20style=\x22margin:\x203px;\x20position:\x20absolute\x22>\x0a' + _0x8aeed9(0x3a8) + _0x8aeed9(0x5dd) + _0x5a2000[_0x8aeed9(0x29a)] + '_full.jpg\x22>\x0a' + _0x8aeed9(0x621) + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div></div>' + '<div\x20class=\x22medium_nav\x22><div\x20class=\x22hover_w2\x22\x20style=\x22min-width:\x20100px;\x20min-height:\x2070px;\x20font-size:\x2015px;\x20color:\x20white;\x20font-weight:\x20bold;\x20justify-content:\x20center;\x20justify-items:\x20center;\x20display:\x20flex\x22>' + _0x8aeed9(0x567) + _0x8aeed9(0x3a8) + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<img\x20style=\x22max-height:\x2065px;\x20min-height:\x2045px;\x20height:\x2010vw;\x20border-radius:\x2050%\x22\x20src=\x22https://avatars.steamstatic.com/' + _0x5a2000[_0x8aeed9(0x29a)] + '_full.jpg\x22>\x0a' + _0x8aeed9(0x621) + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div></div>'),
            _0x450478 = _0x8aeed9(0x191) + _0x3cf33e['id_'] + _0x8aeed9(0x27a) + _0x8aeed9(0x329) + _0x583934 + _0x8aeed9(0x563) + _0x8aeed9(0x387) + _0x8aeed9(0x451) + _0x3ca1bb + '\x0a' + _0x8aeed9(0x354) + _0x8aeed9(0x216) + '\x0a' + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a' + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20style=\x22display:\x20flex;\x20padding-top:\x2010px;\x20padding-bottom:\x2010px;\x20justify-content:\x20center\x22\x20class=\x22\x20width_50_100\x22>\x0a' + _0x3e1582 + _0x8aeed9(0x354) + _0x8aeed9(0x187) + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20style=\x22padding:\x203px;\x20color:\x20white;\x20margin-top:\x206px;\x20font-size:\x2018px;\x20font-weight:\x20bold\x22>\x0a' + _0x8aeed9(0x5b4) + (_0x3cf33e[_0x8aeed9(0x232)] / 0x64)[_0x8aeed9(0x3ac)](0x2) + _0x8aeed9(0x270) + _0x8aeed9(0x375) + '\x0a' + _0x8aeed9(0x270) + _0x8aeed9(0x4ad) + _0x3cf33e[_0x8aeed9(0x374)] + _0x8aeed9(0x247) + _0x8aeed9(0x2ac) + _0x8aeed9(0x270) + _0x8aeed9(0x4c2) + _0x3cf33e[_0x8aeed9(0x374)] + _0x8aeed9(0x247) + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20View\x0a' + _0x8aeed9(0x270) + _0x8aeed9(0x4a8) + '\x0a' + _0x8aeed9(0x270) + _0x54b42d + _0x8aeed9(0x354) + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a' + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div></div>\x0a' + _0x8aeed9(0x1aa);
        } else {
            let _0xaffbdc = _0x8aeed9(0x1f7) + _0x3cf33e[_0x8aeed9(0x374)] + ',\x20' + _0x3cf33e[_0x8aeed9(0x232)] + _0x8aeed9(0x247) + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20Join\x0a' + _0x8aeed9(0x270) + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22btn\x20hover_w2\x20big_nav\x22\x20style=\x22border:\x201px\x20solid\x20#5471b9;\x20background-color:\x20rgba(84,\x20113,\x20185,\x200.7);\x20width:\x20100px;\x20font-size:\x2016px;\x20font-weight:\x20bold;\x20padding:\x207px\x22\x20onclick=\x22InventoryPos(\x27next\x27,\x20' + _0x3cf33e[_0x8aeed9(0x374)] + ',\x20' + _0x3cf33e['total'] + ')\x22>\x0a' + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20Join\x0a' + _0x8aeed9(0x270);
            _0x3cf33e[_0x8aeed9(0x423)] === 0x3 && (_0xaffbdc = '<div\x20class=\x22btn\x20hover_w2\x20small_nav\x22\x20style=\x22min-width:\x20100px;\x20font-size:\x2015px;\x20color:\x20white;\x20font-weight:\x20bold\x22>' + _0x8aeed9(0x3db) + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>' + '<div\x20class=\x22btn\x20hover_w2\x20big_nav\x22\x20style=\x22min-width:\x20100px;\x20font-size:\x2015px;\x20color:\x20white;\x20font-weight:\x20bold\x22>' + _0x8aeed9(0x3db) + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>'),
            _0x450478 = '<div\x20style=\x22padding-top:\x2010px;\x20opacity:\x200\x22\x20id=\x22game_' + _0x3cf33e[_0x8aeed9(0x374)] + _0x8aeed9(0x27a) + _0x8aeed9(0x329) + _0x583934 + _0x8aeed9(0x563) + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22flex_or_block2\x22\x20style=\x22align-items:\x20center;justify-content:\x20center;\x20height:\x20100%;\x20min-height:\x2090px;\x20padding:\x2010px\x2010px\x22>\x0a' + _0x8aeed9(0x451) + _0x3ca1bb + '\x0a' + _0x8aeed9(0x354) + _0x8aeed9(0x216) + '\x0a' + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a' + _0x8aeed9(0x5a9) + _0x3e1582 + _0x8aeed9(0x354) + _0x8aeed9(0x294) + _0x8aeed9(0x1a6) + _0x8aeed9(0x5b4) + (_0x3cf33e[_0x8aeed9(0x232)] / 0x64)[_0x8aeed9(0x3ac)](0x2) + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a' + _0x8aeed9(0x375) + '\x0a' + _0x8aeed9(0x270) + _0x8aeed9(0x4ad) + _0x3cf33e['id_'] + _0x8aeed9(0x247) + _0x8aeed9(0x2ac) + _0x8aeed9(0x270) + _0x8aeed9(0x4c2) + _0x3cf33e[_0x8aeed9(0x374)] + _0x8aeed9(0x247) + _0x8aeed9(0x2ac) + _0x8aeed9(0x270) + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20style=\x22padding:\x203px\x22>\x0a' + '\x0a' + _0x8aeed9(0x270) + _0xaffbdc + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a' + _0x8aeed9(0x2d6) + _0x8aeed9(0x43c) + _0x8aeed9(0x1aa);
        }
    }
    let _0x511526 = '';
    for (let _0x1aa6e1 = 0x1; _0x1aa6e1 < _0x3cf33e[_0x8aeed9(0x62d)] + 0x1; ++_0x1aa6e1) {
        _0x3cf33e[_0x8aeed9(0x4f8) + _0x1aa6e1 + _0x8aeed9(0x20b)] === 0x0 && (_0x511526 = _0x511526 + '<div\x20style=\x22margin:\x203px;\x20justify-content:\x20center;\x20display:\x20flex\x22\x20id=\x22position_select' + Number(_0x1aa6e1) + '\x22\x20onclick=\x22PositionSelect(' + Number(_0x1aa6e1) + _0x8aeed9(0x180) + '<div\x20class=\x22hover_green\x22\x20style=\x22height:\x2085px;\x20width:\x2085px;\x20border-radius:\x2050%;\x20border:\x202px\x20solid\x20rgba(84,\x20113,\x20185,\x200.7);\x20cursor:\x20pointer\x22></div>' + '</div>'),
        _0x3cf33e['player_' + _0x1aa6e1 + _0x8aeed9(0x20b)] === 0x1 && (_0x511526 = _0x511526 + _0x8aeed9(0x269) + Number(_0x1aa6e1) + _0x8aeed9(0x27a) + _0x8aeed9(0x538) + _0x3cf33e[_0x8aeed9(0x374)] + _0x8aeed9(0x21e) + _0x1aa6e1 + _0x8aeed9(0x5ec) + _0x8aeed9(0x267) + _0x3cf33e[_0x8aeed9(0x4f8) + _0x1aa6e1 + _0x8aeed9(0x48b)]['avatar'] + _0x8aeed9(0x627) + _0x8aeed9(0x46d)),
        _0x3cf33e[_0x8aeed9(0x4f8) + _0x1aa6e1 + _0x8aeed9(0x20b)] === 0x2 && (_0x511526 = _0x511526 + _0x8aeed9(0x269) + Number(_0x1aa6e1) + _0x8aeed9(0x27a) + _0x8aeed9(0x476) + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<img\x20style=\x22height:\x2085px;\x20border-radius:\x2050%\x22\x20src=\x22https://avatars.steamstatic.com/' + _0x3cf33e[_0x8aeed9(0x4f8) + _0x1aa6e1 + _0x8aeed9(0x48b)][_0x8aeed9(0x29a)] + _0x8aeed9(0x627) + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>');
    }
    game_in_view_inventory === _0x3cf33e[_0x8aeed9(0x374)] && (document['getElementById'](_0x8aeed9(0x418))[_0x8aeed9(0x455)] = _0x511526);
    if (_0xbb9a51 === !![])
        document[_0x8aeed9(0x425)](_0x8aeed9(0x443) + _0x3cf33e['id_'])[_0x8aeed9(0x455)] = _0x450478;
    else {
        if (_0x3cf33e[_0x8aeed9(0x423)] === 0x2) {
            RecentBattles(!![], _0x501b5d, _0x3cf33e[_0x8aeed9(0x374)]);
            if (_0x7e6d2 === !![]) {
                await new Promise(_0x17fb42 => setTimeout(_0x17fb42, 0x96));
                try {
                    document['getElementById'](_0x8aeed9(0x443) + _0x3cf33e[_0x8aeed9(0x374)])['remove']();
                } catch {}
                document[_0x8aeed9(0x425)](_0x8aeed9(0x3d2))['innerHTML'] = document[_0x8aeed9(0x425)]('battles_exp')[_0x8aeed9(0x455)] + _0x450478,
                unfade(_0x3cf33e[_0x8aeed9(0x374)]);
            } else
                document[_0x8aeed9(0x425)](_0x8aeed9(0x3d2))[_0x8aeed9(0x455)] = document[_0x8aeed9(0x425)]('battles_exp')[_0x8aeed9(0x455)] + _0x450478,
                unfade(_0x3cf33e[_0x8aeed9(0x374)]);
        } else
            document[_0x8aeed9(0x425)](_0x8aeed9(0x20d))['innerHTML'] = document['getElementById'](_0x8aeed9(0x20d))[_0x8aeed9(0x455)] + _0x450478,
            unfade(_0x3cf33e[_0x8aeed9(0x374)]);
    }
    active_games[_0x3cf33e[_0x8aeed9(0x374)]] = _0x3cf33e;
    for (let _0x15b07d = 0x0; _0x15b07d < _0x5c9e73['length']; ++_0x15b07d) {
        RGames(_0x5c9e73[_0x15b07d][0x0], _0x5c9e73[_0x15b07d][0x1], _0x5c9e73[_0x15b07d][0x2]);
    }
    EnableToolTips(_0x8aeed9(0x20d)),
    EnableToolTips(_0x8aeed9(0x3d2));
}
async function EnableToolTips(_0x4f4723) {
    const _0x2138a3 = _0x25819d;
    let _0x72940f = document['getElementById'](_0x4f4723)[_0x2138a3(0x221)](_0x2138a3(0x336));
    _0x4f4723 === _0x2138a3(0x38d) && (_0x72940f = document[_0x2138a3(0x35b)][_0x2138a3(0x221)](_0x2138a3(0x336)));
    for (let _0x526f34 = 0x0; _0x526f34 < _0x72940f['length']; ++_0x526f34) {
        _0x72940f[_0x526f34][_0x2138a3(0x236)]();
    }
    var _0x15233f = [][_0x2138a3(0x61f)][_0x2138a3(0x612)](document[_0x2138a3(0x425)](_0x4f4723)[_0x2138a3(0x36c)](_0x2138a3(0x18d)))
      , _0x453864 = _0x15233f[_0x2138a3(0x477)](function(_0x5628b3) {
        const _0x1764cc = _0x2138a3;
        if (_0x4f4723 === 'jackpot_wheel_images')
            return new bootstrap[(_0x1764cc(0x426))](_0x5628b3,{
                'placement': _0x1764cc(0x5bd),
                'fallbackPlacements': [_0x1764cc(0x5bd), 'bottom', _0x1764cc(0x5a8), 'right'],
                'selector': ![]
            });
        if (_0x4f4723 === _0x1764cc(0x552))
            return new bootstrap[(_0x1764cc(0x426))](_0x5628b3,{
                'placement': 'top',
                'fallbackPlacements': ['top', _0x1764cc(0x4e1), _0x1764cc(0x5a8), _0x1764cc(0x3e5)],
                'selector': ![]
            });
        if (_0x4f4723 === _0x1764cc(0x528))
            return new bootstrap['Tooltip'](_0x5628b3,{
                'placement': _0x1764cc(0x5bd),
                'fallbackPlacements': [_0x1764cc(0x5bd), _0x1764cc(0x4e1), _0x1764cc(0x5a8), _0x1764cc(0x3e5)],
                'selector': ![]
            });
        return new bootstrap[(_0x1764cc(0x426))](_0x5628b3,{
            'container': _0x5628b3,
            'placement': _0x1764cc(0x5bd),
            'fallbackPlacements': [_0x1764cc(0x5bd), 'right', _0x1764cc(0x5a8), _0x1764cc(0x4e1)],
            'selector': ![]
        });
    });
}
async function DisplayChatW(_0x5ba708) {
    const _0x559baf = _0x25819d;
    let _0x965c74 = document['getElementById'](_0x559baf(0x4b6))[_0x559baf(0x455)];
    if (_0x5ba708[_0x559baf(0x4fc)] === _0x559baf(0x2c1)) {
        if (_0x5ba708[_0x559baf(0x62a)] === _0x559baf(0x534))
            return await DisplayChat();
        _0x965c74 = _0x965c74 + _0x559baf(0x4d4) + _0x559baf(0x2dd) + _0x559baf(0x5c2) + _0x559baf(0x225) + _0x559baf(0x1fe) + '\x0a' + _0x559baf(0x279) + _0x559baf(0x237) + _0x559baf(0x373) + _0x559baf(0x59e) + '\x0a' + _0x559baf(0x47d) + '\x20\x20/*\x20This\x20is\x20the\x20dangerous\x20one\x20in\x20WebKit,\x20as\x20it\x20breaks\x20things\x20wherever\x20*/\x0a' + _0x559baf(0x557) + _0x559baf(0x462) + '\x20\x20word-break:\x20break-word\x22>\x0a' + _0x559baf(0x40b) + _0x5ba708[_0x559baf(0x62a)] + '\x0a' + _0x559baf(0x1ce) + _0x559baf(0x270) + _0x559baf(0x46d);
    } else
        _0x5ba708[_0x559baf(0x5c9)] === !![] ? _0x965c74 = _0x965c74 + _0x559baf(0x4d4) + _0x559baf(0x2dd) + _0x559baf(0x4cd) + _0x559baf(0x560) + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a' + _0x559baf(0x408) + (_0x5ba708[_0x559baf(0x199)] / 0x64)['toFixed'](0x2) + _0x559baf(0x1c4) + _0x559baf(0x584) + _0x5ba708[_0x559baf(0x4fc)] + '\x22\x20target=\x22_blank\x22><img\x20src=\x22https://avatars.steamstatic.com/' + _0x5ba708[_0x559baf(0x29a)] + _0x559baf(0x272) + _0x559baf(0x1fe) + '\x0a' + _0x559baf(0x279) + _0x559baf(0x584) + _0x5ba708[_0x559baf(0x4fc)] + _0x559baf(0x26f) + _0x5ba708[_0x559baf(0x39a)] + '</a>:' + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<a\x20style=\x22font-size:\x2015px;\x20font-weight:\x20unset;\x20color:\x20white;\x20overflow-wrap:\x20break-word;\x0a' + _0x559baf(0x59e) + '\x0a' + _0x559baf(0x47d) + _0x559baf(0x465) + _0x559baf(0x557) + _0x559baf(0x462) + _0x559baf(0x266) + _0x559baf(0x40b) + _0x5ba708[_0x559baf(0x62a)] + '\x0a' + _0x559baf(0x1ce) + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a' + _0x559baf(0x46d) : _0x965c74 = _0x965c74 + _0x559baf(0x4d4) + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20style=\x22width:\x20100%;\x20display:\x20flex\x22>\x0a' + _0x559baf(0x32d) + ranks_d2[_0x5ba708[_0x559baf(0x396)]] + _0x559baf(0x293) + _0x559baf(0x29c) + ranks_d[_0x5ba708['level']] + _0x559baf(0x390) + _0x559baf(0x1fe) + _0x559baf(0x408) + (_0x5ba708[_0x559baf(0x199)] / 0x64)[_0x559baf(0x3ac)](0x2) + _0x559baf(0x1c4) + _0x559baf(0x584) + _0x5ba708[_0x559baf(0x4fc)] + _0x559baf(0x50a) + _0x5ba708[_0x559baf(0x29a)] + _0x559baf(0x4a9) + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a' + '\x0a' + _0x559baf(0x279) + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<a\x20href=\x22https://steamcommunity.com/profiles/' + _0x5ba708[_0x559baf(0x4fc)] + '\x22\x20target=\x22_blank\x22\x20style=\x22color:\x20white;\x20text-decoration:\x20none;\x20font-weight:\x20bold\x22>' + _0x5ba708[_0x559baf(0x39a)] + _0x559baf(0x17c) + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<a\x20style=\x22font-size:\x2015px;\x20font-weight:\x20unset;\x20color:\x20white;\x20overflow-wrap:\x20break-word;\x0a' + '\x20\x20word-wrap:\x20break-word;\x0a' + '\x0a' + _0x559baf(0x47d) + _0x559baf(0x465) + _0x559baf(0x557) + '\x20\x20/*\x20Instead\x20use\x20this\x20non-standard\x20one:\x20*/\x0a' + _0x559baf(0x266) + _0x559baf(0x40b) + _0x5ba708[_0x559baf(0x62a)] + '\x0a' + _0x559baf(0x1ce) + _0x559baf(0x270) + _0x559baf(0x46d);
    document[_0x559baf(0x425)](_0x559baf(0x4b6))[_0x559baf(0x455)] = _0x965c74,
    await new Promise(_0x13aa6d => setTimeout(_0x13aa6d, 0xa));
    var _0x4e1c23 = document[_0x559baf(0x425)](_0x559baf(0x4b6));
    _0x4e1c23[_0x559baf(0x600)] = _0x4e1c23[_0x559baf(0x2f8)],
    EnableToolTips(_0x559baf(0x4b6));
}
async function DisplayChat() {
    const _0x5c1f85 = _0x25819d;
    let _0xdbbada = await fetch(_0x5c1f85(0x5be))
      , _0xe4a264 = await _0xdbbada[_0x5c1f85(0x2ee)]()
      , _0x136ac9 = _0xe4a264['data']
      , _0x535cda = '';
    for (let _0x55b27c = 0x0; _0x55b27c < _0x136ac9[_0x5c1f85(0x469)]; _0x55b27c++) {
        if (_0x136ac9[_0x55b27c][_0x5c1f85(0x4fc)] === _0x5c1f85(0x2c1)) {
            if (_0x136ac9[_0x55b27c]['message'] === _0x5c1f85(0x534)) {
                _0x535cda = '';
                continue;
            }
            _0x535cda = _0x535cda + _0x5c1f85(0x4d4) + _0x5c1f85(0x2dd) + _0x5c1f85(0x5c2) + _0x5c1f85(0x225) + _0x5c1f85(0x1fe) + '\x0a' + _0x5c1f85(0x279) + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<a\x20style=\x22color:\x20red;\x20text-decoration:\x20none;\x20font-weight:\x20bold;\x20cursor:\x20pointer\x22\x20data-bs-custom-class=\x22custom-tooltip\x22\x20data-bs-toggle=\x22tooltip\x22\x20data-bs-html=\x22true\x22\x20title=\x22<b>Admin</b>\x22>Admin</a>:' + _0x5c1f85(0x373) + '\x20\x20word-wrap:\x20break-word;\x0a' + '\x0a' + _0x5c1f85(0x47d) + _0x5c1f85(0x465) + _0x5c1f85(0x557) + '\x20\x20/*\x20Instead\x20use\x20this\x20non-standard\x20one:\x20*/\x0a' + '\x20\x20word-break:\x20break-word\x22>\x0a' + _0x5c1f85(0x40b) + _0x136ac9[_0x55b27c][_0x5c1f85(0x62a)] + '\x0a' + _0x5c1f85(0x1ce) + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a' + _0x5c1f85(0x46d);
        } else
            _0x136ac9[_0x55b27c][_0x5c1f85(0x5c9)] === !![] ? _0x535cda = _0x535cda + _0x5c1f85(0x4d4) + _0x5c1f85(0x2dd) + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20style=\x22cursor:\x20pointer\x22\x20onclick=\x22$crisp.push([\x27do\x27,\x20\x27chat:show\x27]);$crisp.push([\x27do\x27,\x20\x27chat:open\x27]);\x22\x20data-bs-custom-class=\x22custom-tooltip\x22\x20data-bs-toggle=\x22tooltip\x22\x20data-bs-html=\x22true\x22\x20title=\x22<b>Moderator</b>\x22>\x0a' + _0x5c1f85(0x560) + _0x5c1f85(0x1fe) + _0x5c1f85(0x408) + (_0x136ac9[_0x55b27c][_0x5c1f85(0x199)] / 0x64)[_0x5c1f85(0x3ac)](0x2) + _0x5c1f85(0x1c4) + _0x5c1f85(0x584) + _0x136ac9[_0x55b27c]['owner'] + _0x5c1f85(0x50a) + _0x136ac9[_0x55b27c]['avatar'] + _0x5c1f85(0x272) + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a' + '\x0a' + _0x5c1f85(0x279) + _0x5c1f85(0x584) + _0x136ac9[_0x55b27c][_0x5c1f85(0x4fc)] + '\x22\x20target=\x22_blank\x22\x20style=\x22color:\x20#1e7c30;\x20text-decoration:\x20none;\x20font-weight:\x20bold\x22>' + _0x136ac9[_0x55b27c][_0x5c1f85(0x39a)] + _0x5c1f85(0x17c) + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<a\x20style=\x22font-size:\x2015px;\x20font-weight:\x20unset;\x20color:\x20white;\x20overflow-wrap:\x20break-word;\x0a' + '\x20\x20word-wrap:\x20break-word;\x0a' + '\x0a' + _0x5c1f85(0x47d) + _0x5c1f85(0x465) + '\x20\x20word-break:\x20break-all;\x0a' + _0x5c1f85(0x462) + _0x5c1f85(0x266) + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20' + _0x136ac9[_0x55b27c]['message'] + '\x0a' + _0x5c1f85(0x1ce) + _0x5c1f85(0x270) + _0x5c1f85(0x46d) : _0x535cda = _0x535cda + '<div\x20style=\x22padding:\x203px\x2010px\x22>\x0a' + _0x5c1f85(0x2dd) + _0x5c1f85(0x32d) + ranks_d2[_0x136ac9[_0x55b27c][_0x5c1f85(0x396)]] + _0x5c1f85(0x293) + _0x5c1f85(0x29c) + ranks_d[_0x136ac9[_0x55b27c][_0x5c1f85(0x396)]] + _0x5c1f85(0x390) + _0x5c1f85(0x1fe) + _0x5c1f85(0x408) + (_0x136ac9[_0x55b27c][_0x5c1f85(0x199)] / 0x64)[_0x5c1f85(0x3ac)](0x2) + _0x5c1f85(0x1c4) + _0x5c1f85(0x584) + _0x136ac9[_0x55b27c][_0x5c1f85(0x4fc)] + _0x5c1f85(0x50a) + _0x136ac9[_0x55b27c]['avatar'] + '_full.jpg\x22\x20style=\x22height:\x2030px;\x20border:\x202px\x20solid\x20#5471B9FF\x22></a>' + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a' + '\x0a' + _0x5c1f85(0x279) + _0x5c1f85(0x584) + _0x136ac9[_0x55b27c]['owner'] + _0x5c1f85(0x434) + _0x136ac9[_0x55b27c][_0x5c1f85(0x39a)] + _0x5c1f85(0x17c) + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<a\x20style=\x22font-size:\x2015px;\x20font-weight:\x20unset;\x20color:\x20white;\x20overflow-wrap:\x20break-word;\x0a' + '\x20\x20word-wrap:\x20break-word;\x0a' + '\x0a' + _0x5c1f85(0x47d) + _0x5c1f85(0x465) + '\x20\x20word-break:\x20break-all;\x0a' + _0x5c1f85(0x462) + '\x20\x20word-break:\x20break-word\x22>\x0a' + _0x5c1f85(0x40b) + _0x136ac9[_0x55b27c][_0x5c1f85(0x62a)] + '\x0a' + _0x5c1f85(0x1ce) + _0x5c1f85(0x270) + _0x5c1f85(0x46d);
    }
    document[_0x5c1f85(0x425)]('chat')['innerHTML'] = _0x535cda,
    await new Promise(_0x4f8c48 => setTimeout(_0x4f8c48, 0xa));
    var _0x28629e = document['getElementById'](_0x5c1f85(0x4b6));
    _0x28629e[_0x5c1f85(0x600)] = _0x28629e['scrollHeight'],
    EnableToolTips(_0x5c1f85(0x4b6));
}
async function SendChatMessage() {
    const _0x4857ca = _0x25819d;
    let _0x44dcbc = document['getElementById']('chat_ox')
      , _0x2fe7a8 = _0x44dcbc[_0x4857ca(0x452)];
    _0x44dcbc[_0x4857ca(0x452)] = '';
    if (_0x2fe7a8 === '')
        return null;
    let _0x492264 = await fetch('/api/message', {
        'headers': {
            'Accept': _0x4857ca(0x55e),
            'Content-Type': _0x4857ca(0x55e)
        },
        'method': _0x4857ca(0x24e),
        'body': JSON[_0x4857ca(0x182)]({
            'message': _0x2fe7a8
        })
    })
      , _0x47cff1 = await _0x492264[_0x4857ca(0x2ee)]();
    _0x47cff1[_0x4857ca(0x484)] === ![] && Notification(_0x47cff1[_0x4857ca(0x206)], _0x4857ca(0x2be));
}
function sendMessage(_0x7e90b6) {
    const _0x158348 = _0x25819d;
    ws[_0x158348(0x349)](JSON[_0x158348(0x182)](_0x7e90b6));
}
async function Link2(_0x4bc7ad) {
    const _0x4962b1 = _0x25819d;
    window[_0x4962b1(0x568)][_0x4962b1(0x3e3)] = _0x4bc7ad;
}
async function Link(_0x540eba) {
    const _0x273ba3 = _0x25819d;
    _0x540eba === 'jackpot' && (window[_0x273ba3(0x568)] = '/'),
    _0x540eba === _0x273ba3(0x1fd) && (window[_0x273ba3(0x568)] = _0x273ba3(0x421)),
    _0x540eba === _0x273ba3(0x1f4) && (window[_0x273ba3(0x568)] = _0x273ba3(0x559)),
    _0x540eba === _0x273ba3(0x1f8) && (window[_0x273ba3(0x568)] = '/upgrade');
}
async function unfade(_0x513587) {
    const _0x4243bd = _0x25819d;
    let _0x21c3e3 = !![]
      , _0x3abd6e = 0x0;
    while (_0x21c3e3 === !![]) {
        if (_0x3abd6e >= 0x1)
            return null;
        document[_0x4243bd(0x425)](_0x4243bd(0x443) + _0x513587)['style']['opacity'] = _0x3abd6e[_0x4243bd(0x41c)](),
        _0x3abd6e = _0x3abd6e + 0.11,
        await new Promise(_0x110c04 => setTimeout(_0x110c04, 0x19));
    }
}
function fade(_0x5f48cf) {
    var _0x55da19 = 0x1;
    if (_0x5f48cf === null)
        return null;
    var _0x159799 = setInterval(function() {
        const _0x349a39 = _0x3353;
        _0x55da19 <= 0.1 && (clearInterval(_0x159799),
        _0x5f48cf[_0x349a39(0x236)]()),
        _0x5f48cf[_0x349a39(0x379)]['opacity'] = _0x55da19,
        _0x5f48cf['style'][_0x349a39(0x440)] = _0x349a39(0x432) + _0x55da19 * 0x64 + ')',
        _0x55da19 -= _0x55da19 * 0.1;
    }, 0xa);
}
function fade2(_0x395e49) {
    var _0x36350c = 0x1
      , _0x4fc3be = setInterval(function() {
        const _0x318717 = _0x3353;
        _0x36350c <= 0.1 && (clearInterval(_0x4fc3be),
        _0x395e49[_0x318717(0x236)]()),
        _0x395e49[_0x318717(0x379)]['opacity'] = _0x36350c,
        _0x395e49[_0x318717(0x379)]['filter'] = 'alpha(opacity=' + _0x36350c * 0x64 + ')',
        _0x36350c -= _0x36350c * 0.1;
    }, 0xa);
}
async function BattleReplay(_0x3bc8f0) {
    const _0x2b7a9f = _0x25819d;
    let _0x591fb2 = document['getElementById'](_0x2b7a9f(0x35e))[_0x2b7a9f(0x455)];
    document['getElementById'](_0x2b7a9f(0x35e))['innerHTML'] = _0x591fb2;
}
async function JackpotTimerS(_0x320043, _0x1cdae8, _0x568f0b, _0x117a9b) {
    const _0x1bb571 = _0x25819d;
    if (_0x117a9b < 0x0)
        return JackpotTimerS(0x3c, 0x3c),
        null;
    let _0x1e3989 = 304.5 / _0x568f0b
      , _0x25859f = 304.5 - _0x1e3989 * _0x117a9b
      , _0x5ecb19 = document[_0x1bb571(0x221)]('game_' + _0x320043 + '_user_' + _0x1cdae8);
    for (let _0x227188 = 0x0; _0x227188 < _0x5ecb19['length']; ++_0x227188) {
        _0x5ecb19[_0x227188][_0x1bb571(0x379)][_0x1bb571(0x622)] = '-' + _0x25859f;
    }
    await new Promise(_0x29c6af => setTimeout(_0x29c6af, 0x3e8));
}
async function JackpotTimerR(_0x49643a, _0x44dc40) {
    const _0x16c1ca = _0x25819d;
    let _0x20171a = 304.5 / _0x49643a
      , _0xe3c750 = 304.5 - _0x20171a * _0x44dc40
      , _0xe94209 = document[_0x16c1ca(0x221)](_0x16c1ca(0x5a0));
    for (let _0x451e82 = 0x0; _0x451e82 < _0xe94209[_0x16c1ca(0x469)]; ++_0x451e82) {
        _0xe94209[_0x451e82][_0x16c1ca(0x379)][_0x16c1ca(0x622)] = '-' + _0xe3c750;
    }
}
async function JackpotTimerG(_0x116ad1, _0x4d0dc4, _0x4e5892, _0x948259) {
    const _0x4eaed9 = _0x25819d;
    let _0x1a73fc = 304.5 / _0x116ad1
      , _0x1449b9 = 304.5 - _0x1a73fc * _0x4d0dc4
      , _0x189dbe = document[_0x4eaed9(0x221)](_0x4eaed9(0x443) + _0x4e5892 + _0x4eaed9(0x21e) + _0x948259);
    if (_0x189dbe[_0x4eaed9(0x469)] === 0x0)
        return null;
    for (let _0x552be9 = 0x0; _0x552be9 < _0x189dbe[_0x4eaed9(0x469)]; ++_0x552be9) {
        _0x189dbe[_0x552be9]['style'][_0x4eaed9(0x622)] = '-' + _0x1449b9;
    }
}
async function R(_0x307f87) {
    const _0x38d802 = _0x25819d;
    let _0x4edcc6 = !![];
    while (_0x4edcc6 === !![]) {
        var _0x27e0bb = new Date()
          , _0x1a85d6 = Date[_0x38d802(0x4e9)](_0x27e0bb[_0x38d802(0x1ea)](), _0x27e0bb[_0x38d802(0x433)](), _0x27e0bb['getUTCDate'](), _0x27e0bb[_0x38d802(0x355)](), _0x27e0bb['getUTCMinutes'](), _0x27e0bb[_0x38d802(0x2a4)](), _0x27e0bb[_0x38d802(0x2c6)]());
        let _0x5acbec = Math[_0x38d802(0x263)]((0x79 - ((_0x1a85d6 - time_offset) / 0x3e8 - _0x307f87)) * 0xa);
        if (_0x5acbec < 0x0)
            return document[_0x38d802(0x425)](_0x38d802(0x5a0))[_0x38d802(0x31e)] = '0',
            document[_0x38d802(0x425)](_0x38d802(0x215))[_0x38d802(0x379)][_0x38d802(0x622)] = _0x38d802(0x4cf),
            jackpot_skip = !![],
            null;
        document[_0x38d802(0x425)](_0x38d802(0x215))[_0x38d802(0x379)][_0x38d802(0x622)] = 304.844 - -304.844 * (_0x5acbec / 0x4b0);
        if (_0x5acbec > 0x4b0) {
            document[_0x38d802(0x425)]('jackpot_timer')[_0x38d802(0x31e)] = 0x78[_0x38d802(0x3ac)](0x0),
            await new Promise(_0x2f885b => setTimeout(_0x2f885b, 0x64));
            continue;
        } else
            document['getElementById'](_0x38d802(0x5a0))[_0x38d802(0x31e)] = (_0x5acbec / 0xa)['toFixed'](0x1);
        JackpotTimerR(0x2ee0, _0x5acbec * 0xa),
        await new Promise(_0x50503b => setTimeout(_0x50503b, 0x64));
    }
}
async function RGames(_0x752fac, _0x14b010, _0x1b1854) {
    const _0xffa869 = _0x25819d;
    let _0x4868f7 = !![];
    while (_0x4868f7 === !![]) {
        var _0x19fe92 = new Date()
          , _0x1bdc58 = Date[_0xffa869(0x4e9)](_0x19fe92[_0xffa869(0x1ea)](), _0x19fe92['getUTCMonth'](), _0x19fe92['getUTCDate'](), _0x19fe92[_0xffa869(0x355)](), _0x19fe92[_0xffa869(0x54a)](), _0x19fe92[_0xffa869(0x2a4)](), _0x19fe92[_0xffa869(0x2c6)]());
        let _0x29deb6 = Math[_0xffa869(0x263)]((0x5a - ((_0x1bdc58 - time_offset) / 0x3e8 - _0x752fac)) * 0xa);
        if (_0x29deb6 < 0x0)
            return null;
        if (_0x29deb6 > 0x2328)
            continue;
        let _0x41225d = document[_0xffa869(0x221)]('game_' + _0x14b010 + '_user_' + _0x1b1854);
        if (_0x41225d[_0xffa869(0x469)] === 0x0)
            return null;
        JackpotTimerG(0x2328, _0x29deb6 * 0xa, _0x14b010, _0x1b1854),
        await new Promise(_0x167918 => setTimeout(_0x167918, 0x64));
    }
}
async function RGiveaway(_0x1187cd, _0xf29e3e) {
    const _0x56d448 = _0x25819d;
    let _0xbf2f2 = !![];
    while (_0xbf2f2 === !![]) {
        var _0x3d7134 = new Date()
          , _0x1b5f3e = Date[_0x56d448(0x4e9)](_0x3d7134[_0x56d448(0x1ea)](), _0x3d7134['getUTCMonth'](), _0x3d7134[_0x56d448(0x214)](), _0x3d7134[_0x56d448(0x355)](), _0x3d7134[_0x56d448(0x54a)](), _0x3d7134['getUTCSeconds'](), _0x3d7134[_0x56d448(0x2c6)]());
        let _0x3736fa = Math[_0x56d448(0x263)]((_0xf29e3e - (_0x1b5f3e - time_offset) / 0x3e8) * 0xa);
        if (_0x3736fa < 0x0)
            return document[_0x56d448(0x425)](_0x56d448(0x186) + _0x1187cd + _0x56d448(0x601))[_0x56d448(0x31e)] = '0',
            null;
        document['getElementById']('giveaway_' + _0x1187cd + _0x56d448(0x601))[_0x56d448(0x31e)] = (_0x3736fa / 0xa)[_0x56d448(0x3ac)](0x1),
        await new Promise(_0xac5be4 => setTimeout(_0xac5be4, 0x64));
    }
}
async function RGiveaway2(_0x155e70, _0x1d4c46) {
    const _0x13b270 = _0x25819d;
    let _0xc038bc = !![];
    while (_0xc038bc === !![]) {
        var _0x49e019 = new Date()
          , _0x327163 = Date[_0x13b270(0x4e9)](_0x49e019['getUTCFullYear'](), _0x49e019[_0x13b270(0x433)](), _0x49e019[_0x13b270(0x214)](), _0x49e019[_0x13b270(0x355)](), _0x49e019[_0x13b270(0x54a)](), _0x49e019[_0x13b270(0x2a4)](), _0x49e019[_0x13b270(0x2c6)]());
        let _0x4ba5b8 = Math[_0x13b270(0x263)]((_0x1d4c46 - (_0x327163 - time_offset) / 0x3e8) * 0xa);
        if (_0x4ba5b8 < 0x0)
            return document[_0x13b270(0x425)](_0x13b270(0x186) + _0x155e70 + _0x13b270(0x458))[_0x13b270(0x31e)] = '0',
            document[_0x13b270(0x425)](_0x13b270(0x616) + _0x155e70 + '_giveaway')[_0x13b270(0x31e)] = _0x13b270(0x49c),
            null;
        document[_0x13b270(0x425)](_0x13b270(0x186) + _0x155e70 + _0x13b270(0x458))[_0x13b270(0x31e)] = (_0x4ba5b8 / 0xa)['toFixed'](0x1),
        await new Promise(_0x245f5c => setTimeout(_0x245f5c, 0x64));
    }
}
async function Time() {
    const _0x1d7444 = _0x25819d;
    let _0x15f57c = await fetch(_0x1d7444(0x295))
      , _0x233e33 = await _0x15f57c['json']();
    var _0x15a38d = new Date()
      , _0x331518 = Date[_0x1d7444(0x4e9)](_0x15a38d[_0x1d7444(0x1ea)](), _0x15a38d[_0x1d7444(0x433)](), _0x15a38d[_0x1d7444(0x214)](), _0x15a38d['getUTCHours'](), _0x15a38d[_0x1d7444(0x54a)](), _0x15a38d[_0x1d7444(0x2a4)](), _0x15a38d[_0x1d7444(0x2c6)]());
    let _0x4a2f4c = Math[_0x1d7444(0x263)](_0x331518 - _0x233e33);
    time_offset = _0x4a2f4c;
}
async function ResizeFunc() {
    const _0x3b6648 = _0x25819d;
    let _0xf25eaa = window[_0x3b6648(0x331)]['height']
      , _0x9d684e = window['screen']['width'];
    if (current_location === _0x3b6648(0x4bb)) {
        _0x9d684e > 0x258 ? reserve_resize2 !== !![] && (reserve_resize2 = !![],
        document['getElementById'](_0x3b6648(0x486))['innerHTML'] = _0x3b6648(0x5eb) + '\x0a' + '\x0a' + _0x3b6648(0x1d2) + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<span\x20id=\x22jackpot_spinner\x22>\x0a' + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<span\x20class=\x22JackpotRing_spinner4\x22\x20id=\x22jackpot_sinner_main\x22\x20style=\x22height:\x20430px;\x20width:\x201px;\x20position:\x20absolute;\x20margin-top:\x20-39px;\x20z-index:\x20999\x22>\x0a' + _0x3b6648(0x3d7) + _0x3b6648(0x400) + _0x3b6648(0x2f6) + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<svg\x20style=\x22height:\x20350px;\x20width:\x20350px;\x20margin-left:\x20-175px;\x20z-index:\x2098;\x20position:absolute;\x20overflow:\x20visible\x22\x20viewBox=\x220\x200\x20100\x20100\x22><path\x20d=\x22M\x2050,50\x20m\x200,-48.5\x20a\x2048.5,48.5\x200\x201\x201\x200,97\x20a\x2048.5,48.5\x200\x201\x201\x200,-97\x22\x20stroke=\x22\x22\x20stroke-width=\x220\x22\x20fill=\x22rgba(31,31,31,\x201)\x22\x20style=\x22stroke-dasharray:\x20304.844,\x20304.844;\x20stroke-dashoffset:\x200\x22></path></svg>\x0a' + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<svg\x20style=\x22height:\x20350px;\x20width:\x20350px;\x20margin-left:\x20-175px;\x20z-index:\x2099;\x20position:absolute;\x20overflow:\x20visible\x22\x20viewBox=\x220\x200\x20100\x20100\x22><path\x20\x20d=\x22M\x2050,50\x20m\x200,-48.5\x20a\x2048.5,48.5\x200\x201\x201\x200,97\x20a\x2048.5,48.5\x200\x201\x201\x200,-97\x22\x20stroke=\x22black\x22\x20stroke-width=\x221\x22\x20fill=\x22rgba(31,31,31,\x201)\x22\x20style=\x22stroke-dasharray:\x20304.844,\x20304.844;\x20stroke-dashoffset:\x200\x22></path></svg>\x0a' + _0x3b6648(0x5a6) + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<span\x20id=\x22jackpot_wheel\x22>\x0a' + '\x0a' + _0x3b6648(0x2f6) + _0x3b6648(0x2b3) + _0x3b6648(0x1b5) + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</span>' + _0x3b6648(0x4ea) + _0x3b6648(0x2d6) + _0x3b6648(0x3e4) + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20style=\x22height:\x20450px;\x20width:\x20450px;\x20margin-top:\x20-50px;\x20z-index:\x2098;\x20position:absolute;\x20overflow:\x20visible;\x20border-radius:\x2050%;\x20border:\x203px\x20solid\x20black\x22\x20></div>\x0a' + _0x3b6648(0x2d6) + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20style=\x22display:\x20flex;\x20justify-content:\x20center;\x20width:\x20100%\x22>\x0a' + _0x3b6648(0x2d2) + _0x3b6648(0x2d6) + '\x0a' + _0x3b6648(0x3c5) + _0x3b6648(0x205) + _0x3b6648(0x52d) + _0x3b6648(0x500) + _0x3b6648(0x5ee) + '\x0a' + _0x3b6648(0x586) + _0x3b6648(0x354) + _0x3b6648(0x2d6) + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20style=\x22display:\x20flex;\x20justify-content:\x20center;\x20width:\x20100%\x22>\x0a' + _0x3b6648(0x274) + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a' + _0x3b6648(0x171) + _0x3b6648(0x2df) + _0x3b6648(0x177) + _0x3b6648(0x354) + _0x3b6648(0x2d6) + _0x3b6648(0x4bd) + '\x0a' + '\x0a' + _0x3b6648(0x402),
        ViewJackpot()) : reserve_resize2 !== ![] && (reserve_resize2 = ![],
        document[_0x3b6648(0x425)]('jackpot_data')[_0x3b6648(0x455)] = _0x3b6648(0x337) + '\x0a' + '\x0a' + _0x3b6648(0x29b) + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<span\x20id=\x22jackpot_spinner\x22>\x0a' + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<span\x20class=\x22JackpotRing_spinner4\x22\x20id=\x22jackpot_sinner_main\x22\x20style=\x22height:\x20300px;\x20width:\x201px;\x20position:\x20absolute;\x20margin-top:\x20-25px;\x20z-index:\x20999\x22>\x0a' + _0x3b6648(0x578) + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</span>\x0a' + _0x3b6648(0x2f6) + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<svg\x20style=\x22height:\x20250px;\x20width:\x20250px;\x20margin-left:\x20-125px;\x20z-index:\x2098;\x20position:absolute;\x20overflow:\x20visible\x22\x20viewBox=\x220\x200\x20100\x20100\x22><path\x20d=\x22M\x2050,50\x20m\x200,-48.5\x20a\x2048.5,48.5\x200\x201\x201\x200,97\x20a\x2048.5,48.5\x200\x201\x201\x200,-97\x22\x20stroke=\x22\x22\x20stroke-width=\x220\x22\x20fill=\x22rgba(31,31,31,\x201)\x22\x20style=\x22stroke-dasharray:\x20304.844,\x20304.844;\x20stroke-dashoffset:\x200\x22></path></svg>\x0a' + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<svg\x20style=\x22height:\x20250px;\x20width:\x20250;\x20margin-left:\x20-125px;\x20z-index:\x2099;\x20position:absolute;\x20overflow:\x20visible\x22\x20viewBox=\x220\x200\x20100\x20100\x22><path\x20\x20d=\x22M\x2050,50\x20m\x200,-48.5\x20a\x2048.5,48.5\x200\x201\x201\x200,97\x20a\x2048.5,48.5\x200\x201\x201\x200,-97\x22\x20stroke=\x22black\x22\x20stroke-width=\x221\x22\x20fill=\x22rgba(31,31,31,\x201)\x22\x20style=\x22stroke-dasharray:\x20304.844,\x20304.844;\x20stroke-dashoffset:\x200\x22></path></svg>\x0a' + _0x3b6648(0x543) + _0x3b6648(0x3b8) + _0x3b6648(0x252) + '\x0a' + _0x3b6648(0x2f6) + _0x3b6648(0x2b7) + _0x3b6648(0x2d6) + _0x3b6648(0x5d2) + _0x3b6648(0x518) + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</span>' + _0x3b6648(0x3e4) + _0x3b6648(0x5ac) + _0x3b6648(0x2d6) + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20style=\x22display:\x20flex;\x20justify-content:\x20center;\x20width:\x20100%\x22>\x0a' + _0x3b6648(0x503) + _0x3b6648(0x2d6) + '\x0a' + _0x3b6648(0x5f2) + _0x3b6648(0x202) + _0x3b6648(0x52d) + _0x3b6648(0x500) + _0x3b6648(0x5ee) + '\x0a' + _0x3b6648(0x586) + _0x3b6648(0x354) + _0x3b6648(0x2d6) + _0x3b6648(0x4bd) + _0x3b6648(0x1df) + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22top_25_105\x22\x20style=\x22width:\x2098%;\x20position:\x20absolute;\x20\x20background-color:\x20rgba(31,31,31,\x200.9);\x20outline:\x204px\x20solid\x20rgba(84,\x20113,\x20185,\x200.3);\x20height:\x20100px;\x20z-index:\x203\x22>\x0a' + _0x3b6648(0x2d6) + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22top_25_105\x22\x20style=\x22width:\x2098%;\x20position:\x20absolute;\x20\x20background-color:\x20rgba(31,31,31,\x200.9);\x20border:\x206px\x20solid\x20rgba(84,\x20113,\x20185,\x200.9);\x20height:\x20100px;\x20z-index:\x204\x22>\x0a' + _0x3b6648(0x409) + _0x3b6648(0x210) + _0x3b6648(0x2d6) + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a' + '\x0a' + '\x0a' + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a' + _0x3b6648(0x1ec),
        ViewJackpot());
        console[_0x3b6648(0x53a)](reserve_resize);
        let _0x2407c5 = ![];
        if (_0x9d684e < 0x578) {
            reserve_resize === !![] && (_0x2407c5 = !![]);
            reserve_resize = !![];
            if (_0x2407c5 === ![]) {
                console[_0x3b6648(0x53a)]('aaaaaaaa1');
                let _0x5cc552 = document[_0x3b6648(0x425)](_0x3b6648(0x4bb))[_0x3b6648(0x455)]
                  , _0x1e0ebb = document[_0x3b6648(0x425)]('jackpot_side')[_0x3b6648(0x455)];
                document[_0x3b6648(0x425)](_0x3b6648(0x4bb))['innerHTML'] = _0x1e0ebb,
                document['getElementById'](_0x3b6648(0x2fb))['innerHTML'] = _0x5cc552;
            }
        }
        if (_0x9d684e >= 0x578) {
            reserve_resize === ![] && (_0x2407c5 = !![]);
            reserve_resize === 0x0 && (reserve_resize = ![],
            _0x2407c5 = !![]);
            if (_0x2407c5 === ![]) {
                console['log'](_0x3b6648(0x33f));
                let _0x347b03 = document[_0x3b6648(0x425)](_0x3b6648(0x4bb))[_0x3b6648(0x455)]
                  , _0x55023d = document[_0x3b6648(0x425)](_0x3b6648(0x2fb))[_0x3b6648(0x455)];
                document[_0x3b6648(0x425)]('jackpot')[_0x3b6648(0x455)] = _0x55023d,
                document[_0x3b6648(0x425)](_0x3b6648(0x2fb))[_0x3b6648(0x455)] = _0x347b03;
            }
            reserve_resize = ![];
        }
    }
    _0x9d684e > 0x258 ? document[_0x3b6648(0x425)](_0x3b6648(0x537))['innerHTML'] = _0x3b6648(0x2ab) + '\x0a' + '\x0a' + _0x3b6648(0x1d2) + _0x3b6648(0x38c) + _0x3b6648(0x297) + _0x3b6648(0x3d7) + _0x3b6648(0x400) + _0x3b6648(0x2f6) + _0x3b6648(0x4b7) + _0x3b6648(0x5cb) + _0x3b6648(0x4d7) + _0x3b6648(0x28e) + '\x0a' + _0x3b6648(0x2f6) + _0x3b6648(0x2ba) + _0x3b6648(0x2d6) + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<span\x20style=\x22position:\x20absolute;transform:\x20translateX(-50%);left:\x2052%;\x20top:\x2010px;\x20z-index:\x2099;\x20opacity:\x200.5;\x20display:\x20none\x22>\x0a' + _0x3b6648(0x1b5) + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</span>' + _0x3b6648(0x3e4) + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20style=\x22height:\x20450px;\x20width:\x20450px;\x20margin-top:\x20-50px;\x20z-index:\x2098;\x20position:absolute;\x20overflow:\x20visible;\x20border-radius:\x2050%;\x20border:\x203px\x20solid\x20black\x22\x20></div>\x0a' + _0x3b6648(0x2d6) + _0x3b6648(0x3d3) + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20style=\x22height:\x20456px;\x20width:\x20456px;\x20margin-top:\x20-53px;\x20z-index:\x2098;\x20position:absolute;\x20overflow:\x20visible;\x20border-radius:\x2050%;\x20border:\x203px\x20solid\x20rgba(84,\x20113,\x20185,\x200.3)\x22\x20></div>\x0a' + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a' + '\x0a' + _0x3b6648(0x407) + _0x3b6648(0x392) + _0x3b6648(0x52d) + _0x3b6648(0x500) + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20id=\x22jackpot_timer_bar2\x22\x20style=\x22width:\x20100%;\x20background-color:\x20#5471b9;\x20height:\x20100%\x22>\x0a' + '\x0a' + _0x3b6648(0x586) + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a' + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a' + _0x3b6648(0x3e4) + _0x3b6648(0x274) + _0x3b6648(0x354) + _0x3b6648(0x171) + _0x3b6648(0x16e) + _0x3b6648(0x1e9) + _0x3b6648(0x354) + _0x3b6648(0x2d6) + _0x3b6648(0x4bd) + '\x0a' + '\x0a' + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>' : document[_0x3b6648(0x425)](_0x3b6648(0x537))[_0x3b6648(0x455)] = _0x3b6648(0x337) + '\x0a' + '\x0a' + _0x3b6648(0x29b) + _0x3b6648(0x38c) + _0x3b6648(0x5a7) + _0x3b6648(0x578) + _0x3b6648(0x400) + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</span>\x0a' + _0x3b6648(0x40a) + _0x3b6648(0x2eb) + _0x3b6648(0x372) + _0x3b6648(0x28e) + _0x3b6648(0x252) + '\x0a' + _0x3b6648(0x2f6) + _0x3b6648(0x3bd) + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a' + _0x3b6648(0x2b3) + _0x3b6648(0x518) + _0x3b6648(0x2fd) + _0x3b6648(0x3e4) + _0x3b6648(0x5ac) + _0x3b6648(0x2d6) + _0x3b6648(0x3d3) + _0x3b6648(0x503) + _0x3b6648(0x2d6) + '\x0a' + _0x3b6648(0x5ca) + _0x3b6648(0x5ea) + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20style=\x22position:\x20absolute;top:\x2051%;transform:\x20translateX(-50%);left:\x2050%;\x20font-size:\x2018px;color:\x20gray;font-weight:\x20bold;\x20z-index:\x2099;\x20display:\x20none\x22>\x0a' + _0x3b6648(0x500) + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20id=\x22jackpot_timer_bar2\x22\x20style=\x22width:\x20100%;\x20background-color:\x20#5471b9;\x20height:\x20100%\x22>\x0a' + '\x0a' + _0x3b6648(0x586) + _0x3b6648(0x354) + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a' + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a' + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20style=\x22display:\x20flex;\x20justify-content:\x20center;\x20width:\x20100%\x22>\x0a' + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22top_25_105\x22\x20style=\x22width:\x2098%;\x20position:\x20absolute;\x20\x20background-color:\x20rgba(31,31,31,\x200.9);\x20outline:\x204px\x20solid\x20rgba(84,\x20113,\x20185,\x200.3);\x20height:\x20100px;\x20z-index:\x203\x22>\x0a' + _0x3b6648(0x2d6) + _0x3b6648(0x48a) + _0x3b6648(0x1da) + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<span\x20style=\x22position:\x20absolute;top:\x2031%;right:\x205%;font-size:\x2025px;color:\x20white;font-weight:\x20bold;\x20z-index:\x208\x22\x20id=\x22jackpot_len2\x22>0/200</span>\x0a' + _0x3b6648(0x2d6) + _0x3b6648(0x4bd) + '\x0a' + '\x0a' + _0x3b6648(0x3c8) + _0x3b6648(0x1ec);
    let _0x5ebdd5 = document['getElementById'](_0x3b6648(0x340));
    if (_0x5ebdd5[_0x3b6648(0x381)]['contains'](_0x3b6648(0x1ff)) === !![])
        JackpotPopup(jackpot_popup_id, ![]);
    else
        return null;
}
async function ReferralLink() {
    const _0x283f12 = _0x25819d;
    let _0x13c43b = getCookie('referral');
    console[_0x283f12(0x53a)](_0x13c43b);
    if (_0x13c43b !== undefined) {
        let _0x4d2efa = await fetch(_0x283f12(0x49b), {
            'headers': {
                'Accept': 'application/json',
                'Content-Type': 'application/json'
            },
            'method': _0x283f12(0x24e),
            'body': JSON[_0x283f12(0x182)]({
                'affiliate': _0x13c43b
            })
        })
          , _0x4f35e4 = await _0x4d2efa[_0x283f12(0x2ee)]();
        if (_0x4f35e4[_0x283f12(0x484)] === !![])
            Notification(_0x283f12(0x335), _0x283f12(0x49a));
        else {}
    }
}
var perfEntries = performance[_0x25819d(0x59f)](_0x25819d(0x226));
perfEntries[0x0][_0x25819d(0x282)] === 'back_forward' && location['reload']();
window[_0x25819d(0x4a4)]('load', async function() {
    const _0x28f78f = _0x25819d;
    ReferralLink(),
    Time();
    var _0xb4f7c8 = document[_0x28f78f(0x425)](_0x28f78f(0x264));
    _0xb4f7c8['addEventListener']('keypress', function(_0x5f290f) {
        const _0x1bf65f = _0x28f78f;
        _0x5f290f[_0x1bf65f(0x292)] === 'Enter' && (_0x5f290f[_0x1bf65f(0x520)](),
        document[_0x1bf65f(0x425)](_0x1bf65f(0x2d7))[_0x1bf65f(0x296)]());
    });
    var _0x27eb9b = document[_0x28f78f(0x425)]('myRange3');
    document[_0x28f78f(0x425)]('myRange3')[_0x28f78f(0x452)] = _0x28f78f(0x33d),
    _0x27eb9b[_0x28f78f(0x1af)] = function() {
        const _0x4b9758 = _0x28f78f;
        let _0xac74ae = Math['round'](Number(this[_0x4b9758(0x452)] / 0x64));
        Number(_0xac74ae) < 0x2 && (_0xac74ae = 0x2,
        this['value'] = _0x4b9758(0x590));
        let _0x5ee4e6 = '';
        doubledown_players = _0xac74ae;
        for (let _0x550e43 = 0x0; _0x550e43 < _0xac74ae; ++_0x550e43) {
            let _0x17e6d2 = _0x550e43 + 0x1;
            _0x5ee4e6 = _0x5ee4e6 + _0x4b9758(0x22c) + _0x17e6d2 + _0x4b9758(0x35f) + _0x17e6d2 + ')\x22>\x0a' + _0x4b9758(0x1cb) + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>';
        }
        document[_0x4b9758(0x425)](_0x4b9758(0x30a))[_0x4b9758(0x455)] = _0x5ee4e6,
        _0xac74ae < doubledown_position_selected ? DoubleDownPositionSelect(0x1) : DoubleDownPositionSelect(doubledown_position_selected);
    }
    ;
    if (window[_0x28f78f(0x568)]['pathname'] === '/') {
        current_location = _0x28f78f(0x4bb),
        User(),
        JackpotRecent(),
        Balance(),
        DisplayChat(),
        Giveaway(),
        PendingTrades();
        var _0x9ed466 = document[_0x28f78f(0x425)](_0x28f78f(0x61d));
        _0x9ed466['addEventListener'](_0x28f78f(0x4a3), function(_0x1e4488) {
            const _0x42cc2f = _0x28f78f;
            _0x1e4488['key'] === _0x42cc2f(0x3cb) && (_0x1e4488[_0x42cc2f(0x520)](),
            document[_0x42cc2f(0x425)](_0x42cc2f(0x603))[_0x42cc2f(0x296)]());
        });
    }
    if (window['location'][_0x28f78f(0x241)] === '/affiliate') {
        current_location = _0x28f78f(0x4bb),
        User(),
        JackpotRecent(),
        Balance(),
        DisplayChat(),
        Giveaway(),
        PendingTrades();
        var _0x9ed466 = document['getElementById'](_0x28f78f(0x61d));
        _0x9ed466['addEventListener'](_0x28f78f(0x4a3), function(_0x3dd417) {
            const _0xbad405 = _0x28f78f;
            _0x3dd417[_0xbad405(0x292)] === 'Enter' && (_0x3dd417[_0xbad405(0x520)](),
            document[_0xbad405(0x425)](_0xbad405(0x603))[_0xbad405(0x296)]());
        });
    }
    if (window[_0x28f78f(0x568)][_0x28f78f(0x241)] === '/profile') {
        current_location = _0x28f78f(0x4bb),
        User(),
        JackpotRecent(),
        Balance(),
        DisplayChat(),
        Giveaway(),
        PendingTrades();
        var _0x9ed466 = document[_0x28f78f(0x425)](_0x28f78f(0x61d));
        _0x9ed466['addEventListener'](_0x28f78f(0x4a3), function(_0x4bb780) {
            const _0x7da207 = _0x28f78f;
            _0x4bb780[_0x7da207(0x292)] === _0x7da207(0x3cb) && (_0x4bb780['preventDefault'](),
            document[_0x7da207(0x425)](_0x7da207(0x603))['click']());
        });
    }
    if (window['location'][_0x28f78f(0x241)] === _0x28f78f(0x2c8)) {
        current_location = _0x28f78f(0x4bb),
        User(),
        JackpotRecent(),
        Balance(),
        DisplayChat(),
        Giveaway(),
        PendingTrades();
        var _0x9ed466 = document['getElementById'](_0x28f78f(0x61d));
        _0x9ed466[_0x28f78f(0x4a4)](_0x28f78f(0x4a3), function(_0xd41ce7) {
            const _0x54ff40 = _0x28f78f;
            _0xd41ce7['key'] === _0x54ff40(0x3cb) && (_0xd41ce7['preventDefault'](),
            document['getElementById'](_0x54ff40(0x603))[_0x54ff40(0x296)]());
        });
    }
    if (window[_0x28f78f(0x568)][_0x28f78f(0x241)] === '/support') {
        current_location = 'jackpot',
        User(),
        JackpotRecent(),
        Balance(),
        DisplayChat(),
        Giveaway(),
        PendingTrades();
        var _0x9ed466 = document['getElementById'](_0x28f78f(0x61d));
        _0x9ed466[_0x28f78f(0x4a4)](_0x28f78f(0x4a3), function(_0x7bf8ed) {
            const _0xc65063 = _0x28f78f;
            _0x7bf8ed['key'] === _0xc65063(0x3cb) && (_0x7bf8ed[_0xc65063(0x520)](),
            document[_0xc65063(0x425)]('chat_send')[_0xc65063(0x296)]());
        });
    }
    if (window[_0x28f78f(0x568)][_0x28f78f(0x241)] === '/terms-of-service') {
        current_location = 'jackpot',
        User(),
        JackpotRecent(),
        Balance(),
        DisplayChat(),
        Giveaway(),
        PendingTrades();
        var _0x9ed466 = document[_0x28f78f(0x425)](_0x28f78f(0x61d));
        _0x9ed466[_0x28f78f(0x4a4)](_0x28f78f(0x4a3), function(_0xf7b3) {
            const _0x2e1459 = _0x28f78f;
            _0xf7b3[_0x2e1459(0x292)] === 'Enter' && (_0xf7b3[_0x2e1459(0x520)](),
            document[_0x2e1459(0x425)]('chat_send')[_0x2e1459(0x296)]());
        });
    }
    if (window[_0x28f78f(0x568)][_0x28f78f(0x241)] === _0x28f78f(0x421)) {
        current_location = 'battles',
        User(),
        Games(),
        Balance(),
        DisplayChat(),
        Giveaway(),
        RecentBattles(![]);
        var _0xa54b09 = document['getElementById'](_0x28f78f(0x475));
        _0xa54b09['oninput'] = function() {
            const _0xc38f1b = _0x28f78f;
            let _0x362457 = Math[_0xc38f1b(0x263)](Number(this[_0xc38f1b(0x452)] / 0x64));
            Number(_0x362457) < 0x2 && (_0x362457 = 0x2,
            this['value'] = _0xc38f1b(0x590));
            let _0x3e1269 = '';
            for (let _0x4cc958 = 0x0; _0x4cc958 < _0x362457; ++_0x4cc958) {
                let _0x47d75d = _0x4cc958 + 0x1;
                _0x3e1269 = _0x3e1269 + '<div\x20style=\x22margin:\x203px;\x20justify-content:\x20center;\x20display:\x20flex\x22\x20id=\x22position_select' + _0x47d75d + _0xc38f1b(0x1e4) + _0x47d75d + _0xc38f1b(0x247) + _0xc38f1b(0x1cb) + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>';
            }
            document['getElementById'](_0xc38f1b(0x418))[_0xc38f1b(0x455)] = _0x3e1269,
            _0x362457 < position_selected ? PositionSelect(0x1) : PositionSelect(position_selected);
        }
        ;
        var _0x9ed466 = document['getElementById']('chat_ox');
        _0x9ed466[_0x28f78f(0x4a4)](_0x28f78f(0x4a3), function(_0x42e1c8) {
            const _0x2d8214 = _0x28f78f;
            _0x42e1c8[_0x2d8214(0x292)] === _0x2d8214(0x3cb) && (_0x42e1c8[_0x2d8214(0x520)](),
            document[_0x2d8214(0x425)](_0x2d8214(0x603))[_0x2d8214(0x296)]());
        });
    }
    if (window['location'][_0x28f78f(0x241)] === '/store') {
        current_location = _0x28f78f(0x1f4),
        User(),
        Balance(),
        SiteInventory(),
        SiteInventoryPositionSelect(0x1);
        var _0x2cf422 = document[_0x28f78f(0x425)](_0x28f78f(0x25f));
        _0x2cf422[_0x28f78f(0x1af)] = function() {
            const _0x114737 = _0x28f78f;
            let _0x2dc7f1 = Math[_0x114737(0x263)](Number(this[_0x114737(0x452)] / 0x64));
            Number(_0x2dc7f1) < 0x2 && (_0x2dc7f1 = 0x2,
            this[_0x114737(0x452)] = _0x114737(0x590));
            let _0x5c54c7 = '';
            for (let _0x407b39 = 0x0; _0x407b39 < _0x2dc7f1; ++_0x407b39) {
                let _0x4ec31c = _0x407b39 + 0x1;
                _0x5c54c7 = _0x5c54c7 + _0x114737(0x4e0) + _0x4ec31c + _0x114737(0x60d) + _0x4ec31c + ')\x22>\x0a' + _0x114737(0x523) + _0x114737(0x275);
            }
            document['getElementById'](_0x114737(0x4f2))[_0x114737(0x455)] = _0x5c54c7,
            _0x2dc7f1 < position_selected ? SiteInventoryPositionSelect(0x1) : SiteInventoryPositionSelect(position_selected);
        }
        ;
    }
    StatsI(),
    ResizeFunc(),
    GamePopUp(),
    EnableToolTips(_0x28f78f(0x466));
    let _0x4f428c = localStorage['getItem']('audio');
    audio_off_2 = ![],
    _0x4f428c === _0x28f78f(0x3af) && (audio_off = !![],
    audio_off_2 = !![]),
    audio_off === !![] ? document[_0x28f78f(0x425)](_0x28f78f(0x1c6))[_0x28f78f(0x455)] = _0x28f78f(0x411) : document['getElementById'](_0x28f78f(0x1c6))[_0x28f78f(0x455)] = _0x28f78f(0x545),
    audio_off = !![],
    window[_0x28f78f(0x4a4)](_0x28f78f(0x296), AudioCheck),
    noIdlingHere(),
    window[_0x28f78f(0x4a4)](_0x28f78f(0x391), ResizeFunc),
    window[_0x28f78f(0x4a4)]('resize', ChatForceDown);
});
async function ChatForceDown() {
    const _0xb824ab = _0x25819d;
    var _0x5b451a = document[_0xb824ab(0x425)](_0xb824ab(0x4b6));
    _0x5b451a[_0xb824ab(0x600)] = _0x5b451a['scrollHeight'];
}
async function AudioCheck() {
    const _0x56e550 = _0x25819d;
    console[_0x56e550(0x53a)](audio_off_2),
    audio_off_2 === ![] && (audio_off = ![]),
    window[_0x56e550(0x24f)](_0x56e550(0x296), AudioCheck);
}
function noIdlingHere() {
    const _0x288718 = _0x25819d;
    function _0x480341() {
        const _0x3462fb = _0x3353;
        window[_0x3462fb(0x568)][_0x3462fb(0x585)]();
    }
    let _0xb07b77;
    function _0x6a347f() {
        clearTimeout(_0xb07b77),
        _0xb07b77 = setTimeout(_0x480341, 0x493e0);
    }
    window[_0x288718(0x4a4)]('load', _0x6a347f, !![]),
    window['addEventListener'](_0x288718(0x386), _0x6a347f, !![]),
    window[_0x288718(0x4a4)](_0x288718(0x3ea), _0x6a347f, !![]),
    window['addEventListener']('touchstart', _0x6a347f, !![]),
    window['addEventListener'](_0x288718(0x42a), _0x6a347f, !![]),
    window[_0x288718(0x4a4)]('click', _0x6a347f, !![]),
    window[_0x288718(0x4a4)](_0x288718(0x1d9), _0x6a347f, !![]),
    window[_0x288718(0x4a4)](_0x288718(0x513), _0x6a347f, !![]),
    window['addEventListener'](_0x288718(0x23f), _0x6a347f, !![]);
}
noIdlingHere();
const Utils = {
    'parsePx': _0x35cae6 => parseFloat(_0x35cae6['replace'](/px/, '')),
    'getRandomInRange': (_0x556871, _0x75e593, _0x2ee53e=0x0) => {
        const _0x27f346 = _0x25819d
          , _0x496c29 = Math[_0x27f346(0x4c4)](0xa, _0x2ee53e)
          , _0x2591c4 = Math[_0x27f346(0x309)]() * (_0x75e593 - _0x556871) + _0x556871;
        return Math[_0x27f346(0x3b4)](_0x2591c4 * _0x496c29) / _0x496c29;
    }
    ,
    'getRandomItem': _0x562dfb => _0x562dfb[Math[_0x25819d(0x3b4)](Math[_0x25819d(0x309)]() * _0x562dfb['length'])],
    'getScaleFactor': () => Math[_0x25819d(0x53a)](window[_0x25819d(0x4ce)]) / Math[_0x25819d(0x53a)](0x780),
    'debounce': (_0xf977c1, _0x559af5) => {
        let _0x155c1b;
        return (..._0x429af0) => {
            clearTimeout(_0x155c1b),
            _0x155c1b = setTimeout( () => _0xf977c1(..._0x429af0), _0x559af5);
        }
        ;
    }
}
  , DEG_TO_RAD = Math['PI'] / 0xb4;
var defaultConfettiConfig = {
    'confettiesNumber': 0xfa,
    'confettiRadius': 0x6,
    'confettiColors': [_0x25819d(0x38a), _0x25819d(0x2f2)],
    'emojies': [],
    'svgIcon': null
};
class Confetti {
    constructor({initialPosition: _0x463d16, direction: _0x17067b, radius: _0x334edd, colors: _0x1e2e6e, emojis: _0x26c459, svgIcon: _0x127c40}) {
        const _0x3b7635 = _0x25819d
          , _0x57cadd = Utils[_0x3b7635(0x57c)](0.9, 1.7, 0x3) * Utils['getScaleFactor']();
        this[_0x3b7635(0x260)] = {
            'x': _0x57cadd,
            'y': _0x57cadd
        },
        this['finalSpeedX'] = Utils[_0x3b7635(0x57c)](0.2, 0.6, 0x3),
        this[_0x3b7635(0x5d0)] = _0x26c459[_0x3b7635(0x469)] || _0x127c40 ? 0.01 : Utils[_0x3b7635(0x57c)](0.03, 0.07, 0x3) * Utils[_0x3b7635(0x596)](),
        this['dragCoefficient'] = Utils[_0x3b7635(0x57c)](0.0005, 0.0009, 0x6),
        this[_0x3b7635(0x3a9)] = {
            'x': _0x334edd,
            'y': _0x334edd
        },
        this['initialRadius'] = _0x334edd,
        this[_0x3b7635(0x3b7)] = _0x17067b === _0x3b7635(0x5a8) ? Utils['getRandomInRange'](0x0, 0.2, 0x3) : Utils[_0x3b7635(0x57c)](-0.2, 0x0, 0x3),
        this[_0x3b7635(0x58e)] = Utils[_0x3b7635(0x57c)](0x0, 0x2 * Math['PI']),
        this['radiusYDirection'] = _0x3b7635(0x1dd);
        const _0x231203 = _0x17067b === _0x3b7635(0x5a8) ? Utils[_0x3b7635(0x57c)](0x52, 0xf) * DEG_TO_RAD : Utils[_0x3b7635(0x57c)](-0xf, -0x52) * DEG_TO_RAD;
        this['absCos'] = Math[_0x3b7635(0x190)](Math[_0x3b7635(0x419)](_0x231203)),
        this[_0x3b7635(0x32e)] = Math['abs'](Math[_0x3b7635(0x609)](_0x231203));
        const _0x1e45d8 = Utils[_0x3b7635(0x57c)](-0x96, 0x0)
          , _0x231c9d = {
            'x': _0x463d16['x'] + (_0x17067b === 'left' ? -_0x1e45d8 : _0x1e45d8) * this['absCos'],
            'y': _0x463d16['y'] - _0x1e45d8 * this[_0x3b7635(0x32e)]
        };
        this['position'] = {
            ..._0x231c9d
        },
        this['initialPosition'] = {
            ..._0x231c9d
        },
        this[_0x3b7635(0x514)] = _0x26c459[_0x3b7635(0x469)] || _0x127c40 ? null : Utils['getRandomItem'](_0x1e2e6e),
        this['emoji'] = _0x26c459['length'] ? Utils[_0x3b7635(0x574)](_0x26c459) : null,
        this[_0x3b7635(0x60a)] = null,
        _0x127c40 && (this['svgImage'] = new Image(),
        this['svgImage']['src'] = _0x127c40,
        this[_0x3b7635(0x19c)]['onload'] = () => {
            const _0x4f1228 = _0x3b7635;
            this[_0x4f1228(0x60a)] = this[_0x4f1228(0x19c)];
        }
        ),
        this['createdAt'] = Date[_0x3b7635(0x27c)](),
        this[_0x3b7635(0x332)] = _0x17067b;
    }
    [_0x25819d(0x2e9)](_0x40ff27) {
        const _0x237e43 = _0x25819d
          , {x: _0x187de8, y: _0x19fce0} = this[_0x237e43(0x4ab)]
          , {x: _0x134cea, y: _0x2499db} = this['radius']
          , _0xf79a5c = window[_0x237e43(0x449)];
        if (this[_0x237e43(0x60a)])
            _0x40ff27[_0x237e43(0x5c4)](),
            _0x40ff27[_0x237e43(0x2d9)](_0xf79a5c * _0x187de8, _0xf79a5c * _0x19fce0),
            _0x40ff27[_0x237e43(0x175)](this[_0x237e43(0x58e)]),
            _0x40ff27[_0x237e43(0x277)](this[_0x237e43(0x60a)], -_0x134cea, -_0x2499db, _0x134cea * 0x2, _0x2499db * 0x2),
            _0x40ff27[_0x237e43(0x1f1)]();
        else {
            if (this['color'])
                _0x40ff27[_0x237e43(0x497)] = this['color'],
                _0x40ff27[_0x237e43(0x3ee)](),
                _0x40ff27['ellipse'](_0x187de8 * _0xf79a5c, _0x19fce0 * _0xf79a5c, _0x134cea * _0xf79a5c, _0x2499db * _0xf79a5c, this[_0x237e43(0x3b7)], 0x0, 0x2 * Math['PI']),
                _0x40ff27[_0x237e43(0x41a)]();
            else
                this['emoji'] && (_0x40ff27[_0x237e43(0x406)] = _0x134cea * _0xf79a5c + 'px\x20serif',
                _0x40ff27['save'](),
                _0x40ff27[_0x237e43(0x2d9)](_0xf79a5c * _0x187de8, _0xf79a5c * _0x19fce0),
                _0x40ff27[_0x237e43(0x175)](this[_0x237e43(0x58e)]),
                _0x40ff27[_0x237e43(0x583)] = _0x237e43(0x575),
                _0x40ff27[_0x237e43(0x59a)](this[_0x237e43(0x2ec)], 0x0, _0x2499db / 0x2),
                _0x40ff27[_0x237e43(0x1f1)]());
        }
    }
    [_0x25819d(0x2e5)](_0x376bc7, _0x1c3b37) {
        const _0x12dd9b = _0x25819d
          , _0x5592b2 = _0x1c3b37 - this[_0x12dd9b(0x487)];
        this[_0x12dd9b(0x260)]['x'] > this[_0x12dd9b(0x3a3)] && (this[_0x12dd9b(0x260)]['x'] -= this[_0x12dd9b(0x238)] * _0x376bc7),
        this[_0x12dd9b(0x4ab)]['x'] += this[_0x12dd9b(0x260)]['x'] * (this[_0x12dd9b(0x332)] === 'left' ? -this[_0x12dd9b(0x1d3)] : this[_0x12dd9b(0x1d3)]) * _0x376bc7,
        this[_0x12dd9b(0x4ab)]['y'] = this[_0x12dd9b(0x239)]['y'] - this['speed']['y'] * this['absSin'] * _0x5592b2 + 0.00125 * Math['pow'](_0x5592b2, 0x2) / 0x2,
        !this[_0x12dd9b(0x2ec)] && !this[_0x12dd9b(0x60a)] && (this[_0x12dd9b(0x5d0)] -= 0.00001 * _0x376bc7,
        this['rotationSpeed'] = Math[_0x12dd9b(0x50b)](this[_0x12dd9b(0x5d0)], 0x0),
        this['radiusYDirection'] === _0x12dd9b(0x1dd) ? (this[_0x12dd9b(0x3a9)]['y'] -= _0x376bc7 * this[_0x12dd9b(0x5d0)],
        this[_0x12dd9b(0x3a9)]['y'] <= 0x0 && (this['radius']['y'] = 0x0,
        this[_0x12dd9b(0x45f)] = 'up')) : (this[_0x12dd9b(0x3a9)]['y'] += _0x376bc7 * this['rotationSpeed'],
        this['radius']['y'] >= this[_0x12dd9b(0x37e)] && (this[_0x12dd9b(0x3a9)]['y'] = this[_0x12dd9b(0x37e)],
        this[_0x12dd9b(0x45f)] = _0x12dd9b(0x1dd))));
    }
    [_0x25819d(0x478)](_0x865e74) {
        const _0x5ba827 = _0x25819d;
        return this[_0x5ba827(0x4ab)]['y'] < _0x865e74 + 0x64;
    }
}
function _0x1749() {
    const _0x8b6b2b = ['Giveaway\x20', 'duration', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<img\x20style=\x22height:\x2075px\x22\x20loading=\x22lazy\x22\x20src=\x22https://community.cloudflare.steamstatic.com/economy/image/class/252490/', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<svg\x20style=\x22height:\x20244px;\x20width:\x20244px;\x20margin-left:\x20-122px;\x20margin-top:\x203px;\x20z-index:\x2099;\x20position:absolute;\x20overflow:\x20visible\x22\x20viewBox=\x220\x200\x20100\x20100\x22><path\x20\x20d=\x22M\x2050,50\x20m\x200,-48.5\x20a\x2048.5,48.5\x200\x201\x201\x200,97\x20a\x2048.5,48.5\x200\x201\x201\x200,-97\x22\x20stroke=\x22\x20rgba(255,215,0,\x200.8)\x22\x20stroke-width=\x221\x22\x20fill=\x22rgba(31,31,31,\x201)\x22\x20style=\x22stroke-dasharray:\x20304.844,\x20304.844;\x20stroke-dashoffset:\x20304.844\x22\x20id=\x22jackpot_timer_circle\x22></path></svg>\x0a', '<tr\x20style=\x22cursor:\x20pointer;\x20font-size:\x2015px\x22><td\x20onclick=\x22JackpotPopup(', '<svg\x20style=\x22;\x20margin-bottom:\x203px\x22\x20class=\x22hover_gray_fill\x22\x20onclick=\x22SoundChange()\x22\x20height=\x2227px\x22\x20width=\x2227px\x22\x20viewBox=\x220\x200\x2024\x2024\x22\x20fill=\x22none\x22\x20xmlns=\x22http://www.w3.org/2000/svg\x22><g\x20id=\x22SVGRepo_bgCarrier\x22\x20stroke-width=\x220\x22></g><g\x20id=\x22SVGRepo_tracerCarrier\x22\x20stroke-linecap=\x22round\x22\x20stroke-linejoin=\x22round\x22></g><g\x20id=\x22SVGRepo_iconCarrier\x22>\x20<path\x20fill-rule=\x22evenodd\x22\x20clip-rule=\x22evenodd\x22\x20d=\x22M10.4\x201.8C11.5532\x200.262376\x2014\x201.07799\x2014\x203.00001V21.1214C14\x2023.0539\x2011.5313\x2023.8627\x2010.3878\x2022.3049L6.49356\x2017H4C2.34315\x2017\x201\x2015.6569\x201\x2014V10C1\x208.34315\x202.34315\x207\x204\x207H6.5L10.4\x201.8ZM12\x203L8.1\x208.2C7.72229\x208.70361\x207.12951\x209\x206.5\x209H4C3.44772\x209\x203\x209.44772\x203\x2010V14C3\x2014.5523\x203.44772\x2015\x204\x2015H6.49356C7.13031\x2015\x207.72901\x2015.3032\x208.10581\x2015.8165L12\x2021.1214V3Z\x22\x20fill=\x22#ffffff\x22></path>\x20<path\x20d=\x22M16.2137\x204.17445C16.1094\x203.56451\x2016.5773\x203\x2017.1961\x203C17.6635\x203\x2018.0648\x203.328\x2018.1464\x203.78824C18.4242\x205.35347\x2019\x208.96465\x2019\x2012C19\x2015.0353\x2018.4242\x2018.6465\x2018.1464\x2020.2118C18.0648\x2020.672\x2017.6635\x2021\x2017.1961\x2021C16.5773\x2021\x2016.1094\x2020.4355\x2016.2137\x2019.8256C16.5074\x2018.1073\x2017\x2014.8074\x2017\x2012C17\x209.19264\x2016.5074\x205.8927\x2016.2137\x204.17445Z\x22\x20fill=\x22#ffffff\x22></path>\x20<path\x20d=\x22M21.41\x205C20.7346\x205\x2020.2402\x205.69397\x2020.3966\x206.35098C20.6758\x207.52413\x2021\x209.4379\x2021\x2012C21\x2014.5621\x2020.6758\x2016.4759\x2020.3966\x2017.649C20.2402\x2018.306\x2020.7346\x2019\x2021.41\x2019C21.7716\x2019\x2022.0974\x2018.7944\x2022.2101\x2018.4509C22.5034\x2017.5569\x2023\x2015.5233\x2023\x2012C23\x208.47672\x2022.5034\x206.44306\x2022.2101\x205.54913C22.0974\x205.20556\x2021.7716\x205\x2021.41\x205Z\x22\x20fill=\x22#ffffff\x22></path>\x20</g></svg>', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20Won\x20<a\x20style=\x22color:\x20#5471b9;\x20text-decoration:\x20none\x22>$', 'type_', 'tradeofferid', '</b>\x22\x20style=\x22height:\x2075px\x22\x20src=\x22', 'getUTCMinutes', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20style=\x22position:\x20absolute;\x20left:\x2050%;\x20right:\x2050%;\x20border:\x201px\x20solid\x20red;\x20height:\x2075px;\x20z-index:\x2010;\x20margin-top:\x202px\x22>\x0a', '%</td><td\x20onclick=\x22ViewBattle(', 'jackpot_len2', '<svg\x20class=\x22JackpotRing_spinner3\x20fade-in\x22\x20style=\x22height:\x20', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<th\x20style=\x22background-color:\x20#5471b9;\x20font-size:\x2015px\x22>Time</th>\x0a', 'context', '_main', 'jackpot_wheel_images2', '_image2\x22>\x0a', 'battle_count', 'title', '<div\x20style=\x22min-width:\x20', '\x20\x20word-break:\x20break-all;\x0a', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20style=\x22color:\x20white;\x20width:\x20100%;\x20text-align:\x20center;\x20background-color:rgba(31,31,31,\x200.7);\x20font-size:\x2016px;\x20border:\x203px\x20solid\x20rgba(84,\x20113,\x20185,\x200.7);\x20min-height:\x20175px;\x20height:\x20175px\x22>\x0a', '/store', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div></div></div>', 'site_inventory_jackpot_confirm', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<th\x20style=\x22background-color:\x20#5471b9;\x20font-size:\x2015px\x22>Result</th>\x0a', 'in_guild', 'application/json', '/api/create_game', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<a><img\x20src=\x22/static/assets/electric-flasherlight.webp\x22\x20style=\x22height:\x2030px\x22></a>', 'clearRect', 'confetti', ';\x20min-height:\x2097px\x22><div\x20style=\x22border:\x203px\x20solid\x20rgba(84,\x20113,\x20185,\x200.8);\x20background-color:rgba(31,31,31,\x200.8);\x20min-height:\x2090px\x22>\x0a', 'item_amount', 'rgba(113,\x20250,\x20140,\x200.5)', 'px\x22\x20src=\x22https://avatars.steamstatic.com/', '<div\x20style=\x22margin:\x203px;\x20position:\x20absolute\x22>\x0a', 'location', 'Bot\x20Alica', 'tick_spacing', 'getOrCreateInstance', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div><div\x20style=\x22margin:\x203px;\x20justify-content:\x20center;\x20display:\x20flex\x22\x20id=\x22position_select2\x22\x20onclick=\x22PositionSelect(2)\x22>\x0a', '<div\x20style=\x22justify-items:\x20center;\x20justify-content:\x20center;\x20text-align:\x20center;\x20width:\x20100%;\x20font-size:\x2015px;\x20padding:\x205px;\x20border:\x201px\x20solid\x20#5471b9;\x20cursor:\x20pointer\x22\x20onclick=\x22JackpotPopup(', ',\x20304.844;\x20stroke-dashoffset:\x20-', 'epoch', 'px\x22\x20class=\x22JackpotRing_spinner010\x22><img\x20style=\x22height:\x20', '\x20\x20\x20\x20grid-template-columns:\x20repeat(auto-fill,\x20minmax(66px,\x201fr));\x0a', 'Accept\x20your\x20trade\x20below', 'Mod:\x20<a\x20style=\x22color:\x20#5471b9\x22>', 'getRandomItem', 'center', '<div\x20style=\x22padding:\x200\x202%;\x20width:\x20100%;\x22\x20\x20id=\x22game_', 'JackpotRing_spinner01', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<svg\x20fill=\x22gold\x22\x20style=\x22margin-top:\x20-50px;\x20z-index:\x20999;\x20rotate:\x20270deg;\x20margin-left:\x20-14px\x22\x20height=\x2230px\x22\x20width=\x2230px\x22\x20viewBox=\x220\x200\x201920\x201920\x22\x20xmlns=\x22http://www.w3.org/2000/svg\x22><g\x20id=\x22SVGRepo_bgCarrier\x22\x20stroke-width=\x220\x22></g><g\x20id=\x22SVGRepo_tracerCarrier\x22\x20stroke-linecap=\x22round\x22\x20stroke-linejoin=\x22round\x22></g><g\x20id=\x22SVGRepo_iconCarrier\x22>\x20<g\x20fill-rule=\x22evenodd\x22>\x20<path\x20d=\x22M1136\x20176.142\x20959.87.012-.248\x20960.131\x20959.87\x201920\x201136\x201743.87\x20352.136\x20960.131\x201136\x20176.142Z\x22></path>\x20<path\x20d=\x22M1920\x20176.142\x201743.87.012\x20783.752\x20960.131\x201743.87\x201920\x201920\x201743.87l-783.86-783.739L1920\x20176.142Z\x22></path>\x20</g>\x20</g></svg>\x0a', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20style=\x22display:\x20flex;\x20justify-items:\x20center;\x20justify-content:\x20center;\x20text-align:\x20center;\x20width:\x20100%;\x20font-size:\x2015px;\x20margin-left:\x20-5px\x22>\x0a', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20Joining', 'giveaway_hash2', 'getRandomInRange', 'inventory_data', 'Your\x20Inventory\x20is\x20currently\x20unavailable.\x20check\x20that\x20it\x27s\x20public\x20<a\x20style=\x22color:\x20#5471b9\x22\x20href=\x22https://steamcommunity.com/id/me/edit/settings\x22>here</a>', 'battle_cancel', '</a>\x20|\x20<a\x20style=\x22color:\x20#5471b9;\x20font-weight:\x20bold\x22>', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20', 'Affiliate\x20from\x20', 'textAlign', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<a\x20href=\x22https://steamcommunity.com/profiles/', 'reload', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a', 'game_verify', 'game_hash', 'Winner:\x20', 'chartContainer', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<img\x20src=\x22/static/assets/', ')\x22\x20style=\x22background-color:\x20#6e6e6e\x22>$', '<div\x20onclick=\x22SiteInventorySelect(this)\x22\x20id=\x22siteinventory_', 'emojiRotationAngle', '<div\x20style=\x22display:\x20flex;\x20justify-items:\x20left;\x20justify-content:\x20left;\x20text-align:\x20left;\x20width:\x20100%;\x20font-size:\x2015px;\x20padding:\x205px;\x20border-bottom:\x201px\x20solid\x20#5471b9;\x20border-top:\x201px\x20solid\x20#5471b9;\x20cursor:\x20pointer\x22\x20onclick=\x22JackpotPopup(', '200', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20style=\x22background-color:\x20rgba(84,\x20113,\x20185,\x200.9);\x20height:\x2035px;\x20width:\x2016px\x22>\x0a', '_full.jpg\x22></a></div><div\x20style=\x22margin-top:\x2012px;\x20margin-left:\x205px\x22><a\x20style=\x22color:\x20white\x22\x20target=\x22_blank\x22\x20href=\x22https://steamcommunity.com/profiles/', 'Gift\x20Card\x20Redeemed', '\x22></div>', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22fade-in\x22>\x0a', 'getScaleFactor', 'jackpot_mod', 'game\x20does\x20not\x20exist', 'jackpot_items', 'fillText', 'Selected\x20$', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20style=\x22margin-top:\x205px;\x20width:\x20100%\x22>\x0a', 'update\x20jackpot', '\x20\x20word-wrap:\x20break-word;\x0a', 'getEntriesByType', 'jackpot_timer', '#5471B9E5', 'doubledown_close', 'shop_history2', '/api/game', 'appendChild', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<svg\x20style=\x22height:\x20344px;\x20width:\x20344px;\x20margin-left:\x20-173px;\x20margin-top:\x203px;\x20z-index:\x2099;\x20position:absolute;\x20overflow:\x20visible\x22\x20viewBox=\x220\x200\x20100\x20100\x22><path\x20\x20d=\x22M\x2050,50\x20m\x200,-48.5\x20a\x2048.5,48.5\x200\x201\x201\x200,97\x20a\x2048.5,48.5\x200\x201\x201\x200,-97\x22\x20stroke=\x22\x20rgba(255,215,0,\x200.8)\x22\x20stroke-width=\x221\x22\x20fill=\x22rgba(31,31,31,\x201)\x22\x20style=\x22stroke-dasharray:\x20304.844,\x20304.844;\x20stroke-dashoffset:\x20304.844\x22\x20id=\x22jackpot_timer_circle\x22></path></svg>\x0a', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<span\x20class=\x22JackpotRing_spinner77\x22\x20id=\x22jackpot_sinner_main2\x22\x20style=\x22height:\x20300px;\x20width:\x201px;\x20position:\x20absolute;\x20margin-top:\x20-25px;\x20z-index:\x20999\x22>\x0a', 'left', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20style=\x22display:\x20flex;\x20justify-content:\x20center;\x20padding-top:\x205px;\x20padding-bottom:\x205px\x22\x20class=\x22\x20width_50_100\x22>\x0a', 'text-shadow:\x20-1px\x20-1px\x20hsl(0,100%,50%),\x201px\x201px\x20hsl(5.4,\x20100%,\x2050%),\x203px\x202px\x20hsl(10.8,\x20100%,\x2050%),\x205px\x203px\x20hsl(16.2,\x20100%,\x2050%),\x207px\x204px\x20hsl(21.6,\x20100%,\x2050%),\x209px\x205px\x20hsl(27,\x20100%,\x2050%),\x2011px\x206px\x20hsl(32.4,\x20100%,\x2050%),\x2013px\x207px\x20hsl(37.8,\x20100%,\x2050%),\x2014px\x208px\x20hsl(43.2,\x20100%,\x2050%),\x2016px\x209px\x20hsl(48.6,\x20100%,\x2050%),\x2018px\x2010px\x20hsl(54,\x20100%,\x2050%),\x2020px\x2011px\x20hsl(59.4,\x20100%,\x2050%),\x2022px\x2012px\x20hsl(64.8,\x20100%,\x2050%),\x2023px\x2013px\x20hsl(70.2,\x20100%,\x2050%),\x2025px\x2014px\x20hsl(75.6,\x20100%,\x2050%),\x2027px\x2015px\x20hsl(81,\x20100%,\x2050%),\x2028px\x2016px\x20hsl(86.4,\x20100%,\x2050%),\x2030px\x2017px\x20hsl(91.8,\x20100%,\x2050%),\x2032px\x2018px\x20hsl(97.2,\x20100%,\x2050%),\x2033px\x2019px\x20hsl(102.6,\x20100%,\x2050%),\x2035px\x2020px\x20hsl(108,\x20100%,\x2050%),\x2036px\x2021px\x20hsl(113.4,\x20100%,\x2050%),\x2038px\x2022px\x20hsl(118.8,\x20100%,\x2050%),\x2039px\x2023px\x20hsl(124.2,\x20100%,\x2050%),\x2041px\x2024px\x20hsl(129.6,\x20100%,\x2050%),\x2042px\x2025px\x20hsl(135,\x20100%,\x2050%),\x2043px\x2026px\x20hsl(140.4,\x20100%,\x2050%),\x2045px\x2027px\x20hsl(145.8,\x20100%,\x2050%),\x2046px\x2028px\x20hsl(151.2,\x20100%,\x2050%),\x2047px\x2029px\x20hsl(156.6,\x20100%,\x2050%),\x2048px\x2030px\x20hsl(162,\x20100%,\x2050%),\x2049px\x2031px\x20hsl(167.4,\x20100%,\x2050%),\x2050px\x2032px\x20hsl(172.8,\x20100%,\x2050%),\x2051px\x2033px\x20hsl(178.2,\x20100%,\x2050%),\x2052px\x2034px\x20hsl(183.6,\x20100%,\x2050%),\x2053px\x2035px\x20hsl(189,\x20100%,\x2050%),\x2054px\x2036px\x20hsl(194.4,\x20100%,\x2050%),\x2055px\x2037px\x20hsl(199.8,\x20100%,\x2050%),\x2055px\x2038px\x20hsl(205.2,\x20100%,\x2050%),\x2056px\x2039px\x20hsl(210.6,\x20100%,\x2050%),\x2057px\x2040px\x20hsl(216,\x20100%,\x2050%),\x2057px\x2041px\x20hsl(221.4,\x20100%,\x2050%),\x2058px\x2042px\x20hsl(226.8,\x20100%,\x2050%),\x2058px\x2043px\x20hsl(232.2,\x20100%,\x2050%),\x2058px\x2044px\x20hsl(237.6,\x20100%,\x2050%),\x2059px\x2045px\x20hsl(243,\x20100%,\x2050%),\x2059px\x2046px\x20hsl(248.4,\x20100%,\x2050%),\x2059px\x2047px\x20hsl(253.8,\x20100%,\x2050%),\x2059px\x2048px\x20hsl(259.2,\x20100%,\x2050%),\x2059px\x2049px\x20hsl(264.6,\x20100%,\x2050%),\x2060px\x2050px\x20hsl(270,\x20100%,\x2050%),\x2059px\x2051px\x20hsl(275.4,\x20100%,\x2050%),\x2059px\x2052px\x20hsl(280.8,\x20100%,\x2050%),\x2059px\x2053px\x20hsl(286.2,\x20100%,\x2050%),\x2059px\x2054px\x20hsl(291.6,\x20100%,\x2050%),\x2059px\x2055px\x20hsl(297,\x20100%,\x2050%),\x2058px\x2056px\x20hsl(302.4,\x20100%,\x2050%),\x2058px\x2057px\x20hsl(307.8,\x20100%,\x2050%),\x2058px\x2058px\x20hsl(313.2,\x20100%,\x2050%),\x2057px\x2059px\x20hsl(318.6,\x20100%,\x2050%),\x2057px\x2060px\x20hsl(324,\x20100%,\x2050%),\x2056px\x2061px\x20hsl(329.4,\x20100%,\x2050%),\x2055px\x2062px\x20hsl(334.8,\x20100%,\x2050%),\x2055px\x2063px\x20hsl(340.2,\x20100%,\x2050%),\x2054px\x2064px\x20hsl(345.6,\x20100%,\x2050%),\x2053px\x2065px\x20hsl(351,\x20100%,\x2050%),\x2052px\x2066px\x20hsl(356.4,\x20100%,\x2050%),\x2051px\x2067px\x20hsl(361.8,\x20100%,\x2050%),\x2050px\x2068px\x20hsl(367.2,\x20100%,\x2050%),\x2049px\x2069px\x20hsl(372.6,\x20100%,\x2050%),\x2048px\x2070px\x20hsl(378,\x20100%,\x2050%),\x2047px\x2071px\x20hsl(383.4,\x20100%,\x2050%),\x2046px\x2072px\x20hsl(388.8,\x20100%,\x2050%),\x2045px\x2073px\x20hsl(394.2,\x20100%,\x2050%),\x2043px\x2074px\x20hsl(399.6,\x20100%,\x2050%),\x2042px\x2075px\x20hsl(405,\x20100%,\x2050%),\x2041px\x2076px\x20hsl(410.4,\x20100%,\x2050%),\x2039px\x2077px\x20hsl(415.8,\x20100%,\x2050%),\x2038px\x2078px\x20hsl(421.2,\x20100%,\x2050%),\x2036px\x2079px\x20hsl(426.6,\x20100%,\x2050%),\x2035px\x2080px\x20hsl(432,\x20100%,\x2050%),\x2033px\x2081px\x20hsl(437.4,\x20100%,\x2050%),\x2032px\x2082px\x20hsl(442.8,\x20100%,\x2050%),\x2030px\x2083px\x20hsl(448.2,\x20100%,\x2050%),\x2028px\x2084px\x20hsl(453.6,\x20100%,\x2050%),\x2027px\x2085px\x20hsl(459,\x20100%,\x2050%),\x2025px\x2086px\x20hsl(464.4,\x20100%,\x2050%),\x2023px\x2087px\x20hsl(469.8,\x20100%,\x2050%),\x2022px\x2088px\x20hsl(475.2,\x20100%,\x2050%),\x2020px\x2089px\x20hsl(480.6,\x20100%,\x2050%),\x2018px\x2090px\x20hsl(486,\x20100%,\x2050%),\x2016px\x2091px\x20hsl(491.4,\x20100%,\x2050%),\x2014px\x2092px\x20hsl(496.8,\x20100%,\x2050%),\x2013px\x2093px\x20hsl(502.2,\x20100%,\x2050%),\x2011px\x2094px\x20hsl(507.6,\x20100%,\x2050%),\x209px\x2095px\x20hsl(513,\x20100%,\x2050%),\x207px\x2096px\x20hsl(518.4,\x20100%,\x2050%),\x205px\x2097px\x20hsl(523.8,\x20100%,\x2050%),\x203px\x2098px\x20hsl(529.2,\x20100%,\x2050%),\x201px\x2099px\x20hsl(534.6,\x20100%,\x2050%),\x207px\x20100px\x20hsl(540,\x20100%,\x2050%),\x20-1px\x20101px\x20hsl(545.4,\x20100%,\x2050%),\x20-3px\x20102px\x20hsl(550.8,\x20100%,\x2050%),\x20-5px\x20103px\x20hsl(556.2,\x20100%,\x2050%),\x20-7px\x20104px\x20hsl(561.6,\x20100%,\x2050%),\x20-9px\x20105px\x20hsl(567,\x20100%,\x2050%),\x20-11px\x20106px\x20hsl(572.4,\x20100%,\x2050%),\x20-13px\x20107px\x20hsl(577.8,\x20100%,\x2050%),\x20-14px\x20108px\x20hsl(583.2,\x20100%,\x2050%),\x20-16px\x20109px\x20hsl(588.6,\x20100%,\x2050%),\x20-18px\x20110px\x20hsl(594,\x20100%,\x2050%),\x20-20px\x20111px\x20hsl(599.4,\x20100%,\x2050%),\x20-22px\x20112px\x20hsl(604.8,\x20100%,\x2050%),\x20-23px\x20113px\x20hsl(610.2,\x20100%,\x2050%),\x20-25px\x20114px\x20hsl(615.6,\x20100%,\x2050%),\x20-27px\x20115px\x20hsl(621,\x20100%,\x2050%),\x20-28px\x20116px\x20hsl(626.4,\x20100%,\x2050%),\x20-30px\x20117px\x20hsl(631.8,\x20100%,\x2050%),\x20-32px\x20118px\x20hsl(637.2,\x20100%,\x2050%),\x20-33px\x20119px\x20hsl(642.6,\x20100%,\x2050%),\x20-35px\x20120px\x20hsl(648,\x20100%,\x2050%),\x20-36px\x20121px\x20hsl(653.4,\x20100%,\x2050%),\x20-38px\x20122px\x20hsl(658.8,\x20100%,\x2050%),\x20-39px\x20123px\x20hsl(664.2,\x20100%,\x2050%),\x20-41px\x20124px\x20hsl(669.6,\x20100%,\x2050%),\x20-42px\x20125px\x20hsl(675,\x20100%,\x2050%),\x20-43px\x20126px\x20hsl(680.4,\x20100%,\x2050%),\x20-45px\x20127px\x20hsl(685.8,\x20100%,\x2050%),\x20-46px\x20128px\x20hsl(691.2,\x20100%,\x2050%),\x20-47px\x20129px\x20hsl(696.6,\x20100%,\x2050%),\x20-48px\x20130px\x20hsl(702,\x20100%,\x2050%),\x20-49px\x20131px\x20hsl(707.4,\x20100%,\x2050%),\x20-50px\x20132px\x20hsl(712.8,\x20100%,\x2050%),\x20-51px\x20133px\x20hsl(718.2,\x20100%,\x2050%),\x20-52px\x20134px\x20hsl(723.6,\x20100%,\x2050%),\x20-53px\x20135px\x20hsl(729,\x20100%,\x2050%),\x20-54px\x20136px\x20hsl(734.4,\x20100%,\x2050%),\x20-55px\x20137px\x20hsl(739.8,\x20100%,\x2050%),\x20-55px\x20138px\x20hsl(745.2,\x20100%,\x2050%),\x20-56px\x20139px\x20hsl(750.6,\x20100%,\x2050%),\x20-57px\x20140px\x20hsl(756,\x20100%,\x2050%),\x20-57px\x20141px\x20hsl(761.4,\x20100%,\x2050%),\x20-58px\x20142px\x20hsl(766.8,\x20100%,\x2050%),\x20-58px\x20143px\x20hsl(772.2,\x20100%,\x2050%),\x20-58px\x20144px\x20hsl(777.6,\x20100%,\x2050%),\x20-59px\x20145px\x20hsl(783,\x20100%,\x2050%),\x20-59px\x20146px\x20hsl(788.4,\x20100%,\x2050%),\x20-59px\x20147px\x20hsl(793.8,\x20100%,\x2050%),\x20-59px\x20148px\x20hsl(799.2,\x20100%,\x2050%),\x20-59px\x20149px\x20hsl(804.6,\x20100%,\x2050%),\x20-60px\x20150px\x20hsl(810,\x20100%,\x2050%),\x20-59px\x20151px\x20hsl(815.4,\x20100%,\x2050%),\x20-59px\x20152px\x20hsl(820.8,\x20100%,\x2050%),\x20-59px\x20153px\x20hsl(826.2,\x20100%,\x2050%),\x20-59px\x20154px\x20hsl(831.6,\x20100%,\x2050%),\x20-59px\x20155px\x20hsl(837,\x20100%,\x2050%),\x20-58px\x20156px\x20hsl(842.4,\x20100%,\x2050%),\x20-58px\x20157px\x20hsl(847.8,\x20100%,\x2050%),\x20-58px\x20158px\x20hsl(853.2,\x20100%,\x2050%),\x20-57px\x20159px\x20hsl(858.6,\x20100%,\x2050%),\x20-57px\x20160px\x20hsl(864,\x20100%,\x2050%),\x20-56px\x20161px\x20hsl(869.4,\x20100%,\x2050%),\x20-55px\x20162px\x20hsl(874.8,\x20100%,\x2050%),\x20-55px\x20163px\x20hsl(880.2,\x20100%,\x2050%),\x20-54px\x20164px\x20hsl(885.6,\x20100%,\x2050%),\x20-53px\x20165px\x20hsl(891,\x20100%,\x2050%),\x20-52px\x20166px\x20hsl(896.4,\x20100%,\x2050%),\x20-51px\x20167px\x20hsl(901.8,\x20100%,\x2050%),\x20-50px\x20168px\x20hsl(907.2,\x20100%,\x2050%),\x20-49px\x20169px\x20hsl(912.6,\x20100%,\x2050%),\x20-48px\x20170px\x20hsl(918,\x20100%,\x2050%),\x20-47px\x20171px\x20hsl(923.4,\x20100%,\x2050%),\x20-46px\x20172px\x20hsl(928.8,\x20100%,\x2050%),\x20-45px\x20173px\x20hsl(934.2,\x20100%,\x2050%),\x20-43px\x20174px\x20hsl(939.6,\x20100%,\x2050%),\x20-42px\x20175px\x20hsl(945,\x20100%,\x2050%),\x20-41px\x20176px\x20hsl(950.4,\x20100%,\x2050%),\x20-39px\x20177px\x20hsl(955.8,\x20100%,\x2050%),\x20-38px\x20178px\x20hsl(961.2,\x20100%,\x2050%),\x20-36px\x20179px\x20hsl(966.6,\x20100%,\x2050%),\x20-35px\x20180px\x20hsl(972,\x20100%,\x2050%),\x20-33px\x20181px\x20hsl(977.4,\x20100%,\x2050%),\x20-32px\x20182px\x20hsl(982.8,\x20100%,\x2050%),\x20-30px\x20183px\x20hsl(988.2,\x20100%,\x2050%),\x20-28px\x20184px\x20hsl(993.6,\x20100%,\x2050%),\x20-27px\x20185px\x20hsl(999,\x20100%,\x2050%),\x20-25px\x20186px\x20hsl(1004.4,\x20100%,\x2050%),\x20-23px\x20187px\x20hsl(1009.8,\x20100%,\x2050%),\x20-22px\x20188px\x20hsl(1015.2,\x20100%,\x2050%),\x20-20px\x20189px\x20hsl(1020.6,\x20100%,\x2050%),\x20-18px\x20190px\x20hsl(1026,\x20100%,\x2050%),\x20-16px\x20191px\x20hsl(1031.4,\x20100%,\x2050%),\x20-14px\x20192px\x20hsl(1036.8,\x20100%,\x2050%),\x20-13px\x20193px\x20hsl(1042.2,\x20100%,\x2050%),\x20-11px\x20194px\x20hsl(1047.6,\x20100%,\x2050%),\x20-9px\x20195px\x20hsl(1053,\x20100%,\x2050%),\x20-7px\x20196px\x20hsl(1058.4,\x20100%,\x2050%),\x20-5px\x20197px\x20hsl(1063.8,\x20100%,\x2050%),\x20-3px\x20198px\x20hsl(1069.2,\x20100%,\x2050%),\x20-1px\x20199px\x20hsl(1074.6,\x20100%,\x2050%),\x20-1px\x20200px\x20hsl(1080,\x20100%,\x2050%),\x201px\x20201px\x20hsl(1085.4,\x20100%,\x2050%),\x203px\x20202px\x20hsl(1090.8,\x20100%,\x2050%),\x205px\x20203px\x20hsl(1096.2,\x20100%,\x2050%),\x207px\x20204px\x20hsl(1101.6,\x20100%,\x2050%),\x209px\x20205px\x20hsl(1107,\x20100%,\x2050%),\x2011px\x20206px\x20hsl(1112.4,\x20100%,\x2050%),\x2013px\x20207px\x20hsl(1117.8,\x20100%,\x2050%),\x2014px\x20208px\x20hsl(1123.2,\x20100%,\x2050%),\x2016px\x20209px\x20hsl(1128.6,\x20100%,\x2050%),\x2018px\x20210px\x20hsl(1134,\x20100%,\x2050%),\x2020px\x20211px\x20hsl(1139.4,\x20100%,\x2050%),\x2022px\x20212px\x20hsl(1144.8,\x20100%,\x2050%),\x2023px\x20213px\x20hsl(1150.2,\x20100%,\x2050%),\x2025px\x20214px\x20hsl(1155.6,\x20100%,\x2050%),\x2027px\x20215px\x20hsl(1161,\x20100%,\x2050%),\x2028px\x20216px\x20hsl(1166.4,\x20100%,\x2050%),\x2030px\x20217px\x20hsl(1171.8,\x20100%,\x2050%),\x2032px\x20218px\x20hsl(1177.2,\x20100%,\x2050%),\x2033px\x20219px\x20hsl(1182.6,\x20100%,\x2050%),\x2035px\x20220px\x20hsl(1188,\x20100%,\x2050%),\x2036px\x20221px\x20hsl(1193.4,\x20100%,\x2050%),\x2038px\x20222px\x20hsl(1198.8,\x20100%,\x2050%),\x2039px\x20223px\x20hsl(1204.2,\x20100%,\x2050%),\x2041px\x20224px\x20hsl(1209.6,\x20100%,\x2050%),\x2042px\x20225px\x20hsl(1215,\x20100%,\x2050%),\x2043px\x20226px\x20hsl(1220.4,\x20100%,\x2050%),\x2045px\x20227px\x20hsl(1225.8,\x20100%,\x2050%),\x2046px\x20228px\x20hsl(1231.2,\x20100%,\x2050%),\x2047px\x20229px\x20hsl(1236.6,\x20100%,\x2050%),\x2048px\x20230px\x20hsl(1242,\x20100%,\x2050%),\x2049px\x20231px\x20hsl(1247.4,\x20100%,\x2050%),\x2050px\x20232px\x20hsl(1252.8,\x20100%,\x2050%),\x2051px\x20233px\x20hsl(1258.2,\x20100%,\x2050%),\x2052px\x20234px\x20hsl(1263.6,\x20100%,\x2050%),\x2053px\x20235px\x20hsl(1269,\x20100%,\x2050%),\x2054px\x20236px\x20hsl(1274.4,\x20100%,\x2050%),\x2055px\x20237px\x20hsl(1279.8,\x20100%,\x2050%),\x2055px\x20238px\x20hsl(1285.2,\x20100%,\x2050%),\x2056px\x20239px\x20hsl(1290.6,\x20100%,\x2050%),\x2057px\x20240px\x20hsl(1296,\x20100%,\x2050%),\x2057px\x20241px\x20hsl(1301.4,\x20100%,\x2050%),\x2058px\x20242px\x20hsl(1306.8,\x20100%,\x2050%),\x2058px\x20243px\x20hsl(1312.2,\x20100%,\x2050%),\x2058px\x20244px\x20hsl(1317.6,\x20100%,\x2050%),\x2059px\x20245px\x20hsl(1323,\x20100%,\x2050%),\x2059px\x20246px\x20hsl(1328.4,\x20100%,\x2050%),\x2059px\x20247px\x20hsl(1333.8,\x20100%,\x2050%),\x2059px\x20248px\x20hsl(1339.2,\x20100%,\x2050%),\x2059px\x20249px\x20hsl(1344.6,\x20100%,\x2050%),\x2060px\x20250px\x20hsl(1350,\x20100%,\x2050%),\x2059px\x20251px\x20hsl(1355.4,\x20100%,\x2050%),\x2059px\x20252px\x20hsl(1360.8,\x20100%,\x2050%),\x2059px\x20253px\x20hsl(1366.2,\x20100%,\x2050%),\x2059px\x20254px\x20hsl(1371.6,\x20100%,\x2050%),\x2059px\x20255px\x20hsl(1377,\x20100%,\x2050%),\x2058px\x20256px\x20hsl(1382.4,\x20100%,\x2050%),\x2058px\x20257px\x20hsl(1387.8,\x20100%,\x2050%),\x2058px\x20258px\x20hsl(1393.2,\x20100%,\x2050%),\x2057px\x20259px\x20hsl(1398.6,\x20100%,\x2050%),\x2057px\x20260px\x20hsl(1404,\x20100%,\x2050%),\x2056px\x20261px\x20hsl(1409.4,\x20100%,\x2050%),\x2055px\x20262px\x20hsl(1414.8,\x20100%,\x2050%),\x2055px\x20263px\x20hsl(1420.2,\x20100%,\x2050%),\x2054px\x20264px\x20hsl(1425.6,\x20100%,\x2050%),\x2053px\x20265px\x20hsl(1431,\x20100%,\x2050%),\x2052px\x20266px\x20hsl(1436.4,\x20100%,\x2050%),\x2051px\x20267px\x20hsl(1441.8,\x20100%,\x2050%),\x2050px\x20268px\x20hsl(1447.2,\x20100%,\x2050%),\x2049px\x20269px\x20hsl(1452.6,\x20100%,\x2050%),\x2048px\x20270px\x20hsl(1458,\x20100%,\x2050%),\x2047px\x20271px\x20hsl(1463.4,\x20100%,\x2050%),\x2046px\x20272px\x20hsl(1468.8,\x20100%,\x2050%),\x2045px\x20273px\x20hsl(1474.2,\x20100%,\x2050%),\x2043px\x20274px\x20hsl(1479.6,\x20100%,\x2050%),\x2042px\x20275px\x20hsl(1485,\x20100%,\x2050%),\x2041px\x20276px\x20hsl(1490.4,\x20100%,\x2050%),\x2039px\x20277px\x20hsl(1495.8,\x20100%,\x2050%),\x2038px\x20278px\x20hsl(1501.2,\x20100%,\x2050%),\x2036px\x20279px\x20hsl(1506.6,\x20100%,\x2050%),\x2035px\x20280px\x20hsl(1512,\x20100%,\x2050%),\x2033px\x20281px\x20hsl(1517.4,\x20100%,\x2050%),\x2032px\x20282px\x20hsl(1522.8,\x20100%,\x2050%),\x2030px\x20283px\x20hsl(1528.2,\x20100%,\x2050%),\x2028px\x20284px\x20hsl(1533.6,\x20100%,\x2050%),\x2027px\x20285px\x20hsl(1539,\x20100%,\x2050%),\x2025px\x20286px\x20hsl(1544.4,\x20100%,\x2050%),\x2023px\x20287px\x20hsl(1549.8,\x20100%,\x2050%),\x2022px\x20288px\x20hsl(1555.2,\x20100%,\x2050%),\x2020px\x20289px\x20hsl(1560.6,\x20100%,\x2050%),\x2018px\x20290px\x20hsl(1566,\x20100%,\x2050%),\x2016px\x20291px\x20hsl(1571.4,\x20100%,\x2050%),\x2014px\x20292px\x20hsl(1576.8,\x20100%,\x2050%),\x2013px\x20293px\x20hsl(1582.2,\x20100%,\x2050%),\x2011px\x20294px\x20hsl(1587.6,\x20100%,\x2050%),\x209px\x20295px\x20hsl(1593,\x20100%,\x2050%),\x207px\x20296px\x20hsl(1598.4,\x20100%,\x2050%),\x205px\x20297px\x20hsl(1603.8,\x20100%,\x2050%),\x203px\x20298px\x20hsl(1609.2,\x20100%,\x2050%),\x201px\x20299px\x20hsl(1614.6,\x20100%,\x2050%),\x202px\x20300px\x20hsl(1620,\x20100%,\x2050%),\x20-1px\x20301px\x20hsl(1625.4,\x20100%,\x2050%),\x20-3px\x20302px\x20hsl(1630.8,\x20100%,\x2050%),\x20-5px\x20303px\x20hsl(1636.2,\x20100%,\x2050%),\x20-7px\x20304px\x20hsl(1641.6,\x20100%,\x2050%),\x20-9px\x20305px\x20hsl(1647,\x20100%,\x2050%),\x20-11px\x20306px\x20hsl(1652.4,\x20100%,\x2050%),\x20-13px\x20307px\x20hsl(1657.8,\x20100%,\x2050%),\x20-14px\x20308px\x20hsl(1663.2,\x20100%,\x2050%),\x20-16px\x20309px\x20hsl(1668.6,\x20100%,\x2050%),\x20-18px\x20310px\x20hsl(1674,\x20100%,\x2050%),\x20-20px\x20311px\x20hsl(1679.4,\x20100%,\x2050%),\x20-22px\x20312px\x20hsl(1684.8,\x20100%,\x2050%),\x20-23px\x20313px\x20hsl(1690.2,\x20100%,\x2050%),\x20-25px\x20314px\x20hsl(1695.6,\x20100%,\x2050%),\x20-27px\x20315px\x20hsl(1701,\x20100%,\x2050%),\x20-28px\x20316px\x20hsl(1706.4,\x20100%,\x2050%),\x20-30px\x20317px\x20hsl(1711.8,\x20100%,\x2050%),\x20-32px\x20318px\x20hsl(1717.2,\x20100%,\x2050%),\x20-33px\x20319px\x20hsl(1722.6,\x20100%,\x2050%),\x20-35px\x20320px\x20hsl(1728,\x20100%,\x2050%),\x20-36px\x20321px\x20hsl(1733.4,\x20100%,\x2050%),\x20-38px\x20322px\x20hsl(1738.8,\x20100%,\x2050%),\x20-39px\x20323px\x20hsl(1744.2,\x20100%,\x2050%),\x20-41px\x20324px\x20hsl(1749.6,\x20100%,\x2050%),\x20-42px\x20325px\x20hsl(1755,\x20100%,\x2050%),\x20-43px\x20326px\x20hsl(1760.4,\x20100%,\x2050%),\x20-45px\x20327px\x20hsl(1765.8,\x20100%,\x2050%),\x20-46px\x20328px\x20hsl(1771.2,\x20100%,\x2050%),\x20-47px\x20329px\x20hsl(1776.6,\x20100%,\x2050%),\x20-48px\x20330px\x20hsl(1782,\x20100%,\x2050%),\x20-49px\x20331px\x20hsl(1787.4,\x20100%,\x2050%),\x20-50px\x20332px\x20hsl(1792.8,\x20100%,\x2050%),\x20-51px\x20333px\x20hsl(1798.2,\x20100%,\x2050%),\x20-52px\x20334px\x20hsl(1803.6,\x20100%,\x2050%),\x20-53px\x20335px\x20hsl(1809,\x20100%,\x2050%),\x20-54px\x20336px\x20hsl(1814.4,\x20100%,\x2050%),\x20-55px\x20337px\x20hsl(1819.8,\x20100%,\x2050%),\x20-55px\x20338px\x20hsl(1825.2,\x20100%,\x2050%),\x20-56px\x20339px\x20hsl(1830.6,\x20100%,\x2050%),\x20-57px\x20340px\x20hsl(1836,\x20100%,\x2050%),\x20-57px\x20341px\x20hsl(1841.4,\x20100%,\x2050%),\x20-58px\x20342px\x20hsl(1846.8,\x20100%,\x2050%),\x20-58px\x20343px\x20hsl(1852.2,\x20100%,\x2050%),\x20-58px\x20344px\x20hsl(1857.6,\x20100%,\x2050%),\x20-59px\x20345px\x20hsl(1863,\x20100%,\x2050%),\x20-59px\x20346px\x20hsl(1868.4,\x20100%,\x2050%),\x20-59px\x20347px\x20hsl(1873.8,\x20100%,\x2050%),\x20-59px\x20348px\x20hsl(1879.2,\x20100%,\x2050%),\x20-59px\x20349px\x20hsl(1884.6,\x20100%,\x2050%),\x20-60px\x20350px\x20hsl(1890,\x20100%,\x2050%),\x20-59px\x20351px\x20hsl(1895.4,\x20100%,\x2050%),\x20-59px\x20352px\x20hsl(1900.8,\x20100%,\x2050%),\x20-59px\x20353px\x20hsl(1906.2,\x20100%,\x2050%),\x20-59px\x20354px\x20hsl(1911.6,\x20100%,\x2050%),\x20-59px\x20355px\x20hsl(1917,\x20100%,\x2050%),\x20-58px\x20356px\x20hsl(1922.4,\x20100%,\x2050%),\x20-58px\x20357px\x20hsl(1927.8,\x20100%,\x2050%),\x20-58px\x20358px\x20hsl(1933.2,\x20100%,\x2050%),\x20-57px\x20359px\x20hsl(1938.6,\x20100%,\x2050%),\x20-57px\x20360px\x20hsl(1944,\x20100%,\x2050%),\x20-56px\x20361px\x20hsl(1949.4,\x20100%,\x2050%),\x20-55px\x20362px\x20hsl(1954.8,\x20100%,\x2050%),\x20-55px\x20363px\x20hsl(1960.2,\x20100%,\x2050%),\x20-54px\x20364px\x20hsl(1965.6,\x20100%,\x2050%),\x20-53px\x20365px\x20hsl(1971,\x20100%,\x2050%),\x20-52px\x20366px\x20hsl(1976.4,\x20100%,\x2050%),\x20-51px\x20367px\x20hsl(1981.8,\x20100%,\x2050%),\x20-50px\x20368px\x20hsl(1987.2,\x20100%,\x2050%),\x20-49px\x20369px\x20hsl(1992.6,\x20100%,\x2050%),\x20-48px\x20370px\x20hsl(1998,\x20100%,\x2050%),\x20-47px\x20371px\x20hsl(2003.4,\x20100%,\x2050%),\x20-46px\x20372px\x20hsl(2008.8,\x20100%,\x2050%),\x20-45px\x20373px\x20hsl(2014.2,\x20100%,\x2050%),\x20-43px\x20374px\x20hsl(2019.6,\x20100%,\x2050%),\x20-42px\x20375px\x20hsl(2025,\x20100%,\x2050%),\x20-41px\x20376px\x20hsl(2030.4,\x20100%,\x2050%),\x20-39px\x20377px\x20hsl(2035.8,\x20100%,\x2050%),\x20-38px\x20378px\x20hsl(2041.2,\x20100%,\x2050%),\x20-36px\x20379px\x20hsl(2046.6,\x20100%,\x2050%),\x20-35px\x20380px\x20hsl(2052,\x20100%,\x2050%),\x20-33px\x20381px\x20hsl(2057.4,\x20100%,\x2050%),\x20-32px\x20382px\x20hsl(2062.8,\x20100%,\x2050%),\x20-30px\x20383px\x20hsl(2068.2,\x20100%,\x2050%),\x20-28px\x20384px\x20hsl(2073.6,\x20100%,\x2050%),\x20-27px\x20385px\x20hsl(2079,\x20100%,\x2050%),\x20-25px\x20386px\x20hsl(2084.4,\x20100%,\x2050%),\x20-23px\x20387px\x20hsl(2089.8,\x20100%,\x2050%),\x20-22px\x20388px\x20hsl(2095.2,\x20100%,\x2050%),\x20-20px\x20389px\x20hsl(2100.6,\x20100%,\x2050%),\x20-18px\x20390px\x20hsl(2106,\x20100%,\x2050%),\x20-16px\x20391px\x20hsl(2111.4,\x20100%,\x2050%),\x20-14px\x20392px\x20hsl(2116.8,\x20100%,\x2050%),\x20-13px\x20393px\x20hsl(2122.2,\x20100%,\x2050%),\x20-11px\x20394px\x20hsl(2127.6,\x20100%,\x2050%),\x20-9px\x20395px\x20hsl(2133,\x20100%,\x2050%),\x20-7px\x20396px\x20hsl(2138.4,\x20100%,\x2050%),\x20-5px\x20397px\x20hsl(2143.8,\x20100%,\x2050%),\x20-3px\x20398px\x20hsl(2149.2,\x20100%,\x2050%),\x20-1px\x20399px\x20hsl(2154.6,\x20100%,\x2050%);\x20font-size:\x2040px;', 'ProvablyFair', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20style=\x22height:\x20320px;\x20width:\x20320px;\x20margin-top:\x20-35px;\x20z-index:\x2098;\x20position:absolute;\x20overflow:\x20visible;\x20border-radius:\x2050%;\x20border:\x203px\x20solid\x20black\x22\x20></div>\x0a', '<div\x20data-bs-custom-class=\x22custom-tooltip\x22\x20data-bs-toggle=\x22tooltip\x22\x20data-bs-html=\x22true\x22\x20title=\x22<b>', 'Game\x20History', 'getContext', 'doubledown_position_select', 'liveToast', 'jackpot_total2', 'Inventory', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20$', 'render', 'time_desc', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20style=\x22max-height:\x2055px;\x20min-height:\x2045px;\x20height:\x2010vw\x22>\x0a', 'owns_rust', 'onclick', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20id=\x22giveaway_mod2\x22>\x0a', '_price', 'Copied\x20to\x20clipboard', 'top', '/api/chat', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20id=\x22giveaway_time2_\x22>\x0a', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<img\x20style=\x22height:\x20105px;\x20user-select:\x20none;\x22\x20loading=\x22lazy\x22\x20src=\x22https://community.cloudflare.steamstatic.com/economy/image/class/252490/', 'siteinventory_position_select', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20style=\x22cursor:\x20pointer\x22\x20data-bs-custom-class=\x22custom-tooltip\x22\x20data-bs-toggle=\x22tooltip\x22\x20data-bs-html=\x22true\x22\x20title=\x22<b>Admin</b>\x22>\x0a', 'signin_close', 'save', '_main2\x22\x20style=\x22width:\x20100%\x22>\x0a', 'inventory_data_tooltips', ',\x20\x27Giveaway\x27)\x22\x20style=\x22color:\x20#5471b9;\x20cursor:\x20pointer\x22>here</a>', 'tradeoffer', 'is_mod', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<span\x20style=\x22position:\x20absolute;top:\x2031%;transform:\x20translateX(-50%);left:\x2050%;\x20font-size:\x2045px;color:\x20white;font-weight:\x20bold;\x20z-index:\x2099\x22\x20id=\x22jackpot_timer2\x22>120</span>\x0a', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<svg\x20style=\x22height:\x20350px;\x20width:\x20350px;\x20margin-left:\x20-175px;\x20z-index:\x2099;\x20position:absolute;\x20overflow:\x20visible\x22\x20viewBox=\x220\x200\x20100\x20100\x22><path\x20\x20d=\x22M\x2050,50\x20m\x200,-48.5\x20a\x2048.5,48.5\x200\x201\x201\x200,97\x20a\x2048.5,48.5\x200\x201\x201\x200,-97\x22\x20stroke=\x22black\x22\x20stroke-width=\x221\x22\x20fill=\x22rgba(31,31,31,\x201)\x22\x20style=\x22stroke-dasharray:\x20304.844,\x20304.844;\x20stroke-dashoffset:\x200\x22></path></svg>\x0a', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20style=\x22margin-left:\x20-5px;\x20margin-top:\x20-2px;\x20color:\x20#5471b9\x22\x20id=\x22jackpot_count\x22>\x0a', '/profile', 'tradeoffertext', 'addConfetti', 'rotationSpeed', 'a5e371b8bf2d7e2b4792632418138e91a624c926', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<span\x20style=\x22position:\x20absolute;transform:\x20translateX(-50%);left:\x2052%;\x20top:\x2010px;\x20z-index:\x2099;\x20opacity:\x200.5;\x20display:\x20none\x20\x22>\x0a', 'TradeUrl', 'balance_change', 'pos', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20Flash\x20Giveaway\x20<svg\x20data-bs-custom-class=\x22custom-tooltip\x22\x20data-bs-toggle=\x22tooltip\x22\x20data-bs-placement=\x22top\x22\x20data-bs-html=\x22true\x22\x20data-bs-title=\x22Deposit\x20at\x20least\x20$1\x20in\x20the\x20last\x204\x20hours\x20to\x20join*\x22\x20style=\x22position:\x20absolute;\x20right:\x205px;\x20cursor:\x20pointer\x22\x20width=\x2220px\x22\x20height=\x2220px\x22\x20viewBox=\x22-0.48\x20-0.48\x2024.96\x2024.96\x22\x20xmlns=\x22http://www.w3.org/2000/svg\x22\x20fill=\x22#ffffff\x22\x20stroke=\x22#ffffff\x22\x20stroke-width=\x220.00024000000000000003\x22><g\x20id=\x22SVGRepo_bgCarrier\x22\x20stroke-width=\x220\x22></g><g\x20id=\x22SVGRepo_tracerCarrier\x22\x20stroke-linecap=\x22round\x22\x20stroke-linejoin=\x22round\x22></g><g\x20id=\x22SVGRepo_iconCarrier\x22><path\x20d=\x22M12.5\x202.2a10.3\x2010.3\x200\x201\x200\x2010.3\x2010.3A10.299\x2010.299\x200\x200\x200\x2012.5\x202.2zm0\x203.3a1\x201\x200\x201\x201-1\x201\x201.002\x201.002\x200\x200\x201\x201-1zM14\x2019h-3v-1h1v-8h-1V9h2v9h1z\x22></path><path\x20fill=\x22none\x22\x20d=\x22M0\x200h24v24H0z\x22></path></g></svg>', 'https://steamcommunity.com/tradeoffer/new/?partner=', 'Metal', 'jackpot_count_main', '<svg\x20style=\x22height:\x20106px;\x20margin-top:\x20-3px;\x20margin-left:\x20-3px;\x20position:\x20absolute\x22\x20viewBox=\x220\x200\x20100\x20100\x22><path\x20d=\x22M\x2050,50\x20m\x200,-48.5\x20a\x2048.5,48.5\x200\x201\x201\x200,97\x20a\x2048.5,48.5\x200\x201\x201\x200,-97\x22\x20stroke=\x22rgba(34,139,34,\x201)\x22\x20stroke-width=\x223\x22\x20fill=\x22rgba(0,\x200,\x200,\x200)\x22\x20style=\x22stroke-dasharray:\x20304.844,\x20304.844;\x20stroke-dashoffset:\x200;\x22></path></svg>\x0a', 'rgba(113,250,140,\x200.5)', 'JackpotRing_spinner7', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<img\x20style=\x22max-height:\x2065px;\x20min-height:\x2045px;\x20height:\x2010vw;\x20border-radius:\x2050%\x22\x20src=\x22https://avatars.steamstatic.com/', '#coin2', 'attle_loader', 'len_', 'player_4_total', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20style=\x22font-size:\x2016px;width:\x20100%;\x20color:\x20white;\x20font-weight:\x20bold;\x20text-align:\x20center\x22>\x0a', 'messages', 'set_affiliate', 'resetAndStart', 'game_mode', '</a>\x20with\x20a\x20<a\x20style=\x22color:\x20#5471b9\x22>', 'giveaway_ticket2', 'game_cancel', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<span\x20style=\x22position:\x20absolute;top:\x2027%;transform:\x20translateX(-50%);left:\x2050%;\x20font-size:\x2018px;color:\x20gray;font-weight:\x20bold;\x20z-index:\x2099;\x20display:\x20none\x22\x20id=\x22jackpot_id_2\x22>ID:\x20...</span>\x0a', '<div\x20style=\x22position:\x20relative;\x20height:400px;\x20width:\x20100%\x22>\x0a', '\x22\x20d=\x22M\x2050,50\x20m\x200,-48.5\x20a\x2048.5,48.5\x200\x201\x201\x200,97\x20a\x2048.5,48.5\x200\x201\x201\x200,-97\x22\x20stroke=\x22rgba(255,127,80,0.8)\x22\x20stroke-width=\x224\x22\x20fill=\x22rgba(0,\x200,\x200,\x200)\x22\x20style=\x22stroke-dasharray:\x20304.844,\x20304.844;\x20stroke-dashoffset:\x200;\x22></path></svg>\x0a', 'Bot\x20Fred', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20id=\x22jackpot_timer_bar\x22\x20style=\x22width:\x20100%;\x20background-color:\x20#5471b9;\x20height:\x20100%\x22>\x0a', '</td><td\x20onclick=\x22JackpotPopup(', 'shop', '<div\x20style=\x22font-size:\x2018px;\x20padding:\x203px;\x20font-weight:\x20bold\x22><a\x20href=\x22https://steamcommunity.com/profiles/', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<span\x20style=\x22position:\x20absolute;top:\x2031%;transform:\x20translateX(-50%);left:\x2050%;\x20font-size:\x2045px;color:\x20white;font-weight:\x20bold;\x20z-index:\x2099\x22\x20id=\x22jackpot_timer\x22>120</span>\x0a', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20style=\x22margin-top:\x201px\x22>Cancelled</div>', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20style=\x22text-align:\x20center\x22>\x0a', '/api/double_down', '/api/call_bot', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20style=\x22padding:\x207px;\x20justify-content:\x20space-evenly;\x20align-content:\x20space-evenly;\x20\x20display:\x20flex;flex-wrap:\x20wrap;\x20\x22><div>', 'rgba(84,\x20113,\x20185,\x200.3)', '/api/giveaway', '</a>\x20with\x20a\x20<a\x20style=\x22color:\x20#5471b9;\x20text-decoration:\x20none\x22>', 'inventory_total', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20Ending\x20in\x20<a\x20id=\x22giveaway_', 'create_game_slider', '/api/send_winnings', 'Check\x20the\x20confirmation\x20', 'scrollTop', '_time', 'fair_mode', 'chat_send', 'largest_jackpot', 'px;\x20margin-left:\x20', 'assetid', ',\x20\x27Battle\x27)\x22\x20style=\x22color:\x20#5471b9;\x20cursor:\x20pointer\x22>here</a>', 'sroll_countdown_', 'sin', 'svgIcon', 'verify_btn', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a', '\x22\x20onclick=\x22SiteInventoryPositionSelect(', 'innerHeight', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.</a>', 'inventory_loader', 'jackpot_mod2', 'call', '.webp\x22\x20style=\x22height:\x2035px;\x20width:\x2035px\x22>\x0a', 'sort2', 'winner_username', 'join_', '10CPIikX', 'Affiliate', 'battle\x20countdown', '120', '_winner\x22>\x0a', 'image', 'chat_ox', 'doc', 'slice', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20id=\x22giveaway_hash2\x22\x20style=\x22word-wrap:\x20break-word;\x22>Hash:\x20<a\x20style=\x22color:\x20#5471b9\x22>...</a></div>\x0a', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>', 'strokeDashoffset', 'https://rustprofit.com?', ')\x22><a\x20style=\x22font-weight:\x20bold;\x20color:\x20darkred\x22>Cancelled</a></td>', 'SignIn', 'https://community.cloudflare.steamstatic.com/economy/image/class/252490/', '_full.jpg\x22>\x0a', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<img\x20style=\x22height:\x2065px\x22\x20loading=\x22lazy\x22\x20src=\x22https://community.cloudflare.steamstatic.com/economy/image/class/252490/', 'low', 'message', 'verify_close', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a', 'entries', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<span\x20style=\x22position:\x20absolute;top:\x2028%;left:\x203%;font-size:\x2025px;color:\x20white;font-weight:\x20bold;\x20z-index:\x208\x22\x20id=\x22jackpot_total2\x22>$0.00</span>\x0a', 'site_inventory_create', 'game_ticket', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22top_25_105\x22\x20style=\x22width:\x20100%;\x20position:\x20absolute;\x20\x20background-color:\x20rgba(31,31,31,\x200.9);\x20border:\x206px\x20solid\x20rgba(84,\x20113,\x20185,\x200.9);\x20height:\x20100px;\x20z-index:\x204\x22>\x0a', '/api/my_history', '_image', '<a\x20style=\x22font-weight:\x20bold;\x20color:\x20darkgreen\x22>Pending...</a>', 'rotate', 'amount', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<span\x20style=\x22position:\x20absolute;top:\x2028%;right:\x203%;font-size:\x2025px;color:\x20white;font-weight:\x20bold;\x20z-index:\x208\x22\x20id=\x22jackpot_len\x22>0/200</span>\x0a', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22glow_pending\x22\x20style=\x22margin-left:\x20-5px;\x20margin-top:\x20-2px;\x20color:\x20#5471b9\x22\x20id=\x22battle_count\x22>\x0a', 'authorization=', 'keys', ')\x22\x20class=\x22hover_green\x22\x20style=\x22height:\x20100px;\x20width:\x20100px;\x20border-radius:\x2050%;\x20border:\x202px\x20solid\x20rgba(84,\x20113,\x20185,\x200.7);\x20cursor:\x20pointer\x22></div>\x0a', '</a>:', 'player_1', 'stats', 'price', ')\x22>', 'affiliate', 'stringify', '\x20hours\x20ago', 'winner_avatar', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20id=\x22giveaway_id2\x22>ID:\x20<a\x20style=\x22color:\x20#5471b9\x22>...</a></div>\x0a', 'giveaway_', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20\x20class=\x22width_50_100\x20justify_content\x20medium_nav\x22\x20style=\x22display:\x20flex;\x20align-items:\x20center\x22>\x0a', '\x20|\x20', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div></div>\x0a', 'deposit', 'jackpot_wheel', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<svg\x20style=\x22height:\x20106px;\x20margin-top:\x20-3px;\x20\x20position:\x20absolute\x22\x20viewBox=\x220\x200\x20100\x20100\x22><path\x20class=\x22game_', '[data-bs-toggle=\x22tooltip\x22]', 'jackpot_count', '_full.jpg\x22\x20style=\x22width:\x2075px\x22>\x0a', 'abs', '<div\x20style=\x22padding-top:\x2010px;\x20opacity:\x200\x22\x20id=\x22game_', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20id=\x22giveaway_', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div>\x0a', '_image2', 'high_afford', '/api/balance', '<div\x20style=\x22display:\x20none\x22\x20class=\x22inv_data\x22>', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<th\x20style=\x22background-color:\x20#5471b9;\x20font-size:\x2015px\x22>Total', 'deposited', '_time2\x22\x20style=\x22text-decoration:\x20none\x22>', '\x22\x20d=\x22M\x2050,50\x20m\x200,-48.5\x20a\x2048.5,48.5\x200\x201\x201\x200,97\x20a\x2048.5,48.5\x200\x201\x201\x200,-97\x22\x20stroke=\x22rgba(255,127,80,1)\x22\x20stroke-width=\x223\x22\x20fill=\x22rgba(0,\x200,\x200,\x200)\x22\x20style=\x22stroke-dasharray:\x20304.844,\x20304.844;\x20stroke-dashoffset:\x200;\x22></path></svg>\x0a', 'svgImage', 'cancel_game_in_view', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<th\x20style=\x22background-color:\x20#5471b9;\x20font-size:\x2015px\x22>Reason</th>\x0a', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20style=\x22;\x20display:\x20flex;\x20justify-content:\x20center;\x20width:\x20100%\x22><div\x20style=\x22font-size:\x2016px;\x20max-width:\x20200px;\x20width:\x20100%;\x20padding:\x205px\x22>\x0a', 'play', '<div\x20style=\x22padding:\x200%\x202%;\x20width:\x20100%\x22\x20\x20id=\x22game_', '<div\x20style=\x22padding:\x202px\x22\x20onclick=\x22SiteInventorySelect2(this)\x22>\x0a', 'affiliate_create_tn', '#coin5', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20Ticket:\x20<a\x20style=\x22color:\x20#5471b9;\x20text-decoration:\x20none\x22>', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20style=\x22padding:\x203px;\x20color:\x20white;\x20margin-top:\x203px;\x20font-size:\x2018px;\x20font-weight:\x20bold\x22>\x0a', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<img\x20style=\x22max-height:\x2055px;\x20min-height:\x2045px;\x20height:\x2010vw\x22\x20src=\x22https://community.cloudflare.steamstatic.com/economy/image/class/252490/', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20style=\x22padding-top:\x207px\x22\x20\x20\x20data-bs-custom-class=\x22custom-tooltip\x22\x20data-bs-toggle=\x22tooltip\x22\x20data-bs-html=\x22true\x22\x20title=\x22<b>', 'splice', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>', ',\x20\x27Jackpot\x27)\x22\x20style=\x22color:\x20#5471b9;\x20cursor:\x20pointer\x22>here</a>', 'site_inventory_battle_confirm', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20style=\x22font-size:\x2018px;\x20padding:\x205px;\x20font-weight:\x20bold;\x20background-color:\x20rgba(84,\x20113,\x20185,\x200.7);\x20position:\x20relative\x22>\x0a', 'rgb(45\x2047\x2064\x20/\x201)', 'oninput', '\x22\x20src=\x22https://avatars.steamstatic.com/', '</tbody>', '\x20have\x20been\x20selected', 'my_history_next', '</b>\x22\x20onclick=\x22InventorySelect(this)\x22\x20style=\x22background-color:\x20rgba(84,\x20113,\x20185,\x200.2);float:\x20left;position:\x20relative;height:\x20135px;width:\x20135px;\x20cursor:\x20pointer\x22\x20class=\x22hover_item\x22>\x0a', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<img\x20src=\x22/static/assets/bot_main2.png\x22\x20\x20class=\x22fade-in\x22\x20style=\x22height:\x20300px;\x20width:\x20300px\x22>\x0a', 'inv_data', 'provablyfair_attle_main', 'jackpot_winner_message2', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<svg\x20style=\x22max-height:\x2065px;\x20min-height:\x2045px;\x20max-width:\x2065px;\x20min-width:\x2045px;\x20height:\x2010vw;\x20width:\x2010vw;\x20position:\x20absolute\x22\x20viewBox=\x220\x200\x20100\x20100\x22><path\x20class=\x22game_', '362495JNjyjK', '_items', 'battle_title_id', 'height', 'Battle\x20Requires\x20$', 'trade_url', 'Random\x20:\x20<a\x20style=\x22color:\x20#5471b9\x22>', '<tr\x20style=\x22font-size:\x2015px\x22\x20onclick=\x22\x22><td\x20style=\x22background-color:\x20#6e6e6e\x22>', '/api/cancel_game', 'high', '</b>\x22>\x0a', 'add', 'sound', 'Bot\x20Henry', 'provablyfair_game_mod', 'Rewards', '<td\x20style=\x22background-color:\x20#6e6e6e\x22\x20onclick=\x22GiveawayPopup(', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22hover_green\x22\x20style=\x22height:\x2085px;\x20width:\x2085px;\x20border-radius:\x2050%;\x20border:\x202px\x20solid\x20rgba(84,\x20113,\x20185,\x200.7);\x20cursor:\x20pointer\x22></div>\x0a', 'SelfBan', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20style=\x22padding-top:\x202px;\x20font-size:\x2016px;\x20padding-bottom:\x2025px\x22\x20id=\x22giveaway_', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</a></div>', 'battle_len', 'backgroundColor', 'push', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20id=\x22jackpot_main\x22\x20style=\x22left:\x2048%;\x20width:\x20100%;\x20height:\x20300px;\x20margin-top:\x2060px\x22>\x0a', 'absCos', 'provablyfair_game_signature', 'doubledown_yes', '<div\x20style=\x22width:\x20290px;\x20height:\x20140px;\x20z-index:\x2099\x22\x20class=\x22JackpotRing_spinner67\x22>', 'provablyfair_game_id', '_full.jpg\x22>', 'keydown', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<span\x20style=\x22position:\x20absolute;top:\x2031%;left:\x205%;font-size:\x2025px;color:\x20white;font-weight:\x20bold;\x20z-index:\x208\x22\x20id=\x22jackpot_total2\x22>$0.00</span>\x0a', 'affiliate_set', 'bot_name', 'down', '<svg\x20style=\x22height:\x2025px\x22\x20viewBox=\x220\x200\x2024\x2024\x22\x20fill=\x22none\x22\x20xmlns=\x22http://www.w3.org/2000/svg\x22><g\x20id=\x22SVGRepo_bgCarrier\x22\x20stroke-width=\x220\x22></g><g\x20id=\x22SVGRepo_tracerCarrier\x22\x20stroke-linecap=\x22round\x22\x20stroke-linejoin=\x22round\x22></g><g\x20id=\x22SVGRepo_iconCarrier\x22>\x20<path\x20fill-rule=\x22evenodd\x22\x20clip-rule=\x22evenodd\x22\x20d=\x22M12.7071\x2014.7071C12.3166\x2015.0976\x2011.6834\x2015.0976\x2011.2929\x2014.7071L6.29289\x209.70711C5.90237\x209.31658\x205.90237\x208.68342\x206.29289\x208.29289C6.68342\x207.90237\x207.31658\x207.90237\x207.70711\x208.29289L12\x2012.5858L16.2929\x208.29289C16.6834\x207.90237\x2017.3166\x207.90237\x2017.7071\x208.29289C18.0976\x208.68342\x2018.0976\x209.31658\x2017.7071\x209.70711L12.7071\x2014.7071Z\x22\x20fill=\x22black\x22></path>\x20</g></svg>', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20style=\x22display:\x20flex;\x20justify-content:\x20center;\x20width:\x20100%\x22>\x0a', 'toast_message', 'Jackpot\x20Deposit', 'Game\x20doesn\x27t\x20exist\x20or\x20isn\x27t\x20complete', 'You\x20have\x20created\x20an\x20affiliate\x20code.\x20Share\x20with\x20friends', '\x22\x20onclick=\x22PositionSelect(', 'px\x22\x20class=\x22JackpotRing_spinner001\x22><img\x20style=\x22height:\x20', 'inventory_errormessage', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<img\x20style=\x22max-height:\x2085px;\x20min-height:\x2085px;\x20height:\x2010vw;\x20border:\x202px\x20solid\x20', '<svg\x20style=\x22;\x20margin-bottom:\x203px\x22\x20\x20onclick=\x22SoundChange()\x22\x20class=\x22hover_gray_fill\x22\x20height=\x2227px\x22\x20width=\x2227px\x22\x20viewBox=\x220\x200\x2024\x2024\x22\x20fill=\x22none\x22\x20xmlns=\x22http://www.w3.org/2000/svg\x22><g\x20id=\x22SVGRepo_bgCarrier\x22\x20stroke-width=\x220\x22></g><g\x20id=\x22SVGRepo_tracerCarrier\x22\x20stroke-linecap=\x22round\x22\x20stroke-linejoin=\x22round\x22></g><g\x20id=\x22SVGRepo_iconCarrier\x22>\x20<path\x20fill-rule=\x22evenodd\x22\x20clip-rule=\x22evenodd\x22\x20d=\x22M10.4\x201.8C11.5532\x200.262376\x2014\x201.07799\x2014\x203.00001V21.1214C14\x2023.0539\x2011.5313\x2023.8627\x2010.3878\x2022.3049L6.49356\x2017H4C2.34315\x2017\x201\x2015.6569\x201\x2014V10C1\x208.34315\x202.34315\x207\x204\x207H6.5L10.4\x201.8ZM12\x203L8.1\x208.2C7.72229\x208.70361\x207.12951\x209\x206.5\x209H4C3.44772\x209\x203\x209.44772\x203\x2010V14C3\x2014.5523\x203.44772\x2015\x204\x2015H6.49356C7.13031\x2015\x207.72901\x2015.3032\x208.10581\x2015.8165L12\x2021.1214V3Z\x22\x20fill=\x22#ffffff\x22></path>\x20<path\x20d=\x22M16.2137\x204.17445C16.1094\x203.56451\x2016.5773\x203\x2017.1961\x203C17.6635\x203\x2018.0648\x203.328\x2018.1464\x203.78824C18.4242\x205.35347\x2019\x208.96465\x2019\x2012C19\x2015.0353\x2018.4242\x2018.6465\x2018.1464\x2020.2118C18.0648\x2020.672\x2017.6635\x2021\x2017.1961\x2021C16.5773\x2021\x2016.1094\x2020.4355\x2016.2137\x2019.8256C16.5074\x2018.1073\x2017\x2014.8074\x2017\x2012C17\x209.19264\x2016.5074\x205.8927\x2016.2137\x204.17445Z\x22\x20fill=\x22#ffffff\x22></path>\x20<path\x20d=\x22M21.41\x205C20.7346\x205\x2020.2402\x205.69397\x2020.3966\x206.35098C20.6758\x207.52413\x2021\x209.4379\x2021\x2012C21\x2014.5621\x2020.6758\x2016.4759\x2020.3966\x2017.649C20.2402\x2018.306\x2020.7346\x2019\x2021.41\x2019C21.7716\x2019\x2022.0974\x2018.7944\x2022.2101\x2018.4509C22.5034\x2017.5569\x2023\x2015.5233\x2023\x2012C23\x208.47672\x2022.5034\x206.44306\x2022.2101\x205.54913C22.0974\x205.20556\x2021.7716\x205\x2021.41\x205Z\x22\x20fill=\x22#ffffff\x22></path>\x20</g></svg>', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<span\x20style=\x22position:\x20absolute;top:\x2028%;right:\x203%;font-size:\x2025px;color:\x20white;font-weight:\x20bold;\x20z-index:\x208\x22\x20id=\x22jackpot_len2\x22>0/200</span>\x0a', 'getUTCFullYear', 'sulfur', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>', '/api/jackpot_resend', 'mode_', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22btn\x20hover_w2\x20big_nav\x22\x20style=\x22border:\x201px\x20solid\x20#5471b9;\x20background-color:\x20rgba(84,\x20113,\x20185,\x200.7);\x20width:\x20100px;\x20font-size:\x2016px;\x20font-weight:\x20bold;\x20padding:\x207px\x22\x20onclick=\x22InventoryPos(\x27next\x27,\x20', 'Joined', 'restore', '_line', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<img\x20src=\x22', 'store', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22glow_pending\x22\x20style=\x22background-color:\x20#5471b9;\x20cursor:\x20pointer;\x20\x20border-radius:\x2050%;\x20height:\x2030px;\x20width:\x2030px\x22\x20data-bs-custom-class=\x22custom-tooltip\x22\x20data-bs-toggle=\x22tooltip\x22\x20data-bs-html=\x22true\x22\x20title=\x22<b>', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<a\x20style=\x22color:\x20#5471b9;\x20font-weight:\x20bold;\x20text-decoration:\x20none\x22\x20target=\x22_blank\x22\x20href=\x22https://steamcommunity.com/profiles/', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22btn\x20hover_w2\x20small_nav\x22\x20style=\x22border:\x201px\x20solid\x20#5471b9;\x20background-color:\x20rgba(84,\x20113,\x20185,\x200.7);\x20width:\x2080px;\x20font-size:\x2015px;\x20font-weight:\x20bold\x22\x20onclick=\x22InventoryPos(\x27next\x27,\x20', 'upgrade', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20', 'ViewBattle', 'auto_select', 'exp', 'battle', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a', 'show', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x200.00%', 'TradeOfferClose2', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<span\x20style=\x22position:\x20absolute;top:\x2027%;transform:\x20translateX(-50%);left:\x2050%;\x20font-size:\x2018px;color:\x20gray;font-weight:\x20bold;\x20z-index:\x20100\x22\x20id=\x22jackpot_id_\x22>ID:\x20...</span>\x0a', 'jackpot_time', '<div\x20class=\x22btn\x20hover_w2\x20small_nav\x22\x20style=\x22min-width:\x20100px;\x20font-size:\x2015px;\x20color:\x20white;\x20font-weight:\x20bold\x22\x20id=\x22sroll_countdown_', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<span\x20style=\x22position:\x20absolute;top:\x2033%;transform:\x20translateX(-50%);left:\x2050%;\x20font-size:\x2018px;color:\x20gray;font-weight:\x20bold;\x20z-index:\x2099\x22\x20id=\x22jackpot_id_\x22>ID:\x20...</span>\x0a', 'data', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20style=\x22text-align:\x20center;\x20font-size:\x2016px;\x20color:\x20white;\x20font-weight:\x20bold\x22>\x0a', 'jackpot_id_2', 'game_items', '<div\x20style=\x22height:\x2085px;\x20width:\x2085px;\x20border-radius:\x2050%;\x20border:\x202px\x20solid\x20rgba(84,\x20113,\x20185,\x200.7);\x20background-color:\x20rgba(113,250,140,\x200.5);\x20cursor:\x20pointer\x22></div>', '_status', 'cursor', 'battles', 'hasOwnProperty', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20style=\x22padding-top:\x207px\x22>\x0a', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<span\x20style=\x22position:\x20absolute;top:\x2031%;right:\x205%;font-size:\x2025px;color:\x20white;font-weight:\x20bold;\x20z-index:\x208\x22\x20id=\x22jackpot_len\x22>0/200</span>\x0a', 'true', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20style=\x22display:\x20block;\x20margin-top:\x205px;\x20width:\x2050%\x22>\x0a', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20style=\x22margin-top:\x2018px;\x20margin-left:\x201px;\x20font-size:\x2017px\x22>\x0a', 'getUTCDate', 'jackpot_timer_circle', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20style=\x22width:\x2010%\x22>\x0a', 'jackpot_link', '0.00', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20style=\x22margin-bottom:\x203px;\x20font-size:\x2016px\x22>\x0a', 'tos_close', 'battle\x20time', 'double_down_message', 'affiliate_create', '_user_', '\x20\x20\x20\x20row-gap:\x204px;\x20height:\x20100%;\x20justify-content:\x20center;\x20justify-items:\x20center\x22>\x0a', 'user_profit', 'getElementsByClassName', 'loop', '<div\x20style=\x22width:\x2050%;\x20min-width:\x2010px\x22></div>', '%</a>\x20chance</div></div>', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<a><img\x20src=\x22/static/assets/bot.png\x22\x20style=\x22height:\x2030px;\x20border:\x202px\x20solid\x20darkred\x22></a>', 'navigation', '\x22\x22><a\x20target=\x22_blank\x22\x20href=\x22https://steamcommunity.com/profiles/', 'jackpot_winner2', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20style=\x22display:\x20flex;flex-direction:\x20row;flex-wrap:\x20wrap;justify-content:\x20center;align-items:\x20center;\x20padding-bottom:\x2015px\x22>\x0a', 'game_time', 'inventory_select_total', '<div\x20style=\x22margin:\x203px;\x20justify-content:\x20center;\x20display:\x20flex\x22\x20id=\x22doubledown_position_select', 'items', '\x22\x20d=\x22M\x2050,50\x20m\x200,-48.5\x20a\x2048.5,48.5\x200\x201\x201\x200,97\x20a\x2048.5,48.5\x200\x201\x201\x200,-97\x22\x20stroke=\x22rgba(255,127,80,1)\x22\x20stroke-width=\x224\x22\x20fill=\x22rgba(0,\x200,\x200,\x200)\x22\x20style=\x22stroke-dasharray:\x20304.844,\x20304.844;\x20stroke-dashoffset:\x200;\x22></path></svg>\x0a', '_participants', 'You\x20must\x20select\x20at\x20least\x201\x20item', 'clipboard', 'total', '<tbody\x20style=\x22border:\x20black\x22>', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a', '<div\x20style=\x22margin:\x203px;\x20justify-content:\x20center;\x20display:\x20flex\x22\x20id=\x22position_select', 'remove', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<a\x20style=\x22color:\x20red;\x20text-decoration:\x20none;\x20font-weight:\x20bold;\x20cursor:\x20pointer\x22\x20data-bs-custom-class=\x22custom-tooltip\x22\x20data-bs-toggle=\x22tooltip\x22\x20data-bs-html=\x22true\x22\x20title=\x22<b>Admin</b>\x22>Admin</a>:', 'dragCoefficient', 'initialPosition', '348836MfEVNo', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a', 'Random.org\x20Signature:\x20<a\x20style=\x22color:\x20#5471b9\x22>', 'lastUpdated', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20style=\x22padding-top:\x207px\x22>\x0a', 'wheel', '\x22></path></svg>\x0a', 'pathname', 'stats\x20jackpot', 'split', '<tr\x20style=\x22cursor:\x20pointer;\x20font-size:\x2015px\x22\x20onclick=\x22\x22><td\x20style=\x22background-color:\x20#6e6e6e\x22\x20onclick=\x22GiveawayPopup(', '</td><td\x20onclick=\x22ViewBattle(', '<img\x20data-bs-custom-class=\x22custom-tooltip\x22\x20data-bs-toggle=\x22tooltip\x22\x20data-bs-html=\x22true\x22\x20title=\x22<b>', ')\x22>\x0a', ')\x22\x20style=\x22height:\x2025px;\x20cursor:\x20pointer\x22\x20viewBox=\x220\x200\x2024\x2024\x22\x20fill=\x22none\x22\x20xmlns=\x22http://www.w3.org/2000/svg\x22><g\x20id=\x22SVGRepo_bgCarrier\x22\x20stroke-width=\x220\x22></g><g\x20id=\x22SVGRepo_tracerCarrier\x22\x20stroke-linecap=\x22round\x22\x20stroke-linejoin=\x22round\x22></g><g\x20id=\x22SVGRepo_iconCarrier\x22>\x20<path\x20d=\x22M10.0464\x2014C8.54044\x2012.4882\x208.67609\x209.90087\x2010.3494\x208.22108L15.197\x203.35462C16.8703\x201.67483\x2019.4476\x201.53865\x2020.9536\x203.05046C22.4596\x204.56228\x2022.3239\x207.14956\x2020.6506\x208.82935L18.2268\x2011.2626\x22\x20stroke=\x22white\x22\x20stroke-width=\x221.5\x22\x20stroke-linecap=\x22round\x22></path>\x20<path\x20d=\x22M13.9536\x2010C15.4596\x2011.5118\x2015.3239\x2014.0991\x2013.6506\x2015.7789L11.2268\x2018.2121L8.80299\x2020.6454C7.12969\x2022.3252\x204.55237\x2022.4613\x203.0464\x2020.9495C1.54043\x2019.4377\x201.67609\x2016.8504\x203.34939\x2015.1706L5.77323\x2012.7373\x22\x20stroke=\x22white\x22\x20stroke-width=\x221.5\x22\x20stroke-linecap=\x22round\x22></path>\x20</g></svg>', 'justifyContent', 'jackpot_verify', '<svg\x20style=\x22;\x20margin-bottom:\x203px\x22\x20\x20class=\x22hover_gray_fill\x22\x20onclick=\x22SoundChange()\x22\x20height=\x2227px\x22\x20width=\x2227px\x22\x20viewBox=\x220\x200\x2024\x2024\x22\x20fill=\x22none\x22\x20xmlns=\x22http://www.w3.org/2000/svg\x22><g\x20id=\x22SVGRepo_bgCarrier\x22\x20stroke-width=\x220\x22></g><g\x20id=\x22SVGRepo_tracerCarrier\x22\x20stroke-linecap=\x22round\x22\x20stroke-linejoin=\x22round\x22></g><g\x20id=\x22SVGRepo_iconCarrier\x22>\x20<path\x20fill-rule=\x22evenodd\x22\x20clip-rule=\x22evenodd\x22\x20d=\x22M14\x203.00001C14\x201.07799\x2011.5532\x200.262376\x2010.4\x201.8L6.5\x207H4C2.34315\x207\x201\x208.34315\x201\x2010V14C1\x2015.6569\x202.34315\x2017\x204\x2017H6.49356L10.3878\x2022.3049C11.5313\x2023.8627\x2014\x2023.0539\x2014\x2021.1214V3.00001ZM8.1\x208.2L12\x203V21.1214L8.10581\x2015.8165C7.72901\x2015.3032\x207.13031\x2015\x206.49356\x2015H4C3.44772\x2015\x203\x2014.5523\x203\x2014V10C3\x209.44772\x203.44772\x209\x204\x209H6.5C7.12951\x209\x207.72229\x208.70361\x208.1\x208.2Z\x22\x20fill=\x22#ffffff\x22></path>\x20<path\x20d=\x22M21.2929\x208.57094C21.6834\x208.18041\x2022.3166\x208.18042\x2022.7071\x208.57094C23.0976\x208.96146\x2023.0976\x209.59463\x2022.7071\x209.98515L20.7603\x2011.9319L22.7071\x2013.8787C23.0976\x2014.2692\x2023.0976\x2014.9024\x2022.7071\x2015.2929C22.3166\x2015.6834\x2021.6834\x2015.6834\x2021.2929\x2015.2929L19.3461\x2013.3461L17.3994\x2015.2929C17.0088\x2015.6834\x2016.3757\x2015.6834\x2015.9852\x2015.2929C15.5946\x2014.9023\x2015.5946\x2014.2692\x2015.9852\x2013.8787L17.9319\x2011.9319L15.9852\x209.98517C15.5946\x209.59464\x2015.5946\x208.96148\x2015.9852\x208.57096C16.3757\x208.18043\x2017.0088\x208.18043\x2017.3994\x208.57096L19.3461\x2010.5177L21.2929\x208.57094Z\x22\x20fill=\x22#ffffff\x22></path>\x20</g></svg>', 'affiliate_img', 'siteinventory_', 'POST', 'removeEventListener', '</a>\x20|\x20<a\x20style=\x22color:\x20#5471b9;\x20font-weight:\x20bold\x22>$', 'tradeoffertitle1', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<svg\x20style=\x22height:\x20250px;\x20width:\x20250px;\x20margin-left:\x20-125px;\x20z-index:\x2095;\x20position:absolute;\x20overflow:\x20visible\x22\x20viewBox=\x220\x200\x20100\x20100\x22><path\x20\x20d=\x22M\x2050,50\x20m\x200,-48.5\x20a\x2048.5,48.5\x200\x201\x201\x200,97\x20a\x2048.5,48.5\x200\x201\x201\x200,-97\x22\x20stroke=\x22#5471b9\x22\x20stroke-width=\x2230\x22\x20fill=\x22rgba(31,31,31,\x201)\x22\x20style=\x22stroke-dasharray:\x20304.844,\x20304.844;\x20stroke-dashoffset:\x200\x22></path></svg>\x0a', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20style=\x22font-size:\x2016px;\x20color:\x20white;\x20width:\x20100%;\x20font-weight:\x20bold;\x20text-align:\x20center\x22>\x0a', '<div\x20style=\x22padding:\x202px\x22\x20data-bs-custom-class=\x22custom-tooltip\x22\x20data-bs-toggle=\x22tooltip\x22\x20data-bs-html=\x22true\x22\x20data-bs-title=\x22<b>', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20Join\x0a', '/75fx75f\x22>\x0a', 'player_1_total', 'removeClass', '\x20Rank\x22>\x0a', 'src', 'btn\x20hover_w2\x20disabled', 'affiliate_href', 'Verified', '\x22\x20style=\x22height:\x2070px;\x20width:\x2070px;\x20border-radius:\x2050%;\x20border:\x202px\x20solid\x20rgba(84,\x20113,\x20185,\x200.7);\x20cursor:\x20pointer\x22></div>', 'myRange2', 'speed', '<div\x20style=\x22padding:\x202px\x22>\x0a', 'shop_history', 'round', 'search_gameid', 'px\x22></div>', '\x20\x20word-break:\x20break-word\x22>\x0a', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<img\x20style=\x22height:\x2085px;\x20border-radius:\x2050%\x22\x20src=\x22https://avatars.steamstatic.com/', 'verify_r_btn2', '<div\x20style=\x22margin:\x203px\x22\x20id=\x22position_select', '<div\x20class=\x22hover_green\x22\x20style=\x22height:\x2085px;\x20width:\x2085px;\x20border-radius:\x2050%;\x20border:\x202px\x20solid\x20rgba(84,\x20113,\x20185,\x200.7);\x20cursor:\x20pointer\x22></div>', 'luckiest_jackpot', '\x22\x20style=\x22padding:\x202px;\x20display:\x20', 'TradeLoader2', 'toLowerCase', '\x22\x20target=\x22_blank\x22\x20style=\x22color:\x20#1e7c30;\x20text-decoration:\x20none;\x20font-weight:\x20bold\x22>', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a', '3wYlCAa', '_full.jpg\x22\x20style=\x22height:\x2030px;\x20border:\x202px\x20solid\x20#1e7c30\x22></a>', '<a\x20style=\x22color:\x20red\x22>An\x20error\x20occurred.\x20please\x20refresh\x20your\x20inventory.\x20If\x20you\x20recently\x20changed\x20your\x20steam\x20name,\x20please\x20wait\x20upto\x203\x20hours</a>', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22top_25_105\x22\x20style=\x22width:\x20100%;\x20position:\x20absolute;\x20\x20background-color:\x20rgba(31,31,31,\x200.9);\x20outline:\x204px\x20solid\x20rgba(84,\x20113,\x20185,\x200.3);\x20height:\x20100px;\x20z-index:\x203\x22>\x0a', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20style=\x22padding-top:\x2020px\x22\x20class=\x22fade-in\x22>\x0a', 'drawImage', 'profile_close', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20style=\x22font-size:\x2015px;\x20margin-left:\x205px;\x20text-align:\x20left\x22>\x0a', '\x22>\x0a', 'list', 'now', '_winner2\x22>\x0a', 'rank\x20up', '\x22><svg\x20style=\x22max-height:\x2055px;\x20min-height:\x2055px;\x20max-width:\x2055px;\x20min-width:\x2055px;\x20height:\x2010vw;\x20width:\x2010vw;\x20position:\x20absolute\x22\x20viewBox=\x220\x200\x20100\x20100\x22><path\x20d=\x22M\x2050,50\x20m\x200,-48.5\x20a\x2048.5,48.5\x200\x201\x201\x200,97\x20a\x2048.5,48.5\x200\x201\x201\x200,-97\x22\x20stroke=\x22', 'TradeLoader', '\x20-\x20Jackpot\x20-\x20RaidBet.com', 'type', ')\x22>$', 'site_inventory_selected', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20style=\x22margin:\x203px\x22>\x0a', '/200', 'Rolling\x20game\x20in\x20seconds...', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22btn\x20hover_w2\x20call_bot\x22\x20style=\x22height:\x2038px;\x20background-color:\x20rgb(161,22,22);\x20width:\x20100%;\x20font-size:\x2015px;\x20font-weight:\x20bold\x22>\x0a', '4856wYfqxP', 'Verify', 'affiliate_close', 'addClass', 'join_giveaway', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<span\x20id=\x22jackpot_wheel2\x22>\x0a', 'provablyfair_game_time', 'market_hash_name', 'wood', 'key', '\x20Rank</b>\x22>\x0a', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20\x20class=\x22width_50_100\x20justify_content\x22\x20style=\x22display:\x20flex\x22>\x0a', '/api/server_time', 'click', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<span\x20class=\x22JackpotRing_spinner77\x22\x20id=\x22jackpot_sinner_main2\x22\x20style=\x22height:\x20430px;\x20width:\x201px;\x20position:\x20absolute;\x20margin-top:\x20-39px;\x20z-index:\x20999\x22>\x0a', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20style=\x22margin-top:\x202px\x22>\x0a', '_line\x22>\x0a', 'avatar', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20id=\x22jackpot_main\x22\x20style=\x22left:\x2048%;\x20width:\x20100%;\x20height:\x20300px;\x20margin-top:\x2040px\x22>\x0a', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<a><img\x20src=\x22/static/assets/', '/65fx65f', 'jackpot_roll_content', 'indexOf', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22hover_green\x22\x20onclick=\x22InventoryPos(', '_total', '<td\x20style=\x22background-color:\x20#6e6e6e\x22\x20onclick=\x22ResendJackpot(', '#coin3', 'getUTCSeconds', 'won', 'personal\x20game', 'rakeback', '<svg\x20onclick=\x22GameCopy(\x27battles\x27,\x20', 'jackpot_len', 'giftcards_close', '<div\x20style=\x22position:\x20relative;\x20height:425px;\x20width:\x20100%\x22>\x0a', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20View\x0a', '\x20\x20\x20\x20grid-template-rows:\x20repeat(auto-fill,\x20minmax(82px,\x2082px));\x0a', 'ready', '/affiliate', 'btn\x20hover_w2\x20call_bot', 'total_ticks', '0.4', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<span\x20style=\x22position:\x20absolute;transform:\x20translateX(-50%);left:\x2052%;\x20top:\x2010px;\x20z-index:\x2099;\x20opacity:\x200.5;\x20display:\x20none\x22>\x0a', 'wss://ix0buywpgd.execute-api.us-east-1.amazonaws.com/production?', '##0.00', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20style=\x22margin-left:\x20-5px;\x20margin-top:\x20-2px;\x20color:\x20#5471b9\x22\x20id=\x22battle_count\x22>\x0a', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20id=\x22jackpot_wheel_images\x22\x20style=\x22position:\x20absolute;\x20display:\x20flex;\x20justify-content:\x20center;\x20width:\x20100%;\x20height:\x2030px;\x20z-index:\x2099;\x20margin-top:\x2055px\x22>\x0a', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20style=\x22text-align:\x20center;\x20font-size:\x2015px;\x20color:\x20white;\x20font-weight:\x20bold\x22>\x0a', 'doubledown_total', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20id=\x22jackpot_wheel_images2\x22\x20style=\x22position:\x20absolute;\x20display:\x20flex;\x20justify-content:\x20center;\x20width:\x20100%;\x20height:\x2030px;\x20z-index:\x2099;\x20margin-top:\x20100px;\x20margin-left:\x20-4px\x22>\x0a', 'rgb(113\x20250\x20140\x20/\x2050%)', '/65fx65f\x22>\x0a', 'total_deposits', 'red', 'giftcard_input', 'getBoundingClientRect', 'admin', 'https://avatars.steamstatic.com/', 'giveaway\x20participants', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20style=\x22padding:\x205px;\x20display:\x20flex;\x20width:\x20100%;\x20justify-content:\x20center\x22><div\x20style=\x22;\x20max-width:\x20200px;\x20width:\x20100%;\x20background-color:\x20rgba(84,\x20113,\x20185,\x200.7);\x20border-radius:\x200.375rem\x22><div\x20class=\x22btn\x22\x20style=\x22;\x20display:\x20flex\x22>', 'px;\x20width:\x20', 'getUTCMilliseconds', 'width', '/provably-fair', 'btn\x20hover_w2', '<div\x20style=\x22min-width:\x2010100px;\x20min-height:\x20100px\x22></div>', '\x20\x20\x20\x20\x20\x20\x20</div>', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20Roll\x2010', 'Waiting\x20for\x20players\x20to\x20join...', '/api/jackpot', ')\x22\x20style=\x22max-height:\x2065px;\x20min-height:\x2045px;\x20max-width:\x2065px;\x20min-width:\x2045px;\x20height:\x2010vw;\x20width:\x2010vw;\x20border-radius:\x2050%;\x20border:\x202px\x20solid\x20rgba(84,\x20113,\x20185,\x200.7);\x20cursor:\x20pointer\x22></div>\x0a', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20style=\x22padding-top:\x202px;\x20font-size:\x2016px\x22\x20id=\x22giveaway_', 'Roll\x20Time:\x20<a\x20style=\x22color:\x20#5471b9\x22>', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20style=\x22height:\x20456px;\x20width:\x20456px;\x20margin-top:\x20-53px;\x20z-index:\x2098;\x20position:absolute;\x20overflow:\x20visible;\x20border-radius:\x2050%;\x20border:\x203px\x20solid\x20rgba(84,\x20113,\x20185,\x200.3)\x22\x20></div>\x0a', '\x20\x20\x20\x20display:\x20grid\x0a', 'not-allowed', 'area', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a', 'ProvablyFair_tn', 'Verify\x20this\x20<a\x20onclick=\x22ProvablyFairGameO(', 'translate', 'ban_tn', 'onmessage', 'provablyfair_game_cancel', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20style=\x22width:\x20100%;\x20display:\x20flex\x22>\x0a', 'checked', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<span\x20style=\x22position:\x20absolute;top:\x2028%;left:\x203%;font-size:\x2025px;color:\x20white;font-weight:\x20bold;\x20z-index:\x208\x22\x20id=\x22jackpot_total\x22>$0.00</span>\x0a', 'Store\x20Purchase', '\x22\x20stroke-width=\x2230\x22\x20fill=\x22rgba(31,31,31,\x201)\x22\x20style=\x22stroke-dasharray:\x20', 'signature', 'giveaway_time2_', '\x22\x20style=\x22display:\x20none;\x20margin-bottom:\x2015px;\x20outline:\x204px\x20solid\x20rgba(84,\x20113,\x20185,\x200.3)\x22>\x0a', 'updatePosition', 'roll_game2', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20style=\x22padding:\x205px\x22\x20class=\x22fade-in\x22>\x0a', 'jackpot_ticket2', 'draw', 'jackpot_sinner_main2', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<svg\x20style=\x22height:\x20250px;\x20width:\x20250;\x20margin-left:\x20-125px;\x20z-index:\x2099;\x20position:absolute;\x20overflow:\x20visible\x22\x20viewBox=\x220\x200\x20100\x20100\x22><path\x20\x20d=\x22M\x2050,50\x20m\x200,-48.5\x20a\x2048.5,48.5\x200\x201\x201\x200,97\x20a\x2048.5,48.5\x200\x201\x201\x200,-97\x22\x20stroke=\x22black\x22\x20stroke-width=\x221\x22\x20fill=\x22rgba(31,31,31,\x201)\x22\x20style=\x22stroke-dasharray:\x20304.844,\x20304.844;\x20stroke-dashoffset:\x200\x22></path></svg>\x0a', 'emoji', 'jackpot_time2', 'json', '\x20seconds...', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<svg\x20style=\x22height:\x2025px\x22\x20viewBox=\x220\x200\x2024\x2024\x22\x20fill=\x22none\x22\x20xmlns=\x22http://www.w3.org/2000/svg\x22><g\x20id=\x22SVGRepo_bgCarrier\x22\x20stroke-width=\x220\x22></g><g\x20id=\x22SVGRepo_tracerCarrier\x22\x20stroke-linecap=\x22round\x22\x20stroke-linejoin=\x22round\x22></g><g\x20id=\x22SVGRepo_iconCarrier\x22>\x20<path\x20d=\x22M5\x2021C5\x2017.134\x208.13401\x2014\x2012\x2014C15.866\x2014\x2019\x2017.134\x2019\x2021M16\x207C16\x209.20914\x2014.2091\x2011\x2012\x2011C9.79086\x2011\x208\x209.20914\x208\x207C8\x204.79086\x209.79086\x203\x2012\x203C14.2091\x203\x2016\x204.79086\x2016\x207Z\x22\x20stroke=\x22#5471B9FF\x22\x20stroke-width=\x222\x22\x20stroke-linecap=\x22round\x22\x20stroke-linejoin=\x22round\x22></path>\x20</g></svg>\x0a', 'giveaway_verify2', 'white', 'Connect', '/api/pending_trades', 'winner', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</span>\x0a', 'Bot\x20Oscar', 'scrollHeight', '<img\x20src=\x22', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20\x20id=\x22join_', 'jackpot_side', ')\x22\x20class=\x22btn\x20hover_w2\x22\x20style=\x22background-color:\x20rgba(84,\x20113,\x20185,\x200.7);\x20width:\x20100%;\x20font-size:\x2015px;\x20font-weight:\x20bold;\x20height:\x2038px\x22>\x0a', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</span>', 'self_ban_message', '/api/affiliate_history', 'ticket', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20+', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20$', 'jackpot_loader', 'selected', '/api/store_history', 'balance', ')\x22><td\x20style=\x22background-color:\x20#6e6e6e\x22>', '_time\x22\x20style=\x22text-decoration:\x20none\x22>', 'random', 'doubledown_players', 'doubledowntime', '\x22\x20target=\x22_blank\x22>', 'important_message', 'winning_tick', 'You\x20just\x20ranked\x20up!', 'https://rustprofit.com/battles?', '/api/trade_url', 'jackpot_winner', '/api/jackpot_game', 'btn\x20hover_w2\x20call_bot\x20disabled', '<a\x20style=\x22\x20text-decoration:\x20none;\x20color:\x20rgba(117,150,229,0.7)\x22\x20\x20href=\x22/battles\x22>', 'giveaway_link', 'darkgreen', 'affiliate_set_tn', 'jackpot_ticket', '<div\x20style=\x22min-width:\x20100px;\x20min-height:\x20100px\x22\x20class=\x22roll_game_e_', 'ticks\x20start', 'roll_game', 'Claimed\x20$1.00', 'innerText', 'Cloth', '\x20to\x20join.', 'Bot\x20Thomas', 'chance_asc', '<tr\x20style=\x22cursor:\x20pointer;\x20font-size:\x2015px\x22\x20onclick=\x22JackpotPopup(', 'inventory_close', '/api/affiliate', 'jackpot_id2', 'user_image', 'Games', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20style=\x22;\x20outline:\x202px\x20solid\x20', 'Giveaway\x20Joined', '_participants\x22\x20style=\x22text-decoration:\x20none\x22></a>\x20participants\x0a', 'px;\x20min-height:\x20100px\x22></div>', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20style=\x22cursor:\x20pointer\x22\x20data-bs-custom-class=\x22custom-tooltip\x22\x20data-bs-toggle=\x22tooltip\x22\x20data-bs-html=\x22true\x22\x20title=\x22<b>', 'absSin', 'GiftCards', '470NNTYMi', 'screen', 'direction', '<div\x20id=\x22giveaway_', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20style=\x22max-width:\x20300px;\x20min-width:\x20300px;\x20display:\x20flex;\x20border:\x202px\x20solid\x20#5471b9;\x20overflow:\x20hidden\x22\x20\x20id=\x22giveaway_', 'You\x20have\x20used\x20an\x20affiliate\x20code.', 'tooltip\x20custom-tooltip\x20bs-tooltip-auto\x20fade\x20show', '<div\x20style=\x22position:\x20relative;\x20height:300px;\x20width:\x20100%\x22>\x0a', 'authorization', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20style=\x22justify-content:\x20space-evenly;\x20align-content:\x20space-evenly;\x20\x20display:\x20flex;flex-wrap:\x20wrap;\x20padding:\x207px\x22>\x0a', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20', 'jackpot_verify2', '</a>%\x20chance\x0a', '249', 'battle_link', 'aaaaaaaa2', 'JackpotGame', 'debounce', ')\x22\x20style=\x22background-color:\x20#6e6e6e;\x20width:\x2030px\x22><svg\x20style=\x22height:\x2025px\x22\x20viewBox=\x220\x200\x2024\x2024\x22\x20fill=\x22none\x22\x20xmlns=\x22http://www.w3.org/2000/svg\x22><g\x20id=\x22SVGRepo_bgCarrier\x22\x20stroke-width=\x220\x22></g><g\x20id=\x22SVGRepo_tracerCarrier\x22\x20stroke-linecap=\x22round\x22\x20stroke-linejoin=\x22round\x22></g><g\x20id=\x22SVGRepo_iconCarrier\x22>\x20<path\x20d=\x22M10.0464\x2014C8.54044\x2012.4882\x208.67609\x209.90087\x2010.3494\x208.22108L15.197\x203.35462C16.8703\x201.67483\x2019.4476\x201.53865\x2020.9536\x203.05046C22.4596\x204.56228\x2022.3239\x207.14956\x2020.6506\x208.82935L18.2268\x2011.2626\x22\x20stroke=\x22white\x22\x20stroke-width=\x221.5\x22\x20stroke-linecap=\x22round\x22></path>\x20<path\x20d=\x22M13.9536\x2010C15.4596\x2011.5118\x2015.3239\x2014.0991\x2013.6506\x2015.7789L11.2268\x2018.2121L8.80299\x2020.6454C7.12969\x2022.3252\x204.55237\x2022.4613\x203.0464\x2020.9495C1.54043\x2019.4377\x201.67609\x2016.8504\x203.34939\x2015.1706L5.77323\x2012.7373\x22\x20stroke=\x22white\x22\x20stroke-width=\x221.5\x22\x20stroke-linecap=\x22round\x22></path>\x20</g></svg></td></tr>\x0a', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<img\x20style=\x22max-height:\x20', 'getTime', 'JackpotRing_spinner6', 'call_bot', 'additional', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20style=\x22outline:\x202px\x20solid\x20', 'send', '/api/viewcount_remove', '213720OjPuIE', '<td\x20style=\x22background-color:\x20#6e6e6e\x22\x20onclick=\x22JackpotPopup(', '_giveaway\x22\x20class=\x22btn\x20hover_w2\x22\x20style=\x22background-color:\x20rgba(84,\x20113,\x20185,\x200.7);\x20width:\x20100%;\x20font-size:\x2020px;\x20font-weight:\x20bold;\x20padding:\x204px;\x20max-width:\x20200px\x22\x20onclick=\x22JoinGiveaway(', '<tr\x20style=\x22cursor:\x20pointer;\x20font-size:\x2015px\x22\x20onclick=\x22ViewBattle(', 'jackpot_game', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a', ')\x22\x20style=\x22background-color:\x20#6e6e6e;\x20width:\x20175px;\x20min-width:\x20175px\x22>', 'JackpotRing_spinner2', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<img\x20style=\x22max-height:\x2055px;\x20min-height:\x2055px;\x20height:\x2010vw;\x20border:\x202px\x20solid\x20', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a', 'getUTCHours', 'getTimezoneOffset', 'open', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20style=\x22margin-top:\x20-4px\x22>\x0a', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20style=\x22position:\x20relative;\x20background-color:\x20rgba(84,\x20113,\x20185,\x200.5);\x20border:\x202px\x20solid\x20#333333;\x20float:\x20left;;height:\x20100px;width:\x2075px\x22>\x0a', 'completed_date', 'body', ',\x20this)\x22><a\x20style=\x22font-weight:\x20bold;\x20color:\x20darkred;\x20text-decoration:\x20underline\x22>Resend</a></td>', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20style=\x22text-align:\x20left\x22>\x0a', 'roll_game_main', '\x22\x20onclick=\x22DoubleDownPositionSelect(', 'You\x20won\x20$', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20Join\x0a', 'disabled', 'time', 'site_inventory', 'onclose', 'doubledown_staus', 'Bot\x20Timmy', '<div\x20style=\x22display:\x20flex;\x20justify-content:\x20center;\x20width:\x20100%\x22><div\x20style=\x22border:\x202px\x20solid\x20', '967846wBVHJM', 'participants', 'store_history', 'querySelectorAll', 'Select\x20number\x20of\x20players.', 'setItem', 'stats\x20game', 'Confirm?', 'weekly_rewards', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<svg\x20style=\x22height:\x20244px;\x20width:\x20244px;\x20margin-left:\x20-122px;\x20margin-top:\x203px;\x20z-index:\x2099;\x20position:absolute;\x20overflow:\x20visible\x22\x20viewBox=\x220\x200\x20100\x20100\x22><path\x20\x20d=\x22M\x2050,50\x20m\x200,-48.5\x20a\x2048.5,48.5\x200\x201\x201\x200,97\x20a\x2048.5,48.5\x200\x201\x201\x200,-97\x22\x20stroke=\x22\x20rgba(255,215,0,\x200.8)\x22\x20stroke-width=\x221\x22\x20fill=\x22rgba(31,31,31,\x201)\x22\x20style=\x22stroke-dasharray:\x20304.844,\x20304.844;\x20stroke-dashoffset:\x20304.844\x22\x20id=\x22jackpot_timer_circle2\x22></path></svg>\x0a', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<a\x20style=\x22font-size:\x2015px;\x20font-weight:\x20unset;\x20color:\x20white;\x20overflow-wrap:\x20break-word;\x0a', 'id_', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20style=\x22padding:\x204px\x22>\x0a', 'px;\x20border-radius:\x2050%;\x20width:\x20', 'coin', 'rustprofit.com/r/', 'style', 'shift', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<th\x20style=\x22background-color:\x20#5471b9;\x20font-size:\x2015px\x22>Time', 'canvas', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20', 'initialRadius', '\x20\x20\x20\x20grid-template-columns:\x20repeat(auto-fill,\x20minmax(65px,\x201fr));\x0a', 'position_select', 'classList', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20\x20style=\x22font-size:\x2018px;\x20color:\x20white;\x20display:\x20flex;\x20font-weight:\x20bold\x22>\x0a', 'recent_battles', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20$0.00', '</a></div>', 'mousemove', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22flex_or_block2\x22\x20style=\x22align-items:\x20center;justify-content:\x20center;\x20height:\x20100%;\x20min-height:\x2090px;\x20padding:\x205px\x2010px\x22>\x0a', 'live_count', 'winner_color', 'rgba(84,\x20113,\x20185,\x200.9)', '/api/viewcount_game', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<span\x20id=\x22jackpot_spinner2\x22>\x0a', 'jackpot_wheel_images', '<div\x20style=\x22position:\x20relative;display:\x20flex;\x20justify-content:\x20center;\x20margin-top:\x20-7px;\x20max-width:\x20175px\x22><div\x20style=\x22display:\x20flex;\x20position:\x20absolute;\x20justify-content:\x20center;\x20margin-top:\x202px;\x20min-width:\x20150px;\x20max-width:\x20150px\x22>', 'user_deposited', '.webp\x22\x20style=\x22height:\x2030px\x22></a>', 'resize', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<span\x20style=\x22position:\x20absolute;top:\x2033%;transform:\x20translateX(-50%);left:\x2050%;\x20font-size:\x2018px;color:\x20gray;font-weight:\x20bold;\x20z-index:\x2099\x22\x20id=\x22jackpot_id_2\x22>ID:\x20...</span>\x0a', '<div\x20style=\x22padding:\x200\x202%;\x20width:\x20100%\x22\x20id=\x22game_', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20style=\x22margin:\x203px\x22>\x0a', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22hover_green\x22\x20style=\x22height:\x20100px;\x20width:\x20100px;\x20border-radius:\x2050%;\x20border:\x202px\x20solid\x20rgba(84,\x20113,\x20185,\x200.7);\x20cursor:\x20pointer\x22></div>\x0a', 'level', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<img\x20style=\x22max-height:\x2055px;\x20min-height:\x2055px;\x20height:\x2010vw;\x20border-radius:\x2050%\x22\x20src=\x22https://avatars.steamstatic.com/', 'BotP', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<img\x20src=\x22https://avatars.fastly.steamstatic.com/', 'username', 'opacity', 'offset', '_winner2', 'player_3_total', 'Server\x20Seed:\x20<a\x20style=\x22color:\x20#5471b9\x22>', 'viewcount', 'battle_error', 'avatars', 'finalSpeedX', 'px;\x20z-index:\x2010;\x20position:absolute;\x20overflow:\x20visible\x22\x20viewBox=\x220\x200\x20100\x20100\x22><path\x20\x20d=\x22M\x2050,50\x20m\x200,-48.5\x20a\x2048.5,48.5\x200\x201\x201\x200,97\x20a\x2048.5,48.5\x200\x201\x201\x200,-97\x22\x20stroke=\x22', '</td><td\x20style=\x22background-color:\x20#6e6e6e\x22>', 'jackpot_hash', 'bot', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<svg\x20style=\x22max-height:\x2065px;\x20min-height:\x2045px;\x20max-width:\x2065px;\x20min-width:\x2045px;\x20height:\x2010vw;\x20width:\x2010vw;\x20position:\x20absolute\x22\x20viewBox=\x220\x200\x20100\x20100\x22><path\x20d=\x22M\x2050,50\x20m\x200,-48.5\x20a\x2048.5,48.5\x200\x201\x201\x200,97\x20a\x2048.5,48.5\x200\x201\x201\x200,-97\x22\x20stroke=\x22rgba(34,139,34,\x201)\x22\x20stroke-width=\x224\x22\x20fill=\x22rgba(0,\x200,\x200,\x200)\x22\x20style=\x22stroke-dasharray:\x20304.844,\x20304.844;\x20stroke-dashoffset:\x200;\x22></path></svg>\x0a', 'radius', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a', 'user_won', 'toFixed', 'JackpotRing_spinner3', 'verify', 'false', 'jackpot_spinner', '\x20UTC</a>', 'battle_stats', 'jackpot_timer_bar', 'floor', 'includes', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20$', 'rotationAngle', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<span\x20id=\x22jackpot_wheel\x22>\x0a', 'server_random', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20style=\x22position:\x20relative;\x20background-color:\x20rgba(84,\x20113,\x20185,\x200.5);\x20border:\x202px\x20solid\x20#333333;\x20float:\x20left;;height:\x20110px;width:\x2090px;\x20cursor:\x20pointer\x22\x20class=\x22hover_item\x22>\x0a', '6dcf44295f872960643ad923ad05e256ac283b16', 'You\x27ve\x20entered\x20into\x20the\x20Flash\x20Giveaway', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20id=\x22jackpot_wheel_images2\x22\x20style=\x22position:\x20absolute;\x20display:\x20flex;\x20justify-content:\x20center;\x20width:\x20100%;\x20height:\x2030px;\x20z-index:\x2099;\x20margin-top:\x2055px\x22>\x0a', 'total_desc', '<div\x20style=\x22padding:\x201px\x22>\x0a', 'roll_game_e_', 'is_banned', 'ID:\x20<a\x20style=\x22color:\x20#5471b9\x22>', '/api/ban_user', 'jackpot_spinner2', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<span\x20style=\x22position:\x20absolute;top:\x2035%;transform:\x20translateX(-50%);left:\x2050%;\x20font-size:\x2050px;color:\x20white;font-weight:\x20bold;\x20z-index:\x2099\x22\x20id=\x22jackpot_timer\x22>120</span>\x0a', 'verify_r_btn3', '_roll2\x22\x20style=\x22width:\x20100%;\x20justify-content:\x20center;\x20justify-items:\x20center;\x20position:\x20relative;\x20padding-top:\x2010px;\x20display:\x20none\x22>\x0a', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a', '/api/inventory', 'Toast', 'Enter', '<a\x20style=\x22color:\x20red\x22>You\x20are\x20banned.\x20unban\x20on\x20', 'Create\x20Game', '/120fx120f\x22>\x0a', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20style=\x22\x20\x20\x20\x20column-gap:\x204px;\x0a', '<tr>\x0a', 'px;\x20border-radius:\x2050%;\x20border:\x201px\x20solid\x20green\x22\x20src=\x22https://avatars.steamstatic.com/', 'battles_exp', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20style=\x22display:\x20flex;\x20justify-content:\x20center;\x20width:\x20100%\x22>\x0a', 'support_close', 'writeText', 'InventoryTitle', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<svg\x20fill=\x22gold\x22\x20style=\x22margin-top:\x20-50px;\x20z-index:\x20999;\x20rotate:\x20270deg;\x20margin-left:\x20-19px\x22\x20height=\x2240px\x22\x20width=\x2240px\x22\x20viewBox=\x220\x200\x201920\x201920\x22\x20xmlns=\x22http://www.w3.org/2000/svg\x22><g\x20id=\x22SVGRepo_bgCarrier\x22\x20stroke-width=\x220\x22></g><g\x20id=\x22SVGRepo_tracerCarrier\x22\x20stroke-linecap=\x22round\x22\x20stroke-linejoin=\x22round\x22></g><g\x20id=\x22SVGRepo_iconCarrier\x22>\x20<g\x20fill-rule=\x22evenodd\x22>\x20<path\x20d=\x22M1136\x20176.142\x20959.87.012-.248\x20960.131\x20959.87\x201920\x201136\x201743.87\x20352.136\x20960.131\x201136\x20176.142Z\x22></path>\x20<path\x20d=\x22M1920\x20176.142\x201743.87.012\x20783.752\x20960.131\x201743.87\x201920\x201920\x201743.87l-783.86-783.739L1920\x20176.142Z\x22></path>\x20</g>\x20</g></svg>\x0a', 'm\x20ago', 'users_online', 'high\x20quality\x20metal', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20Ended', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20style=\x22font-size:\x2016px;\x20white-space:\x20nowrap;\x20margin-top:\x20-5px\x22>\x0a', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</tr>', '\x22\x20stroke-width=\x225\x22\x20fill=\x22rgba(0,\x200,\x200,\x200)\x22\x20style=\x22stroke-dasharray:\x20304.844,\x20304.844;\x20stroke-dashoffset:\x200;\x22></path></svg></a>', 'chat:show', 'Claimed', '<a\x20style=\x22\x20text-decoration:\x20none;\x20color:\x20rgba(117,150,229,0.7)\x22\x20\x20href=\x22/\x22>', ')\x22><a\x20style=\x22font-weight:\x20bold;\x20color:\x20darkgreen;\x20text-decoration:\x20underline\x22>Accept</a></td>', 'href', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20style=\x22display:\x20flex;\x20justify-content:\x20center;\x20width:\x20100%\x22>\x0a', 'right', 'doubledown', 'Trade\x20Offer', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20style=\x22margin-top:\x201px\x22>Join</div>', '</th>\x0a', 'mousedown', '\x22><img\x20style=\x22height:\x2050px;\x20width:\x2050px\x22\x20src=\x22https://avatars.steamstatic.com/', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<a\x20target=\x22_blank\x22\x20href=\x22https://steamcommunity.com/profiles/', '\x22\x20target=\x22_blank\x22\x20style=\x22color:\x20white;\x20text-decoration:\x20none\x20;cursor:\x20pointer\x22>', 'beginPath', 'game_id', 'next', 'DD\x20MMM', 'cloth', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>', '/api/shop_jackpot', '</div></div>', 'cookie', '<svg\x20style=\x22width:\x2030px;\x20height:\x2030px;\x20rotate:\x20180deg\x22\x20viewBox=\x220\x200\x2024\x2024\x22\x20fill=\x22none\x22\x20xmlns=\x22http://www.w3.org/2000/svg\x22><g\x20id=\x22SVGRepo_bgCarrier\x22\x20stroke-width=\x220\x22></g><g\x20id=\x22SVGRepo_tracerCarrier\x22\x20stroke-linecap=\x22round\x22\x20stroke-linejoin=\x22round\x22></g><g\x20id=\x22SVGRepo_iconCarrier\x22>\x20<path\x20d=\x22M16.1795\x203.26875C15.7889\x202.87823\x2015.1558\x202.87823\x2014.7652\x203.26875L8.12078\x209.91322C6.94952\x2011.0845\x206.94916\x2012.9833\x208.11996\x2014.155L14.6903\x2020.7304C15.0808\x2021.121\x2015.714\x2021.121\x2016.1045\x2020.7304C16.495\x2020.3399\x2016.495\x2019.7067\x2016.1045\x2019.3162L9.53246\x2012.7442C9.14194\x2012.3536\x209.14194\x2011.7205\x209.53246\x2011.33L16.1795\x204.68297C16.57\x204.29244\x2016.57\x203.65928\x2016.1795\x203.26875Z\x22\x20fill=\x22#ffffff\x22></path>\x20</g></svg>', '#coin4', '_epoch', 'battle_count_main', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20data-bs-custom-class=\x22custom-tooltip\x22\x20data-bs-toggle=\x22tooltip\x22\x20data-bs-html=\x22true\x22\x20data-bs-title=\x22<b>', 'jackpot_items2', 'site_inventory_select', '%</a>\x0a', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20style=\x22display:\x20none\x22\x20class=\x22inv_data\x22>', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</span>\x0a', 'Hash:\x20<a\x20style=\x22color:\x20#5471b9\x22>', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a', 'winner_total', '_roll\x22\x20style=\x22width:\x20100%;\x20justify-content:\x20center;\x20justify-items:\x20center;\x20position:\x20relative;\x20padding-top:\x2010px;\x20display:\x20none\x22>\x0a', 'font', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<span\x20style=\x22position:\x20absolute;top:\x2035%;transform:\x20translateX(-50%);left:\x2050%;\x20font-size:\x2050px;color:\x20white;font-weight:\x20bold;\x20z-index:\x2099\x22\x20id=\x22jackpot_timer2\x22>120</span>\x0a', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20data-bs-custom-class=\x22custom-tooltip\x22\x20data-bs-toggle=\x22tooltip\x22\x20data-bs-html=\x22true\x22\x20title=\x22<b>Deposited:\x20$', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<span\x20style=\x22position:\x20absolute;top:\x2031%;left:\x205%;font-size:\x2025px;color:\x20white;font-weight:\x20bold;\x20z-index:\x208\x22\x20id=\x22jackpot_total\x22>$0.00</span>\x0a', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<svg\x20style=\x22height:\x20250px;\x20width:\x20250px;\x20margin-left:\x20-125px;\x20z-index:\x2098;\x20position:absolute;\x20overflow:\x20visible\x22\x20viewBox=\x220\x200\x20100\x20100\x22><path\x20d=\x22M\x2050,50\x20m\x200,-48.5\x20a\x2048.5,48.5\x200\x201\x201\x200,97\x20a\x2048.5,48.5\x200\x201\x201\x200,-97\x22\x20stroke=\x22\x22\x20stroke-width=\x220\x22\x20fill=\x22rgba(31,31,31,\x201)\x22\x20style=\x22stroke-dasharray:\x20304.844,\x20304.844;\x20stroke-dashoffset:\x200\x22></path></svg>\x0a', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20style=\x22font-size:\x2018px;\x20padding:\x203px;\x20font-weight:\x20bold\x22><a\x20style=\x22color:\x20white;\x20text-decoration:\x20none\x20;cursor:\x20pointer\x22>\x0a', 'provablyfair_game_ticket', '\x20-\x20Battles\x20-\x20RaidBet.com', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22hover_green\x22\x20style=\x22max-height:\x2065px;\x20min-height:\x2045px;\x20max-width:\x2065px;\x20min-width:\x2045px;\x20height:\x2010vw;\x20width:\x2010vw;\x20border-radius:\x2050%;\x20border:\x202px\x20solid\x20rgba(84,\x20113,\x20185,\x200.7);\x20cursor:\x20pointer\x22></div>\x0a', '\x20days\x20ago', '<svg\x20style=\x22;\x20margin-bottom:\x203px\x22\x20class=\x22hover_gray_fill\x22\x20onclick=\x22SoundChange()\x22\x20height=\x2227px\x22\x20width=\x2227px\x22\x20viewBox=\x220\x200\x2024\x2024\x22\x20fill=\x22none\x22\x20xmlns=\x22http://www.w3.org/2000/svg\x22><g\x20id=\x22SVGRepo_bgCarrier\x22\x20stroke-width=\x220\x22></g><g\x20id=\x22SVGRepo_tracerCarrier\x22\x20stroke-linecap=\x22round\x22\x20stroke-linejoin=\x22round\x22></g><g\x20id=\x22SVGRepo_iconCarrier\x22>\x20<path\x20fill-rule=\x22evenodd\x22\x20clip-rule=\x22evenodd\x22\x20d=\x22M14\x203.00001C14\x201.07799\x2011.5532\x200.262376\x2010.4\x201.8L6.5\x207H4C2.34315\x207\x201\x208.34315\x201\x2010V14C1\x2015.6569\x202.34315\x2017\x204\x2017H6.49356L10.3878\x2022.3049C11.5313\x2023.8627\x2014\x2023.0539\x2014\x2021.1214V3.00001ZM8.1\x208.2L12\x203V21.1214L8.10581\x2015.8165C7.72901\x2015.3032\x207.13031\x2015\x206.49356\x2015H4C3.44772\x2015\x203\x2014.5523\x203\x2014V10C3\x209.44772\x203.44772\x209\x204\x209H6.5C7.12951\x209\x207.72229\x208.70361\x208.1\x208.2Z\x22\x20fill=\x22#ffffff\x22></path>\x20<path\x20d=\x22M21.2929\x208.57094C21.6834\x208.18041\x2022.3166\x208.18042\x2022.7071\x208.57094C23.0976\x208.96146\x2023.0976\x209.59463\x2022.7071\x209.98515L20.7603\x2011.9319L22.7071\x2013.8787C23.0976\x2014.2692\x2023.0976\x2014.9024\x2022.7071\x2015.2929C22.3166\x2015.6834\x2021.6834\x2015.6834\x2021.2929\x2015.2929L19.3461\x2013.3461L17.3994\x2015.2929C17.0088\x2015.6834\x2016.3757\x2015.6834\x2015.9852\x2015.2929C15.5946\x2014.9023\x2015.5946\x2014.2692\x2015.9852\x2013.8787L17.9319\x2011.9319L15.9852\x209.98517C15.5946\x209.59464\x2015.5946\x208.96148\x2015.9852\x208.57096C16.3757\x208.18043\x2017.0088\x208.18043\x2017.3994\x208.57096L19.3461\x2010.5177L21.2929\x208.57094Z\x22\x20fill=\x22#ffffff\x22></path>\x20</g></svg>', '<label\x20style=\x22user-select:\x20none\x22>\x0a', ')\x22></div>', '<div\x20class=\x22btn\x20hover_w2\x20small_nav\x22\x20style=\x22min-width:\x20100px;\x20font-size:\x2015px;\x20color:\x20white;\x20font-weight:\x20bold\x22>', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20style=\x22color:\x20white;\x20width:\x20100%;\x20text-align:\x20center;\x20background-color:rgba(31,31,31,\x200.7);\x20font-size:\x2016px;\x20border:\x203px\x20solid\x20rgba(84,\x20113,\x20185,\x200.7);\x22>\x0a', '<td\x20style=\x22background-color:\x20#6e6e6e\x22\x20onclick=\x22ViewBattle(', '0.0', 'inventory_players', 'cos', 'fill', 'DoubleDown', 'toString', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20style=\x22display:\x20flex;\x20padding-top:\x2010px;\x20padding-bottom:\x2010px;\x20justify-content:\x20center\x22\x20class=\x22\x20width_50_100\x22>\x0a', '\x20\x20\x20\x20\x20\x20\x20\x20<div\x20style=\x22margin:\x203px\x22>\x0a', 'Double\x20Down:\x20Off', '</a>\x20seconds...\x0a', '/battles', 'jackpot_id', 'status', 'winner_n', 'getElementById', 'Tooltip', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<svg\x20style=\x22height:\x2025px\x22\x20viewBox=\x220\x200\x2024\x2024\x22\x20fill=\x22none\x22\x20xmlns=\x22http://www.w3.org/2000/svg\x22><g\x20id=\x22SVGRepo_bgCarrier\x22\x20stroke-width=\x220\x22></g><g\x20id=\x22SVGRepo_tracerCarrier\x22\x20stroke-linecap=\x22round\x22\x20stroke-linejoin=\x22round\x22></g><g\x20id=\x22SVGRepo_iconCarrier\x22>\x20<path\x20d=\x22M5\x2021C5\x2017.134\x208.13401\x2014\x2012\x2014C15.866\x2014\x2019\x2017.134\x2019\x2021M16\x207C16\x209.20914\x2014.2091\x2011\x2012\x2011C9.79086\x2011\x208\x209.20914\x208\x207C8\x204.79086\x209.79086\x203\x2012\x203C14.2091\x203\x2016\x204.79086\x2016\x207Z\x22\x20stroke=\x22#5471b9\x22\x20stroke-width=\x222\x22\x20stroke-linecap=\x22round\x22\x20stroke-linejoin=\x22round\x22></path>\x20</g></svg>\x0a', '<td\x20style=\x22background-color:\x20#6e6e6e\x22\x20onclick=\x22AcceptTradeOffer(', 'giveaway\x20update', 'touchmove', 'game_message', 'px;\x20width:\x20100%;\x20background-color:\x20', 'Roll\x20', 'user_history', 'winnings', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22hover_green\x22\x20style=\x22height:\x2085px;\x20width:\x2085px;\x20border-radius:\x2050%;\x20border:\x202px\x20solid\x20rgba(84,\x20113,\x20185,\x200.7);\x20background-color:\x20rgba(113,250,140,\x200.5);\x20cursor:\x20pointer\x22></div>\x0a', 'Jackpot\x20', 'alpha(opacity=', 'getUTCMonth', '\x22\x20target=\x22_blank\x22\x20style=\x22color:\x20white;\x20text-decoration:\x20none;\x20font-weight:\x20bold\x22>', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20style=\x22width:\x2050%;\x22>\x0a', 'affiliate_url', 'provablyfair_game_hash', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<th\x20style=\x22background-color:\x20#5471b9;\x20font-size:\x2015px\x22>Amount</th>\x0a', 'contains', '</td>', '0deg', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div></div>\x0a', 'jackpot_wheel2', 'Wood', 'jackpotgame_close', 'filter', 'You\x20must\x20add\x20more\x20to\x20join\x20this\x20lobby.', '_full.jpg', 'game_', 'heads', 'giveaway_mod2', 'rgba(84,\x20113,\x20185,\x200.5)', 'giveaway_id2', '<td\x20style=\x22background-color:\x20#6e6e6e\x22\x20onclick=\x22ResendBattle(', 'devicePixelRatio', 'battle_total', '<svg\x20onclick=\x22GameCopy(\x27jackpot\x27,\x20', 'Rakeback\x20from\x20', 'new\x20game', 'fully_verified', 'randomorg_random', '</div>', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22width_50_100\x20justify_content2\x22\x20style=\x22display:\x20flex\x22>\x0a', 'value', 'JackpotRing_spinner0', '<div\x20class=\x22roll_game\x22\x20style=\x22min-width:\x20', 'innerHTML', 'total_affiliates', '_participants2', '_time2', '</td><td\x20style=\x22background-color:\x20#6e6e6e\x22>$', '<div\x20class=\x22hover_green\x22\x20id=\x22siteinventory_position_select', 'provablyfair_game_message', 'giveaways2', '</a>', 'reverse', 'radiusYDirection', '\x20items\x0a', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a', '\x20\x20/*\x20Instead\x20use\x20this\x20non-standard\x20one:\x20*/\x0a', ')\x22><a\x20style=\x22font-weight:\x20bold;\x20color:\x20darkgreen\x22>Pending...<a></td>', '<tr><td\x20colspan=\x227\x22\x20style=\x22text-align:\x20center;\x20color:\x20black;\x20font-size:\x2014px;\x20background-color:\x20#c8c8c8\x22>No\x20History</td></tr>', '\x20\x20/*\x20This\x20is\x20the\x20dangerous\x20one\x20in\x20WebKit,\x20as\x20it\x20breaks\x20things\x20wherever\x20*/\x0a', 'giveaways', 'inventory', '_line2', 'length', '</td><td\x20style=\x22background-color:\x20#6e6e6e\x22\x20onclick=\x22GiveawayPopup(', 'chat:open', 'Maximum\x2020\x20items', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>', 'join', 'JackpotRing_spinner77', '</a>\x20has\x20won\x20<a\x20style=\x22color:\x20#5471b9\x22>$', '<tr\x20style=\x22cursor:\x20pointer;\x20font-size:\x2015px\x22><td\x20onclick=\x22ViewBattle(', 'Deposit\x20$0.00', 'winning_color', 'myRange', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<svg\x20style=\x22height:\x2085px;\x20position:\x20absolute\x22\x20viewBox=\x220\x200\x20100\x20100\x22><path\x20d=\x22M\x2050,50\x20m\x200,-48.5\x20a\x2048.5,48.5\x200\x201\x201\x200,97\x20a\x2048.5,48.5\x200\x201\x201\x200,-97\x22\x20stroke=\x22rgba(34,139,34,\x201)\x22\x20stroke-width=\x224\x22\x20fill=\x22rgba(0,\x200,\x200,\x200)\x22\x20style=\x22stroke-dasharray:\x20304.844,\x20304.844;\x20stroke-dashoffset:\x200;\x22></path></svg>\x0a', 'map', 'isVisible', '</td></tr>', '%</td><td\x20onclick=\x22JackpotPopup(', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20style=\x22justify-content:\x20space-evenly;\x20align-content:\x20space-evenly;\x20\x20display:\x20flex;flex-wrap:\x20wrap;\x20\x20padding:\x207px\x22>\x0a', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<img\x20src=\x22', '\x20\x20-ms-word-break:\x20break-all;\x0a', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div>\x0a', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a</div>', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20style=\x22background-color:\x20#6e6e6e\x20;\x20height:\x2035px;\x20width:\x2016px\x22>\x0a', 'remove\x20game', 'tails', 'giveaway', 'success', 'jackpot_error', 'jackpot_data', 'createdAt', 'Modal', '/api/jackpot_recent', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22top_25_105\x22\x20style=\x22width:\x2098%;\x20position:\x20absolute;\x20\x20background-color:\x20rgba(31,31,31,\x200.9);\x20border:\x206px\x20solid\x20rgba(84,\x20113,\x20185,\x200.9);\x20height:\x20100px;\x20z-index:\x204\x22>\x0a', '_data', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20style=\x22display:flex;\x20padding:\x2015px\x2015px;\x20flex-direction:\x20row;\x20align-items:\x20center;\x20justify-content:\x20center;\x22>\x0a', '2097783iKVBsl', '14214vOjhMI', 'total_asc', '/api/stats', 'trade_complete', '<div\x20class=\x22btn\x20hover_w2\x20big_nav\x22\x20style=\x22min-width:\x20100px;\x20font-size:\x2015px;\x20color:\x20white;\x20font-weight:\x20bold\x22\x20id=\x22roll_countdown_', 'Rolling\x20game\x20in\x20', '_winner', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20style=\x22font-weight:\x20bold;\x20font-size:\x2016px\x22\x20id=\x22giveaway_', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<img\x20src=\x22https://avatars.steamstatic.com/', 'fillStyle', 'JackpotRing_spinner4', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20onclick=\x22InventoryPos(', 'green', '/api/set_affiliate', 'Ended', 'https://discord.com/oauth2/authorize?client_id=1372753093069897738&response_type=code&redirect_uri=https%3A%2F%2Frustprofit.com%2Fdiscord&scope=identify+guilds', 'tradeloader_close2', 'jackpot_id_', ')\x22><a\x20style=\x22font-weight:\x20bold;\x20color:\x20darkred\x22>Lost</a></td>', 'stone', 'resizeCanvas', 'keypress', 'addEventListener', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>', ')\x22><a\x20style=\x22font-weight:\x20bold;\x20color:\x20darkgreen\x22>Pending...</a></td>', 'metal', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20style=\x22padding:\x203px\x22>\x0a', '_full.jpg\x22\x20style=\x22height:\x2030px;\x20border:\x202px\x20solid\x20#5471B9FF\x22></a>', '/api/siteinventory', 'position', 'provablyfair_game_random', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22btn\x20hover_w2\x20big_nav\x22\x20style=\x22border:\x201px\x20solid\x20#5471b9;\x20background-color:rgba(33,\x2033,\x2033,0.66);\x20width:\x20100px;\x20font-size:\x2016px;\x20font-weight:\x20bold;\x20padding:\x207px\x22\x20onclick=\x22ViewBattle(', ')\x22><a\x20style=\x22font-weight:\x20bold;\x20color:\x20darkgreen\x22>Double\x20Down!</a></td>', 'No\x20items\x20found\x20in\x20your\x20inventory', '_2\x22\x20style=\x22display:\x20none;\x20margin-bottom:\x2015px;\x20outline:\x204px\x20solid\x20rgba(84,\x20113,\x20185,\x200.3)\x22>\x0a', '<div\x20class=\x22medium_nav2\x22\x20style=\x22;\x20margin-bottom:\x20-15px;\x20position:\x20relative\x22><div\x20class=\x22hover_w2\x22\x20style=\x22min-width:\x2060px;\x20min-height:\x2050px;\x20font-size:\x2015px;\x20top:\x208px;\x20position:\x20relative;\x20color:\x20white;\x20font-weight:\x20bold;\x20justify-content:\x20center;\x20justify-items:\x20center;\x20display:\x20flex;\x20margin-top:\x20-35px\x22>', '/api/games', 'recent_jackpot', 'siteinventory_search', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20style=\x22padding:\x203px;\x20color:\x20white;\x20margin-top:\x206px;\x20font-size:\x2018px;\x20font-weight:\x20bold\x22>\x0a', 'chat', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<svg\x20style=\x22height:\x20350px;\x20width:\x20350px;\x20margin-left:\x20-175px;\x20z-index:\x2098;\x20position:absolute;\x20overflow:\x20visible\x22\x20viewBox=\x220\x200\x20100\x20100\x22><path\x20d=\x22M\x2050,50\x20m\x200,-48.5\x20a\x2048.5,48.5\x200\x201\x201\x200,97\x20a\x2048.5,48.5\x200\x201\x201\x200,-97\x22\x20stroke=\x22\x22\x20stroke-width=\x220\x22\x20fill=\x22rgba(31,31,31,\x201)\x22\x20style=\x22stroke-dasharray:\x20304.844,\x20304.844;\x20stroke-dashoffset:\x200\x22></path></svg>\x0a', 'self_ban_check', 'Profile', 'inventory_text', 'jackpot', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20\x20style=\x22margin-top:\x205px;\x20display:\x20flex;flex-direction:\x20row;flex-wrap:\x20wrap;justify-content:\x20center;align-items:\x20center;\x20padding-bottom:\x2015px\x22>\x0a', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20style=\x22color:\x20#5471b9;\x20font-weight:\x20bold\x22>\x0a', 'display', '%</b>\x22\x20style=\x22position:\x20absolute;\x20cursor:\x20pointer;\x20z-index:\x20100;\x20height:\x2030px;\x20width:\x2030px;\x20margin-top:\x20', 'provablyfair_game_randomorg', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22btn\x20hover_w2\x20small_nav\x22\x20style=\x22border:\x201px\x20solid\x20#5471b9;\x20background-color:rgba(33,\x2033,\x2033,0.66);\x20width:\x2080px;\x20font-size:\x2015px;\x20font-weight:\x20bold\x22\x20onclick=\x22ViewBattle(', 'main', 'pow', '<div\x20class=\x22btn\x20hover_w2\x20big_nav\x22\x20style=\x22min-width:\x20100px;\x20font-size:\x2015px;\x20color:\x20white;\x20font-weight:\x20bold\x22>', '_main2', '%\x22\x20style=\x22text-align:\x20center;\x20justify-content:\x20center;\x20width:\x20100%;\x20max-width:\x20100%;\x20min-height:\x2036px;\x20max-height:\x2036px;\x20overflow:\x20hidden;display:\x20flex;flex-direction:\x20row;flex-wrap:\x20wrap\x22>', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20id=\x22giveaway_', 'ID:\x20', '#5471b9', '\x20|\x20$', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x200\x0a', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20style=\x22cursor:\x20pointer\x22\x20onclick=\x22$crisp.push([\x27do\x27,\x20\x27chat:show\x27]);$crisp.push([\x27do\x27,\x20\x27chat:open\x27]);\x22\x20data-bs-custom-class=\x22custom-tooltip\x22\x20data-bs-toggle=\x22tooltip\x22\x20data-bs-html=\x22true\x22\x20title=\x22<b>Moderator</b>\x22>\x0a', 'innerWidth', '304.844', 'current_rank', '/support', 'Trade', ')\x22><a\x20style=\x22font-weight:\x20bold;\x20color:\x20darkgreen\x22>Win</a></td>', '<div\x20style=\x22padding:\x203px\x2010px\x22>\x0a', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<svg\x20style=\x22height:\x20106px;\x20margin-top:\x20-3px;\x20margin-left:\x20-3px;\x20position:\x20absolute\x22\x20viewBox=\x220\x200\x20100\x20100\x22><path\x20d=\x22M\x2050,50\x20m\x200,-48.5\x20a\x2048.5,48.5\x200\x201\x201\x200,97\x20a\x2048.5,48.5\x200\x201\x201\x200,-97\x22\x20stroke=\x22rgba(34,139,34,\x201)\x22\x20stroke-width=\x223\x22\x20fill=\x22rgba(0,\x200,\x200,\x200)\x22\x20style=\x22stroke-dasharray:\x20304.844,\x20304.844;\x20stroke-dashoffset:\x200;\x22></path></svg>\x0a', 'e966046e61e9de8ba8a464ff6253a13d5bf60043', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<svg\x20style=\x22height:\x20344px;\x20width:\x20344px;\x20margin-left:\x20-173px;\x20margin-top:\x203px;\x20z-index:\x2099;\x20position:absolute;\x20overflow:\x20visible\x22\x20viewBox=\x220\x200\x20100\x20100\x22><path\x20\x20d=\x22M\x2050,50\x20m\x200,-48.5\x20a\x2048.5,48.5\x200\x201\x201\x200,97\x20a\x2048.5,48.5\x200\x201\x201\x200,-97\x22\x20stroke=\x22\x20rgba(255,215,0,\x200.8)\x22\x20stroke-width=\x221\x22\x20fill=\x22rgba(31,31,31,\x201)\x22\x20style=\x22stroke-dasharray:\x20304.844,\x20304.844;\x20stroke-dashoffset:\x20304.844\x22\x20id=\x22jackpot_timer_circle2\x22></path></svg>\x0a', '5_bonus', '<div\x20style=\x22margin:\x203px;\x20justify-content:\x20center;\x20display:\x20flex\x22\x20id=\x22position_select1\x22\x20onclick=\x22PositionSelect(1)\x22>\x0a', '_main\x22\x20style=\x22width:\x20100%\x22>\x0a', 'ab9bfcbc7a251763784840e6b383683506ae7c56', 'parse', 'error', ')\x22\x20style=\x22background-color:\x20#6e6e6e\x22>', 'new\x20giveaway', '<div\x20style=\x22margin:\x203px;\x20justify-content:\x20center;\x20display:\x20flex\x22\x20id=\x22siteinventory_position_select', 'bottom', 'cancel_jackpot_in_view', '_giveaway', 'Banned', 'px;\x20min-height:\x20', '/terms-of-service', '/api/join_game', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22item_amount\x22\x20style=\x22text-align:\x20right;\x20font-size:\x2015px;\x20color:\x20white;\x20position:\x20absolute;\x20left:\x205px;\x20font-weight:\x20bold\x22>\x0a', 'UTC', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20id=\x22jackpot_wheel_images\x22\x20style=\x22position:\x20absolute;\x20display:\x20flex;\x20justify-content:\x20center;\x20width:\x20100%;\x20height:\x2030px;\x20z-index:\x2099;\x20margin-top:\x20100px;\x20margin-left:\x20-4px\x22>\x0a', 'You\x20are\x20already\x20banned', 'createElement', 'flex', 'roll_game3', 'placeholder', 'player_5_total', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22flex_or_block2\x22\x20style=\x22align-items:\x20center;justify-content:\x20center;\x20height:\x20100%;\x20min-height:\x2090px;\x20padding:\x2010px\x2010px\x22>\x0a', 'siteinventory_players', 'rank_info', 'px;\x20z-index:\x20', ')\x22\x20style=\x22height:\x2025px;\x20cursor:\x20pointer\x22\x20viewBox=\x220\x200\x2024\x2024\x22\x20fill=\x22none\x22\x20xmlns=\x22http://www.w3.org/2000/svg\x22><g\x20id=\x22SVGRepo_bgCarrier\x22\x20stroke-width=\x220\x22></g><g\x20id=\x22SVGRepo_tracerCarrier\x22\x20stroke-linecap=\x22round\x22\x20stroke-linejoin=\x22round\x22></g><g\x20id=\x22SVGRepo_iconCarrier\x22>\x20<path\x20d=\x22M10.0464\x2014C8.54044\x2012.4882\x208.67609\x209.90087\x2010.3494\x208.22108L15.197\x203.35462C16.8703\x201.67483\x2019.4476\x201.53865\x2020.9536\x203.05046C22.4596\x204.56228\x2022.3239\x207.14956\x2020.6506\x208.82935L18.2268\x2011.2626\x22\x20stroke=\x22white\x22\x20stroke-width=\x221.5\x22\x20stroke-linecap=\x22round\x22></path>\x20<path\x20d=\x22M13.9536\x2010C15.4596\x2011.5118\x2015.3239\x2014.0991\x2013.6506\x2015.7789L11.2268\x2018.2121L8.80299\x2020.6454C7.12969\x2022.3252\x204.55237\x2022.4613\x203.0464\x2020.9495C1.54043\x2019.4377\x201.67609\x2016.8504\x203.34939\x2015.1706L5.77323\x2012.7373\x22\x20stroke=\x22white\x22\x20stroke-width=\x221.5\x22\x20stroke-linecap=\x22round\x22></path>\x20</g></svg></td>', 'time_asc', '<tbody\x20style=\x22border:\x20black\x22><tr>\x0a', 'player_', '\x20\x20\x20\x20position:\x20relative;\x0a', 'replace', '%c\x20DO\x20NOT\x20INPUT\x20ANYTHING\x20HERE.\x20YOU\x20ARE\x20GETTING\x20SCAMMED', 'owner', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div>\x0a', '\x20\x20\x20\x20grid-template-rows:\x20repeat(auto-fill,\x20minmax(76px,\x2076px));\x0a', '/api/giveaway_resend', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20style=\x22outline:\x202px\x20solid\x20black;\x20width:\x20150px;\x20height:\x206px\x22>\x0a', 'position:\x20fixed;\x20top:\x200;\x20left:\x200;\x20width:\x20100%;\x20height:\x20100%;\x20z-index:\x20105;\x20pointer-events:\x20none;', 'recent_jackpots', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20style=\x22height:\x20326px;\x20width:\x20326px;\x20margin-top:\x20-38px;\x20z-index:\x2098;\x20position:absolute;\x20overflow:\x20visible;\x20border-radius:\x2050%;\x20border:\x203px\x20solid\x20rgba(84,\x20113,\x20185,\x200.3)\x22\x20></div>\x0a', '18OmFpfZ', 'roll', '/api/verify', '654777be1e9a2cb0ede01e842c58e52a4d525854', 'none', 'className', '\x22\x20target=\x22_blank\x22><img\x20src=\x22https://avatars.steamstatic.com/', 'max', 'tradeloader_close', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20style=\x22margin-top:\x202px;\x20margin-left:\x208px\x22>\x0a', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20data-bs-custom-class=\x22custom-tooltip\x22\x20data-bs-toggle=\x22tooltip\x22\x20data-bs-placement=\x22top\x22\x20data-bs-html=\x22true\x22\x20data-bs-title=\x22', '</td><td\x20onclick=\x22GameCopy(\x27giveaway\x27,\x20', ';\x20position:absolute;\x20overflow:\x20visible\x22\x20viewBox=\x220\x200\x20100\x20100\x22><path\x20\x20d=\x22M\x2050,50\x20m\x200,-48.5\x20a\x2048.5,48.5\x200\x201\x201\x200,97\x20a\x2048.5,48.5\x200\x201\x201\x200,-97\x22\x20stroke=\x22rgba(84,\x20113,\x20185,\x201)\x22\x20stroke-width=\x2230\x22\x20fill=\x22rgba(31,31,31,\x201)\x22\x20style=\x22stroke-dasharray:\x20304.844,\x20304.844;\x20stroke-dashoffset:\x200\x22></path></svg>\x0a', 'Trade\x20Url\x20Set', 'doubledown_pos', 'scroll', 'color', 'JackpotRing_spinner', 'inventory_search', 'h\x20ago', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<img\x20src=\x22/static/assets/bot_main2.png\x22\x20\x20class=\x22fade-in\x22\x20style=\x22height:\x20215px;\x20width:\x20215px\x22>\x0a', 'jackpot_sinner_main', 'Could\x20not\x20find\x20items\x20to\x20join\x20with', 'sort_afford', '/api/battle_resend', 'selfban_close', 'px;\x20margin-left:\x20-', 'auto_select2', 'preventDefault', '<svg\x20class=\x22hover_gray_fill\x22\x20onclick=\x22SortChange()\x22\x20style=\x22height:\x2030px;\x20width:\x2030px;\x20rotate:\x20180deg\x22\x20viewBox=\x220\x200\x2016\x2016\x22\x20fill=\x22none\x22\x20xmlns=\x22http://www.w3.org/2000/svg\x22\x20><g\x20id=\x22SVGRepo_bgCarrier\x22\x20stroke-width=\x220\x22></g><g\x20id=\x22SVGRepo_tracerCarrier\x22\x20stroke-linecap=\x22round\x22\x20stroke-linejoin=\x22round\x22></g><g\x20id=\x22SVGRepo_iconCarrier\x22>\x20<path\x20d=\x22M6\x208L2\x208L2\x206L8\x205.24536e-07L14\x206L14\x208L10\x208L10\x2016L6\x2016L6\x208Z\x22\x20fill=\x22#ffffff\x22></path>\x20</g></svg>', '_full.jpg\x22></div>', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22hover_green\x22\x20style=\x22height:\x2070px;\x20width:\x2070px;\x20border-radius:\x2050%;\x20border:\x202px\x20solid\x20rgba(84,\x20113,\x20185,\x200.7);\x20cursor:\x20pointer\x22></div>\x0a', 'verify_r_btn', 'sort', 'deg', '<div\x20class=\x22roll_game\x22\x20\x20style=\x22font-size:\x2018px;\x20width:\x20100%;\x20text-align:\x20center;\x20outline:\x201px\x20solid\x20#5471b9\x22>\x0a', 'jackpot_pending_trades', '<svg\x20style=\x22height:\x2025px;\x20rotate:\x20180deg\x22\x20viewBox=\x220\x200\x2024\x2024\x22\x20fill=\x22none\x22\x20xmlns=\x22http://www.w3.org/2000/svg\x22><g\x20id=\x22SVGRepo_bgCarrier\x22\x20stroke-width=\x220\x22></g><g\x20id=\x22SVGRepo_tracerCarrier\x22\x20stroke-linecap=\x22round\x22\x20stroke-linejoin=\x22round\x22></g><g\x20id=\x22SVGRepo_iconCarrier\x22>\x20<path\x20fill-rule=\x22evenodd\x22\x20clip-rule=\x22evenodd\x22\x20d=\x22M12.7071\x2014.7071C12.3166\x2015.0976\x2011.6834\x2015.0976\x2011.2929\x2014.7071L6.29289\x209.70711C5.90237\x209.31658\x205.90237\x208.68342\x206.29289\x208.29289C6.68342\x207.90237\x207.31658\x207.90237\x207.70711\x208.29289L12\x2012.5858L16.2929\x208.29289C16.6834\x207.90237\x2017.3166\x207.90237\x2017.7071\x208.29289C18.0976\x208.68342\x2018.0976\x209.31658\x2017.7071\x209.70711L12.7071\x2014.7071Z\x22\x20fill=\x22black\x22></path>\x20</g></svg>', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20style=\x22margin:\x203px\x22>\x0a', 'Bot\x20George', '<div\x20style=\x22padding:\x202px\x22\x20data-bs-custom-class=\x22custom-tooltip\x22\x20data-bs-toggle=\x22tooltip\x22\x20data-bs-html=\x22true\x22\x20title=\x22<b>', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20style=\x22position:\x20absolute;top:\x2051%;transform:\x20translateX(-50%);left:\x2050%;\x20font-size:\x2018px;color:\x20gray;font-weight:\x20bold;\x20z-index:\x2099;\x20display:\x20none\x22>\x0a', 'Deposit\x20$', '%</td><td\x20style=\x22background-color:\x20#6e6e6e\x22\x20onclick=\x22GiveawayPopup(', 'total_earnings', '100%', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</label>', '\x22\x20style=\x22width:\x20100px;\x20height:\x20100px;\x20min-height:\x20100px;\x20min-width:\x20100px;\x20border-radius:\x2050%;\x20\x22>\x0a', '!clear\x20chat', '<svg\x20style=\x22height:\x20', '#coin', 'jackpot_data2', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<svg\x20style=\x22height:\x2085px;\x20position:\x20absolute\x22\x20viewBox=\x220\x200\x20100\x20100\x22><path\x20class=\x22game_', 'count', 'log', 'jackpot_stats', '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x201x', 'server_random_hashed', 'formatNumber', '<div\x20style=\x22display:\x20flex;\x20justify-content:\x20center;\x20border-top:\x202px\x20solid\x20gray;\x20border-bottom:\x202px\x20solid\x20gray;\x20max-width:\x20175px\x22>'];
    _0x1749 = function() {
        return _0x8b6b2b;
    }
    ;
    return _0x1749();
}
class ConfettiManager {
    constructor() {
        const _0x51267c = _0x25819d;
        this[_0x51267c(0x37c)] = document[_0x51267c(0x4ec)](_0x51267c(0x37c)),
        this['canvas'][_0x51267c(0x379)] = _0x51267c(0x501),
        document['body'][_0x51267c(0x5a5)](this['canvas']),
        this[_0x51267c(0x550)] = this[_0x51267c(0x37c)][_0x51267c(0x5af)]('2d'),
        this['confetti'] = [],
        this['lastUpdated'] = Date[_0x51267c(0x27c)](),
        window[_0x51267c(0x4a4)]('resize', Utils[_0x51267c(0x341)]( () => this[_0x51267c(0x4a2)](), 0xc8)),
        this[_0x51267c(0x4a2)](),
        requestAnimationFrame( () => this[_0x51267c(0x222)]());
    }
    [_0x25819d(0x4a2)]() {
        const _0x495265 = _0x25819d;
        this[_0x495265(0x37c)][_0x495265(0x2c7)] = window['innerWidth'] * window[_0x495265(0x449)],
        this['canvas'][_0x495265(0x1bd)] = window['innerHeight'] * window[_0x495265(0x449)];
    }
    [_0x25819d(0x5cf)](_0x128885={}) {
        const _0x384b82 = _0x25819d
          , {confettiesNumber: _0x5b6979, confettiRadius: _0x15f5df, confettiColors: _0x214528, emojies: _0x5487a5, svgIcon: _0x49b417} = {
            ...defaultConfettiConfig,
            ..._0x128885
        }
          , _0x4353f8 = 0x5 * window[_0x384b82(0x60e)] / 0x7;
        for (let _0x3d4ec0 = 0x0; _0x3d4ec0 < _0x5b6979 / 0x2; _0x3d4ec0++) {
            this['confetti'][_0x384b82(0x1d1)](new Confetti({
                'initialPosition': {
                    'x': 0x0,
                    'y': _0x4353f8
                },
                'direction': _0x384b82(0x3e5),
                'radius': _0x15f5df,
                'colors': _0x214528,
                'emojis': _0x5487a5,
                'svgIcon': _0x49b417
            })),
            this[_0x384b82(0x562)][_0x384b82(0x1d1)](new Confetti({
                'initialPosition': {
                    'x': window[_0x384b82(0x4ce)],
                    'y': _0x4353f8
                },
                'direction': _0x384b82(0x5a8),
                'radius': _0x15f5df,
                'colors': _0x214528,
                'emojis': _0x5487a5,
                'svgIcon': _0x49b417
            }));
        }
    }
    [_0x25819d(0x5e5)](_0xf5500a={}) {
        const _0x1b4eae = _0x25819d;
        this[_0x1b4eae(0x562)] = [],
        this[_0x1b4eae(0x5cf)](_0xf5500a);
    }
    [_0x25819d(0x222)]() {
        const _0x47661c = _0x25819d
          , _0x2bbd7a = Date['now']()
          , _0x3d52ae = _0x2bbd7a - this['lastUpdated'];
        this[_0x47661c(0x23d)] = _0x2bbd7a,
        this[_0x47661c(0x550)][_0x47661c(0x561)](0x0, 0x0, this[_0x47661c(0x37c)][_0x47661c(0x2c7)], this[_0x47661c(0x37c)][_0x47661c(0x1bd)]),
        this[_0x47661c(0x562)] = this[_0x47661c(0x562)][_0x47661c(0x440)](_0x6e3714 => {
            const _0x4bb77e = _0x47661c;
            return _0x6e3714[_0x4bb77e(0x2e5)](_0x3d52ae, _0x2bbd7a),
            _0x6e3714[_0x4bb77e(0x2e9)](this[_0x4bb77e(0x550)]),
            _0x6e3714[_0x4bb77e(0x478)](this[_0x4bb77e(0x37c)][_0x4bb77e(0x1bd)]);
        }
        ),
        requestAnimationFrame( () => this[_0x47661c(0x222)]());
    }
}
async function RDoubleDown(_0x54ba62) {
    const _0x54362d = _0x25819d;
    let _0x178fc8 = !![]
      , _0x390526 = new Date()
      , _0x564669 = Date[_0x54362d(0x4e9)](_0x390526[_0x54362d(0x1ea)](), _0x390526[_0x54362d(0x433)](), _0x390526['getUTCDate'](), _0x390526[_0x54362d(0x355)](), _0x390526[_0x54362d(0x54a)](), _0x390526[_0x54362d(0x2a4)](), _0x390526[_0x54362d(0x2c6)]());
    doubledown_inprogress = _0x54ba62;
    while (_0x178fc8 === !![]) {
        _0x390526 = new Date();
        let _0x3994ab = Date[_0x54362d(0x4e9)](_0x390526[_0x54362d(0x1ea)](), _0x390526[_0x54362d(0x433)](), _0x390526['getUTCDate'](), _0x390526['getUTCHours'](), _0x390526[_0x54362d(0x54a)](), _0x390526[_0x54362d(0x2a4)](), _0x390526[_0x54362d(0x2c6)]())
          , _0x2ae845 = Math[_0x54362d(0x263)]((_0x3994ab - _0x564669) / 0x64);
        if (_0x2ae845 > 0x12c)
            return document[_0x54362d(0x425)](_0x54362d(0x30b))[_0x54362d(0x31e)] = _0x54362d(0x417),
            document[_0x54362d(0x425)](_0x54362d(0x5a2))['click'](),
            null;
        if (doubledown_inprogress !== _0x54ba62)
            return null;
        document[_0x54362d(0x425)](_0x54362d(0x30b))[_0x54362d(0x31e)] = (0x1e - _0x2ae845 / 0xa)[_0x54362d(0x3ac)](0x1),
        await new Promise(_0x42bc8a => setTimeout(_0x42bc8a, 0x64));
    }
}
async function DoubleDownPopup(_0x1659b3, _0x303f5a) {
    const _0x1a874 = _0x25819d;
    CloseAllModals();
    let _0x2988d1 = new bootstrap['Modal'](document[_0x1a874(0x425)](_0x1a874(0x41b)),{});
    _0x2988d1[_0x1a874(0x1ff)](),
    document[_0x1a874(0x425)](_0x1a874(0x512))['style']['display'] = 'none',
    doubledown_confirm = ![],
    document[_0x1a874(0x425)](_0x1a874(0x2b9))[_0x1a874(0x31e)] = '$' + (_0x303f5a / 0x64)[_0x1a874(0x3ac)](0x2),
    document[_0x1a874(0x425)](_0x1a874(0x1d5))[_0x1a874(0x5b9)] = function() {
        DoubleDownYES(this, _0x1659b3);
    }
    ,
    document[_0x1a874(0x425)]('doubledown_no')[_0x1a874(0x5b9)] = function() {
        DoubleDownNo(_0x1659b3);
    }
    ,
    DoubleDownPositionSelect(0x1),
    RDoubleDown(_0x1659b3);
}
async function Verify() {
    const _0x1cac75 = _0x25819d;
    CloseAllModals();
    let _0x45c829 = new bootstrap[(_0x1cac75(0x488))](document[_0x1cac75(0x425)](_0x1cac75(0x28a)),{});
    _0x45c829[_0x1cac75(0x1ff)]();
}
async function DiscordConnection() {
    const _0x370589 = _0x25819d;
    window[_0x370589(0x568)] = _0x370589(0x49d);
}
async function SteamConnection() {
    const _0x5bda51 = _0x25819d;
    document[_0x5bda51(0x425)](_0x5bda51(0x268))['className'] = _0x5bda51(0x25b);
    let _0x4f401b = await fetch('/api/verify_steam')
      , _0x864a50 = await _0x4f401b[_0x5bda51(0x2ee)]();
    _0x864a50['success'] === !![] ? (document[_0x5bda51(0x425)]('verify_r_btn2')[_0x5bda51(0x509)] = 'btn\x20hover_w2\x20disabled',
    document['getElementById'](_0x5bda51(0x268))['innerText'] = _0x5bda51(0x25d),
    document[_0x5bda51(0x425)]('verify_r_btn2')[_0x5bda51(0x379)][_0x5bda51(0x1d0)] = _0x5bda51(0x2bb),
    Notification(_0x5bda51(0x25d), _0x5bda51(0x49a))) : (document['getElementById'](_0x5bda51(0x268))[_0x5bda51(0x509)] = 'btn\x20hover_w2',
    Notification(_0x864a50[_0x5bda51(0x206)], _0x5bda51(0x2be)));
}
async function FullyVerified() {
    const _0x3ab5d4 = _0x25819d;
    document['getElementById'](_0x3ab5d4(0x3c6))[_0x3ab5d4(0x509)] = _0x3ab5d4(0x25b);
    let _0x38a5ac = await fetch(_0x3ab5d4(0x506))
      , _0x10bc3f = await _0x38a5ac[_0x3ab5d4(0x2ee)]();
    _0x10bc3f['success'] === !![] ? (document[_0x3ab5d4(0x425)](_0x3ab5d4(0x3c6))[_0x3ab5d4(0x509)] = _0x3ab5d4(0x25b),
    document[_0x3ab5d4(0x425)]('verify_r_btn3')[_0x3ab5d4(0x31e)] = _0x3ab5d4(0x31d),
    document[_0x3ab5d4(0x425)](_0x3ab5d4(0x3c6))[_0x3ab5d4(0x379)][_0x3ab5d4(0x1d0)] = 'rgb(113\x20250\x20140\x20/\x2050%)',
    document[_0x3ab5d4(0x425)](_0x3ab5d4(0x44e))[_0x3ab5d4(0x379)][_0x3ab5d4(0x4bf)] = '',
    Notification(_0x3ab5d4(0x31d), 'green'),
    Balance(),
    User()) : (document[_0x3ab5d4(0x425)]('verify_r_btn3')[_0x3ab5d4(0x509)] = 'btn\x20hover_w2',
    Notification(_0x10bc3f[_0x3ab5d4(0x206)], _0x3ab5d4(0x2be)));
}
async function DoubleDownYES(_0x444c81, _0x27ede7) {
    const _0xd7ec22 = _0x25819d;
    _0x444c81[_0xd7ec22(0x31e)] = _0xd7ec22(0x370),
    _0x444c81[_0xd7ec22(0x5b9)] = function() {
        DoubleDownYESYES(_0x27ede7);
    }
    ;
    let _0xb964a2 = '';
    _0xb964a2 = _0xb964a2 + _0xd7ec22(0x22c) + 0x1 + _0xd7ec22(0x35f) + 0x1 + _0xd7ec22(0x247) + _0xd7ec22(0x1cb) + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>',
    _0xb964a2 = _0xb964a2 + _0xd7ec22(0x22c) + 0x2 + _0xd7ec22(0x35f) + 0x2 + _0xd7ec22(0x247) + _0xd7ec22(0x1cb) + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>',
    document[_0xd7ec22(0x425)]('doubledown_players')[_0xd7ec22(0x455)] = _0xb964a2,
    document['getElementById']('myRange3')[_0xd7ec22(0x452)] = _0xd7ec22(0x33d),
    doubledown_players = 0x2,
    document[_0xd7ec22(0x425)](_0xd7ec22(0x512))[_0xd7ec22(0x379)][_0xd7ec22(0x4bf)] = '',
    doubledown_confirm = !![];
}
async function DoubleDownYESYES(_0x1aeebb) {
    const _0x239dc5 = _0x25819d;
    document[_0x239dc5(0x425)](_0x239dc5(0x5a2))['click']();
    let _0x35402a = await fetch(_0x239dc5(0x5f5), {
        'headers': {
            'Accept': _0x239dc5(0x55e),
            'Content-Type': 'application/json'
        },
        'method': _0x239dc5(0x24e),
        'body': JSON[_0x239dc5(0x182)]({
            'game_id': _0x1aeebb,
            'players': doubledown_players,
            'pos': doubledown_position_selected
        })
    })
      , _0x367b30 = await _0x35402a[_0x239dc5(0x2ee)]();
    _0x367b30[_0x239dc5(0x484)] === !![] ? ViewBattle(_0x367b30[_0x239dc5(0x206)]) : Notification(_0x367b30[_0x239dc5(0x206)], 'red');
}
async function DoubleDownNo(_0x414325) {
    const _0x5e36cc = _0x25819d;
    if (doubledown_confirm === !![])
        return doubledown_confirm = ![],
        document[_0x5e36cc(0x425)](_0x5e36cc(0x1d5))[_0x5e36cc(0x31e)] = 'Yes',
        document['getElementById'](_0x5e36cc(0x1d5))[_0x5e36cc(0x5b9)] = function() {
            DoubleDownYES(this);
        }
        ,
        document['getElementById'](_0x5e36cc(0x512))[_0x5e36cc(0x379)]['display'] = _0x5e36cc(0x508),
        null;
    document[_0x5e36cc(0x425)]('doubledown_close')[_0x5e36cc(0x296)]();
    let _0x1ce17c = new bootstrap[(_0x5e36cc(0x488))](document['getElementById'](_0x5e36cc(0x26d)),{});
    _0x1ce17c['show']();
    let _0x3bdea2 = await fetch(_0x5e36cc(0x5fe), {
        'headers': {
            'Accept': 'application/json',
            'Content-Type': _0x5e36cc(0x55e)
        },
        'method': 'POST',
        'body': JSON['stringify']({
            'game_id': _0x414325
        })
    })
      , _0x2f4b06 = await _0x3bdea2[_0x5e36cc(0x2ee)]();
    _0x2f4b06[_0x5e36cc(0x484)] === !![] ? Notification(_0x2f4b06[_0x5e36cc(0x206)], 'green') : Notification(_0x2f4b06[_0x5e36cc(0x206)], _0x5e36cc(0x2be));
}
async function ResendBattle(_0x134fcc, _0x238f5f) {
    const _0x47a13b = _0x25819d;
    _0x238f5f[_0x47a13b(0x455)] = _0x47a13b(0x174),
    _0x238f5f[_0x47a13b(0x5b9)] = function() {
        ViewBattle(_0x134fcc);
    }
    ;
    let _0x5688f9 = await fetch(_0x47a13b(0x51c), {
        'headers': {
            'Accept': _0x47a13b(0x55e),
            'Content-Type': _0x47a13b(0x55e)
        },
        'method': 'POST',
        'body': JSON[_0x47a13b(0x182)]({
            'game_id': _0x134fcc
        })
    })
      , _0x23a98f = await _0x5688f9[_0x47a13b(0x2ee)]();
    _0x23a98f[_0x47a13b(0x484)] === !![] ? Notification(_0x23a98f[_0x47a13b(0x206)], 'green') : Notification(_0x23a98f['data'], _0x47a13b(0x2be));
}
async function ResendJackpot(_0x575cdc, _0x371586) {
    const _0x4bd398 = _0x25819d;
    _0x371586[_0x4bd398(0x455)] = _0x4bd398(0x174),
    _0x371586[_0x4bd398(0x5b9)] = function() {
        JackpotPopup(_0x575cdc);
    }
    ;
    let _0xbe3d0f = await fetch(_0x4bd398(0x1ed), {
        'headers': {
            'Accept': _0x4bd398(0x55e),
            'Content-Type': _0x4bd398(0x55e)
        },
        'method': _0x4bd398(0x24e),
        'body': JSON[_0x4bd398(0x182)]({
            'game_id': _0x575cdc
        })
    })
      , _0x131008 = await _0xbe3d0f[_0x4bd398(0x2ee)]();
    _0x131008[_0x4bd398(0x484)] === !![] ? Notification(_0x131008[_0x4bd398(0x206)], _0x4bd398(0x49a)) : Notification(_0x131008['data'], _0x4bd398(0x2be));
}
async function ResendGiveaway(_0x72d3fa, _0x374852) {
    const _0x5d19cf = _0x25819d;
    _0x374852[_0x5d19cf(0x455)] = _0x5d19cf(0x174),
    _0x374852[_0x5d19cf(0x5b9)] = function() {
        GiveawayPopup(_0x72d3fa);
    }
    ;
    let _0x188434 = await fetch(_0x5d19cf(0x4ff), {
        'headers': {
            'Accept': _0x5d19cf(0x55e),
            'Content-Type': 'application/json'
        },
        'method': _0x5d19cf(0x24e),
        'body': JSON[_0x5d19cf(0x182)]({
            'game_id': _0x72d3fa
        })
    })
      , _0x1b1045 = await _0x188434['json']();
    _0x1b1045['success'] === !![] ? Notification(_0x1b1045['data'], _0x5d19cf(0x49a)) : Notification(_0x1b1045[_0x5d19cf(0x206)], _0x5d19cf(0x2be));
}
async function DoubleDownPositionSelect(_0x2c2a87) {
    const _0x250db8 = _0x25819d;
    doubledown_position_selected = _0x2c2a87;
    for (let _0x3c71c4 = 0x1; _0x3c71c4 < [0x1, 0x2, 0x3, 0x4, 0x5]['length'] + 0x1; ++_0x3c71c4) {
        let _0x14acae = document[_0x250db8(0x425)](_0x250db8(0x5b0) + _0x3c71c4);
        if (_0x14acae !== null) {
            if (_0x14acae['style'][_0x250db8(0x249)] !== 'center')
                continue;
            _0x14acae[_0x250db8(0x455)] = '<div\x20class=\x22hover_green\x22\x20style=\x22height:\x2085px;\x20width:\x2085px;\x20border-radius:\x2050%;\x20border:\x202px\x20solid\x20rgba(84,\x20113,\x20185,\x200.7);\x20cursor:\x20pointer\x22></div>';
        }
    }
    document[_0x250db8(0x425)](_0x250db8(0x5b0) + _0x2c2a87)['innerHTML'] = _0x250db8(0x20a);
}
async function ReloadAll() {
    User(),
    Games(),
    DisplayChat(),
    Giveaway(),
    AffiliateData(),
    BanUserCheck(),
    Balance();
}
async function Notification(_0x4111f1, _0x5c9aae) {
    const _0x556866 = _0x25819d
      , _0x15a1e5 = document[_0x556866(0x425)](_0x556866(0x5b1))
      , _0x1eccf4 = bootstrap[_0x556866(0x3ca)][_0x556866(0x56b)](_0x15a1e5);
    _0x5c9aae === _0x556866(0x49a) && (_0x15a1e5[_0x556866(0x379)][_0x556866(0x1d0)] = _0x556866(0x4ca)),
    _0x5c9aae === _0x556866(0x2be) && (_0x15a1e5[_0x556866(0x379)][_0x556866(0x1d0)] = 'rgb(180,4,4)'),
    document[_0x556866(0x425)](_0x556866(0x1e0))['innerText'] = _0x4111f1,
    _0x1eccf4[_0x556866(0x1ff)]();
}
async function JoinGiveaway(_0x4da5b0) {
    const _0xd865bb = _0x25819d;
    let _0x42c669 = await fetch(_0xd865bb(0x5f9), {
        'headers': {
            'Accept': _0xd865bb(0x55e),
            'Content-Type': _0xd865bb(0x55e)
        },
        'method': 'POST',
        'body': JSON[_0xd865bb(0x182)]({
            'id': _0x4da5b0
        })
    })
      , _0x112f79 = await _0x42c669['json']();
    _0x112f79[_0xd865bb(0x484)] === !![] ? (document[_0xd865bb(0x425)]('join_' + _0x4da5b0 + _0xd865bb(0x4e3))[_0xd865bb(0x31e)] = 'Joined',
    Notification(_0xd865bb(0x32a), 'green')) : Notification(_0x112f79['data'], _0xd865bb(0x2be));
}
async function RollGiveaway(_0x146db5) {
    const _0x2c2a2e = _0x25819d;
    giveaway_trade_lock = !![];
    if (_0x146db5['ticket'] === 0x0)
        return fade2(document[_0x2c2a2e(0x425)](_0x2c2a2e(0x186) + _0x146db5['id_'])),
        null;
    let _0x37b7f9 = [];
    for (let _0x1c0153 = 0x0; _0x1c0153 < _0x146db5['roll']['avatars'][_0x2c2a2e(0x469)]; _0x1c0153++) {
        _0x37b7f9[_0x2c2a2e(0x1d1)](_0x2c2a2e(0x527) + _0x2c2a2e(0x496) + _0x146db5[_0x2c2a2e(0x505)][_0x2c2a2e(0x3a2)][_0x1c0153] + _0x2c2a2e(0x18f) + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>');
    }
    let _0x302f76 = 0x19 + _0x146db5[_0x2c2a2e(0x505)][_0x2c2a2e(0x5d5)] * 7.5
      , _0x461d70 = _0x2c2a2e(0x454) + _0x302f76 + _0x2c2a2e(0x265);
    for (let _0x4caa27 = 0x0; _0x4caa27 < _0x146db5[_0x2c2a2e(0x505)]['list']['length']; _0x4caa27++) {
        _0x461d70 = _0x461d70 + _0x37b7f9[_0x146db5[_0x2c2a2e(0x505)][_0x2c2a2e(0x27b)][_0x4caa27]];
    }
    document[_0x2c2a2e(0x425)](_0x2c2a2e(0x186) + _0x146db5[_0x2c2a2e(0x374)] + _0x2c2a2e(0x1f2))[_0x2c2a2e(0x455)] = _0x461d70,
    document[_0x2c2a2e(0x425)](_0x2c2a2e(0x186) + _0x146db5[_0x2c2a2e(0x374)] + '_roll')[_0x2c2a2e(0x379)][_0x2c2a2e(0x4bf)] = 'flex',
    document[_0x2c2a2e(0x425)](_0x2c2a2e(0x186) + _0x146db5[_0x2c2a2e(0x374)] + _0x2c2a2e(0x551))[_0x2c2a2e(0x379)][_0x2c2a2e(0x4bf)] = _0x2c2a2e(0x508),
    await new Promise(_0x459a24 => setTimeout(_0x459a24, 0xfa0)),
    document[_0x2c2a2e(0x425)](_0x2c2a2e(0x186) + _0x146db5['id_'] + _0x2c2a2e(0x494))[_0x2c2a2e(0x31e)] = _0x2c2a2e(0x589) + _0x146db5[_0x2c2a2e(0x505)][_0x2c2a2e(0x615)],
    giveaway_trade_lock = ![],
    await new Promise(_0x26047a => setTimeout(_0x26047a, 0x2710)),
    fade2(document['getElementById'](_0x2c2a2e(0x186) + _0x146db5[_0x2c2a2e(0x374)]));
}
async function Profile() {
    const _0x458e97 = _0x25819d;
    CloseAllModals();
    let _0x30046b = new bootstrap[(_0x458e97(0x488))](document[_0x458e97(0x425)](_0x458e97(0x4b9)),{});
    _0x30046b['show'](),
    my_history_page = 0x0,
    UserHistory(),
    AffiliateData(),
    User(),
    Balance();
}
async function TOS() {
    const _0x2036b6 = _0x25819d;
    CloseAllModals();
    let _0x4ae5da = new bootstrap[(_0x2036b6(0x488))](document[_0x2036b6(0x425)]('TOS'),{});
    _0x4ae5da[_0x2036b6(0x1ff)]();
}
async function FairJackpot() {
    const _0x3e5055 = _0x25819d;
    document[_0x3e5055(0x425)](_0x3e5055(0x602))[_0x3e5055(0x31e)] = _0x3e5055(0x431),
    fair_gamemode = _0x3e5055(0x4bb);
}
async function FairBattle() {
    const _0x3ba0ee = _0x25819d;
    document[_0x3ba0ee(0x425)]('fair_mode')[_0x3ba0ee(0x31e)] = 'Battle\x20',
    fair_gamemode = _0x3ba0ee(0x1fd);
}
function _0x3353(_0x7f299b, _0x3f71a5) {
    const _0x17491b = _0x1749();
    return _0x3353 = function(_0x335357, _0x4d2b32) {
        _0x335357 = _0x335357 - 0x16e;
        let _0x4b3ddc = _0x17491b[_0x335357];
        return _0x4b3ddc;
    }
    ,
    _0x3353(_0x7f299b, _0x3f71a5);
}
async function InventoryDestroy() {
    const _0x46c1a2 = _0x25819d;
    let _0x5d7a21 = !![];
    await new Promise(_0x2cb0c7 => setTimeout(_0x2cb0c7, 0x1f4));
    while (_0x5d7a21 === !![]) {
        await new Promise(_0x3b090c => setTimeout(_0x3b090c, 0x64));
        let _0x32fe0d = document[_0x46c1a2(0x425)](_0x46c1a2(0x5b3));
        if (_0x32fe0d[_0x46c1a2(0x381)][_0x46c1a2(0x439)]('show') === !![]) {} else
            return document[_0x46c1a2(0x425)]('inventory_data')['innerHTML'] = '',
            null;
    }
}
async function ProvablyFair() {
    const _0x6751be = _0x25819d;
    CloseAllModals(),
    document['getElementById'](_0x6751be(0x1b7))[_0x6751be(0x379)][_0x6751be(0x4bf)] = _0x6751be(0x508);
    let _0x44a668 = new bootstrap[(_0x6751be(0x488))](document[_0x6751be(0x425)](_0x6751be(0x5ab)),{});
    _0x44a668[_0x6751be(0x1ff)]();
}
async function Support() {
    const _0xdcea4e = _0x25819d;
    $crisp[_0xdcea4e(0x1d1)](['do', _0xdcea4e(0x3df)]),
    $crisp['push'](['do', _0xdcea4e(0x46b)]);
}
async function ProvablyFairGame() {
    const _0x35d1fc = _0x25819d;
    let _0x17fb4a = Number(document[_0x35d1fc(0x425)]('search_gameid')[_0x35d1fc(0x452)]);
    document['getElementById'](_0x35d1fc(0x1b7))['style'][_0x35d1fc(0x4bf)] = _0x35d1fc(0x508);
    if (_0x17fb4a === 0x0)
        return null;
    document['getElementById'](_0x35d1fc(0x45b))[_0x35d1fc(0x379)][_0x35d1fc(0x4bf)] = '',
    document[_0x35d1fc(0x425)](_0x35d1fc(0x2dc))['style']['display'] = _0x35d1fc(0x508);
    let _0x52c6b7 = {
        'data': []
    };
    fair_gamemode === _0x35d1fc(0x1fd) ? _0x52c6b7 = await fetch(_0x35d1fc(0x5a4), {
        'headers': {
            'Accept': _0x35d1fc(0x55e),
            'Content-Type': _0x35d1fc(0x55e)
        },
        'method': _0x35d1fc(0x24e),
        'body': JSON[_0x35d1fc(0x182)]({
            'id_': _0x17fb4a
        })
    }) : _0x52c6b7 = await fetch('/api/jackpot_game', {
        'headers': {
            'Accept': _0x35d1fc(0x55e),
            'Content-Type': _0x35d1fc(0x55e)
        },
        'method': _0x35d1fc(0x24e),
        'body': JSON[_0x35d1fc(0x182)]({
            'id_': _0x17fb4a
        })
    });
    let _0x2ce4d0 = (await _0x52c6b7[_0x35d1fc(0x2ee)]())['data'];
    if (_0x2ce4d0 === _0x35d1fc(0x598))
        return await Notification(_0x35d1fc(0x1e2), _0x35d1fc(0x2be));
    if (_0x2ce4d0['status'] < 0x2)
        return await Notification(_0x35d1fc(0x1e2), 'red');
    let _0x554c4d = ''
      , _0xb1340c = [];
    document['getElementById'](_0x35d1fc(0x40d))[_0x35d1fc(0x31e)] = '',
    document[_0x35d1fc(0x425)](_0x35d1fc(0x1d7))[_0x35d1fc(0x455)] = 'ID:\x20<a\x20style=\x22color:\x20#5471b9\x22>' + _0x2ce4d0[_0x35d1fc(0x374)] + _0x35d1fc(0x45d),
    document[_0x35d1fc(0x425)](_0x35d1fc(0x437))[_0x35d1fc(0x455)] = 'Hashed\x20Server\x20Seed:\x20<a\x20style=\x22color:\x20#5471b9\x22>' + _0x2ce4d0[_0x35d1fc(0x53d)] + _0x35d1fc(0x45d),
    document[_0x35d1fc(0x425)](_0x35d1fc(0x4c1))[_0x35d1fc(0x455)] = 'Random.org\x20Seed:\x20<a\x20style=\x22color:\x20#5471b9\x22>' + _0x2ce4d0['randomorg_random'] + '</a>',
    document[_0x35d1fc(0x425)](_0x35d1fc(0x4ac))[_0x35d1fc(0x455)] = _0x35d1fc(0x1c0) + JSON[_0x35d1fc(0x182)](_0x2ce4d0[_0x35d1fc(0x309)]) + '</a>',
    document['getElementById'](_0x35d1fc(0x1d4))[_0x35d1fc(0x455)] = _0x35d1fc(0x23c) + _0x2ce4d0[_0x35d1fc(0x2e2)] + '</a>',
    document['getElementById']('provablyfair_game_serverseed')[_0x35d1fc(0x455)] = _0x35d1fc(0x39f) + _0x2ce4d0[_0x35d1fc(0x3b9)] + '</a>',
    document['getElementById']('provablyfair_game_winner')['innerHTML'] = 'Winner:\x20<a\x20style=\x22color:\x20#5471b9\x22\x20href=\x22https://steamcommunity.com/profiles/' + _0x2ce4d0['winner'] + _0x35d1fc(0x30c) + _0x2ce4d0['winner'] + _0x35d1fc(0x45d),
    document['getElementById'](_0x35d1fc(0x1c8))['innerHTML'] = _0x35d1fc(0x573) + _0x2ce4d0['server_random'] + '-' + _0x2ce4d0['randomorg_random'] + _0x35d1fc(0x45d),
    document[_0x35d1fc(0x425)]('provablyfair_attle_main')[_0x35d1fc(0x379)]['display'] = '',
    document[_0x35d1fc(0x425)](_0x35d1fc(0x28f))[_0x35d1fc(0x455)] = _0x35d1fc(0x2d1) + _0x2ce4d0[_0x35d1fc(0x35a)][_0x35d1fc(0x61f)](0x0, 0x13) + _0x35d1fc(0x3b1),
    document['getElementById'](_0x35d1fc(0x40d))[_0x35d1fc(0x31e)] = 'Ticket:\x20' + _0x2ce4d0[_0x35d1fc(0x300)];
}
async function BanUser(_0x5699c1, _0x31f358) {
    const _0x3d7d4e = _0x25819d;
    ban_duration_ = _0x5699c1;
    let _0x318530 = document['getElementsByClassName'](_0x3d7d4e(0x2da));
    for (let _0x1aa409 = 0x0; _0x1aa409 < _0x318530[_0x3d7d4e(0x469)]; ++_0x1aa409) {
        _0x318530[_0x1aa409]['style'][_0x3d7d4e(0x1d0)] = _0x3d7d4e(0x446);
    }
    _0x31f358['style'][_0x3d7d4e(0x1d0)] = 'rgba(84,\x20113,\x20185,\x200.9)';
}
async function BanUserBtn() {
    const _0x5304c0 = _0x25819d;
    if (is_user_banned === !![])
        return BanUserCheck(),
        await Notification(_0x5304c0(0x4eb), 'red');
    if (document[_0x5304c0(0x425)](_0x5304c0(0x4b8))[_0x5304c0(0x2de)] !== !![])
        return await Notification(_0x5304c0(0x5ff), _0x5304c0(0x2be));
    if (ban_duration_ === 0x0)
        return await Notification('Pick\x20a\x20ban\x20duration\x20', _0x5304c0(0x2be));
    let _0x804bc0 = await fetch('/api/ban_user', {
        'headers': {
            'Accept': _0x5304c0(0x55e),
            'Content-Type': _0x5304c0(0x55e)
        },
        'method': _0x5304c0(0x24e),
        'body': JSON[_0x5304c0(0x182)]({
            'duration': Number(ban_duration_)
        })
    })
      , _0x270089 = await _0x804bc0[_0x5304c0(0x2ee)]();
    _0x270089[_0x5304c0(0x484)] === !![] ? Notification('You\x20have\x20been\x20banned', 'green') : Notification(_0x270089[_0x5304c0(0x206)], _0x5304c0(0x2be)),
    BanUserCheck();
}
async function BanUserCheck() {
    const _0x474eb3 = _0x25819d;
    let _0x45d106 = await fetch(_0x474eb3(0x3c3))
      , _0x199d4c = await _0x45d106['json']();
    _0x199d4c['data'][_0x474eb3(0x3c1)] === !![] ? (is_user_banned = !![],
    document[_0x474eb3(0x425)](_0x474eb3(0x2fe))['innerHTML'] = _0x474eb3(0x3cc) + _0x199d4c['data']['ban_exp']['slice'](0x0, 0x13) + _0x474eb3(0x45d)) : document[_0x474eb3(0x425)](_0x474eb3(0x2fe))[_0x474eb3(0x455)] = _0x474eb3(0x412) + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<input\x20type=\x22checkbox\x22\x20id=\x22self_ban_check\x22>\x20<a\x20style=\x22margin-top:\x20-3px\x22>I\x20confirm\x20this\x20is\x20irreversible.</a>\x0a' + _0x474eb3(0x532);
}
async function BotSlideShow() {
    const _0x29289b = _0x25819d;
    let _0x5daed6 = [{
        'owner': 'bot',
        'avatar': '24948b07a90bb58c63df0b664e0cb543b2e63614',
        'username': 'Bot\x20Kevin',
        'deposited': 0x0,
        'is_bot': !![]
    }, {
        'owner': _0x29289b(0x3a7),
        'avatar': _0x29289b(0x3bb),
        'username': _0x29289b(0x2f7),
        'deposited': 0x0,
        'is_bot': !![]
    }, {
        'owner': _0x29289b(0x3a7),
        'avatar': 'aab9141c49bcbbaea1b0eff30e339ab2fc7568fa',
        'username': _0x29289b(0x1c7),
        'deposited': 0x0,
        'is_bot': !![]
    }, {
        'owner': 'bot',
        'avatar': '274a55a950425a645314f0f9b21604a6037798a2',
        'username': _0x29289b(0x321),
        'deposited': 0x0,
        'is_bot': !![]
    }, {
        'owner': _0x29289b(0x3a7),
        'avatar': _0x29289b(0x507),
        'username': _0x29289b(0x367),
        'deposited': 0x0,
        'is_bot': !![]
    }, {
        'owner': 'bot',
        'avatar': _0x29289b(0x4d6),
        'username': _0x29289b(0x52b),
        'deposited': 0x0,
        'is_bot': !![]
    }, {
        'owner': _0x29289b(0x3a7),
        'avatar': _0x29289b(0x4db),
        'username': _0x29289b(0x569),
        'deposited': 0x0,
        'is_bot': !![]
    }, {
        'owner': _0x29289b(0x3a7),
        'avatar': _0x29289b(0x5d1),
        'username': _0x29289b(0x5ed),
        'deposited': 0x0,
        'is_bot': !![]
    }]
      , _0x1c8f06 = !![]
      , _0x15f453 = 0x0;
    while (_0x1c8f06 === !![]) {
        document[_0x29289b(0x425)]('bot_img')[_0x29289b(0x25a)] = _0x29289b(0x2c2) + _0x5daed6[_0x15f453]['avatar'] + _0x29289b(0x442),
        document['getElementById'](_0x29289b(0x1dc))[_0x29289b(0x31e)] = _0x5daed6[_0x15f453][_0x29289b(0x39a)],
        _0x15f453 = _0x15f453 + 0x1,
        _0x15f453 === 0x8 && (_0x15f453 = 0x0),
        await new Promise(_0x320234 => setTimeout(_0x320234, 0x7d0));
    }
}
async function BotPopup() {
    const _0x3567fd = _0x25819d;
    BotSlideShow(),
    CloseAllModals();
    let _0x163888 = new bootstrap[(_0x3567fd(0x488))](document[_0x3567fd(0x425)](_0x3567fd(0x398)),{});
    _0x163888[_0x3567fd(0x1ff)]();
}
async function GameView() {
    const _0x4222fb = _0x25819d;
    let _0x3597ca = !![];
    await new Promise(_0x1c0d43 => setTimeout(_0x1c0d43, 0x1f4));
    while (_0x3597ca === !![]) {
        await new Promise(_0x1041c2 => setTimeout(_0x1041c2, 0x64));
        let _0x48ab6e = document[_0x4222fb(0x425)](_0x4222fb(0x1fa));
        if (_0x48ab6e[_0x4222fb(0x381)]['contains'](_0x4222fb(0x1ff)) === !![]) {} else
            return console['log'](_0x4222fb(0x19d)),
            game_in_view = 0x0,
            battle_token = 0x0,
            null;
    }
}
async function JackpotViewD() {
    const _0x3a936d = _0x25819d;
    let _0x30c338 = !![];
    await new Promise(_0x48e44f => setTimeout(_0x48e44f, 0x1f4));
    while (_0x30c338 === !![]) {
        await new Promise(_0x3e3253 => setTimeout(_0x3e3253, 0x64));
        let _0xa5eef2 = document[_0x3a936d(0x425)]('JackpotGame');
        if (_0xa5eef2[_0x3a936d(0x381)][_0x3a936d(0x439)](_0x3a936d(0x1ff)) === !![]) {} else
            return console[_0x3a936d(0x53a)](_0x3a936d(0x4e2)),
            jackpot_in_view = 0x0,
            jackpot_token = 0x0,
            null;
    }
}
async function ViewBattle(_0x16c64b, _0x2c696f) {
    const _0x205661 = _0x25819d;
    document['getElementById'](_0x205661(0x42b))[_0x205661(0x31e)] = '',
    document[_0x205661(0x425)](_0x205661(0x42b))[_0x205661(0x379)]['display'] = '',
    document[_0x205661(0x425)](_0x205661(0x5df))['style']['display'] = '',
    document[_0x205661(0x425)]('attle_main')[_0x205661(0x379)][_0x205661(0x4bf)] = _0x205661(0x508),
    document['getElementById'](_0x205661(0x5e9))[_0x205661(0x379)][_0x205661(0x4bf)] = 'none';
    if (_0x2c696f !== ![]) {
        ViewCount(_0x205661(0x20d), _0x16c64b),
        CloseAllModals();
        let _0x2b0097 = new bootstrap[(_0x205661(0x488))](document[_0x205661(0x425)](_0x205661(0x1fa)),{});
        _0x2b0097[_0x205661(0x1ff)]();
    }
    if (_0x16c64b in active_games) {} else {
        let _0x3b17f7 = await fetch(_0x205661(0x5a4), {
            'headers': {
                'Accept': _0x205661(0x55e),
                'Content-Type': 'application/json'
            },
            'method': _0x205661(0x24e),
            'body': JSON[_0x205661(0x182)]({
                'id_': _0x16c64b
            })
        });
        active_games[_0x16c64b] = (await _0x3b17f7[_0x205661(0x2ee)]())['data'];
    }
    let _0x547d42 = active_games[_0x16c64b];
    _0x547d42[_0x205661(0x423)] < 0x2 && (document[_0x205661(0x425)](_0x205661(0x3fa))[_0x205661(0x455)] = _0x205661(0x382) + _0x205661(0x178) + _0x205661(0x4cc) + _0x205661(0x3c8) + _0x205661(0x358) + _0x205661(0x2f0) + _0x205661(0x3c8) + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a',
    document['getElementById'](_0x205661(0x554))[_0x205661(0x31e)] = _0x547d42[_0x205661(0x388)]);
    _0x2c696f !== ![] && (_0x547d42[_0x205661(0x423)] < 0x2 && (battles_viewcount = new Date(),
    ViewCountBattleUpdate(_0x16c64b)));
    document[_0x205661(0x425)](_0x205661(0x5df))[_0x205661(0x379)][_0x205661(0x4bf)] = _0x205661(0x508);
    if (_0x547d42 === 'game\x20does\x20not\x20exist')
        return document['getElementById']('battle_error')[_0x205661(0x379)][_0x205661(0x4bf)] = '',
        null;
    else
        document[_0x205661(0x425)](_0x205661(0x3a1))[_0x205661(0x379)][_0x205661(0x4bf)] = _0x205661(0x508);
    document[_0x205661(0x425)](_0x205661(0x1bc))[_0x205661(0x31e)] = 'Battle\x20' + _0x547d42[_0x205661(0x374)],
    game_in_view = _0x547d42[_0x205661(0x374)],
    battle_token = new Date(),
    GameView();
    let _0x3fe0ec = ''
      , _0x59b6f6 = []
      , _0x899f83 = {}
      , _0x2ac1f1 = _0x547d42[_0x205661(0x257)] + _0x547d42['player_2_total'] + _0x547d42[_0x205661(0x39e)] + _0x547d42[_0x205661(0x5e1)] + _0x547d42[_0x205661(0x4f0)];
    for (let _0x459973 = 0x1; _0x459973 < _0x547d42[_0x205661(0x62d)] + 0x1; ++_0x459973) {
        let _0x58b3e0 = 0x0
          , _0x20c73b = '';
        _0x899f83[_0x547d42[_0x205661(0x17d)]] = _0x205661(0x2c2) + _0x547d42['player_' + _0x459973 + _0x205661(0x48b)][_0x205661(0x29a)] + '_full.jpg';
        let _0x26fd10 = _0x205661(0x5f1) + _0x547d42[_0x205661(0x4f8) + _0x459973] + _0x205661(0x3ed) + _0x547d42[_0x205661(0x4f8) + _0x459973 + _0x205661(0x48b)][_0x205661(0x39a)] + _0x205661(0x385);
        _0x547d42[_0x205661(0x4f8) + _0x459973 + _0x205661(0x48b)][_0x205661(0x4fc)] === _0x205661(0x3a7) && (_0x26fd10 = '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20style=\x22font-size:\x2018px;\x20padding:\x203px;\x20font-weight:\x20bold\x22><a\x20style=\x22text-decoration:\x20none\x20;cursor:\x20pointer;\x20background:\x20linear-gradient(to\x20right,\x20salmon,\x20turquoise);\x20color:\x20transparent;\x20background-clip:\x20text;\x20display:\x20inline-block;\x22\x20onclick=\x22BotPopup()\x22>' + _0x205661(0x581) + _0x547d42[_0x205661(0x4f8) + _0x459973 + _0x205661(0x48b)][_0x205661(0x39a)] + _0x205661(0x45d) + _0x205661(0x2d6));
        _0x59b6f6[_0x205661(0x1d1)]('<div\x20class=\x22roll_game____\x22\x20style=\x22font-size:\x2018px;\x20width:\x20100%;\x20text-align:\x20center;\x20outline:\x201px\x20solid\x20#5471b9;\x20background-color:\x20rgba(29,\x2031,\x2044,\x201)\x22>\x0a' + _0x205661(0x47c) + _0x899f83[_0x547d42[_0x205661(0x17d)]] + '\x22\x20style=\x22width:\x20100px\x22>\x0a' + _0x205661(0x1aa));
        for (let _0x495f6a = 0x0; _0x495f6a < _0x547d42[_0x205661(0x4f8) + _0x459973 + _0x205661(0x1bb)][_0x205661(0x469)]; ++_0x495f6a) {
            _0x58b3e0 = _0x58b3e0 + _0x547d42[_0x205661(0x4f8) + _0x459973 + '_items'][_0x495f6a]['price'],
            _0x20c73b = _0x20c73b + _0x205661(0x52c) + _0x547d42[_0x205661(0x4f8) + _0x459973 + _0x205661(0x1bb)][_0x495f6a][_0x205661(0x290)] + _0x205661(0x4cb) + +(_0x547d42['player_' + _0x459973 + _0x205661(0x1bb)][_0x495f6a]['price'] / 0x64)['toFixed'](0x2) + _0x205661(0x1c4) + _0x205661(0x359) + _0x205661(0x23e) + _0x205661(0x628) + _0x547d42[_0x205661(0x4f8) + _0x459973 + _0x205661(0x1bb)][_0x495f6a][_0x205661(0x374)] + '/65fx65f\x22>\x0a' + _0x205661(0x234) + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20style=\x22text-align:\x20center;\x20font-size:\x2015px;\x20color:\x20white;\x20font-weight:\x20bold\x22>\x0a' + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20$' + (_0x547d42['player_' + _0x459973 + _0x205661(0x1bb)][_0x495f6a][_0x205661(0x17f)] / 0x64)['toFixed'](0x2) + '' + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a' + _0x205661(0x1fe) + _0x205661(0x4a5);
        }
        if (_0x547d42[_0x205661(0x423)] === 0x5) {
            let _0x59f8d4 = '';
            _0x547d42[_0x205661(0x4f8) + _0x459973 + _0x205661(0x48b)][_0x205661(0x29a)] === undefined ? _0x59f8d4 = _0x205661(0x395) : _0x59f8d4 = _0x205661(0x5da) + _0x205661(0x2f9) + _0x899f83[_0x547d42['player_1']] + _0x205661(0x533);
            _0x3fe0ec = _0x3fe0ec + _0x205661(0x393) + _0x547d42[_0x205661(0x374)] + '_' + _0x205661(0x4f8) + _0x459973 + _0x205661(0x27a) + _0x205661(0x339) + _0x59f8d4 + _0x205661(0x2d6) + _0x205661(0x40c) + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.</a>' + _0x205661(0x2d6) + _0x205661(0x19f) + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22btn\x20hover_w2\x20call_bot\x22\x20style=\x22height:\x2038px;\x20background-color:\x20darkred;\x20width:\x20100%;\x20font-size:\x2015px;\x20font-weight:\x20bold\x22>\x0a' + _0x205661(0x5f3) + _0x205661(0x350) + _0x205661(0x189) + _0x205661(0x4bc) + _0x20c73b + '\x0a' + _0x205661(0x2d6) + '\x0a' + '\x0a' + _0x205661(0x46e);
            continue;
        }
        if (_0x547d42[_0x205661(0x423)] === 0x3) {
            let _0x327e34 = '';
            _0x547d42[_0x205661(0x4f8) + _0x459973 + _0x205661(0x48b)][_0x205661(0x29a)] === undefined ? _0x327e34 = _0x205661(0x395) : _0x327e34 = '<svg\x20style=\x22height:\x20106px;\x20margin-top:\x20-3px;\x20margin-left:\x20-3px;\x20position:\x20absolute\x22\x20viewBox=\x220\x200\x20100\x20100\x22><path\x20d=\x22M\x2050,50\x20m\x200,-48.5\x20a\x2048.5,48.5\x200\x201\x201\x200,97\x20a\x2048.5,48.5\x200\x201\x201\x200,-97\x22\x20stroke=\x22rgba(34,139,34,\x201)\x22\x20stroke-width=\x223\x22\x20fill=\x22rgba(0,\x200,\x200,\x200)\x22\x20style=\x22stroke-dasharray:\x20304.844,\x20304.844;\x20stroke-dashoffset:\x200;\x22></path></svg>\x0a' + '<img\x20src=\x22' + _0x899f83[_0x547d42[_0x205661(0x17d)]] + _0x205661(0x533);
            _0x3fe0ec = _0x3fe0ec + _0x205661(0x393) + _0x547d42[_0x205661(0x374)] + '_' + _0x205661(0x4f8) + _0x459973 + _0x205661(0x27a) + _0x205661(0x339) + _0x327e34 + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a' + _0x205661(0x40c) + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.</a>' + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a' + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20style=\x22;\x20display:\x20flex;\x20justify-content:\x20center;\x20width:\x20100%\x22><div\x20style=\x22font-size:\x2016px;\x20max-width:\x20200px;\x20width:\x20100%;\x20padding:\x205px\x22>\x0a' + _0x205661(0x288) + _0x205661(0x5f3) + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a' + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div></div>\x0a' + _0x205661(0x4bc) + _0x20c73b + '\x0a' + _0x205661(0x2d6) + '\x0a' + '\x0a' + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>';
            continue;
        }
        _0x547d42['player_' + _0x459973 + _0x205661(0x20b)] === 0x0 && (steamid === _0x547d42[_0x205661(0x4fc)] ? _0x3fe0ec = _0x3fe0ec + _0x205661(0x393) + _0x547d42[_0x205661(0x374)] + '_' + _0x205661(0x4f8) + _0x459973 + '\x22>\x0a' + _0x205661(0x339) + _0x205661(0x499) + Number(_0x459973) + ',\x20' + _0x16c64b + ',\x20' + _0x547d42[_0x205661(0x232)] + _0x205661(0x17b) + _0x205661(0x2d6) + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20style=\x22font-size:\x2018px;\x20padding:\x203px;\x20font-weight:\x20bold\x22><a\x20style=\x22color:\x20white;\x20text-decoration:\x20none\x20;cursor:\x20pointer\x22>\x0a' + _0x205661(0x60f) + _0x205661(0x2d6) + _0x205661(0x19f) + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20onclick=\x22CallBot(' + _0x16c64b + ',\x20' + _0x459973 + ')\x22\x20class=\x22btn\x20hover_w2\x20call_bot\x22\x20style=\x22height:\x2038px;\x20background-color:\x20rgba(113,250,140,\x200.5);\x20width:\x20100%;\x20font-size:\x2015px;\x20font-weight:\x20bold\x22>\x0a' + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20style=\x22margin-top:\x201px\x22>Call\x20Bot</div>' + _0x205661(0x350) + _0x205661(0x189) + _0x205661(0x3cf) + _0x205661(0x2d3) + ';\x0a' + _0x205661(0x4f9) + _0x205661(0x571) + '\x20\x20\x20\x20grid-template-rows:\x20repeat(auto-fill,\x20minmax(82px,\x2082px));\x0a' + _0x205661(0x21f) + '\x0a' + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a' + '\x0a' + '\x0a' + _0x205661(0x46e) : _0x3fe0ec = _0x3fe0ec + '<div\x20style=\x22padding:\x200\x202%;\x20width:\x20100%\x22\x20\x20id=\x22game_' + _0x547d42['id_'] + '_' + _0x205661(0x4f8) + _0x459973 + _0x205661(0x27a) + _0x205661(0x339) + _0x205661(0x499) + Number(_0x459973) + ',\x20' + _0x16c64b + ',\x20' + _0x547d42[_0x205661(0x232)] + _0x205661(0x17b) + _0x205661(0x2d6) + _0x205661(0x40c) + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.</a>' + _0x205661(0x2d6) + _0x205661(0x19f) + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20onclick=\x22InventoryPos(' + Number(_0x459973) + ',\x20' + _0x16c64b + ',\x20' + _0x547d42[_0x205661(0x232)] + _0x205661(0x2fc) + _0x205661(0x3e8) + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a' + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div></div>\x0a' + _0x205661(0x3cf) + _0x205661(0x2d3) + ';\x0a' + _0x205661(0x4f9) + _0x205661(0x571) + _0x205661(0x2ad) + _0x205661(0x21f) + '\x0a' + _0x205661(0x2d6) + '\x0a' + '\x0a' + _0x205661(0x46e)),
        _0x547d42['player_' + _0x459973 + _0x205661(0x20b)] === 0x1 && (_0x3fe0ec = _0x3fe0ec + _0x205661(0x576) + _0x547d42['id_'] + '_' + _0x205661(0x4f8) + _0x459973 + _0x205661(0x27a) + _0x205661(0x47b) + _0x205661(0x18c) + _0x16c64b + '_user_' + Number(_0x459973) + _0x205661(0x19b) + _0x205661(0x1f3) + _0x899f83[_0x547d42[_0x205661(0x17d)]] + _0x205661(0x533) + _0x205661(0x2d6) + _0x26fd10 + _0x205661(0x2c4) + _0x205661(0x435) + '\x0a' + _0x205661(0x354) + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20style=\x22font-size:\x2016px;\x20color:\x20white;\x20width:\x20100%;\x20font-weight:\x20bold;\x20text-align:\x20center\x22>\x0a' + _0x205661(0x384) + _0x205661(0x354) + '<div\x20style=\x22width:\x2050%;\x20min-width:\x2010px\x22></div>' + _0x205661(0x5e2) + _0x205661(0x200) + _0x205661(0x354) + _0x205661(0x435) + '\x0a' + _0x205661(0x354) + _0x205661(0x55a) + _0x205661(0x3cf) + _0x205661(0x2d3) + ';\x0a' + _0x205661(0x4f9) + _0x205661(0x37f) + _0x205661(0x4fe) + '\x20\x20\x20\x20row-gap:\x204px;\x20height:\x20100%;\x20padding-top:\x2010px;\x20justify-content:\x20center;\x20justify-items:\x20center\x22>\x0a' + '\x0a' + '\x0a' + _0x205661(0x2d6) + _0x205661(0x1aa)),
        _0x547d42[_0x205661(0x4f8) + _0x459973 + _0x205661(0x20b)] === 0x2 && (_0x3fe0ec = _0x3fe0ec + _0x205661(0x1a1) + _0x547d42[_0x205661(0x374)] + '_' + _0x205661(0x4f8) + _0x459973 + _0x205661(0x27a) + _0x205661(0x5f7) + _0x205661(0x4d5) + _0x205661(0x1f3) + _0x899f83[_0x547d42[_0x205661(0x17d)]] + _0x205661(0x533) + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div></div>\x0a' + _0x26fd10 + _0x205661(0x2c4) + _0x205661(0x435) + '\x0a' + _0x205661(0x354) + _0x205661(0x253) + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20$' + (_0x547d42['player_' + _0x459973 + '_total'] / 0x64)['toFixed'](0x2) + _0x205661(0x354) + _0x205661(0x223) + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20style=\x22font-size:\x2016px;width:\x20100%;\x20color:\x20white;\x20font-weight:\x20bold;\x20text-align:\x20center\x22>\x0a' + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20' + (_0x547d42[_0x205661(0x4f8) + _0x459973 + _0x205661(0x2a1)] / _0x2ac1f1 * 0x64)[_0x205661(0x3ac)](0x2) + '%\x0a' + _0x205661(0x354) + _0x205661(0x435) + '\x0a' + _0x205661(0x354) + _0x205661(0x55a) + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20style=\x22margin-top:\x205px;\x20display:\x20flex;flex-direction:\x20row;flex-wrap:\x20wrap;justify-content:\x20center;align-items:\x20center;\x20padding-bottom:\x2015px\x22>\x0a' + _0x20c73b + _0x205661(0x2d6) + _0x205661(0x1aa));
    }
    document[_0x205661(0x425)](_0x205661(0x33e))[_0x205661(0x455)] = _0x205661(0x2a8) + _0x547d42[_0x205661(0x374)] + _0x205661(0x248),
    document[_0x205661(0x425)](_0x205661(0x170))[_0x205661(0x31e)] = '',
    document[_0x205661(0x425)](_0x205661(0x209))[_0x205661(0x455)] = _0x3fe0ec,
    document[_0x205661(0x425)](_0x205661(0x3ef))[_0x205661(0x455)] = _0x205661(0x3c2) + _0x547d42[_0x205661(0x374)] + _0x205661(0x45d),
    document[_0x205661(0x425)](_0x205661(0x588))[_0x205661(0x455)] = _0x205661(0x401) + _0x547d42['server_random_hashed'] + '</a>',
    document[_0x205661(0x425)]('attle_main')[_0x205661(0x379)][_0x205661(0x4bf)] = '',
    document[_0x205661(0x425)]('game_verify')[_0x205661(0x379)][_0x205661(0x4bf)] = 'none',
    document[_0x205661(0x425)]('roll_content')[_0x205661(0x379)]['display'] = _0x205661(0x508),
    document[_0x205661(0x425)](_0x205661(0x22a))[_0x205661(0x455)] = '',
    document[_0x205661(0x425)]('game_mod')['innerHTML'] = '';
    if (_0x547d42[_0x205661(0x4fc)] === steamid) {
        if (_0x547d42[_0x205661(0x423)] === 0x0) {}
    }
    EnableToolTips(_0x205661(0x209)),
    EnableToolTips(_0x205661(0x383));
    _0x547d42[_0x205661(0x423)] === 0x0 && (document[_0x205661(0x425)](_0x205661(0x42b))['innerText'] = _0x205661(0x2cd));
    _0x547d42[_0x205661(0x423)] === 0x1 && (document[_0x205661(0x425)]('game_message')[_0x205661(0x31e)] = _0x205661(0x287));
    if (_0x547d42['status'] > 0x1) {
        document['getElementById']('battle_count_main')['innerHTML'] = _0x205661(0x382) + _0x205661(0x2b6) + _0x205661(0x4cc) + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a' + _0x205661(0x358) + _0x205661(0x427) + _0x205661(0x3c8) + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a',
        document['getElementById'](_0x205661(0x554))[_0x205661(0x31e)] = _0x547d42['view_count'],
        battle_trade_lock = !![],
        document[_0x205661(0x425)](_0x205661(0x42b))[_0x205661(0x379)][_0x205661(0x4bf)] = _0x205661(0x508);
        let _0x549912 = _0x205661(0x2ca);
        _0x549912 = _0x549912 + _0x205661(0x556) + _0x547d42['roll']['pos'] * 0x14 + _0x205661(0x32c);
        let _0x52d006 = _0x547d42[_0x205661(0x505)][_0x205661(0x5d5)] * 0xa;
        for (let _0x47e6bb = 0x0; _0x47e6bb < _0x547d42['roll'][_0x205661(0x27b)][_0x205661(0x469)]; _0x47e6bb++) {
            _0x549912 = _0x549912 + _0x205661(0x31a) + _0x47e6bb + '\x22>' + _0x59b6f6[_0x547d42['roll'][_0x205661(0x27b)][_0x47e6bb]] + _0x205661(0x450),
            _0x52d006 = _0x52d006 + 0x64;
        }
        document[_0x205661(0x425)]('roll_game')['className'] = '',
        document[_0x205661(0x425)](_0x205661(0x31c))[_0x205661(0x455)] = _0x549912,
        document['getElementById']('game_mod')[_0x205661(0x455)] = _0x205661(0x573) + _0x547d42[_0x205661(0x3b9)] + '-' + _0x547d42[_0x205661(0x44f)] + _0x205661(0x45d),
        document['getElementById']('roll_content')[_0x205661(0x379)]['display'] = '',
        document[_0x205661(0x425)](_0x205661(0x31c))['style']['display'] = _0x205661(0x4ed),
        battle_token = new Date();
        let _0x58ecdb = battle_token;
        await new Promise(_0x318438 => setTimeout(_0x318438, 0x1f4)),
        document[_0x205661(0x425)](_0x205661(0x31c))[_0x205661(0x509)] = _0x205661(0x2e6),
        BattleReplay();
        audio_off === ![] && battleroll_audio[_0x205661(0x1a0)]();
        await new Promise(_0x4f984a => setTimeout(_0x4f984a, 0x128e)),
        battle_trade_lock = ![];
        if (_0x58ecdb === battle_token) {
            document['getElementById']('game_ticket')[_0x205661(0x31e)] = 'Ticket:\x20' + _0x547d42[_0x205661(0x300)];
            for (let _0x27c0ea = 0x1; _0x27c0ea < _0x547d42[_0x205661(0x62d)] + 0x1; ++_0x27c0ea) {
                document[_0x205661(0x425)](_0x205661(0x443) + _0x547d42[_0x205661(0x374)] + '_' + _0x205661(0x4f8) + _0x27c0ea['toString']())[_0x205661(0x379)][_0x205661(0x39b)] = 0.4;
            }
            document[_0x205661(0x425)]('game_time')[_0x205661(0x455)] = _0x205661(0x2d1) + await TimeDiff(_0x547d42[_0x205661(0x35a)]) + _0x205661(0x45d),
            document[_0x205661(0x425)](_0x205661(0x443) + _0x547d42[_0x205661(0x374)] + '_' + _0x205661(0x4f8) + (_0x547d42[_0x205661(0x505)]['winner_n'] + 0x1)[_0x205661(0x41c)]())[_0x205661(0x379)][_0x205661(0x39b)] = '1',
            document[_0x205661(0x425)]('game_verify')[_0x205661(0x379)][_0x205661(0x4bf)] = '',
            document[_0x205661(0x425)](_0x205661(0x587))['innerHTML'] = _0x205661(0x2d8) + _0x16c64b + _0x205661(0x607);
        }
    }
}
async function Ticks(_0x5529f3) {
    const _0x125198 = _0x25819d;
    console['log'](_0x125198(0x31b));
    let _0x435106 = !![]
      , _0x4bee41 = _0x5529f3
      , _0x36bcba = ![];
    while (_0x435106 === !![]) {
        let _0x28cc7b = -0x1 * document['getElementById'](_0x125198(0x31c))[_0x125198(0x2c0)]()['x'] - _0x5529f3
          , _0x394f72 = Math[_0x125198(0x263)](Number(_0x28cc7b / 0x64)) + 0x9
          , _0x3bb4cc = _0x394f72 - 0x1;
        if (_0x3bb4cc < 0xa) {
            await new Promise(_0x3db1ce => setTimeout(_0x3db1ce, 0xa));
            continue;
        }
        document[_0x125198(0x221)](_0x125198(0x3c0) + _0x3bb4cc)[0x0][_0x125198(0x379)][_0x125198(0x39b)] = _0x125198(0x2b2),
        document[_0x125198(0x221)](_0x125198(0x3c0) + _0x394f72)[0x0][_0x125198(0x379)][_0x125198(0x39b)] = '1',
        _0x28cc7b - _0x4bee41 > 0x64 && (tick_audio['play'](),
        _0x4bee41 = _0x28cc7b),
        await new Promise(_0x53b30a => setTimeout(_0x53b30a, 0xa));
    }
}
async function LazyLoading() {}
async function CancelBattle(_0x32f110) {
    const _0x545883 = _0x25819d;
    document[_0x545883(0x425)](_0x545883(0x57f))[_0x545883(0x509)] = _0x545883(0x25b);
    let _0x5abcad = await fetch(_0x545883(0x1c2), {
        'headers': {
            'Accept': _0x545883(0x55e),
            'Content-Type': _0x545883(0x55e)
        },
        'method': _0x545883(0x24e),
        'body': JSON['stringify']({
            'id_': _0x32f110
        })
    })
      , _0x238897 = await _0x5abcad[_0x545883(0x2ee)]();
    if (_0x238897[_0x545883(0x484)] === ![])
        await Notification(_0x238897[_0x545883(0x206)], _0x545883(0x2be));
    else
        return await Notification(_0x238897['data'], _0x545883(0x49a));
    document[_0x545883(0x425)](_0x545883(0x57f))[_0x545883(0x509)] = _0x545883(0x2c9);
}
async function ProvablyFairGameO(_0x40b29a, _0x2870dd) {
    const _0x3f1ce7 = _0x25819d;
    ProvablyFair(),
    document['getElementById'](_0x3f1ce7(0x602))[_0x3f1ce7(0x31e)] = _0x2870dd,
    document[_0x3f1ce7(0x425)]('search_gameid')['value'] = _0x40b29a,
    fair_gamemode = _0x2870dd[_0x3f1ce7(0x26e)](),
    ProvablyFairGame();
}
async function InventoryPos(_0x264314, _0x4144d5, _0x18d849) {
    CloseAllModals(),
    await Inventory('join', _0x4144d5, _0x18d849),
    PositionSelect(_0x264314);
}
async function InventoryJackpot() {
    const _0x368a8e = _0x25819d;
    document[_0x368a8e(0x425)]('inventory_pos')[_0x368a8e(0x379)]['display'] = 'none',
    document['getElementById'](_0x368a8e(0x3d6))[_0x368a8e(0x31e)] = _0x368a8e(0x1e1),
    document[_0x368a8e(0x425)](_0x368a8e(0x22b))['onclick'] = function() {
        JoinJackpot();
    }
    ,
    document[_0x368a8e(0x425)]('inventory_errormessage')[_0x368a8e(0x379)][_0x368a8e(0x4bf)] = _0x368a8e(0x508),
    document[_0x368a8e(0x425)](_0x368a8e(0x57d))[_0x368a8e(0x379)][_0x368a8e(0x4bf)] = _0x368a8e(0x508),
    document[_0x368a8e(0x425)]('inventory_loader')['style']['display'] = '',
    document[_0x368a8e(0x425)]('inventory_total')[_0x368a8e(0x31e)] = _0x368a8e(0x218),
    document[_0x368a8e(0x425)](_0x368a8e(0x22b))['innerText'] = _0x368a8e(0x473),
    game_total_____ = 0x9184e729fff,
    inventory_select = [],
    inventory_select_total = 0x0;
    let _0x1946c7 = new bootstrap[(_0x368a8e(0x488))](document['getElementById'](_0x368a8e(0x5b3)),{});
    _0x1946c7[_0x368a8e(0x1ff)](),
    InventoryDestroy();
    if (Date[_0x368a8e(0x27c)]() - inventory_time > 0x1e * 0x3e8) {
        let _0x5d6ad1 = await fetch(_0x368a8e(0x3c9))
          , _0x71ea07 = await _0x5d6ad1[_0x368a8e(0x2ee)]();
        inventory_select = [],
        inventory_select_total = 0x0,
        document[_0x368a8e(0x425)]('inventory_select_total')['innerText'] = 'Deposit\x20$0.00',
        inventory_data = _0x71ea07[_0x368a8e(0x206)];
        if (inventory_data[_0x368a8e(0x3b5)]('Banned') === !![])
            return document[_0x368a8e(0x425)](_0x368a8e(0x610))['style']['display'] = _0x368a8e(0x508),
            document[_0x368a8e(0x425)](_0x368a8e(0x1e6))[_0x368a8e(0x31e)] = inventory_data,
            document[_0x368a8e(0x425)](_0x368a8e(0x1e6))[_0x368a8e(0x379)][_0x368a8e(0x4bf)] = '',
            await Notification(inventory_data, _0x368a8e(0x2be));
        inventory_data[_0x368a8e(0x469)] === 0x0 && (Notification(_0x368a8e(0x4af), _0x368a8e(0x2be)),
        document[_0x368a8e(0x425)]('inventory_errormessage')['style'][_0x368a8e(0x4bf)] = ''),
        inventory_time = Date[_0x368a8e(0x27c)]();
    } else {
        if (inventory_data[_0x368a8e(0x469)] === 0x0) {
            let _0xc579c1 = await fetch(_0x368a8e(0x3c9))
              , _0x58575e = await _0xc579c1[_0x368a8e(0x2ee)]();
            inventory_select = [],
            inventory_select_total = 0x0,
            document[_0x368a8e(0x425)](_0x368a8e(0x22b))['innerText'] = 'Deposit\x20$0.00',
            inventory_data = _0x58575e[_0x368a8e(0x206)];
            if (inventory_data[_0x368a8e(0x3b5)](_0x368a8e(0x4e4)) === !![])
                return document[_0x368a8e(0x425)](_0x368a8e(0x610))[_0x368a8e(0x379)]['display'] = _0x368a8e(0x508),
                document[_0x368a8e(0x425)](_0x368a8e(0x1e6))[_0x368a8e(0x31e)] = inventory_data,
                document[_0x368a8e(0x425)](_0x368a8e(0x1e6))[_0x368a8e(0x379)][_0x368a8e(0x4bf)] = '',
                await Notification(inventory_data, _0x368a8e(0x2be));
            inventory_time = Date[_0x368a8e(0x27c)](),
            inventory_data[_0x368a8e(0x469)] === 0x0 && (Notification(_0x368a8e(0x4af), _0x368a8e(0x2be)),
            document['getElementById']('inventory_errormessage')[_0x368a8e(0x379)][_0x368a8e(0x4bf)] = '');
        }
    }
    InventoryM(inventory_data, !![]);
}
async function SpinWheel(_0x44a997, _0x115e55, _0x1e115b, _0x2a18ca, _0x327dc7, _0x178c28) {
    const _0x241962 = _0x25819d;
    let _0x5ec3dd = 0x168 / _0x115e55
      , _0x131a1e = 0x168 - (360.5 - _0x44a997 * _0x5ec3dd)
      , _0x4100a1 = document[_0x241962(0x425)](_0x241962(0x18b));
    document[_0x241962(0x425)](_0x241962(0x18b))[_0x241962(0x455)] = _0x4100a1[_0x241962(0x455)];
    let _0x2df75a = document[_0x241962(0x221)](_0x241962(0x515))
      , _0x307cc6 = 0x168 * _0x1e115b;
    for (let _0x11d3f4 = 0x0; _0x11d3f4 < _0x2df75a[_0x241962(0x469)]; ++_0x11d3f4) {
        _0x2df75a[_0x11d3f4][_0x241962(0x379)]['rotate'] = _0x307cc6 + _0x241962(0x526);
    }
    let _0x1dfbb0 = document[_0x241962(0x221)](_0x241962(0x453));
    _0x307cc6 = -0x1 * 0x168 * _0x1e115b;
    for (let _0xffade2 = 0x0; _0xffade2 < _0x1dfbb0['length']; ++_0xffade2) {
        _0x1dfbb0[_0xffade2][_0x241962(0x379)][_0x241962(0x175)] = _0x307cc6 + _0x241962(0x526);
    }
    let _0x2717f0 = document[_0x241962(0x425)](_0x241962(0x3b0))
      , _0x46da79 = document[_0x241962(0x221)](_0x241962(0x352))
      , _0x279080 = _0x131a1e + 0x168 * _0x1e115b;
    for (let _0x34c869 = 0x0; _0x34c869 < _0x46da79[_0x241962(0x469)]; ++_0x34c869) {
        _0x46da79[_0x34c869][_0x241962(0x379)][_0x241962(0x175)] = _0x279080 + _0x241962(0x526);
    }
    document[_0x241962(0x425)](_0x241962(0x3b0))[_0x241962(0x455)] = _0x2717f0['innerHTML'],
    await new Promise(_0x5e58e9 => setTimeout(_0x5e58e9, 0x1770));
    audio_off === ![] && jackpotroll2_audio['play']();
    let _0x4f4625 = _0x327dc7['toFixed'](0x0);
    _0x4f4625 > 0xfa && (_0x4f4625 = 0xfa);
    _0x327dc7 < 0x64 && (_0x4f4625 = 0x64);
    if (_0x178c28 === !![]) {
        if (current_location === _0x241962(0x4bb)) {
            let _0x274fcb = new ConfettiManager();
            defaultConfettiConfig = {
                'confettiesNumber': _0x4f4625,
                'confettiRadius': 0x6,
                'confettiColors': [_0x2a18ca],
                'emojies': [],
                'svgIcon': null
            },
            _0x274fcb[_0x241962(0x5cf)]();
        }
    }
}
async function SpinWheel2(_0x5b53a, _0x267c40, _0x11cb9b, _0x80cead, _0x91d64a, _0x90b3ce) {
    const _0x3758d3 = _0x25819d;
    let _0x89f001 = 0x168 / _0x267c40
      , _0x5d2f2b = 0x168 - (360.5 - _0x5b53a * _0x89f001)
      , _0x531453 = document[_0x3758d3(0x425)](_0x3758d3(0x43d));
    document[_0x3758d3(0x425)](_0x3758d3(0x43d))['innerHTML'] = _0x531453[_0x3758d3(0x455)];
    let _0x5c6bdf = document[_0x3758d3(0x221)](_0x3758d3(0x345))
      , _0x3b0fd6 = 0x168 * _0x11cb9b;
    for (let _0x536b3e = 0x0; _0x536b3e < _0x5c6bdf[_0x3758d3(0x469)]; ++_0x536b3e) {
        _0x5c6bdf[_0x536b3e]['style'][_0x3758d3(0x175)] = _0x3b0fd6 + _0x3758d3(0x526);
    }
    let _0x288c5c = document[_0x3758d3(0x221)]('JackpotRing_spinner01');
    _0x3b0fd6 = -0x1 * 0x168 * _0x11cb9b;
    for (let _0xfd44b2 = 0x0; _0xfd44b2 < _0x288c5c[_0x3758d3(0x469)]; ++_0xfd44b2) {
        _0x288c5c[_0xfd44b2]['style'][_0x3758d3(0x175)] = _0x3b0fd6 + 'deg';
    }
    let _0x4e5d9e = document[_0x3758d3(0x425)]('jackpot_spinner2')
      , _0x29d308 = document[_0x3758d3(0x221)](_0x3758d3(0x5dc))
      , _0x36b5d7 = _0x5d2f2b + 0x168 * _0x11cb9b;
    for (let _0x1f63e8 = 0x0; _0x1f63e8 < _0x29d308[_0x3758d3(0x469)]; ++_0x1f63e8) {
        _0x29d308[_0x1f63e8][_0x3758d3(0x379)][_0x3758d3(0x175)] = _0x36b5d7 + _0x3758d3(0x526);
    }
    document['getElementById'](_0x3758d3(0x3c4))[_0x3758d3(0x455)] = _0x4e5d9e[_0x3758d3(0x455)],
    await new Promise(_0x435952 => setTimeout(_0x435952, 0x1770));
    if (audio_off === ![]) {}
    let _0x432dd8 = _0x91d64a[_0x3758d3(0x3ac)](0x0);
    _0x432dd8 > 0xfa && (_0x432dd8 = 0xfa);
    _0x91d64a < 0x64 && (_0x432dd8 = 0x64);
    if (_0x90b3ce === !![]) {
        const _0x483b59 = new ConfettiManager();
        defaultConfettiConfig = {
            'confettiesNumber': _0x432dd8,
            'confettiRadius': 0x6,
            'confettiColors': [_0x80cead],
            'emojies': [],
            'svgIcon': null
        },
        _0x483b59[_0x3758d3(0x5cf)]();
    }
}
async function ViewJackpot(_0x43ed96) {
    const _0x3924e7 = _0x25819d;
    if (_0x43ed96 === undefined) {
        let _0x3c53a0 = await fetch(_0x3924e7(0x2ce));
        _0x43ed96 = await _0x3c53a0[_0x3924e7(0x2ee)](),
        jackpot_inprogress = _0x43ed96[_0x3924e7(0x206)][_0x3924e7(0x374)],
        ViewCount('jackpot', _0x43ed96[_0x3924e7(0x206)][_0x3924e7(0x374)]);
    } else
        _0x43ed96 = {
            'data': _0x43ed96
        },
        _0x43ed96['data'][_0x3924e7(0x423)] < 0x2 && (_0x43ed96[_0x3924e7(0x206)][_0x3924e7(0x22d)][_0x3924e7(0x469)] > 0x0 && (audio_off === ![] && jackpotjoin_audio[_0x3924e7(0x1a0)]()));
    jackpot_countdown === ![] && (_0x43ed96['data'][_0x3924e7(0x423)] === 0x1 && (jackpot_countdown = !![],
    jackpot_skip = ![],
    R(_0x43ed96['data'][_0x3924e7(0x56f)])));
    if (_0x43ed96[_0x3924e7(0x206)][_0x3924e7(0x374)] !== jackpot_inprogress)
        return null;
    _0x43ed96[_0x3924e7(0x206)][_0x3924e7(0x423)] === 0x0 && (document[_0x3924e7(0x425)](_0x3924e7(0x5a0))[_0x3924e7(0x31e)] = _0x3924e7(0x61a),
    document[_0x3924e7(0x425)](_0x3924e7(0x215))[_0x3924e7(0x379)][_0x3924e7(0x622)] = _0x3924e7(0x4cf));
    document[_0x3924e7(0x425)]('jackpot_stats')[_0x3924e7(0x455)] = _0x3924e7(0x3e1) + '$' + (_0x43ed96[_0x3924e7(0x206)][_0x3924e7(0x232)] / 0x64)['toFixed'](0x2) + _0x3924e7(0x45d);
    current_location === _0x3924e7(0x4bb) && (document[_0x3924e7(0x555)] = '$' + (_0x43ed96[_0x3924e7(0x206)][_0x3924e7(0x232)] / 0x64)['toFixed'](0x2) + '\x20-\x20Jackpot\x20-\x20RaidBet.com');
    jackpot_total = '$' + (_0x43ed96[_0x3924e7(0x206)][_0x3924e7(0x232)] / 0x64)[_0x3924e7(0x3ac)](0x2),
    document[_0x3924e7(0x555)] = jackpot_total + _0x3924e7(0x281),
    document['getElementById']('jackpot_total')[_0x3924e7(0x31e)] = '$' + (_0x43ed96['data'][_0x3924e7(0x232)] / 0x64)[_0x3924e7(0x3ac)](0x2),
    document[_0x3924e7(0x425)](_0x3924e7(0x422))[_0x3924e7(0x455)] = _0x3924e7(0x3c2) + _0x43ed96[_0x3924e7(0x206)][_0x3924e7(0x374)] + _0x3924e7(0x385),
    document[_0x3924e7(0x425)](_0x3924e7(0x3a6))[_0x3924e7(0x455)] = 'Hash:\x20<a\x20style=\x22color:\x20#5471b9\x22>' + _0x43ed96[_0x3924e7(0x206)][_0x3924e7(0x53d)] + _0x3924e7(0x45d);
    let _0x26fca9 = ''
      , _0x2ef8f4 = 0x0;
    _0x43ed96[_0x3924e7(0x206)][_0x3924e7(0x22d)] = _0x43ed96[_0x3924e7(0x206)]['items'][_0x3924e7(0x45e)]();
    let _0x5918c8 = {}
      , _0x2f58a8 = 0x0
      , _0x47917e = ''
      , _0x53c7a8 = 0x61
      , _0x5d6f4d = 0x0
      , _0x3e752c = 0x0
      , _0x23d00d = ''
      , _0x14c5a4 = window[_0x3924e7(0x331)]['width']
      , _0x1c13d3 = 0x28
      , _0x50752c = 0x15e
      , _0xd4e02c = 0xc4;
    _0x14c5a4 < 0x258 && (_0x1c13d3 = 0x1e,
    _0x50752c = 0xfa,
    _0xd4e02c = 0x8c);
    if (_0x43ed96[_0x3924e7(0x206)][_0x3924e7(0x22d)][_0x3924e7(0x469)] === 0x0)
        _0x47917e = _0x47917e + '<svg\x20style=\x22height:\x20' + _0x50752c + _0x3924e7(0x2c5) + _0x50752c + _0x3924e7(0x51e) + _0x50752c / 0x2 + _0x3924e7(0x4f4) + 0x9 + _0x3924e7(0x510);
    else {
        let _0x4a2ff1 = 304.844 / _0x43ed96[_0x3924e7(0x206)][_0x3924e7(0x505)][_0x3924e7(0x2b1)]
          , _0x661827 = 0x0;
        for (let _0x3c3c73 = 0x0; _0x3c3c73 < _0x43ed96[_0x3924e7(0x206)]['roll'][_0x3924e7(0x206)]['length']; ++_0x3c3c73) {
            let _0x57838c = _0x43ed96[_0x3924e7(0x206)][_0x3924e7(0x505)][_0x3924e7(0x206)][_0x3c3c73]['tick_spacing'] / _0x43ed96[_0x3924e7(0x206)][_0x3924e7(0x505)]['total_ticks']
              , _0x58dd63 = _0x3e752c + _0x57838c / 0x2;
            if (_0x57838c > 0.04) {
                let _0x187f77 = _0x58dd63
                  , _0x1fd030 = 'tr';
                _0x187f77 > 0.25 && (_0x187f77 = _0x187f77 - 0.25,
                _0x1fd030 = 'br');
                _0x187f77 > 0.25 && (_0x187f77 = _0x187f77 - 0.25,
                _0x1fd030 = 'bl');
                _0x187f77 > 0.25 && (_0x187f77 = _0x187f77 - 0.25,
                _0x1fd030 = 'tl');
                let _0xae166a = 0x0
                  , _0x341a19 = 0x0;
                _0x1fd030 === 'tr' && (_0xae166a = _0xd4e02c * Math['sin'](_0x187f77 * 0x2 * Math['PI']),
                _0x341a19 = _0xd4e02c * Math['sin']((0.25 - _0x187f77) * 0x2 * Math['PI']),
                _0xae166a = 0x82 + _0xae166a,
                _0x341a19 = 0x37 - _0x341a19),
                _0x1fd030 === 'br' && (_0x341a19 = _0xd4e02c * Math[_0x3924e7(0x609)](_0x187f77 * 0x2 * Math['PI']),
                _0xae166a = _0xd4e02c * Math[_0x3924e7(0x609)]((0.25 - _0x187f77) * 0x2 * Math['PI']),
                _0xae166a = 0x82 + _0xae166a,
                _0x341a19 = 0x37 + _0x341a19),
                _0x1fd030 === 'bl' && (_0xae166a = _0xd4e02c * Math[_0x3924e7(0x609)](_0x187f77 * 0x2 * Math['PI']),
                _0x341a19 = _0xd4e02c * Math[_0x3924e7(0x609)]((0.25 - _0x187f77) * 0x2 * Math['PI']),
                _0xae166a = 0x82 - _0xae166a,
                _0x341a19 = 0x37 + _0x341a19),
                _0x1fd030 === 'tl' && (_0x341a19 = _0xd4e02c * Math['sin'](_0x187f77 * 0x2 * Math['PI']),
                _0xae166a = _0xd4e02c * Math[_0x3924e7(0x609)]((0.25 - _0x187f77) * 0x2 * Math['PI']),
                _0xae166a = 0x82 - _0xae166a,
                _0x341a19 = 0x37 - _0x341a19),
                _0x23d00d = _0x23d00d + _0x3924e7(0x5ad) + _0x43ed96['data']['roll'][_0x3924e7(0x206)][_0x3c3c73]['username'] + '\x20|\x20$' + (_0x43ed96[_0x3924e7(0x206)][_0x3924e7(0x505)][_0x3924e7(0x206)][_0x3c3c73][_0x3924e7(0x232)] / 0x64)['toFixed'](0x2) + _0x3924e7(0x188) + (_0x57838c * 0x64)[_0x3924e7(0x3ac)](0x2) + _0x3924e7(0x4c0) + _0x341a19 + _0x3924e7(0x605) + _0xae166a + _0x3924e7(0x1e5) + _0x1c13d3 + _0x3924e7(0x376) + _0x1c13d3 + 'px\x22\x20src=\x22https://avatars.steamstatic.com/' + _0x43ed96[_0x3924e7(0x206)][_0x3924e7(0x505)][_0x3924e7(0x206)][_0x3c3c73]['avatar'] + _0x3924e7(0x522);
            }
            _0x3e752c = _0x3e752c + _0x57838c;
            let _0x1678cd = _0x43ed96['data']['roll'][_0x3924e7(0x206)][_0x3c3c73][_0x3924e7(0x56a)] * _0x4a2ff1
              , _0x8f286b = _0x661827 * _0x4a2ff1;
            _0x661827 = _0x661827 + _0x43ed96[_0x3924e7(0x206)]['roll'][_0x3924e7(0x206)][_0x3c3c73]['tick_spacing'],
            _0x47917e = _0x47917e + _0x3924e7(0x54e) + _0x50752c + _0x3924e7(0x2c5) + _0x50752c + _0x3924e7(0x51e) + _0x50752c / 0x2 + _0x3924e7(0x3a4) + _0x43ed96[_0x3924e7(0x206)][_0x3924e7(0x505)][_0x3924e7(0x206)][_0x3c3c73][_0x3924e7(0x514)] + '\x22\x20stroke-width=\x2230\x22\x20fill=\x22rgba(31,31,31,\x201)\x22\x20style=\x22stroke-dasharray:\x20' + _0x1678cd + _0x3924e7(0x56e) + _0x8f286b + '\x22></path></svg>\x0a';
        }
    }
    for (let _0x277ee4 = 0x0; _0x277ee4 < _0x43ed96[_0x3924e7(0x206)][_0x3924e7(0x22d)]['length']; ++_0x277ee4) {
        _0x43ed96[_0x3924e7(0x206)][_0x3924e7(0x505)]['winning_color'] === _0x43ed96['data'][_0x3924e7(0x22d)][_0x277ee4][_0x3924e7(0x514)] && (_0x5918c8 = _0x43ed96[_0x3924e7(0x206)][_0x3924e7(0x22d)][_0x277ee4]['owner'],
        _0x2f58a8 = _0x2f58a8 + _0x43ed96[_0x3924e7(0x206)][_0x3924e7(0x22d)][_0x277ee4][_0x3924e7(0x232)]);
        let _0x2f9de2 = '';
        for (let _0x588771 = 0x0; _0x588771 < _0x43ed96[_0x3924e7(0x206)][_0x3924e7(0x22d)][_0x277ee4][_0x3924e7(0x22d)][_0x3924e7(0x469)]; ++_0x588771) {
            _0x2ef8f4 = _0x2ef8f4 + 0x1,
            _0x2f9de2 = _0x2f9de2 + '<div\x20style=\x22padding:\x202px\x22\x20data-bs-custom-class=\x22custom-tooltip\x22\x20data-bs-toggle=\x22tooltip\x22\x20data-bs-html=\x22true\x22\x20title=\x22<b>' + _0x43ed96[_0x3924e7(0x206)][_0x3924e7(0x22d)][_0x277ee4][_0x3924e7(0x22d)][_0x588771][_0x3924e7(0x290)] + _0x3924e7(0x4cb) + (_0x43ed96[_0x3924e7(0x206)][_0x3924e7(0x22d)][_0x277ee4][_0x3924e7(0x22d)][_0x588771][_0x3924e7(0x17f)] / 0x64)[_0x3924e7(0x3ac)](0x2) + _0x3924e7(0x1c4) + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20style=\x22position:\x20relative;\x20background-color:\x20rgba(84,\x20113,\x20185,\x200.5);\x20border:\x202px\x20solid\x20#333333;\x20float:\x20left;;height:\x20100px;width:\x2075px\x22>\x0a' + _0x3924e7(0x23e) + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<img\x20style=\x22height:\x2065px\x22\x20loading=\x22lazy\x22\x20src=\x22https://community.cloudflare.steamstatic.com/economy/image/class/252490/' + _0x43ed96[_0x3924e7(0x206)][_0x3924e7(0x22d)][_0x277ee4][_0x3924e7(0x22d)][_0x588771][_0x3924e7(0x374)] + _0x3924e7(0x2bc) + _0x3924e7(0x234) + _0x3924e7(0x2b8) + _0x3924e7(0x3b6) + (_0x43ed96[_0x3924e7(0x206)][_0x3924e7(0x22d)][_0x277ee4][_0x3924e7(0x22d)][_0x588771][_0x3924e7(0x17f)] / 0x64)[_0x3924e7(0x3ac)](0x2) + '' + _0x3924e7(0x234) + _0x3924e7(0x1fe) + _0x3924e7(0x4a5);
        }
        _0x26fca9 = _0x26fca9 + _0x3924e7(0x276) + _0x3924e7(0x579) + _0x3924e7(0x285) + _0x3924e7(0x3ec) + _0x43ed96[_0x3924e7(0x206)][_0x3924e7(0x22d)][_0x277ee4][_0x3924e7(0x4fc)][_0x3924e7(0x4fc)] + '\x22><svg\x20style=\x22max-height:\x2055px;\x20min-height:\x2055px;\x20max-width:\x2055px;\x20min-width:\x2055px;\x20height:\x2010vw;\x20width:\x2010vw;\x20position:\x20absolute\x22\x20viewBox=\x220\x200\x20100\x20100\x22><path\x20d=\x22M\x2050,50\x20m\x200,-48.5\x20a\x2048.5,48.5\x200\x201\x201\x200,97\x20a\x2048.5,48.5\x200\x201\x201\x200,-97\x22\x20stroke=\x22' + _0x43ed96[_0x3924e7(0x206)][_0x3924e7(0x22d)][_0x277ee4]['color'] + _0x3924e7(0x3de) + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<img\x20style=\x22max-height:\x2055px;\x20min-height:\x2055px;\x20height:\x2010vw;\x20border-radius:\x2050%\x22\x20src=\x22https://avatars.steamstatic.com/' + _0x43ed96['data'][_0x3924e7(0x22d)][_0x277ee4][_0x3924e7(0x4fc)]['avatar'] + '_full.jpg\x22>' + _0x3924e7(0x4bd) + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20style=\x22margin-top:\x2018px;\x20margin-left:\x201px;\x20font-size:\x2017px\x22>\x0a' + _0x3924e7(0x1f6) + _0x43ed96[_0x3924e7(0x206)][_0x3924e7(0x22d)][_0x277ee4][_0x3924e7(0x4fc)][_0x3924e7(0x4fc)] + '\x22>' + _0x43ed96['data'][_0x3924e7(0x22d)][_0x277ee4][_0x3924e7(0x4fc)]['username'] + _0x3924e7(0x250) + (_0x43ed96['data'][_0x3924e7(0x22d)][_0x277ee4][_0x3924e7(0x232)] / 0x64)['toFixed'](0x2) + _0x3924e7(0x580) + (0x64 * _0x43ed96[_0x3924e7(0x206)][_0x3924e7(0x22d)][_0x277ee4]['total'] / _0x43ed96[_0x3924e7(0x206)]['total'])['toFixed'](0x2) + _0x3924e7(0x3fe) + _0x3924e7(0x4bd) + _0x3924e7(0x3c8) + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20style=\x22display:\x20flex;flex-direction:\x20row;flex-wrap:\x20wrap;justify-content:\x20center;align-items:\x20center;\x20padding-bottom:\x2015px\x22>\x0a' + _0x2f9de2 + '\x0a' + _0x3924e7(0x3c8) + _0x3924e7(0x3aa),
        _0x53c7a8 = _0x53c7a8 - 0x1;
    }
    document[_0x3924e7(0x425)](_0x3924e7(0x38d))['innerHTML'] = '<div\x20style=\x22width:\x20290px;\x20height:\x20140px;\x20z-index:\x20100\x22\x20class=\x22JackpotRing_spinner3\x22>' + _0x23d00d + _0x3924e7(0x450),
    document[_0x3924e7(0x425)](_0x3924e7(0x18b))[_0x3924e7(0x455)] = _0x47917e,
    document[_0x3924e7(0x425)](_0x3924e7(0x2a9))[_0x3924e7(0x31e)] = _0x2ef8f4 + '/200',
    document[_0x3924e7(0x425)](_0x3924e7(0x599))[_0x3924e7(0x455)] = _0x26fca9,
    document[_0x3924e7(0x425)](_0x3924e7(0x2e6))[_0x3924e7(0x455)] = '',
    document['getElementById']('jackpot_time')[_0x3924e7(0x455)] = '',
    document[_0x3924e7(0x425)](_0x3924e7(0x597))[_0x3924e7(0x455)] = '',
    document[_0x3924e7(0x425)](_0x3924e7(0x24a))['style'][_0x3924e7(0x4bf)] = _0x3924e7(0x508),
    document[_0x3924e7(0x425)]('jackpot_verify')[_0x3924e7(0x455)] = '',
    document['getElementById'](_0x3924e7(0x29e))[_0x3924e7(0x379)][_0x3924e7(0x4bf)] = _0x3924e7(0x508),
    document[_0x3924e7(0x425)](_0x3924e7(0x319))[_0x3924e7(0x31e)] = '',
    document[_0x3924e7(0x425)]('jackpot_winner')[_0x3924e7(0x379)][_0x3924e7(0x4bf)] = _0x3924e7(0x508),
    document[_0x3924e7(0x425)](_0x3924e7(0x519))[_0x3924e7(0x379)][_0x3924e7(0x175)] = _0x3924e7(0x43b),
    document[_0x3924e7(0x425)](_0x3924e7(0x49f))[_0x3924e7(0x31e)] = _0x3924e7(0x4c9) + _0x43ed96[_0x3924e7(0x206)]['id_'],
    document[_0x3924e7(0x425)](_0x3924e7(0x3b3))[_0x3924e7(0x379)][_0x3924e7(0x2c7)] = _0x3924e7(0x531);
    let _0x5b741a = document[_0x3924e7(0x221)]('JackpotRing_spinner2');
    _0x5b741a[_0x3924e7(0x469)] > 0x0 && (_0x5b741a[0x0][_0x3924e7(0x381)]['add'](_0x3924e7(0x498)),
    _0x5b741a[0x0][_0x3924e7(0x381)]['remove']('JackpotRing_spinner2'));
    EnableToolTips(_0x3924e7(0x599)),
    EnableToolTips(_0x3924e7(0x38d));
    if (_0x43ed96[_0x3924e7(0x206)][_0x3924e7(0x423)] === 0x3) {
        jackpot_trade_lock = !![];
        let _0x35ea03 = !![];
        while (_0x35ea03 === !![]) {
            if (jackpot_skip === !![]) {
                jackpot_countdown = ![],
                document[_0x3924e7(0x425)](_0x3924e7(0x203))[_0x3924e7(0x455)] = _0x3924e7(0x2d1) + await TimeDiff(_0x43ed96['data'][_0x3924e7(0x35a)]) + _0x3924e7(0x45d),
                document[_0x3924e7(0x425)](_0x3924e7(0x597))['innerHTML'] = _0x3924e7(0x573) + _0x43ed96[_0x3924e7(0x206)][_0x3924e7(0x3b9)] + '-' + _0x43ed96[_0x3924e7(0x206)][_0x3924e7(0x44f)] + _0x3924e7(0x45d),
                document['getElementById']('jackpot_verify')[_0x3924e7(0x379)][_0x3924e7(0x4bf)] = '',
                document[_0x3924e7(0x425)](_0x3924e7(0x24a))[_0x3924e7(0x455)] = 'Verify\x20this\x20<a\x20onclick=\x22ProvablyFairGameO(' + _0x43ed96[_0x3924e7(0x206)]['id_'] + _0x3924e7(0x1ab);
                audio_off === ![] && jackpotroll_audio[_0x3924e7(0x1a0)]();
                let _0xc22401 = document[_0x3924e7(0x221)](_0x3924e7(0x3ad));
                for (let _0x3421c1 = 0x0; _0x3421c1 < _0xc22401['length']; ++_0x3421c1) {
                    _0xc22401[_0x3421c1][_0x3924e7(0x381)]['add'](_0x3924e7(0x515));
                }
                let _0x63bfc1 = document['getElementsByClassName']('JackpotRing_spinner001');
                for (let _0x3ea7f2 = 0x0; _0x3ea7f2 < _0x63bfc1[_0x3924e7(0x469)]; ++_0x3ea7f2) {
                    _0x63bfc1[_0x3ea7f2][_0x3924e7(0x381)][_0x3924e7(0x1c5)](_0x3924e7(0x453));
                }
                let _0x269b71 = document[_0x3924e7(0x221)](_0x3924e7(0x498))[0x0];
                _0x269b71[_0x3924e7(0x381)][_0x3924e7(0x1c5)](_0x3924e7(0x352)),
                _0x269b71[_0x3924e7(0x381)][_0x3924e7(0x236)](_0x3924e7(0x498)),
                SpinWheel(_0x43ed96['data']['roll'][_0x3924e7(0x30e)], _0x43ed96[_0x3924e7(0x206)][_0x3924e7(0x505)][_0x3924e7(0x2b1)], _0x43ed96[_0x3924e7(0x206)]['roll']['offset'], _0x43ed96[_0x3924e7(0x206)][_0x3924e7(0x505)][_0x3924e7(0x389)], _0x43ed96[_0x3924e7(0x206)]['total'], !![]),
                await new Promise(_0x25e9aa => setTimeout(_0x25e9aa, 0x186a)),
                document[_0x3924e7(0x425)](_0x3924e7(0x319))[_0x3924e7(0x31e)] = 'Ticket:\x20' + _0x43ed96[_0x3924e7(0x206)][_0x3924e7(0x300)],
                document[_0x3924e7(0x425)](_0x3924e7(0x312))['style'][_0x3924e7(0x4bf)] = '',
                document[_0x3924e7(0x425)]('jackpot_winner_message')[_0x3924e7(0x455)] = _0x3924e7(0x368) + _0x43ed96[_0x3924e7(0x206)][_0x3924e7(0x505)][_0x3924e7(0x389)] + _0x3924e7(0x227) + _0x43ed96['data'][_0x3924e7(0x2f5)] + '\x22><img\x20style=\x22height:\x2050px;\x20width:\x2050px\x22\x20src=\x22https://avatars.steamstatic.com/' + _0x43ed96[_0x3924e7(0x206)][_0x3924e7(0x505)]['winner_avatar'] + _0x3924e7(0x592) + _0x43ed96['data'][_0x3924e7(0x505)][_0x3924e7(0x2f5)] + '\x22>' + _0x43ed96[_0x3924e7(0x206)][_0x3924e7(0x505)][_0x3924e7(0x615)] + _0x3924e7(0x471) + (_0x43ed96['data'][_0x3924e7(0x232)] / 0x64)[_0x3924e7(0x3ac)](0x2) + _0x3924e7(0x5e7) + (0x64 * _0x43ed96[_0x3924e7(0x206)]['roll'][_0x3924e7(0x404)] / _0x43ed96[_0x3924e7(0x206)]['total'])[_0x3924e7(0x3ac)](0x2) + '%</a>\x20chance</div></div>',
                await new Promise(_0x1a3b5c => setTimeout(_0x1a3b5c, 0x1770)),
                jackpot_trade_lock = ![],
                ViewJackpot(),
                JackpotRecent(),
                StatsI(),
                _0x35ea03 = ![];
            }
            await new Promise(_0x5790de => setTimeout(_0x5790de, 0x64));
        }
    }
}
async function JackpotPopup(_0x11e4a1, _0x2f0e3c) {
    const _0x40cb71 = _0x25819d;
    jackpot_popup_id = _0x11e4a1;
    let _0x133ce2 = document[_0x40cb71(0x221)](_0x40cb71(0x5dc));
    _0x133ce2[_0x40cb71(0x469)] > 0x0 && (_0x133ce2[0x0][_0x40cb71(0x381)][_0x40cb71(0x1c5)](_0x40cb71(0x470)),
    _0x133ce2[0x0][_0x40cb71(0x381)][_0x40cb71(0x236)](_0x40cb71(0x5dc)));
    if (_0x2f0e3c !== ![]) {
        CloseAllModals();
        let _0x1277fd = new bootstrap[(_0x40cb71(0x488))](document[_0x40cb71(0x425)]('JackpotGame'),{});
        _0x1277fd[_0x40cb71(0x1ff)]();
    }
    document[_0x40cb71(0x425)]('jackpot_game')[_0x40cb71(0x379)]['display'] = _0x40cb71(0x508),
    document[_0x40cb71(0x425)](_0x40cb71(0x303))[_0x40cb71(0x379)][_0x40cb71(0x4bf)] = '',
    document['getElementById']('JackpotGameTitle')['innerText'] = _0x40cb71(0x431) + _0x11e4a1,
    ViewCount(_0x40cb71(0x4bb), _0x11e4a1);
    let _0x4e1a98 = await fetch(_0x40cb71(0x313), {
        'headers': {
            'Accept': _0x40cb71(0x55e),
            'Content-Type': _0x40cb71(0x55e)
        },
        'method': 'POST',
        'body': JSON['stringify']({
            'id_': Number(_0x11e4a1)
        })
    })
      , _0x2565b5 = await _0x4e1a98[_0x40cb71(0x2ee)]();
    _0x2565b5['data']['status'] < 0x3 && (document[_0x40cb71(0x425)](_0x40cb71(0x5d9))['innerHTML'] = _0x40cb71(0x382) + _0x40cb71(0x5cc) + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x200\x0a' + _0x40cb71(0x3c8) + _0x40cb71(0x358) + _0x40cb71(0x2f0) + _0x40cb71(0x3c8) + _0x40cb71(0x3aa),
    document[_0x40cb71(0x425)]('jackpot_count')[_0x40cb71(0x31e)] = _0x2565b5['data'][_0x40cb71(0x388)]);
    document['getElementById'](_0x40cb71(0x303))[_0x40cb71(0x379)][_0x40cb71(0x4bf)] = _0x40cb71(0x508);
    if (_0x2565b5['data'] === _0x40cb71(0x598))
        return document['getElementById'](_0x40cb71(0x485))[_0x40cb71(0x379)][_0x40cb71(0x4bf)] = '',
        null;
    else
        document[_0x40cb71(0x425)](_0x40cb71(0x485))[_0x40cb71(0x379)][_0x40cb71(0x4bf)] = _0x40cb71(0x508);
    jackpot_token = new Date(),
    jackpot_in_view = _0x2565b5[_0x40cb71(0x206)][_0x40cb71(0x374)],
    JackpotViewD(),
    document[_0x40cb71(0x425)]('jackpot_timer2')['innerText'] = '0',
    document['getElementById'](_0x40cb71(0x5b2))[_0x40cb71(0x31e)] = '$' + (_0x2565b5['data']['total'] / 0x64)[_0x40cb71(0x3ac)](0x2),
    document[_0x40cb71(0x425)](_0x40cb71(0x326))[_0x40cb71(0x455)] = _0x40cb71(0x3c2) + _0x2565b5[_0x40cb71(0x206)][_0x40cb71(0x374)] + _0x40cb71(0x385),
    document['getElementById']('jackpot_hash2')[_0x40cb71(0x455)] = 'Hash:\x20<a\x20style=\x22color:\x20#5471b9\x22>' + _0x2565b5['data'][_0x40cb71(0x53d)] + '</a>';
    let _0x2a5467 = ''
      , _0x239a19 = 0x0;
    _0x2565b5[_0x40cb71(0x206)]['items'] = _0x2565b5[_0x40cb71(0x206)][_0x40cb71(0x22d)]['reverse']();
    let _0x55941b = {}
      , _0x4b841a = 0x0
      , _0x5e5df5 = ''
      , _0x2aa5be = 0x61
      , _0x4f76b5 = 0x0
      , _0x2eecfa = 0x0
      , _0x28af95 = ''
      , _0x336857 = window['screen'][_0x40cb71(0x2c7)]
      , _0x5efe2f = 0x28
      , _0x31b60c = 0x15e
      , _0x20c654 = 0xc4;
    _0x336857 < 0x258 && (_0x5efe2f = 0x1e,
    _0x31b60c = 0xfa,
    _0x20c654 = 0x8c);
    if (_0x2565b5[_0x40cb71(0x206)][_0x40cb71(0x22d)]['length'] === 0x0)
        _0x5e5df5 = _0x5e5df5 + _0x40cb71(0x535) + _0x31b60c + 'px;\x20width:\x20' + _0x31b60c + _0x40cb71(0x51e) + _0x31b60c / 0x2 + _0x40cb71(0x4f4) + 0x9 + ';\x20position:absolute;\x20overflow:\x20visible\x22\x20viewBox=\x220\x200\x20100\x20100\x22><path\x20\x20d=\x22M\x2050,50\x20m\x200,-48.5\x20a\x2048.5,48.5\x200\x201\x201\x200,97\x20a\x2048.5,48.5\x200\x201\x201\x200,-97\x22\x20stroke=\x22rgba(84,\x20113,\x20185,\x201)\x22\x20stroke-width=\x2230\x22\x20fill=\x22rgba(31,31,31,\x201)\x22\x20style=\x22stroke-dasharray:\x20304.844,\x20304.844;\x20stroke-dashoffset:\x200\x22></path></svg>\x0a';
    else {
        let _0x2d283b = 304.844 / _0x2565b5[_0x40cb71(0x206)][_0x40cb71(0x505)][_0x40cb71(0x2b1)]
          , _0x3af1da = 0x0;
        for (let _0x584e31 = 0x0; _0x584e31 < _0x2565b5[_0x40cb71(0x206)][_0x40cb71(0x505)]['data'][_0x40cb71(0x469)]; ++_0x584e31) {
            let _0x2bda91 = _0x2565b5[_0x40cb71(0x206)]['roll'][_0x40cb71(0x206)][_0x584e31][_0x40cb71(0x56a)] / _0x2565b5['data'][_0x40cb71(0x505)][_0x40cb71(0x2b1)]
              , _0x5085ee = _0x2eecfa + _0x2bda91 / 0x2;
            if (_0x2bda91 > 0.04) {
                let _0x49d725 = _0x5085ee
                  , _0x340874 = 'tr';
                _0x49d725 > 0.25 && (_0x49d725 = _0x49d725 - 0.25,
                _0x340874 = 'br');
                _0x49d725 > 0.25 && (_0x49d725 = _0x49d725 - 0.25,
                _0x340874 = 'bl');
                _0x49d725 > 0.25 && (_0x49d725 = _0x49d725 - 0.25,
                _0x340874 = 'tl');
                let _0x4fa369 = 0x0
                  , _0x291f51 = 0x0;
                _0x340874 === 'tr' && (_0x4fa369 = _0x20c654 * Math[_0x40cb71(0x609)](_0x49d725 * 0x2 * Math['PI']),
                _0x291f51 = _0x20c654 * Math['sin']((0.25 - _0x49d725) * 0x2 * Math['PI']),
                _0x4fa369 = 0x82 + _0x4fa369,
                _0x291f51 = 0x37 - _0x291f51),
                _0x340874 === 'br' && (_0x291f51 = _0x20c654 * Math[_0x40cb71(0x609)](_0x49d725 * 0x2 * Math['PI']),
                _0x4fa369 = _0x20c654 * Math[_0x40cb71(0x609)]((0.25 - _0x49d725) * 0x2 * Math['PI']),
                _0x4fa369 = 0x82 + _0x4fa369,
                _0x291f51 = 0x37 + _0x291f51),
                _0x340874 === 'bl' && (_0x4fa369 = _0x20c654 * Math[_0x40cb71(0x609)](_0x49d725 * 0x2 * Math['PI']),
                _0x291f51 = _0x20c654 * Math[_0x40cb71(0x609)]((0.25 - _0x49d725) * 0x2 * Math['PI']),
                _0x4fa369 = 0x82 - _0x4fa369,
                _0x291f51 = 0x37 + _0x291f51),
                _0x340874 === 'tl' && (_0x291f51 = _0x20c654 * Math['sin'](_0x49d725 * 0x2 * Math['PI']),
                _0x4fa369 = _0x20c654 * Math[_0x40cb71(0x609)]((0.25 - _0x49d725) * 0x2 * Math['PI']),
                _0x4fa369 = 0x82 - _0x4fa369,
                _0x291f51 = 0x37 - _0x291f51),
                _0x28af95 = _0x28af95 + _0x40cb71(0x5ad) + _0x2565b5[_0x40cb71(0x206)][_0x40cb71(0x505)]['data'][_0x584e31]['username'] + '\x20|\x20$' + (_0x2565b5[_0x40cb71(0x206)]['roll']['data'][_0x584e31][_0x40cb71(0x232)] / 0x64)[_0x40cb71(0x3ac)](0x2) + _0x40cb71(0x188) + (_0x2bda91 * 0x64)[_0x40cb71(0x3ac)](0x2) + _0x40cb71(0x4c0) + _0x291f51 + _0x40cb71(0x605) + _0x4fa369 + _0x40cb71(0x570) + _0x5efe2f + _0x40cb71(0x376) + _0x5efe2f + _0x40cb71(0x566) + _0x2565b5['data']['roll'][_0x40cb71(0x206)][_0x584e31]['avatar'] + _0x40cb71(0x522);
            }
            _0x2eecfa = _0x2eecfa + _0x2bda91;
            let _0x1a79b5 = _0x2565b5[_0x40cb71(0x206)][_0x40cb71(0x505)][_0x40cb71(0x206)][_0x584e31][_0x40cb71(0x56a)] * _0x2d283b
              , _0xcadaa = _0x3af1da * _0x2d283b;
            _0x3af1da = _0x3af1da + _0x2565b5[_0x40cb71(0x206)][_0x40cb71(0x505)][_0x40cb71(0x206)][_0x584e31][_0x40cb71(0x56a)],
            _0x5e5df5 = _0x5e5df5 + '<svg\x20class=\x22JackpotRing_spinner67\x22\x20style=\x22height:\x20' + _0x31b60c + _0x40cb71(0x2c5) + _0x31b60c + 'px;\x20margin-left:\x20-' + _0x31b60c / 0x2 + _0x40cb71(0x3a4) + _0x2565b5[_0x40cb71(0x206)][_0x40cb71(0x505)][_0x40cb71(0x206)][_0x584e31][_0x40cb71(0x514)] + _0x40cb71(0x2e1) + _0x1a79b5 + _0x40cb71(0x56e) + _0xcadaa + _0x40cb71(0x240);
        }
    }
    for (let _0x341a80 = 0x0; _0x341a80 < _0x2565b5[_0x40cb71(0x206)][_0x40cb71(0x22d)][_0x40cb71(0x469)]; ++_0x341a80) {
        _0x2565b5[_0x40cb71(0x206)][_0x40cb71(0x505)][_0x40cb71(0x474)] === _0x2565b5[_0x40cb71(0x206)][_0x40cb71(0x22d)][_0x341a80][_0x40cb71(0x514)] && (_0x55941b = _0x2565b5[_0x40cb71(0x206)][_0x40cb71(0x22d)][_0x341a80][_0x40cb71(0x4fc)],
        _0x4b841a = _0x4b841a + _0x2565b5[_0x40cb71(0x206)][_0x40cb71(0x22d)][_0x341a80][_0x40cb71(0x232)]);
        let _0x175f4d = '';
        for (let _0x2a9a4e = 0x0; _0x2a9a4e < _0x2565b5['data']['items'][_0x341a80][_0x40cb71(0x22d)][_0x40cb71(0x469)]; ++_0x2a9a4e) {
            _0x239a19 = _0x239a19 + 0x1,
            _0x175f4d = _0x175f4d + _0x40cb71(0x52c) + _0x2565b5[_0x40cb71(0x206)]['items'][_0x341a80]['items'][_0x2a9a4e]['market_hash_name'] + _0x40cb71(0x4cb) + (_0x2565b5[_0x40cb71(0x206)][_0x40cb71(0x22d)][_0x341a80][_0x40cb71(0x22d)][_0x2a9a4e][_0x40cb71(0x17f)] / 0x64)[_0x40cb71(0x3ac)](0x2) + '</b>\x22>\x0a' + _0x40cb71(0x359) + _0x40cb71(0x23e) + _0x40cb71(0x628) + _0x2565b5['data'][_0x40cb71(0x22d)][_0x341a80]['items'][_0x2a9a4e][_0x40cb71(0x374)] + '/65fx65f\x22>\x0a' + _0x40cb71(0x234) + _0x40cb71(0x2b8) + _0x40cb71(0x3b6) + (_0x2565b5['data']['items'][_0x341a80]['items'][_0x2a9a4e][_0x40cb71(0x17f)] / 0x64)[_0x40cb71(0x3ac)](0x2) + '' + _0x40cb71(0x234) + _0x40cb71(0x1fe) + _0x40cb71(0x4a5);
        }
        _0x2a5467 = _0x2a5467 + _0x40cb71(0x276) + _0x40cb71(0x579) + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20style=\x22margin:\x203px\x22>\x0a' + _0x40cb71(0x3ec) + _0x2565b5[_0x40cb71(0x206)][_0x40cb71(0x22d)][_0x341a80][_0x40cb71(0x4fc)][_0x40cb71(0x4fc)] + _0x40cb71(0x27f) + _0x2565b5[_0x40cb71(0x206)][_0x40cb71(0x22d)][_0x341a80][_0x40cb71(0x514)] + _0x40cb71(0x3de) + _0x40cb71(0x397) + _0x2565b5[_0x40cb71(0x206)][_0x40cb71(0x22d)][_0x341a80][_0x40cb71(0x4fc)][_0x40cb71(0x29a)] + _0x40cb71(0x1d8) + _0x40cb71(0x4bd) + _0x40cb71(0x213) + _0x40cb71(0x1f6) + _0x2565b5['data'][_0x40cb71(0x22d)][_0x341a80][_0x40cb71(0x4fc)][_0x40cb71(0x4fc)] + '\x22>' + _0x2565b5['data'][_0x40cb71(0x22d)][_0x341a80][_0x40cb71(0x4fc)][_0x40cb71(0x39a)] + _0x40cb71(0x250) + (_0x2565b5[_0x40cb71(0x206)]['items'][_0x341a80][_0x40cb71(0x232)] / 0x64)[_0x40cb71(0x3ac)](0x2) + _0x40cb71(0x580) + (0x64 * _0x2565b5['data'][_0x40cb71(0x22d)][_0x341a80][_0x40cb71(0x232)] / _0x2565b5['data'][_0x40cb71(0x232)])[_0x40cb71(0x3ac)](0x2) + '%</a>\x0a' + _0x40cb71(0x4bd) + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a' + _0x40cb71(0x229) + _0x175f4d + '\x0a' + _0x40cb71(0x3c8) + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a',
        _0x2aa5be = _0x2aa5be - 0x1;
    }
    document[_0x40cb71(0x425)](_0x40cb71(0x217))['innerHTML'] = _0x40cb71(0x44b) + _0x2565b5[_0x40cb71(0x206)]['id_'] + _0x40cb71(0x4f5),
    document[_0x40cb71(0x425)]('jackpot_wheel_images2')['innerHTML'] = _0x40cb71(0x1d6) + _0x28af95 + _0x40cb71(0x450),
    document[_0x40cb71(0x425)]('jackpot_wheel2')[_0x40cb71(0x455)] = _0x5e5df5,
    document[_0x40cb71(0x425)](_0x40cb71(0x54d))[_0x40cb71(0x31e)] = _0x239a19 + _0x40cb71(0x286),
    document[_0x40cb71(0x425)]('jackpot_items2')[_0x40cb71(0x455)] = _0x2a5467,
    document[_0x40cb71(0x425)]('jackpot_time2')[_0x40cb71(0x455)] = '',
    document['getElementById'](_0x40cb71(0x611))[_0x40cb71(0x455)] = '',
    document['getElementById'](_0x40cb71(0x33b))[_0x40cb71(0x379)][_0x40cb71(0x4bf)] = _0x40cb71(0x508),
    document['getElementById'](_0x40cb71(0x33b))[_0x40cb71(0x455)] = '',
    document[_0x40cb71(0x425)](_0x40cb71(0x2e8))[_0x40cb71(0x31e)] = '',
    document[_0x40cb71(0x425)](_0x40cb71(0x228))[_0x40cb71(0x379)][_0x40cb71(0x4bf)] = _0x40cb71(0x508),
    document['getElementById'](_0x40cb71(0x2ea))[_0x40cb71(0x379)]['rotate'] = _0x40cb71(0x43b),
    document[_0x40cb71(0x425)](_0x40cb71(0x208))[_0x40cb71(0x31e)] = _0x40cb71(0x4c9) + _0x2565b5[_0x40cb71(0x206)]['id_'],
    document[_0x40cb71(0x425)](_0x40cb71(0x34f))['style'][_0x40cb71(0x4bf)] = '',
    EnableToolTips(_0x40cb71(0x3fc)),
    EnableToolTips('jackpot_wheel_images2');
    if (_0x2565b5[_0x40cb71(0x206)][_0x40cb71(0x423)] === 0x3) {
        document[_0x40cb71(0x425)](_0x40cb71(0x5d9))[_0x40cb71(0x455)] = _0x40cb71(0x382) + _0x40cb71(0x5cc) + _0x40cb71(0x4cc) + _0x40cb71(0x3c8) + _0x40cb71(0x358) + _0x40cb71(0x427) + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a' + _0x40cb71(0x3aa),
        document[_0x40cb71(0x425)](_0x40cb71(0x18e))[_0x40cb71(0x31e)] = _0x2565b5['data']['view_count'],
        document[_0x40cb71(0x425)](_0x40cb71(0x2ed))[_0x40cb71(0x455)] = _0x40cb71(0x2d1) + await TimeDiff(_0x2565b5[_0x40cb71(0x206)][_0x40cb71(0x35a)]) + _0x40cb71(0x45d),
        document[_0x40cb71(0x425)](_0x40cb71(0x611))[_0x40cb71(0x455)] = 'Mod:\x20<a\x20style=\x22color:\x20#5471b9\x22>' + _0x2565b5[_0x40cb71(0x206)][_0x40cb71(0x3b9)] + '-' + _0x2565b5[_0x40cb71(0x206)][_0x40cb71(0x44f)] + _0x40cb71(0x45d),
        jackpot_token = new Date();
        let _0x2da682 = jackpot_token;
        await new Promise(_0x3a11e9 => setTimeout(_0x3a11e9, 0x15e));
        audio_off === ![] && jackpotroll_audio[_0x40cb71(0x1a0)]();
        let _0x338567 = document[_0x40cb71(0x221)]('JackpotRing_spinner67');
        for (let _0x57867c = 0x0; _0x57867c < _0x338567[_0x40cb71(0x469)]; ++_0x57867c) {
            _0x338567[_0x57867c][_0x40cb71(0x381)]['add']('JackpotRing_spinner6');
        }
        let _0x1e0420 = document[_0x40cb71(0x221)]('JackpotRing_spinner010');
        for (let _0x30d984 = 0x0; _0x30d984 < _0x1e0420[_0x40cb71(0x469)]; ++_0x30d984) {
            _0x1e0420[_0x30d984][_0x40cb71(0x381)][_0x40cb71(0x1c5)](_0x40cb71(0x577));
        }
        let _0x1a00d9 = document[_0x40cb71(0x221)](_0x40cb71(0x470))[0x0];
        _0x1a00d9[_0x40cb71(0x381)]['add'](_0x40cb71(0x5dc)),
        _0x1a00d9[_0x40cb71(0x381)][_0x40cb71(0x236)](_0x40cb71(0x470)),
        SpinWheel2(_0x2565b5[_0x40cb71(0x206)]['roll'][_0x40cb71(0x30e)], _0x2565b5[_0x40cb71(0x206)]['roll']['total_ticks'], _0x2565b5[_0x40cb71(0x206)]['roll'][_0x40cb71(0x39c)], _0x2565b5[_0x40cb71(0x206)][_0x40cb71(0x505)][_0x40cb71(0x389)], _0x2565b5[_0x40cb71(0x206)][_0x40cb71(0x232)], ![]),
        await new Promise(_0xe2425e => setTimeout(_0xe2425e, 0x186a)),
        _0x2da682 === jackpot_token && (document[_0x40cb71(0x425)](_0x40cb71(0x2e8))[_0x40cb71(0x31e)] = 'Ticket:\x20' + _0x2565b5[_0x40cb71(0x206)]['ticket'],
        document[_0x40cb71(0x425)](_0x40cb71(0x228))['style'][_0x40cb71(0x4bf)] = '',
        document['getElementById'](_0x40cb71(0x1b8))[_0x40cb71(0x455)] = _0x40cb71(0x368) + _0x2565b5[_0x40cb71(0x206)][_0x40cb71(0x505)][_0x40cb71(0x389)] + _0x40cb71(0x227) + _0x2565b5[_0x40cb71(0x206)]['roll'][_0x40cb71(0x2f5)] + _0x40cb71(0x3eb) + _0x2565b5['data'][_0x40cb71(0x505)][_0x40cb71(0x184)] + '_full.jpg\x22></a></div><div\x20style=\x22margin-top:\x2012px;\x20margin-left:\x205px\x22><a\x20style=\x22color:\x20white\x22\x20target=\x22_blank\x22\x20href=\x22https://steamcommunity.com/profiles/' + _0x2565b5[_0x40cb71(0x206)][_0x40cb71(0x505)][_0x40cb71(0x2f5)] + '\x22>' + _0x2565b5[_0x40cb71(0x206)][_0x40cb71(0x505)]['winner_username'] + _0x40cb71(0x471) + (_0x2565b5[_0x40cb71(0x206)][_0x40cb71(0x232)] / 0x64)[_0x40cb71(0x3ac)](0x2) + _0x40cb71(0x5e7) + (0x64 * _0x2565b5[_0x40cb71(0x206)]['roll'][_0x40cb71(0x404)] / _0x2565b5[_0x40cb71(0x206)][_0x40cb71(0x232)])['toFixed'](0x2) + _0x40cb71(0x224),
        document[_0x40cb71(0x425)](_0x40cb71(0x33b))[_0x40cb71(0x379)][_0x40cb71(0x4bf)] = '',
        document[_0x40cb71(0x425)](_0x40cb71(0x33b))['innerHTML'] = _0x40cb71(0x2d8) + _0x2565b5[_0x40cb71(0x206)][_0x40cb71(0x374)] + ',\x20\x27Jackpot\x27)\x22\x20style=\x22color:\x20#5471b9;\x20cursor:\x20pointer\x22>here</a>');
    }
}
async function JackpotReplay() {
    const _0x2583b0 = _0x25819d;
    let _0x56cb90 = document[_0x2583b0(0x425)](_0x2583b0(0x4ee))[_0x2583b0(0x455)];
    document[_0x2583b0(0x425)](_0x2583b0(0x4ee))['innerHTML'] = _0x56cb90;
}
async function JackpotRecent() {
    const _0x11da7e = _0x25819d;
    let _0x9cbc74 = await fetch(_0x11da7e(0x489))
      , _0x495582 = await _0x9cbc74[_0x11da7e(0x2ee)]()
      , _0x2ccc3b = '';
    for (let _0x1a5ec8 = 0x0; _0x1a5ec8 < _0x495582['data'][_0x11da7e(0x4b3)][_0x11da7e(0x469)]; ++_0x1a5ec8) {
        let _0x355100 = {}
          , _0x4c2181 = 0x0
          , _0x573217 = {};
        for (let _0x25dfb9 = 0x0; _0x25dfb9 < _0x495582[_0x11da7e(0x206)][_0x11da7e(0x4b3)][_0x1a5ec8]['items'][_0x11da7e(0x469)]; ++_0x25dfb9) {
            _0x495582[_0x11da7e(0x206)][_0x11da7e(0x4b3)][_0x1a5ec8]['items'][_0x25dfb9][_0x11da7e(0x4fc)][_0x11da7e(0x4fc)] === _0x495582[_0x11da7e(0x206)][_0x11da7e(0x4b3)][_0x1a5ec8][_0x11da7e(0x2f5)] && (_0x355100 = _0x495582['data'][_0x11da7e(0x4b3)][_0x1a5ec8]['items'][_0x25dfb9]['owner'],
            _0x4c2181 = _0x4c2181 + _0x495582[_0x11da7e(0x206)][_0x11da7e(0x4b3)][_0x1a5ec8]['items'][_0x25dfb9][_0x11da7e(0x232)]);
        }
        let _0x7a8e5a = (0x64 * _0x495582[_0x11da7e(0x206)][_0x11da7e(0x4b3)][_0x1a5ec8]['roll'][_0x11da7e(0x404)] / _0x495582[_0x11da7e(0x206)][_0x11da7e(0x4b3)][_0x1a5ec8][_0x11da7e(0x232)])[_0x11da7e(0x3ac)](0x2);
        _0x2ccc3b = _0x2ccc3b + _0x11da7e(0x58f) + _0x495582['data'][_0x11da7e(0x4b3)][_0x1a5ec8][_0x11da7e(0x374)] + ')\x22>\x0a' + _0x11da7e(0x298) + _0x11da7e(0x52a) + _0x11da7e(0x353) + _0x495582[_0x11da7e(0x206)][_0x11da7e(0x4b3)][_0x1a5ec8][_0x11da7e(0x505)]['winner_color'] + _0x11da7e(0x1b0) + _0x355100[_0x11da7e(0x29a)] + _0x11da7e(0x627) + _0x11da7e(0x62c) + _0x11da7e(0x4bd) + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20style=\x22margin-top:\x202px;\x20margin-left:\x208px\x22>\x0a' + _0x11da7e(0x4be) + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20' + _0x355100[_0x11da7e(0x39a)] + '' + _0x11da7e(0x354) + _0x11da7e(0x193) + _0x11da7e(0x546) + (_0x495582['data'][_0x11da7e(0x4b3)][_0x1a5ec8][_0x11da7e(0x232)] / 0x64)[_0x11da7e(0x3ac)](0x2) + '</a>\x20with\x20a\x20<a\x20style=\x22color:\x20#5471b9;\x20text-decoration:\x20none\x22>' + _0x7a8e5a + _0x11da7e(0x33c) + _0x11da7e(0x354) + _0x11da7e(0x35d) + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20Ticket:\x20<a\x20style=\x22color:\x20#5471b9;\x20text-decoration:\x20none\x22>' + _0x495582[_0x11da7e(0x206)]['recent_jackpot'][_0x1a5ec8]['ticket'] + '</a>' + _0x11da7e(0x354) + _0x11da7e(0x2d6) + _0x11da7e(0x1aa);
    }
    document[_0x11da7e(0x425)](_0x11da7e(0x502))[_0x11da7e(0x455)] = _0x2ccc3b;
    let _0x1885a8 = {}
      , _0x41542 = 0x0
      , _0x3e3391 = {};
    for (let _0x26e7b0 = 0x0; _0x26e7b0 < _0x495582[_0x11da7e(0x206)][_0x11da7e(0x604)][0x0]['items'][_0x11da7e(0x469)]; ++_0x26e7b0) {
        _0x495582[_0x11da7e(0x206)]['largest_jackpot'][0x0][_0x11da7e(0x22d)][_0x26e7b0][_0x11da7e(0x4fc)][_0x11da7e(0x4fc)] === _0x495582[_0x11da7e(0x206)][_0x11da7e(0x604)][0x0][_0x11da7e(0x2f5)] && (_0x1885a8 = _0x495582[_0x11da7e(0x206)]['largest_jackpot'][0x0]['items'][_0x26e7b0][_0x11da7e(0x4fc)],
        _0x41542 = _0x41542 + _0x495582[_0x11da7e(0x206)][_0x11da7e(0x604)][0x0][_0x11da7e(0x22d)][_0x26e7b0][_0x11da7e(0x232)]);
    }
    let _0x1fbfe8 = (0x64 * _0x495582[_0x11da7e(0x206)][_0x11da7e(0x604)][0x0][_0x11da7e(0x505)][_0x11da7e(0x404)] / _0x495582[_0x11da7e(0x206)][_0x11da7e(0x604)][0x0][_0x11da7e(0x232)])[_0x11da7e(0x3ac)](0x2)
      , _0x18094c = _0x11da7e(0x56d) + _0x495582[_0x11da7e(0x206)][_0x11da7e(0x604)][0x0][_0x11da7e(0x374)] + _0x11da7e(0x180) + _0x11da7e(0x298) + _0x11da7e(0x52a) + _0x11da7e(0x1e7) + _0x495582[_0x11da7e(0x206)][_0x11da7e(0x604)][0x0][_0x11da7e(0x505)][_0x11da7e(0x389)] + '\x22\x20src=\x22https://avatars.steamstatic.com/' + _0x1885a8[_0x11da7e(0x29a)] + _0x11da7e(0x627) + _0x11da7e(0x2d6) + _0x11da7e(0x4bd) + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20style=\x22margin-top:\x202px;\x20margin-left:\x208px\x22>\x0a' + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20style=\x22color:\x20#5471b9;\x20font-weight:\x20bold\x22>\x0a' + _0x11da7e(0x37d) + _0x1885a8['username'] + '' + _0x11da7e(0x354) + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div>\x0a' + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20Won\x20<a\x20style=\x22color:\x20#5471b9;\x20text-decoration:\x20none\x22>$' + (_0x495582['data'][_0x11da7e(0x604)][0x0]['total'] / 0x64)[_0x11da7e(0x3ac)](0x2) + _0x11da7e(0x5fa) + _0x1fbfe8 + '</a>%\x20chance\x0a' + _0x11da7e(0x354) + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20style=\x22text-align:\x20center\x22>\x0a' + _0x11da7e(0x1a5) + _0x495582[_0x11da7e(0x206)]['largest_jackpot'][0x0]['ticket'] + _0x11da7e(0x45d) + _0x11da7e(0x354) + _0x11da7e(0x2d6) + _0x11da7e(0x1aa);
    document[_0x11da7e(0x425)](_0x11da7e(0x604))['innerHTML'] = _0x18094c,
    _0x1885a8 = {},
    _0x41542 = 0x0,
    _0x3e3391 = {};
    for (let _0x205506 = 0x0; _0x205506 < _0x495582[_0x11da7e(0x206)][_0x11da7e(0x26b)][0x0][_0x11da7e(0x22d)]['length']; ++_0x205506) {
        _0x495582[_0x11da7e(0x206)][_0x11da7e(0x26b)][0x0][_0x11da7e(0x22d)][_0x205506]['owner'][_0x11da7e(0x4fc)] === _0x495582[_0x11da7e(0x206)][_0x11da7e(0x26b)][0x0][_0x11da7e(0x2f5)] && (_0x1885a8 = _0x495582[_0x11da7e(0x206)][_0x11da7e(0x26b)][0x0]['items'][_0x205506][_0x11da7e(0x4fc)],
        _0x41542 = _0x41542 + _0x495582[_0x11da7e(0x206)]['luckiest_jackpot'][0x0][_0x11da7e(0x22d)][_0x205506]['total']);
    }
    _0x1fbfe8 = (0x64 * _0x495582[_0x11da7e(0x206)][_0x11da7e(0x26b)][0x0][_0x11da7e(0x505)]['winner_total'] / _0x495582[_0x11da7e(0x206)][_0x11da7e(0x26b)][0x0][_0x11da7e(0x232)])[_0x11da7e(0x3ac)](0x2),
    _0x18094c = _0x11da7e(0x56d) + _0x495582[_0x11da7e(0x206)][_0x11da7e(0x26b)][0x0][_0x11da7e(0x374)] + _0x11da7e(0x180) + _0x11da7e(0x298) + _0x11da7e(0x52a) + _0x11da7e(0x1e7) + _0x495582['data'][_0x11da7e(0x26b)][0x0][_0x11da7e(0x505)]['winner_color'] + _0x11da7e(0x1b0) + _0x1885a8[_0x11da7e(0x29a)] + '_full.jpg\x22>\x0a' + _0x11da7e(0x2d6) + _0x11da7e(0x4bd) + _0x11da7e(0x50d) + _0x11da7e(0x4be) + _0x11da7e(0x37d) + _0x1885a8['username'] + '' + _0x11da7e(0x354) + _0x11da7e(0x193) + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20Won\x20<a\x20style=\x22color:\x20#5471b9;\x20text-decoration:\x20none\x22>$' + (_0x495582[_0x11da7e(0x206)][_0x11da7e(0x26b)][0x0][_0x11da7e(0x232)] / 0x64)[_0x11da7e(0x3ac)](0x2) + _0x11da7e(0x5fa) + _0x1fbfe8 + '</a>%\x20chance\x0a' + _0x11da7e(0x354) + _0x11da7e(0x5f4) + _0x11da7e(0x1a5) + _0x495582[_0x11da7e(0x206)][_0x11da7e(0x26b)][0x0][_0x11da7e(0x300)] + _0x11da7e(0x45d) + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a' + _0x11da7e(0x2d6) + _0x11da7e(0x1aa),
    document[_0x11da7e(0x425)](_0x11da7e(0x26b))[_0x11da7e(0x455)] = _0x18094c;
}
async function JoinJackpot() {
    const _0x5697ff = _0x25819d;
    CloseAllModals();
    let _0x3f1a22 = new bootstrap['Modal'](document[_0x5697ff(0x425)](_0x5697ff(0x280)),{});
    _0x3f1a22[_0x5697ff(0x1ff)]();
    let _0x5130d2 = await fetch(_0x5697ff(0x2ce), {
        'headers': {
            'Accept': _0x5697ff(0x55e),
            'Content-Type': 'application/json'
        },
        'method': 'POST',
        'body': JSON[_0x5697ff(0x182)]({
            'items': inventory_select
        })
    })
      , _0x1711b9 = await _0x5130d2[_0x5697ff(0x2ee)]();
    if (_0x1711b9['success'] === ![])
        return await Notification(_0x1711b9['data'], _0x5697ff(0x2be));
}
async function Inventory(_0x40eedc, _0xbd701b, _0x224ade) {
    const _0x54e45a = _0x25819d;
    document['getElementById']('inventory_pos')[_0x54e45a(0x379)][_0x54e45a(0x4bf)] = '';
    if (_0x40eedc === _0x54e45a(0x46f)) {
        game_total_____ = _0x224ade,
        game_in_view_inventory = _0xbd701b,
        document['getElementById'](_0x54e45a(0x3d6))[_0x54e45a(0x31e)] = 'Join\x20Game',
        document[_0x54e45a(0x425)](_0x54e45a(0x5fd))[_0x54e45a(0x379)]['display'] = _0x54e45a(0x508),
        document['getElementById'](_0x54e45a(0x1fb))[_0x54e45a(0x379)]['display'] = '',
        document[_0x54e45a(0x425)](_0x54e45a(0x51f))[_0x54e45a(0x379)][_0x54e45a(0x4bf)] = '',
        document[_0x54e45a(0x425)](_0x54e45a(0x1fb))[_0x54e45a(0x5b9)] = function() {
            const _0x3ea2eb = _0x54e45a;
            AutoSelect(_0x224ade, active_games[_0xbd701b][_0x3ea2eb(0x62d)]);
        }
        ,
        document[_0x54e45a(0x425)](_0x54e45a(0x4ba))['innerText'] = _0x54e45a(0x1be) + (_0x224ade / 0x6d)[_0x54e45a(0x3ac)](0x2) + '-' + (_0x224ade * 0.0109)[_0x54e45a(0x3ac)](0x2) + _0x54e45a(0x320),
        game_selected_total = _0x224ade,
        game_selected = _0xbd701b,
        document['getElementById'](_0x54e45a(0x22b))[_0x54e45a(0x5b9)] = function() {
            Join();
        }
        ;
        let _0x28406f = ''
          , _0x54ffab = active_games[_0xbd701b];
        for (let _0x258515 = 0x1; _0x258515 < _0x54ffab[_0x54e45a(0x62d)] + 0x1; ++_0x258515) {
            _0x54ffab[_0x54e45a(0x4f8) + _0x258515 + '_status'] === 0x0 && (_0x28406f = _0x28406f + _0x54e45a(0x235) + Number(_0x258515) + _0x54e45a(0x1e4) + Number(_0x258515) + _0x54e45a(0x180) + _0x54e45a(0x26a) + _0x54e45a(0x450)),
            _0x54ffab[_0x54e45a(0x4f8) + _0x258515 + '_status'] === 0x1 && (_0x28406f = _0x28406f + _0x54e45a(0x269) + Number(_0x258515) + '\x22>\x0a' + _0x54e45a(0x538) + _0x54ffab[_0x54e45a(0x374)] + '_user_' + _0x258515 + '\x22\x20d=\x22M\x2050,50\x20m\x200,-48.5\x20a\x2048.5,48.5\x200\x201\x201\x200,97\x20a\x2048.5,48.5\x200\x201\x201\x200,-97\x22\x20stroke=\x22rgba(255,127,80,0.8)\x22\x20stroke-width=\x224\x22\x20fill=\x22rgba(0,\x200,\x200,\x200)\x22\x20style=\x22stroke-dasharray:\x20304.844,\x20304.844;\x20stroke-dashoffset:\x200;\x22></path></svg>\x0a' + _0x54e45a(0x267) + _0x54ffab[_0x54e45a(0x4f8) + _0x258515 + _0x54e45a(0x48b)][_0x54e45a(0x29a)] + _0x54e45a(0x627) + _0x54e45a(0x46d)),
            _0x54ffab[_0x54e45a(0x4f8) + _0x258515 + '_status'] === 0x2 && (_0x28406f = _0x28406f + '<div\x20style=\x22margin:\x203px\x22\x20id=\x22position_select' + Number(_0x258515) + _0x54e45a(0x27a) + _0x54e45a(0x476) + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<img\x20style=\x22height:\x2085px;\x20border-radius:\x2050%\x22\x20src=\x22https://avatars.steamstatic.com/' + _0x54ffab['player_' + _0x258515 + '_data'][_0x54e45a(0x29a)] + _0x54e45a(0x627) + _0x54e45a(0x46d));
        }
        document['getElementById'](_0x54e45a(0x418))[_0x54e45a(0x455)] = _0x28406f;
    }
    _0x40eedc === 'create' && (game_total_____ = 0x174876e7ff,
    game_in_view_inventory = 0x0,
    position_selected = 0x1,
    document[_0x54e45a(0x425)](_0x54e45a(0x475))[_0x54e45a(0x452)] = '249',
    document[_0x54e45a(0x425)](_0x54e45a(0x1fb))[_0x54e45a(0x379)][_0x54e45a(0x4bf)] = _0x54e45a(0x508),
    document[_0x54e45a(0x425)](_0x54e45a(0x51f))[_0x54e45a(0x379)][_0x54e45a(0x4bf)] = _0x54e45a(0x508),
    document[_0x54e45a(0x425)](_0x54e45a(0x3d6))[_0x54e45a(0x31e)] = _0x54e45a(0x3cd),
    document[_0x54e45a(0x425)](_0x54e45a(0x5fd))[_0x54e45a(0x379)][_0x54e45a(0x4bf)] = '',
    document[_0x54e45a(0x425)](_0x54e45a(0x418))['innerHTML'] = _0x54e45a(0x4d9) + _0x54e45a(0x430) + _0x54e45a(0x56c) + _0x54e45a(0x1cb) + _0x54e45a(0x46e),
    document['getElementById'](_0x54e45a(0x4ba))[_0x54e45a(0x31e)] = _0x54e45a(0x36d),
    game_selected_total = 0x0,
    game_selected = 0x0,
    document[_0x54e45a(0x425)](_0x54e45a(0x22b))[_0x54e45a(0x5b9)] = function() {
        Deposit();
    }
    );
    document[_0x54e45a(0x425)](_0x54e45a(0x1e6))[_0x54e45a(0x379)]['display'] = _0x54e45a(0x508),
    document[_0x54e45a(0x425)](_0x54e45a(0x57d))[_0x54e45a(0x379)][_0x54e45a(0x4bf)] = _0x54e45a(0x508),
    document[_0x54e45a(0x425)](_0x54e45a(0x610))[_0x54e45a(0x379)][_0x54e45a(0x4bf)] = '',
    document['getElementById'](_0x54e45a(0x5fb))['innerText'] = _0x54e45a(0x218),
    document[_0x54e45a(0x425)](_0x54e45a(0x22b))['innerText'] = 'Deposit\x20$0.00',
    inventory_select = [],
    inventory_select_total = 0x0;
    let _0x2edd9d = new bootstrap[(_0x54e45a(0x488))](document[_0x54e45a(0x425)](_0x54e45a(0x5b3)),{});
    _0x2edd9d[_0x54e45a(0x1ff)]();
    if (Date[_0x54e45a(0x27c)]() - inventory_time > 0x1e * 0x3e8) {
        let _0x12d943 = await fetch(_0x54e45a(0x3c9))
          , _0x2789db = await _0x12d943[_0x54e45a(0x2ee)]();
        inventory_select = [],
        inventory_select_total = 0x0,
        document[_0x54e45a(0x425)](_0x54e45a(0x22b))[_0x54e45a(0x31e)] = _0x54e45a(0x473),
        inventory_data = _0x2789db[_0x54e45a(0x206)];
        if (inventory_data[_0x54e45a(0x3b5)](_0x54e45a(0x4e4)) === !![])
            return document[_0x54e45a(0x425)](_0x54e45a(0x610))[_0x54e45a(0x379)][_0x54e45a(0x4bf)] = 'none',
            document[_0x54e45a(0x425)](_0x54e45a(0x1e6))[_0x54e45a(0x31e)] = inventory_data,
            document[_0x54e45a(0x425)](_0x54e45a(0x1e6))[_0x54e45a(0x379)][_0x54e45a(0x4bf)] = '',
            await Notification(inventory_data, _0x54e45a(0x2be));
        inventory_data[_0x54e45a(0x469)] === 0x0 && (Notification('No\x20items\x20found\x20in\x20your\x20inventory', _0x54e45a(0x2be)),
        document['getElementById'](_0x54e45a(0x1e6))[_0x54e45a(0x455)] = _0x54e45a(0x57e),
        document['getElementById'](_0x54e45a(0x1e6))['style'][_0x54e45a(0x4bf)] = ''),
        inventory_time = Date[_0x54e45a(0x27c)]();
    } else {
        if (inventory_data['length'] === 0x0) {
            let _0x4935f9 = await fetch(_0x54e45a(0x3c9))
              , _0x12db5e = await _0x4935f9[_0x54e45a(0x2ee)]();
            inventory_select = [],
            inventory_select_total = 0x0,
            document['getElementById'](_0x54e45a(0x22b))[_0x54e45a(0x31e)] = _0x54e45a(0x473),
            inventory_data = _0x12db5e[_0x54e45a(0x206)],
            console[_0x54e45a(0x53a)](inventory_data[_0x54e45a(0x3b5)](_0x54e45a(0x4e4))),
            inventory_time = Date['now'](),
            inventory_data[_0x54e45a(0x469)] === 0x0 && (Notification('No\x20items\x20found\x20in\x20your\x20inventory', _0x54e45a(0x2be)),
            document['getElementById']('inventory_errormessage')[_0x54e45a(0x455)] = _0x54e45a(0x57e),
            document[_0x54e45a(0x425)](_0x54e45a(0x1e6))['style']['display'] = '');
        }
        if (inventory_data[_0x54e45a(0x3b5)](_0x54e45a(0x4e4)) === !![])
            return document[_0x54e45a(0x425)](_0x54e45a(0x610))[_0x54e45a(0x379)][_0x54e45a(0x4bf)] = _0x54e45a(0x508),
            document[_0x54e45a(0x425)](_0x54e45a(0x1e6))['innerText'] = inventory_data,
            document[_0x54e45a(0x425)]('inventory_errormessage')[_0x54e45a(0x379)]['display'] = '',
            await Notification(inventory_data, _0x54e45a(0x2be));
    }
    InventoryDestroy(),
    InventoryM(inventory_data, !![]);
}
async function InventoryM(_0x4bd4fd, _0x499ef2) {
    const _0x28921c = _0x25819d;
    _0x499ef2 === !![] && await new Promise(_0xe94fa6 => setTimeout(_0xe94fa6, 0xfa));
    inventory_data = _0x4bd4fd;
    let _0xe51d68 = ''
      , _0x15e2c8 = 0x0
      , _0x3be15a = document['getElementById'](_0x28921c(0x516))[_0x28921c(0x452)];
    for (let _0x22b73c = 0x0; _0x22b73c < _0x4bd4fd[_0x28921c(0x469)]; ++_0x22b73c) {
        if (_0x4bd4fd[_0x22b73c][_0x28921c(0x17f)] > game_total_____ * 1.05 + 0x1)
            continue;
        _0x4bd4fd[_0x22b73c][_0x28921c(0x304)] = ![];
        if (_0x3be15a != null) {
            if (_0x4bd4fd[_0x22b73c][_0x28921c(0x290)]['toLowerCase']()[_0x28921c(0x3b5)](_0x3be15a) === ![])
                continue;
        }
        let _0x387d65 = _0x4bd4fd[_0x22b73c][_0x28921c(0x176)];
        _0x387d65 > 0x14 && (_0x387d65 = 0x14);
        for (let _0x15bc3b = 0x0; _0x15bc3b < _0x387d65; ++_0x15bc3b) {
            _0xe51d68 = _0xe51d68 + _0x28921c(0x3bf) + _0x28921c(0x3fb) + _0x4bd4fd[_0x22b73c]['market_hash_name'] + _0x28921c(0x1b4) + _0x28921c(0x197) + JSON[_0x28921c(0x182)](_0x4bd4fd[_0x22b73c]) + '</div>' + _0x28921c(0x20f) + _0x28921c(0x5c0) + _0x4bd4fd[_0x22b73c][_0x28921c(0x374)] + _0x28921c(0x3ce) + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a' + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20style=\x22margin-top:\x20-5px;\x20text-align:\x20center;\x20font-size:\x2019px;\x20color:\x20white\x22>\x0a' + _0x28921c(0x302) + (_0x4bd4fd[_0x22b73c][_0x28921c(0x17f)] / 0x64)[_0x28921c(0x3ac)](0x2) + '\x0a' + _0x28921c(0x403) + _0x28921c(0x1fe) + _0x28921c(0x2cb);
        }
        _0x15e2c8 = _0x15e2c8 + _0x4bd4fd[_0x22b73c]['price'] * _0x4bd4fd[_0x22b73c][_0x28921c(0x176)];
    }
    document[_0x28921c(0x425)](_0x28921c(0x5fb))[_0x28921c(0x31e)] = (_0x15e2c8 / 0x64)[_0x28921c(0x3ac)](0x2),
    document[_0x28921c(0x425)](_0x28921c(0x610))[_0x28921c(0x379)][_0x28921c(0x4bf)] = _0x28921c(0x508),
    document['getElementById']('inventory_data')[_0x28921c(0x379)][_0x28921c(0x4bf)] = _0x28921c(0x4ed),
    document[_0x28921c(0x425)](_0x28921c(0x57d))[_0x28921c(0x455)] = _0xe51d68,
    EnableToolTips(_0x28921c(0x5c6));
}
async function InventorySelect(_0x20d3a1) {
    const _0x72d20a = _0x25819d;
    let _0x4248d6 = JSON[_0x72d20a(0x4dc)](_0x20d3a1['getElementsByClassName'](_0x72d20a(0x1b6))[0x0][_0x72d20a(0x31e)]);
    if (inventory_select['length'] === 0x14) {
        if (_0x4248d6[_0x72d20a(0x304)] === ![])
            return null;
    }
    if (_0x4248d6[_0x72d20a(0x304)] === !![]) {
        _0x20d3a1['style'][_0x72d20a(0x1d0)] = 'rgba(84,\x20113,\x20185,\x200.2)',
        inventory_select_total = inventory_select_total - _0x4248d6[_0x72d20a(0x17f)],
        _0x4248d6['selected'] = ![];
        const _0x4bff86 = inventory_select['indexOf'](_0x4248d6);
        inventory_select[_0x72d20a(0x1a9)](_0x4bff86, 0x1);
    } else
        _0x20d3a1[_0x72d20a(0x379)][_0x72d20a(0x1d0)] = _0x72d20a(0x5db),
        inventory_select_total = inventory_select_total + _0x4248d6['price'],
        _0x4248d6[_0x72d20a(0x304)] = !![],
        inventory_select[_0x72d20a(0x1d1)](_0x4248d6[_0x72d20a(0x606)]);
    _0x20d3a1['getElementsByClassName'](_0x72d20a(0x1b6))[0x0][_0x72d20a(0x31e)] = JSON[_0x72d20a(0x182)](_0x4248d6),
    document[_0x72d20a(0x425)](_0x72d20a(0x22b))['innerText'] = _0x72d20a(0x52e) + (inventory_select_total / 0x64)[_0x72d20a(0x3ac)](0x2);
}
async function InventorySearch() {
    InventoryM(inventory_data, null);
}
async function PositionSelect(_0x56e65f) {
    const _0x1df8bf = _0x25819d;
    position_selected = _0x56e65f;
    let _0x3b672e = null;
    for (let _0x4d71bc = 0x1; _0x4d71bc < [0x1, 0x2, 0x3, 0x4, 0x5][_0x1df8bf(0x469)] + 0x1; ++_0x4d71bc) {
        let _0x29783d = document[_0x1df8bf(0x425)]('position_select' + _0x4d71bc);
        if (_0x29783d !== null) {
            if (_0x29783d['style'][_0x1df8bf(0x249)] !== 'center')
                continue;
            _0x3b672e === null && (_0x3b672e = _0x4d71bc),
            _0x29783d[_0x1df8bf(0x455)] = _0x1df8bf(0x26a);
        }
    }
    _0x56e65f === _0x1df8bf(0x3f0) && (_0x56e65f = _0x3b672e),
    document[_0x1df8bf(0x425)](_0x1df8bf(0x380) + _0x56e65f)[_0x1df8bf(0x455)] = _0x1df8bf(0x20a);
}
async function Deposit() {
    const _0xe9911b = _0x25819d;
    if (inventory_select[_0xe9911b(0x469)] === 0x0)
        return await Notification(_0xe9911b(0x230), _0xe9911b(0x2be));
    let _0x526618 = document[_0xe9911b(0x425)]('myRange');
    _0x526618 = Math[_0xe9911b(0x263)](Number(_0x526618[_0xe9911b(0x452)] / 0x64)),
    CloseAllModals();
    let _0x343039 = new bootstrap[(_0xe9911b(0x488))](document[_0xe9911b(0x425)](_0xe9911b(0x280)),{});
    _0x343039['show']();
    let _0x339995 = await fetch(_0xe9911b(0x55f), {
        'headers': {
            'Accept': _0xe9911b(0x55e),
            'Content-Type': _0xe9911b(0x55e)
        },
        'method': 'POST',
        'body': JSON['stringify']({
            'items': inventory_select,
            'pos': position_selected,
            'players': _0x526618
        })
    })
      , _0x496200 = await _0x339995[_0xe9911b(0x2ee)]();
    if (_0x496200[_0xe9911b(0x484)] === ![])
        return await Notification(_0x496200['data'], _0xe9911b(0x2be));
}
async function Join() {
    const _0x70db8d = _0x25819d;
    if (game_selected_total !== 0x0) {
        if (inventory_select_total > game_selected_total * 1.09)
            return await Notification('You\x20are\x20trying\x20to\x20deposit\x20to\x20much\x20recheck\x20what\x20the\x20lobby\x20needs.', _0x70db8d(0x2be));
        if (inventory_select_total < game_selected_total * 0.91)
            return await Notification(_0x70db8d(0x441), _0x70db8d(0x2be));
    }
    CloseAllModals();
    let _0x5b47ac = new bootstrap[(_0x70db8d(0x488))](document[_0x70db8d(0x425)](_0x70db8d(0x280)),{});
    _0x5b47ac[_0x70db8d(0x1ff)]();
    let _0xa86c02 = await fetch(_0x70db8d(0x4e7), {
        'headers': {
            'Accept': _0x70db8d(0x55e),
            'Content-Type': _0x70db8d(0x55e)
        },
        'method': _0x70db8d(0x24e),
        'body': JSON[_0x70db8d(0x182)]({
            'items': inventory_select,
            'pos': position_selected[_0x70db8d(0x41c)](),
            'game_id': game_selected
        })
    })
      , _0x52f578 = await _0xa86c02[_0x70db8d(0x2ee)]();
    if (_0x52f578[_0x70db8d(0x484)] === ![])
        return await Notification(_0x52f578[_0x70db8d(0x206)], _0x70db8d(0x2be));
}
async function ViewCount(_0x15b9e7, _0x29a8d0) {
    const _0x2cccdb = _0x25819d;
    let _0xce6ae4 = await fetch(_0x2cccdb(0x38b), {
        'headers': {
            'Accept': _0x2cccdb(0x55e),
            'Content-Type': _0x2cccdb(0x55e)
        },
        'method': _0x2cccdb(0x24e),
        'body': JSON[_0x2cccdb(0x182)]({
            'mode_': _0x15b9e7,
            'game_id': _0x29a8d0
        })
    })
      , _0x2719a7 = await _0xce6ae4[_0x2cccdb(0x2ee)]();
}
async function ViewCountBattleUpdate(_0x12dbe3) {
    const _0x28d433 = _0x25819d;
    let _0x303993 = battles_viewcount
      , _0x26c521 = !![];
    await new Promise(_0x765f12 => setTimeout(_0x765f12, 0x1f4));
    while (_0x26c521 === !![]) {
        await new Promise(_0x4efaec => setTimeout(_0x4efaec, 0x1388)),
        console[_0x28d433(0x53a)](_0x303993, battles_viewcount);
        if (battles_viewcount !== _0x303993)
            return null;
        if (game_in_view !== _0x12dbe3)
            return ViewCountRemove(_0x28d433(0x20d), _0x12dbe3),
            null;
        let _0x34b60b = document[_0x28d433(0x425)]('ViewBattle');
        if (_0x34b60b[_0x28d433(0x381)][_0x28d433(0x439)](_0x28d433(0x1ff)) === !![])
            ViewCount(_0x28d433(0x20d), _0x12dbe3);
        else
            return ViewCountRemove('battles', _0x12dbe3),
            null;
    }
}
async function ViewCountRemove(_0x58b5e5, _0xda89e7) {
    const _0x292a4d = _0x25819d;
    let _0x4192b1 = await fetch(_0x292a4d(0x34a), {
        'headers': {
            'Accept': _0x292a4d(0x55e),
            'Content-Type': 'application/json'
        },
        'method': _0x292a4d(0x24e),
        'body': JSON['stringify']({
            'mode_': _0x58b5e5,
            'game_id': _0xda89e7
        })
    })
      , _0x4ef6b9 = await _0x4192b1[_0x292a4d(0x2ee)]();
}
async function TradeOffer(_0x2003fb) {
    const _0x591897 = _0x25819d;
    document['getElementById'](_0x591897(0x5c8))[_0x591897(0x5b9)] = function() {
        const _0x5e289b = _0x591897;
        AcceptTradeOffer(_0x2003fb[_0x5e289b(0x548)]);
    }
    ,
    document[_0x591897(0x425)]('tradeoffer')[_0x591897(0x379)]['display'] = '';
    _0x2003fb[_0x591897(0x547)] === _0x591897(0x18a) && (document[_0x591897(0x425)]('tradeoffertitle1')[_0x591897(0x31e)] = _0x591897(0x3e7),
    document[_0x591897(0x425)]('tradeoffertext')[_0x591897(0x31e)] = _0x591897(0x572));
    _0x2003fb[_0x591897(0x547)] === _0x591897(0x46f) && (document['getElementById'](_0x591897(0x251))[_0x591897(0x31e)] = _0x591897(0x3e7),
    document[_0x591897(0x425)](_0x591897(0x5ce))[_0x591897(0x31e)] = _0x591897(0x572));
    if (_0x2003fb[_0x591897(0x547)] === _0x591897(0x42f)) {
        if (jackpot_trade_lock === !![])
            await new Promise(_0xdfe338 => setTimeout(_0xdfe338, 0x1f40));
        else {}
        battle_trade_lock === !![] && await new Promise(_0x3576fb => setTimeout(_0x3576fb, 0xfa0)),
        giveaway_trade_lock === !![] && await new Promise(_0x569d7e => setTimeout(_0x569d7e, 0x1770)),
        CloseAllModals(),
        document[_0x591897(0x425)](_0x591897(0x251))[_0x591897(0x31e)] = _0x591897(0x3e7),
        document['getElementById'](_0x591897(0x5ce))[_0x591897(0x31e)] = _0x591897(0x360) + (_0x2003fb[_0x591897(0x232)] / 0x64)['toFixed'](0x2);
    }
    _0x2003fb['type_'] === _0x591897(0x4dd) && (document[_0x591897(0x425)](_0x591897(0x251))[_0x591897(0x31e)] = 'Trade\x20Offer',
    document[_0x591897(0x425)](_0x591897(0x5ce))[_0x591897(0x455)] = _0x591897(0x273),
    document['getElementById'](_0x591897(0x5c8))['style'][_0x591897(0x4bf)] = _0x591897(0x508));
    CloseAllModals();
    let _0x3ffade = new bootstrap['Modal'](document[_0x591897(0x425)](_0x591897(0x4d2)),{});
    _0x3ffade[_0x591897(0x1ff)](),
    audio_off === ![] && tradeoffer_audio[_0x591897(0x1a0)]();
}
async function AcceptTradeOffer(_0x383478) {
    const _0x5c4060 = _0x25819d;
    document[_0x5c4060(0x425)](_0x5c4060(0x201))['click'](),
    window[_0x5c4060(0x357)]('https://steamcommunity.com/tradeoffer/' + _0x383478, '_blank')['focus']();
}
async function ShopHistorySwap() {
    const _0x3c488b = _0x25819d;
    if (shop_page === _0x3c488b(0x5f0))
        return document['getElementById'](_0x3c488b(0x5f0))[_0x3c488b(0x379)][_0x3c488b(0x4bf)] = _0x3c488b(0x508),
        document[_0x3c488b(0x425)](_0x3c488b(0x262))[_0x3c488b(0x379)]['display'] = '',
        document[_0x3c488b(0x425)](_0x3c488b(0x5a3))[_0x3c488b(0x379)][_0x3c488b(0x4bf)] = '',
        shop_page = 'shop_history',
        shop_history_page = 0x0,
        ShopHistory(),
        null;
    shop_page === _0x3c488b(0x262) && (document[_0x3c488b(0x425)]('shop')[_0x3c488b(0x379)][_0x3c488b(0x4bf)] = '',
    document[_0x3c488b(0x425)](_0x3c488b(0x262))[_0x3c488b(0x379)][_0x3c488b(0x4bf)] = _0x3c488b(0x508),
    document[_0x3c488b(0x425)](_0x3c488b(0x5a3))[_0x3c488b(0x379)][_0x3c488b(0x4bf)] = 'none',
    shop_page = _0x3c488b(0x5f0),
    SiteInventory(![]));
}
async function ShopHistory() {
    const _0x1707d4 = _0x25819d;
    let _0x1a38b9 = await fetch(_0x1707d4(0x305), {
        'headers': {
            'Accept': _0x1707d4(0x55e),
            'Content-Type': _0x1707d4(0x55e)
        },
        'method': 'POST',
        'body': JSON['stringify']({
            'page': shop_history_page
        })
    })
      , _0x291c29 = (await _0x1a38b9[_0x1707d4(0x2ee)]())[_0x1707d4(0x206)]
      , _0x5842d5 = _0x1707d4(0x4f7) + _0x1707d4(0x19e) + _0x1707d4(0x438) + _0x1707d4(0x54f) + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</tr>';
    for (let _0x2e94fb = 0x0; _0x2e94fb < _0x291c29[_0x1707d4(0x469)]; ++_0x2e94fb) {
        let _0x50f6a2 = await TimeDiff2(_0x291c29[_0x2e94fb][_0x1707d4(0x35a)]);
        _0x291c29[_0x2e94fb][_0x1707d4(0x1ee)] === _0x1707d4(0x1f4) && (_0x291c29[_0x2e94fb][_0x1707d4(0x1ee)] = _0x1707d4(0x2e0),
        _0x5842d5 = _0x5842d5 + _0x1707d4(0x1c1) + _0x291c29[_0x2e94fb][_0x1707d4(0x1ee)] + _0x1707d4(0x459) + (_0x291c29[_0x2e94fb][_0x1707d4(0x5d4)] / 0x64)[_0x1707d4(0x3ac)](0x2) + _0x1707d4(0x3a5) + _0x50f6a2 + _0x1707d4(0x479)),
        _0x291c29[_0x2e94fb][_0x1707d4(0x1ee)] === 'giftcard' && (_0x291c29[_0x2e94fb][_0x1707d4(0x1ee)] = _0x1707d4(0x593),
        _0x5842d5 = _0x5842d5 + _0x1707d4(0x1c1) + _0x291c29[_0x2e94fb][_0x1707d4(0x1ee)] + _0x1707d4(0x459) + (_0x291c29[_0x2e94fb][_0x1707d4(0x5d4)] / 0x64)[_0x1707d4(0x3ac)](0x2) + _0x1707d4(0x3a5) + _0x50f6a2 + _0x1707d4(0x479)),
        _0x291c29[_0x2e94fb][_0x1707d4(0x1ee)] === _0x1707d4(0x2a7) && (_0x291c29[_0x2e94fb][_0x1707d4(0x1ee)] = _0x1707d4(0x44c) + _0x291c29[_0x2e94fb][_0x1707d4(0x5e6)] + ':\x20' + _0x291c29[_0x2e94fb][_0x1707d4(0x3ef)],
        _0x291c29[_0x2e94fb][_0x1707d4(0x5e6)] === 'jackpot' && (_0x5842d5 = _0x5842d5 + _0x1707d4(0x323) + _0x291c29[_0x2e94fb][_0x1707d4(0x3ef)] + _0x1707d4(0x307) + _0x291c29[_0x2e94fb][_0x1707d4(0x1ee)] + _0x1707d4(0x459) + (_0x291c29[_0x2e94fb][_0x1707d4(0x5d4)] / 0x64)['toFixed'](0x2) + _0x1707d4(0x3a5) + _0x50f6a2 + _0x1707d4(0x479)),
        _0x291c29[_0x2e94fb][_0x1707d4(0x5e6)] === 'battles' && (_0x5842d5 = _0x5842d5 + _0x1707d4(0x34e) + _0x291c29[_0x2e94fb]['game_id'] + ')\x22><td\x20style=\x22background-color:\x20#6e6e6e\x22>' + _0x291c29[_0x2e94fb][_0x1707d4(0x1ee)] + _0x1707d4(0x459) + (_0x291c29[_0x2e94fb]['balance_change'] / 0x64)[_0x1707d4(0x3ac)](0x2) + '</td><td\x20style=\x22background-color:\x20#6e6e6e\x22>' + _0x50f6a2 + _0x1707d4(0x479))),
        _0x291c29[_0x2e94fb][_0x1707d4(0x1ee)] === 'affiliate' && (_0x291c29[_0x2e94fb][_0x1707d4(0x1ee)] = _0x1707d4(0x582) + _0x291c29[_0x2e94fb][_0x1707d4(0x5e6)] + ':\x20' + _0x291c29[_0x2e94fb][_0x1707d4(0x3ef)],
        _0x291c29[_0x2e94fb]['game_mode'] === _0x1707d4(0x4bb) && (_0x5842d5 = _0x5842d5 + _0x1707d4(0x323) + _0x291c29[_0x2e94fb][_0x1707d4(0x3ef)] + _0x1707d4(0x307) + _0x291c29[_0x2e94fb][_0x1707d4(0x1ee)] + _0x1707d4(0x459) + (_0x291c29[_0x2e94fb][_0x1707d4(0x5d4)] / 0x64)[_0x1707d4(0x3ac)](0x2) + '</td><td\x20style=\x22background-color:\x20#6e6e6e\x22>' + _0x50f6a2 + _0x1707d4(0x479)),
        _0x291c29[_0x2e94fb]['game_mode'] === _0x1707d4(0x20d) && (_0x5842d5 = _0x5842d5 + _0x1707d4(0x34e) + _0x291c29[_0x2e94fb][_0x1707d4(0x3ef)] + _0x1707d4(0x307) + _0x291c29[_0x2e94fb][_0x1707d4(0x1ee)] + '</td><td\x20style=\x22background-color:\x20#6e6e6e\x22>$' + (_0x291c29[_0x2e94fb][_0x1707d4(0x5d4)] / 0x64)['toFixed'](0x2) + _0x1707d4(0x3a5) + _0x50f6a2 + _0x1707d4(0x479)));
    }
    _0x5842d5 + _0x5842d5 + _0x1707d4(0x1b1),
    document[_0x1707d4(0x425)](_0x1707d4(0x36b))['innerHTML'] = _0x5842d5;
}
async function AffiliateHistory() {
    const _0x56fa75 = _0x25819d;
    let _0x12e765 = await fetch(_0x56fa75(0x2ff), {
        'headers': {
            'Accept': 'application/json',
            'Content-Type': _0x56fa75(0x55e)
        },
        'method': _0x56fa75(0x24e),
        'body': JSON[_0x56fa75(0x182)]({
            'page': 0x0
        })
    })
      , _0x3f6efe = (await _0x12e765[_0x56fa75(0x2ee)]())[_0x56fa75(0x206)]
      , _0x2ef874 = [];
    for (let _0x52dd7a = 0x0; _0x52dd7a < _0x3f6efe[_0x56fa75(0x469)]; ++_0x52dd7a) {
        var _0x23af05 = new Date(_0x3f6efe[_0x52dd7a][0x0] * 0x3e8);
        _0x2ef874['push']({
            'x': _0x23af05,
            'y': _0x3f6efe[_0x52dd7a][0x1] / 0x64
        });
    }
    function _0x3d4393() {
        const _0x1a2126 = _0x56fa75;
        var _0x5c86a3 = new CanvasJS['Chart'](_0x1a2126(0x58a),{
            'animationEnabled': !![],
            'backgroundColor': _0x1a2126(0x1ae),
            'title': {},
            'axisX': {
                'valueFormatString': _0x1a2126(0x3f1),
                'crosshair': {
                    'enabled': !![],
                    'snapToDataPoint': !![]
                },
                'labelFontColor': 'white'
            },
            'axisY': {
                'title': '',
                'valueFormatString': '$##0.00',
                'crosshair': {
                    'enabled': !![],
                    'snapToDataPoint': !![],
                    'labelFormatter': function(_0x397615) {
                        const _0xa01550 = _0x1a2126;
                        return '$' + CanvasJS[_0xa01550(0x53e)](_0x397615[_0xa01550(0x452)], _0xa01550(0x2b5));
                    }
                },
                'labelFontColor': 'white'
            },
            'data': [{
                'type': _0x1a2126(0x2d5),
                'color': _0x1a2126(0x4ca),
                'xValueFormatString': 'DD\x20MMM',
                'yValueFormatString': '$##0.00',
                'dataPoints': _0x2ef874
            }]
        });
        _0x5c86a3[_0x1a2126(0x5b5)]();
    }
    await new Promise(_0x42c601 => setTimeout(_0x42c601, 0xc8)),
    _0x3d4393(),
    window['onresize'] = _0x3d4393();
}
function numberWithCommas(_0x45fae3) {
    const _0xa3f15b = _0x25819d;
    return _0x45fae3[_0xa3f15b(0x41c)]()[_0xa3f15b(0x4fa)](/\B(?=(\d{3})+(?!\d))/g, ',');
}
async function RecentBattles(_0x5405bd, _0x463a42, _0x22e2b5) {
    const _0x14d848 = _0x25819d;
    if (_0x463a42 === !![])
        return null;
    let _0x3bb259 = await fetch('/api/battles_recent')
      , _0x4776d7 = (await _0x3bb259['json']())[_0x14d848(0x206)];
    _0x5405bd === !![] && await new Promise(_0x4b6992 => setTimeout(_0x4b6992, 0x186a));
    let _0x37126f = ''
      , _0x285a75 = ![];
    for (let _0x52c216 = 0x0; _0x52c216 < _0x4776d7[_0x14d848(0x469)]; ++_0x52c216) {
        _0x22e2b5 === undefined && (_0x22e2b5 = _0x4776d7[_0x52c216]['id_']);
        _0x285a75 === ![] && (_0x4776d7[_0x52c216]['id_'] === _0x22e2b5 && (_0x285a75 = !![]));
        if (_0x285a75 === ![])
            continue;
        let _0x5da2a1 = '';
        for (let _0x572e89 = 0x0; _0x572e89 < _0x4776d7[_0x52c216][_0x14d848(0x62d)]; ++_0x572e89) {
            _0x5da2a1 = _0x5da2a1 + '1v';
        }
        _0x5da2a1 = _0x5da2a1[_0x14d848(0x61f)](0x0, -0x1),
        _0x37126f = _0x37126f + _0x14d848(0x254) + _0x5da2a1 + _0x14d848(0x4cb) + numberWithCommas((_0x4776d7[_0x52c216][_0x14d848(0x232)] / 0x64)[_0x14d848(0x3ac)](0x2)) + '</b>\x22><img\x20style=\x22height:\x2035px;\x20width:\x2035px;\x20border-radius:\x2050%;\x20border:\x202px\x20solid\x20green;\x20cursor:\x20pointer\x22\x20src=\x22https://avatars.steamstatic.com/' + _0x4776d7[_0x52c216][_0x14d848(0x2f5)][_0x14d848(0x29a)] + '_full.jpg\x22\x20onclick=\x22ViewBattle(' + _0x4776d7[_0x52c216][_0x14d848(0x374)] + _0x14d848(0x413);
    }
    document[_0x14d848(0x425)](_0x14d848(0x383))[_0x14d848(0x455)] = _0x37126f,
    EnableToolTips(_0x14d848(0x383));
}
async function AffiliateData() {
    const _0x33d8f8 = _0x25819d;
    let _0x15e1ee = await fetch(_0x33d8f8(0x325))
      , _0x175424 = await _0x15e1ee[_0x33d8f8(0x2ee)]();
    _0x175424 = _0x175424['data'],
    _0x175424[_0x33d8f8(0x5e4)] !== null && (document['getElementById'](_0x33d8f8(0x1db))[_0x33d8f8(0x4ef)] = _0x175424[_0x33d8f8(0x5e4)],
    document[_0x33d8f8(0x425)](_0x33d8f8(0x1db))['disabled'] = !![],
    document[_0x33d8f8(0x425)](_0x33d8f8(0x1db))[_0x33d8f8(0x379)]['cursor'] = 'not-allowed',
    document[_0x33d8f8(0x425)](_0x33d8f8(0x318))[_0x33d8f8(0x5b9)] = function() {}
    ,
    document[_0x33d8f8(0x425)](_0x33d8f8(0x4d8))['style'][_0x33d8f8(0x4bf)] = ''),
    _0x175424[_0x33d8f8(0x181)] !== null && (document[_0x33d8f8(0x425)](_0x33d8f8(0x21d))[_0x33d8f8(0x4ef)] = _0x175424[_0x33d8f8(0x181)],
    document[_0x33d8f8(0x425)](_0x33d8f8(0x21d))[_0x33d8f8(0x362)] = !![],
    document[_0x33d8f8(0x425)]('affiliate_create')[_0x33d8f8(0x379)][_0x33d8f8(0x20c)] = _0x33d8f8(0x2d4),
    document['getElementById'](_0x33d8f8(0x1a3))[_0x33d8f8(0x5b9)] = function() {}
    ,
    document[_0x33d8f8(0x425)](_0x33d8f8(0x1a3))['className'] = 'btn\x20hover_w2\x20disabled',
    document[_0x33d8f8(0x425)](_0x33d8f8(0x1a3))[_0x33d8f8(0x31e)] = _0x33d8f8(0x3e0),
    document[_0x33d8f8(0x425)](_0x33d8f8(0x436))[_0x33d8f8(0x31e)] = _0x33d8f8(0x378) + _0x175424['affiliate'],
    affiliate_url = _0x33d8f8(0x378) + _0x175424[_0x33d8f8(0x181)],
    document['getElementById'](_0x33d8f8(0x25c))['href'] = _0x175424[_0x33d8f8(0x61c)],
    document['getElementById'](_0x33d8f8(0x24c))[_0x33d8f8(0x25a)] = _0x175424[_0x33d8f8(0x61c)]),
    document[_0x33d8f8(0x425)](_0x33d8f8(0x530))[_0x33d8f8(0x31e)] = '$' + (_0x175424[_0x33d8f8(0x530)] / 0x64)[_0x33d8f8(0x3ac)](0x2),
    document[_0x33d8f8(0x425)]('total_deposits')[_0x33d8f8(0x31e)] = '$' + (_0x175424[_0x33d8f8(0x2bd)] / 0x64)[_0x33d8f8(0x3ac)](0x2),
    document[_0x33d8f8(0x425)](_0x33d8f8(0x456))[_0x33d8f8(0x31e)] = _0x175424['total_users'];
}
async function AffiliateCopy() {
    const _0xfc2497 = _0x25819d;
    navigator[_0xfc2497(0x231)][_0xfc2497(0x3d5)](affiliate_url),
    Notification(_0xfc2497(0x5bc), 'green');
}
async function Balance() {
    const _0xd6bfdf = _0x25819d;
    let _0x3e466c = await fetch(_0xd6bfdf(0x196))
      , _0x52ba8c = await _0x3e466c[_0xd6bfdf(0x2ee)]();
    _0x52ba8c = _0x52ba8c[_0xd6bfdf(0x206)];
    let _0x4135d5 = document[_0xd6bfdf(0x221)](_0xd6bfdf(0x306));
    for (let _0x9e7e6a = 0x0; _0x9e7e6a < _0x4135d5['length']; _0x9e7e6a++) {
        _0x4135d5[_0x9e7e6a][_0xd6bfdf(0x31e)] = '$' + (_0x52ba8c[_0xd6bfdf(0x306)] / 0x64)['toFixed'](0x2),
        user_balance = _0x52ba8c[_0xd6bfdf(0x306)];
    }
}
async function SetAffiliate() {
    const _0x148677 = _0x25819d;
    let _0x136288 = document[_0x148677(0x425)]('affiliate_set')[_0x148677(0x452)];
    if (_0x136288['value'] === '')
        return null;
    let _0x1e20e1 = await fetch('/api/set_affiliate', {
        'headers': {
            'Accept': _0x148677(0x55e),
            'Content-Type': _0x148677(0x55e)
        },
        'method': _0x148677(0x24e),
        'body': JSON[_0x148677(0x182)]({
            'affiliate': _0x136288
        })
    })
      , _0x98ff9b = await _0x1e20e1['json']();
    _0x98ff9b[_0x148677(0x484)] === !![] ? Notification(_0x148677(0x335), _0x148677(0x49a)) : Notification(_0x98ff9b[_0x148677(0x206)], _0x148677(0x2be));
}
async function CreateAffiliate() {
    const _0x13645f = _0x25819d;
    let _0x4885ec = document[_0x13645f(0x425)](_0x13645f(0x21d))['value'];
    if (_0x4885ec[_0x13645f(0x452)] === '')
        return null;
    let _0x1bf5e4 = await fetch('/api/create_affiliate', {
        'headers': {
            'Accept': 'application/json',
            'Content-Type': _0x13645f(0x55e)
        },
        'method': 'POST',
        'body': JSON[_0x13645f(0x182)]({
            'affiliate': _0x4885ec
        })
    })
      , _0xe98521 = await _0x1bf5e4[_0x13645f(0x2ee)]();
    _0xe98521[_0x13645f(0x484)] === !![] ? (Notification(_0x13645f(0x1e3), _0x13645f(0x49a)),
    AffiliateData()) : Notification(_0xe98521[_0x13645f(0x206)], 'red');
}
async function RewardSpin() {
    const _0xd06a9e = _0x25819d;
    let _0x11e863 = document['getElementById']('weekly_rewards')[_0xd06a9e(0x455)];
    document[_0xd06a9e(0x425)](_0xd06a9e(0x371))[_0xd06a9e(0x455)] = _0x11e863;
}
async function MainChange() {
    const _0x18cc84 = _0x25819d;
    document[_0x18cc84(0x425)](_0x18cc84(0x4c3))[_0x18cc84(0x509)] === 'body' ? document[_0x18cc84(0x425)](_0x18cc84(0x4c3))[_0x18cc84(0x509)] = 'body2' : document['getElementById'](_0x18cc84(0x4c3))[_0x18cc84(0x509)] = _0x18cc84(0x35b);
}
async function SoundChange() {
    const _0x2a7729 = _0x25819d;
    await new Promise(_0x3cdec4 => setTimeout(_0x3cdec4, 0x64)),
    audio_off === ![] ? (document['getElementById'](_0x2a7729(0x1c6))[_0x2a7729(0x455)] = _0x2a7729(0x24b),
    audio_off = !![],
    localStorage['setItem']('audio', 'false')) : (document['getElementById'](_0x2a7729(0x1c6))['innerHTML'] = _0x2a7729(0x1e8),
    audio_off = ![],
    localStorage[_0x2a7729(0x36e)]('audio', _0x2a7729(0x211)));
}
async function SortChange() {
    const _0x5d61bf = _0x25819d;
    document[_0x5d61bf(0x425)](_0x5d61bf(0x525)) === null ? (document[_0x5d61bf(0x425)](_0x5d61bf(0x614))[_0x5d61bf(0x455)] = _0x5d61bf(0x521),
    document[_0x5d61bf(0x425)]('sort2')['id'] = _0x5d61bf(0x525),
    SiteInventory(![]),
    inv_sort = _0x5d61bf(0x1c3)) : (document[_0x5d61bf(0x425)](_0x5d61bf(0x525))[_0x5d61bf(0x455)] = '<svg\x20class=\x22hover_gray_fill\x22\x20onclick=\x22SortChange()\x22\x20style=\x22height:\x2030px;\x20width:\x2030px\x22\x20viewBox=\x220\x200\x2016\x2016\x22\x20fill=\x22none\x22\x20xmlns=\x22http://www.w3.org/2000/svg\x22><g\x20id=\x22SVGRepo_bgCarrier\x22\x20stroke-width=\x220\x22></g><g\x20id=\x22SVGRepo_tracerCarrier\x22\x20stroke-linecap=\x22round\x22\x20stroke-linejoin=\x22round\x22></g><g\x20id=\x22SVGRepo_iconCarrier\x22>\x20<path\x20d=\x22M6\x208L2\x208L2\x206L8\x205.24536e-07L14\x206L14\x208L10\x208L10\x2016L6\x2016L6\x208Z\x22\x20fill=\x22#ffffff\x22></path>\x20</g></svg>',
    document[_0x5d61bf(0x425)](_0x5d61bf(0x525))['id'] = _0x5d61bf(0x614),
    inv_sort = _0x5d61bf(0x629),
    SiteInventory(![]));
}
async function SiteInventory(_0x86abd0) {
    const _0x42bcfa = _0x25819d;
    document[_0x42bcfa(0x425)](_0x42bcfa(0x364))[_0x42bcfa(0x455)] = '',
    position_selected = 0x1;
    if (_0x86abd0 === ![]) {} else {
        document[_0x42bcfa(0x425)](_0x42bcfa(0x3fd))[_0x42bcfa(0x455)] = '',
        site_inventory_select = [],
        site_inventory_select_total = 0x0,
        document[_0x42bcfa(0x425)](_0x42bcfa(0x284))[_0x42bcfa(0x31e)] = 'Selected\x20$' + (site_inventory_select_total / 0x64)[_0x42bcfa(0x3ac)](0x2);
        let _0x13c47e = await fetch(_0x42bcfa(0x4aa));
        site_inventory_data = await _0x13c47e['json']();
    }
    let _0x235f54 = site_inventory_data[_0x42bcfa(0x206)]
      , _0x3ad45e = '';
    inv_sort === _0x42bcfa(0x629) && (_0x235f54 = _0x235f54[_0x42bcfa(0x45e)]());
    let _0x29ab84 = {}
      , _0x2ac13d = document[_0x42bcfa(0x425)](_0x42bcfa(0x3fd))[_0x42bcfa(0x221)](_0x42bcfa(0x1b6));
    for (let _0x233238 = 0x0; _0x233238 < _0x2ac13d[_0x42bcfa(0x469)]; ++_0x233238) {
        let _0xdaf52d = JSON[_0x42bcfa(0x4dc)](_0x2ac13d[_0x233238]['innerText']);
        _0xdaf52d['id_']in _0x29ab84 ? _0x29ab84[_0xdaf52d[_0x42bcfa(0x374)]] = _0x29ab84[_0xdaf52d[_0x42bcfa(0x374)]] + 0x1 : _0x29ab84[_0xdaf52d[_0x42bcfa(0x374)]] = 0x1;
    }
    let _0x4c7388 = document[_0x42bcfa(0x425)](_0x42bcfa(0x4b4))[_0x42bcfa(0x452)];
    for (let _0x4991cf = 0x0; _0x4991cf < _0x235f54[_0x42bcfa(0x469)]; ++_0x4991cf) {
        if (_0x4c7388 != null) {
            if (_0x235f54[_0x4991cf][_0x42bcfa(0x290)][_0x42bcfa(0x26e)]()[_0x42bcfa(0x3b5)](_0x4c7388) === ![])
                continue;
        }
        let _0x22424a = _0x235f54[_0x4991cf][_0x42bcfa(0x176)];
        _0x235f54[_0x4991cf]['id_']in _0x29ab84 && (_0x22424a = _0x22424a - _0x29ab84[_0x235f54[_0x4991cf]['id_']]);
        let _0x50ccac = '';
        _0x22424a <= 0x0 && (_0x50ccac = _0x42bcfa(0x508));
        if (inv_sort === _0x42bcfa(0x195)) {
            if (_0x235f54[_0x4991cf][_0x42bcfa(0x17f)] > user_balance)
                continue;
        }
        _0x3ad45e = _0x3ad45e + _0x42bcfa(0x58d) + _0x235f54[_0x4991cf]['id_'] + _0x42bcfa(0x26c) + _0x50ccac + _0x42bcfa(0x27a) + _0x42bcfa(0x3ba) + _0x42bcfa(0x3ff) + JSON[_0x42bcfa(0x182)](_0x235f54[_0x4991cf]) + _0x42bcfa(0x450) + _0x42bcfa(0x4e8) + _0x42bcfa(0x33a) + _0x22424a + 'x' + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a' + _0x42bcfa(0x1a8) + _0x235f54[_0x4991cf][_0x42bcfa(0x290)] + '\x20|\x20$' + +(_0x235f54[_0x4991cf][_0x42bcfa(0x17f)] / 0x64)[_0x42bcfa(0x3ac)](0x2) + _0x42bcfa(0x1c4) + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<img\x20style=\x22height:\x2075px\x22\x20loading=\x22lazy\x22\x20src=\x22https://community.cloudflare.steamstatic.com/economy/image/class/252490/' + _0x235f54[_0x4991cf][_0x42bcfa(0x374)] + _0x42bcfa(0x256) + _0x42bcfa(0x234) + _0x42bcfa(0x207) + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20$' + (_0x235f54[_0x4991cf][_0x42bcfa(0x17f)] / 0x64)[_0x42bcfa(0x3ac)](0x2) + '\x0a' + _0x42bcfa(0x234) + _0x42bcfa(0x1fe) + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>';
    }
    document['getElementById'](_0x42bcfa(0x364))[_0x42bcfa(0x455)] = _0x3ad45e,
    EnableToolTips('site_inventory');
}
async function SiteInventorySelect(_0x342076) {
    const _0x26a513 = _0x25819d;
    let _0x2a56b0 = JSON[_0x26a513(0x4dc)](_0x342076[_0x26a513(0x221)]('inv_data')[0x0][_0x26a513(0x31e)]);
    site_inventory_select[_0x26a513(0x1d1)](_0x2a56b0[_0x26a513(0x374)]),
    site_inventory_select_total = site_inventory_select_total + _0x2a56b0[_0x26a513(0x17f)];
    let _0x17b010 = document['getElementById'](_0x26a513(0x3fd))[_0x26a513(0x455)];
    if (document[_0x26a513(0x425)](_0x26a513(0x3fd))[_0x26a513(0x221)]('hover_item')[_0x26a513(0x469)] >= 0x14)
        return await Notification(_0x26a513(0x46c), _0x26a513(0x2be));
    let _0x4f586b = Number(_0x342076['getElementsByClassName'](_0x26a513(0x564))[0x0][_0x26a513(0x31e)]['slice'](0x0, -0x1));
    _0x342076[_0x26a513(0x221)](_0x26a513(0x564))[0x0][_0x26a513(0x31e)] = _0x4f586b - 0x1 + 'x',
    _0x4f586b - 0x1 === 0x0 && (_0x342076['style'][_0x26a513(0x4bf)] = _0x26a513(0x508)),
    document[_0x26a513(0x425)](_0x26a513(0x284))['innerText'] = _0x26a513(0x59b) + (site_inventory_select_total / 0x64)[_0x26a513(0x3ac)](0x2),
    _0x17b010 = _0x17b010 + _0x26a513(0x1a2) + _0x26a513(0x3ba) + _0x26a513(0x3ff) + JSON[_0x26a513(0x182)](_0x2a56b0) + '</div>' + _0x26a513(0x4e8) + _0x26a513(0x53c) + _0x26a513(0x234) + _0x26a513(0x23e) + _0x26a513(0x542) + _0x2a56b0[_0x26a513(0x374)] + _0x26a513(0x256) + _0x26a513(0x234) + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20style=\x22text-align:\x20center;\x20font-size:\x2016px;\x20color:\x20white;\x20font-weight:\x20bold\x22>\x0a' + _0x26a513(0x3b6) + (_0x2a56b0[_0x26a513(0x17f)] / 0x64)['toFixed'](0x2) + '\x0a' + _0x26a513(0x234) + _0x26a513(0x1fe) + _0x26a513(0x4a5),
    document[_0x26a513(0x425)](_0x26a513(0x3fd))[_0x26a513(0x455)] = _0x17b010;
}
async function SiteInventorySelect2(_0x5c1507) {
    const _0x3995e7 = _0x25819d;
    let _0x5b32da = JSON[_0x3995e7(0x4dc)](_0x5c1507[_0x3995e7(0x221)](_0x3995e7(0x1b6))[0x0][_0x3995e7(0x31e)]);
    const _0x33fbad = site_inventory_select[_0x3995e7(0x29f)](_0x5b32da[_0x3995e7(0x374)]);
    site_inventory_select[_0x3995e7(0x1a9)](_0x33fbad, 0x1),
    site_inventory_select_total = site_inventory_select_total - _0x5b32da[_0x3995e7(0x17f)],
    _0x5c1507[_0x3995e7(0x221)]('item_amount')[0x0]['innerText'] = Number(_0x5c1507[_0x3995e7(0x221)](_0x3995e7(0x564))[0x0]['innerText'][_0x3995e7(0x61f)](0x0, -0x1)) - 0x1 + 'x',
    Number(_0x5c1507[_0x3995e7(0x221)]('item_amount')[0x0]['innerText']['slice'](0x0, -0x1)) === 0x0 && _0x5c1507['remove'](),
    document[_0x3995e7(0x425)]('site_inventory_selected')[_0x3995e7(0x31e)] = _0x3995e7(0x59b) + (site_inventory_select_total / 0x64)[_0x3995e7(0x3ac)](0x2),
    document[_0x3995e7(0x425)](_0x3995e7(0x24d) + _0x5b32da[_0x3995e7(0x374)])[_0x3995e7(0x379)][_0x3995e7(0x4bf)] = '',
    document['getElementById'](_0x3995e7(0x24d) + _0x5b32da[_0x3995e7(0x374)])[_0x3995e7(0x221)](_0x3995e7(0x564))[0x0][_0x3995e7(0x31e)] = Number(document[_0x3995e7(0x425)]('siteinventory_' + _0x5b32da[_0x3995e7(0x374)])['getElementsByClassName'](_0x3995e7(0x564))[0x0][_0x3995e7(0x31e)][_0x3995e7(0x61f)](0x0, -0x1)) + 0x1 + 'x';
}
async function SiteInventoryJackpot() {
    const _0x4c4166 = _0x25819d;
    document[_0x4c4166(0x425)](_0x4c4166(0x16f))[_0x4c4166(0x379)][_0x4c4166(0x4bf)] = _0x4c4166(0x508),
    document[_0x4c4166(0x425)]('site_inventory_jackpot_confirm')[_0x4c4166(0x379)]['display'] = '';
}
async function SiteInventoryJackpotCancel() {
    const _0x2baffb = _0x25819d;
    document[_0x2baffb(0x425)](_0x2baffb(0x16f))['style'][_0x2baffb(0x4bf)] = '',
    document[_0x2baffb(0x425)](_0x2baffb(0x55b))[_0x2baffb(0x379)][_0x2baffb(0x4bf)] = 'none';
}
async function SiteInventoryBattle() {
    const _0x3d9ad7 = _0x25819d;
    document[_0x3d9ad7(0x425)](_0x3d9ad7(0x16f))[_0x3d9ad7(0x379)]['display'] = _0x3d9ad7(0x508),
    document[_0x3d9ad7(0x425)]('site_inventory_battle_confirm')['style'][_0x3d9ad7(0x4bf)] = '',
    SiteInventoryPositionSelect(0x1),
    document[_0x3d9ad7(0x425)](_0x3d9ad7(0x25f))[_0x3d9ad7(0x452)] = '200';
    let _0xc6bde2 = '';
    for (let _0x4d82ff = 0x0; _0x4d82ff < 0x2; ++_0x4d82ff) {
        let _0x52d3f6 = _0x4d82ff + 0x1;
        _0xc6bde2 = _0xc6bde2 + _0x3d9ad7(0x4e0) + _0x52d3f6 + _0x3d9ad7(0x60d) + _0x52d3f6 + _0x3d9ad7(0x247) + _0x3d9ad7(0x523) + _0x3d9ad7(0x275);
    }
    document[_0x3d9ad7(0x425)]('siteinventory_players')[_0x3d9ad7(0x455)] = _0xc6bde2;
}
async function SiteInventoryBattleCancel() {
    const _0x562cf2 = _0x25819d;
    document['getElementById'](_0x562cf2(0x16f))[_0x562cf2(0x379)][_0x562cf2(0x4bf)] = '',
    document[_0x562cf2(0x425)](_0x562cf2(0x1ac))['style'][_0x562cf2(0x4bf)] = _0x562cf2(0x508);
}
async function SiteInventoryPositionSelect(_0x2d34e4) {
    const _0x4da59b = _0x25819d;
    position_selected = _0x2d34e4;
    for (let _0x420d7f = 0x1; _0x420d7f < [0x1, 0x2, 0x3, 0x4, 0x5]['length'] + 0x1; ++_0x420d7f) {
        let _0x5d756e = document['getElementById'](_0x4da59b(0x5c1) + _0x420d7f);
        if (_0x5d756e !== null) {
            if (_0x5d756e[_0x4da59b(0x379)]['justifyContent'] !== _0x4da59b(0x575))
                continue;
            _0x5d756e['innerHTML'] = _0x4da59b(0x45a) + _0x420d7f + _0x4da59b(0x25e);
        }
    }
    document[_0x4da59b(0x425)](_0x4da59b(0x5c1) + _0x2d34e4)[_0x4da59b(0x455)] = '<div\x20style=\x22height:\x2070px;\x20width:\x2070px;\x20border-radius:\x2050%;\x20border:\x202px\x20solid\x20rgba(84,\x20113,\x20185,\x200.7);\x20background-color:\x20rgba(113,250,140,\x200.5);\x20cursor:\x20pointer\x22></div>';
}
async function ShopJackpot() {
    const _0x267c23 = _0x25819d;
    let _0x480f27 = await fetch(_0x267c23(0x3f4), {
        'headers': {
            'Accept': _0x267c23(0x55e),
            'Content-Type': 'application/json'
        },
        'method': 'POST',
        'body': JSON['stringify']({
            'items': site_inventory_select
        })
    })
      , _0x19d3c0 = await _0x480f27[_0x267c23(0x2ee)]();
    _0x19d3c0[_0x267c23(0x484)] === ![] ? Notification(_0x19d3c0[_0x267c23(0x206)], _0x267c23(0x2be)) : Notification(_0x19d3c0[_0x267c23(0x206)], 'green'),
    SiteInventoryJackpotCancel(),
    SiteInventory(),
    Balance();
}
async function ShopBattle() {
    const _0xb16b3 = _0x25819d;
    let _0x153a66 = document[_0xb16b3(0x425)](_0xb16b3(0x25f));
    _0x153a66 = Math[_0xb16b3(0x263)](Number(_0x153a66[_0xb16b3(0x452)] / 0x64));
    let _0x224dda = await fetch('/api/shop_battle', {
        'headers': {
            'Accept': 'application/json',
            'Content-Type': _0xb16b3(0x55e)
        },
        'method': _0xb16b3(0x24e),
        'body': JSON[_0xb16b3(0x182)]({
            'items': site_inventory_select,
            'pos': position_selected,
            'players': _0x153a66
        })
    })
      , _0xb8086a = await _0x224dda[_0xb16b3(0x2ee)]();
    _0xb8086a[_0xb16b3(0x484)] === ![] ? Notification(_0xb8086a[_0xb16b3(0x206)], 'red') : Notification(_0xb8086a[_0xb16b3(0x206)], _0xb16b3(0x49a)),
    SiteInventoryBattleCancel(),
    SiteInventory(),
    Balance();
}
async function CallBotTimeOut(_0x141430) {
    const _0x40ed57 = _0x25819d;
    await new Promise(_0x3dfd65 => setTimeout(_0x3dfd65, 0x5dc));
    for (let _0x25884c = 0x0; _0x25884c < _0x141430[_0x40ed57(0x469)]; ++_0x25884c) {
        _0x141430[_0x25884c]['className'] = _0x40ed57(0x2b0);
    }
}
async function CallBot(_0x5b9571, _0x45cea8) {
    const _0x587f18 = _0x25819d;
    let _0x2d78c2 = document[_0x587f18(0x221)](_0x587f18(0x346));
    for (let _0x43ac77 = 0x0; _0x43ac77 < _0x2d78c2[_0x587f18(0x469)]; ++_0x43ac77) {
        _0x2d78c2[_0x43ac77][_0x587f18(0x509)] = _0x587f18(0x314);
    }
    CallBotTimeOut(_0x2d78c2);
    let _0x3f9913 = await fetch(_0x587f18(0x5f6), {
        'headers': {
            'Accept': _0x587f18(0x55e),
            'Content-Type': _0x587f18(0x55e)
        },
        'method': _0x587f18(0x24e),
        'body': JSON[_0x587f18(0x182)]({
            'game_id': _0x5b9571
        })
    })
      , _0x18ad1f = await _0x3f9913[_0x587f18(0x2ee)]();
    _0x18ad1f[_0x587f18(0x484)] === ![] ? Notification(_0x18ad1f[_0x587f18(0x206)], _0x587f18(0x2be)) : Notification(_0x18ad1f[_0x587f18(0x206)], _0x587f18(0x49a));
}
async function GiftCards() {
    const _0x57eebc = _0x25819d;
    CloseAllModals(),
    AffiliateData();
    let _0x322e5a = new bootstrap[(_0x57eebc(0x488))](document['getElementById'](_0x57eebc(0x32f)),{});
    _0x322e5a['show']();
}
async function GiftCardRedeem() {
    const _0x2806ea = _0x25819d;
    let _0x5e5822 = document[_0x2806ea(0x425)](_0x2806ea(0x2bf))[_0x2806ea(0x452)];
    if (_0x5e5822 === '')
        return await Notification('Input\x20a\x20code', 'red');
    let _0x1fb119 = await fetch('/api/giftcard', {
        'headers': {
            'Accept': _0x2806ea(0x55e),
            'Content-Type': _0x2806ea(0x55e)
        },
        'method': _0x2806ea(0x24e),
        'body': JSON[_0x2806ea(0x182)]({
            'code': _0x5e5822
        })
    })
      , _0x52caae = await _0x1fb119[_0x2806ea(0x2ee)]();
    _0x52caae['success'] === ![] ? Notification(_0x52caae[_0x2806ea(0x206)], 'red') : Notification(_0x52caae[_0x2806ea(0x206)], _0x2806ea(0x49a));
}
async function DoubleDown(_0x4d8585) {
    const _0x557fcd = _0x25819d;
    _0x4d8585[_0x557fcd(0x509)] = _0x557fcd(0x25b);
    let _0x4815ca = await fetch('/api/double_down')
      , _0x3b99e0 = await _0x4815ca[_0x557fcd(0x2ee)]();
    User(),
    _0x3b99e0['success'] === !![] && Notification(_0x3b99e0[_0x557fcd(0x206)], _0x557fcd(0x49a)),
    _0x4d8585[_0x557fcd(0x509)] = _0x557fcd(0x2c9);
}
async function Connect() {
    const _0x50680f = _0x25819d;
    CloseAllModals();
    let _0x55bab7 = new bootstrap['Modal'](document[_0x50680f(0x425)](_0x50680f(0x2f3)),{});
    _0x55bab7[_0x50680f(0x1ff)]();
}
async function findItems(_0x281c36, _0xc9c8c5) {
    const _0x333b8c = _0x25819d;
    let _0xb44aa5 = []
      , _0x5dc50a = 0x0;
    for (let _0x20ad1b = 0x0; _0x20ad1b < _0x281c36[_0x333b8c(0x469)]; _0x20ad1b++) {
        _0xb44aa5['push'](_0x281c36[_0x20ad1b]),
        _0x5dc50a = _0x5dc50a + _0x281c36[_0x20ad1b][_0x333b8c(0x17f)];
        if (_0x5dc50a <= _0xc9c8c5 * 1.09 && _0x5dc50a >= _0xc9c8c5 * 0.91)
            return _0xb44aa5;
        if (_0x5dc50a > _0xc9c8c5 * 1.09)
            return [];
        if (_0xb44aa5[_0x333b8c(0x469)] === 0x14)
            return [];
    }
    return [];
}
async function itemsToJoinFinder(_0x4e0da5, _0x5ee482) {
    const _0x6936e3 = _0x25819d;
    _0x4e0da5[_0x6936e3(0x45e)]();
    for (let _0x421416 = 0x0; _0x421416 < _0x4e0da5[_0x6936e3(0x469)]; _0x421416++) {
        let _0x20781f = await findItems(_0x4e0da5, _0x5ee482);
        if (_0x20781f[_0x6936e3(0x469)] > 0x0)
            return _0x20781f;
        let _0x20e0cf = _0x4e0da5[0x0];
        _0x4e0da5 = _0x4e0da5[_0x6936e3(0x61f)](0x1),
        _0x4e0da5[_0x6936e3(0x1d1)](_0x20e0cf);
    }
    return [];
}
async function itemsToJoinFinder2(_0x53d826, _0xf4c116) {
    const _0x1ecc35 = _0x25819d;
    for (let _0x49aead = 0x0; _0x49aead < 0x1f4; _0x49aead++) {
        _0x53d826[_0x1ecc35(0x525)]( () => Math['random']() - 0.5);
        let _0x1662c8 = await findItems(_0x53d826, _0xf4c116);
        if (_0x1662c8[_0x1ecc35(0x469)] > 0x0)
            return _0x1662c8;
    }
    return [];
}
async function AutoSelect(_0xc2be44, _0x14426b) {
    const _0x4a8870 = _0x25819d;
    let _0x55de65 = document['getElementById']('inventory_data')['getElementsByClassName']('hover_item')
      , _0x2d5d61 = [];
    for (let _0x326413 = 0x0; _0x326413 < _0x55de65[_0x4a8870(0x469)]; _0x326413++) {
        let _0x48d775 = JSON[_0x4a8870(0x4dc)](_0x55de65[_0x326413][_0x4a8870(0x221)](_0x4a8870(0x1b6))[0x0][_0x4a8870(0x31e)]);
        _0x55de65[_0x326413][_0x4a8870(0x379)]['backgroundColor'] === _0x4a8870(0x565) && _0x55de65[_0x326413][_0x4a8870(0x296)](),
        _0x48d775[_0x4a8870(0x61e)] = _0x55de65[_0x326413],
        _0x2d5d61[_0x4a8870(0x1d1)](_0x48d775);
    }
    let _0x95e12b = _0x2d5d61[_0x4a8870(0x61f)]()
      , _0x2abc57 = await itemsToJoinFinder2(_0x2d5d61, _0xc2be44);
    _0x2abc57[_0x4a8870(0x469)] === 0x0 && (_0x2abc57 = await itemsToJoinFinder(_0x95e12b, _0xc2be44));
    if (_0x2abc57[_0x4a8870(0x469)] === 0x0)
        await Notification(_0x4a8870(0x51a), _0x4a8870(0x2be));
    else {
        for (let _0xd0db0b = 0x0; _0xd0db0b < _0x2abc57[_0x4a8870(0x469)]; _0xd0db0b++) {
            _0x2abc57[_0xd0db0b][_0x4a8870(0x61e)]['click']();
        }
        await Notification(_0x2abc57[_0x4a8870(0x469)] + _0x4a8870(0x1b2), _0x4a8870(0x49a));
    }
}
async function SortAfford() {
    const _0x139151 = _0x25819d;
    inv_sort === 'high_afford' ? (inv_sort = _0x139151(0x1c3),
    document['getElementById'](_0x139151(0x51b))[_0x139151(0x379)][_0x139151(0x41a)] = '') : (inv_sort = 'high_afford',
    document['getElementById'](_0x139151(0x51b))[_0x139151(0x379)][_0x139151(0x41a)] = _0x139151(0x5a1)),
    SiteInventory(![]);
}
async function CloseAnnouncement() {
    const _0x58d51a = _0x25819d;
    document['getElementById'](_0x58d51a(0x30d))[_0x58d51a(0x379)][_0x58d51a(0x4bf)] = _0x58d51a(0x508);
}
$(document)[_0x25819d(0x2ae)](function() {
    const _0x4e53dd = _0x25819d;
    jQuery(document)[_0x4e53dd(0x2ae)](function(_0x13e4d0) {
        const _0x216606 = _0x4e53dd;
        _0x13e4d0(_0x216606(0x536))['on'](_0x216606(0x296), function() {
            const _0x270f1d = _0x216606;
            var _0xd05491 = Math['random']();
            _0x13e4d0(_0x270f1d(0x536))[_0x270f1d(0x258)](),
            _0x13e4d0(_0x270f1d(0x536))[_0x270f1d(0x28c)](_0x270f1d(0x377)),
            setTimeout(function() {
                const _0x510f34 = _0x270f1d;
                _0xd05491 <= 0.5 ? (_0x13e4d0(_0x510f34(0x536))['addClass'](_0x510f34(0x444)),
                _0x13e4d0(_0x510f34(0x536))[_0x510f34(0x28c)](_0x510f34(0x377))) : (_0x13e4d0(_0x510f34(0x536))['addClass'](_0x510f34(0x482)),
                _0x13e4d0(_0x510f34(0x536))['addClass']('coin'));
            }, 0x64);
        });
    }),
    jQuery(document)['ready'](function(_0x1ecedc) {
        const _0x1fedca = _0x4e53dd;
        _0x1ecedc(_0x1fedca(0x5de))['on'](_0x1fedca(0x296), function() {
            const _0x4c5a56 = _0x1fedca;
            var _0x4630a3 = Math[_0x4c5a56(0x309)]();
            _0x1ecedc('#coin2')['removeClass'](),
            _0x1ecedc(_0x4c5a56(0x5de))[_0x4c5a56(0x28c)](_0x4c5a56(0x377)),
            setTimeout(function() {
                const _0x31ad3e = _0x4c5a56;
                _0x4630a3 <= 0.5 ? (_0x1ecedc(_0x31ad3e(0x5de))['addClass'](_0x31ad3e(0x444)),
                _0x1ecedc(_0x31ad3e(0x5de))[_0x31ad3e(0x28c)](_0x31ad3e(0x377))) : (_0x1ecedc('#coin2')[_0x31ad3e(0x28c)](_0x31ad3e(0x482)),
                _0x1ecedc(_0x31ad3e(0x5de))[_0x31ad3e(0x28c)](_0x31ad3e(0x377)));
            }, 0x64);
        });
    }),
    jQuery(document)[_0x4e53dd(0x2ae)](function(_0x294a9d) {
        const _0xc5e88e = _0x4e53dd;
        _0x294a9d(_0xc5e88e(0x2a3))['on'](_0xc5e88e(0x296), function() {
            const _0x382f24 = _0xc5e88e;
            var _0x50db67 = Math[_0x382f24(0x309)]();
            _0x294a9d(_0x382f24(0x2a3))[_0x382f24(0x258)](),
            _0x294a9d(_0x382f24(0x2a3))['addClass'](_0x382f24(0x377)),
            setTimeout(function() {
                const _0x463507 = _0x382f24;
                _0x50db67 <= 0.5 ? (_0x294a9d(_0x463507(0x2a3))[_0x463507(0x28c)](_0x463507(0x444)),
                _0x294a9d('#coin3')[_0x463507(0x28c)](_0x463507(0x377))) : (_0x294a9d('#coin3')[_0x463507(0x28c)](_0x463507(0x482)),
                _0x294a9d(_0x463507(0x2a3))['addClass'](_0x463507(0x377)));
            }, 0x64);
        });
    }),
    jQuery(document)[_0x4e53dd(0x2ae)](function(_0x245186) {
        const _0x4bb2b8 = _0x4e53dd;
        _0x245186(_0x4bb2b8(0x3f8))['on'](_0x4bb2b8(0x296), function() {
            const _0x21a158 = _0x4bb2b8;
            var _0x2a0adc = Math['random']();
            _0x245186(_0x21a158(0x3f8))[_0x21a158(0x258)](),
            _0x245186('#coin4')['addClass']('coin'),
            setTimeout(function() {
                const _0x2a84ae = _0x21a158;
                _0x2a0adc <= 0.5 ? (_0x245186('#coin4')[_0x2a84ae(0x28c)](_0x2a84ae(0x444)),
                _0x245186(_0x2a84ae(0x3f8))['addClass'](_0x2a84ae(0x377))) : (_0x245186(_0x2a84ae(0x3f8))[_0x2a84ae(0x28c)](_0x2a84ae(0x482)),
                _0x245186(_0x2a84ae(0x3f8))['addClass'](_0x2a84ae(0x377)));
            }, 0x64);
        });
    }),
    jQuery(document)['ready'](function(_0x262451) {
        const _0x4a86a4 = _0x4e53dd;
        _0x262451(_0x4a86a4(0x1a4))['on'](_0x4a86a4(0x296), function() {
            const _0x297afb = _0x4a86a4;
            var _0x21ddbc = Math[_0x297afb(0x309)]();
            _0x262451(_0x297afb(0x1a4))['removeClass'](),
            _0x262451(_0x297afb(0x1a4))[_0x297afb(0x28c)](_0x297afb(0x377)),
            setTimeout(function() {
                const _0x1a28ff = _0x297afb;
                _0x21ddbc <= 0.5 ? (_0x262451(_0x1a28ff(0x1a4))[_0x1a28ff(0x28c)](_0x1a28ff(0x444)),
                _0x262451(_0x1a28ff(0x1a4))[_0x1a28ff(0x28c)](_0x1a28ff(0x377))) : (_0x262451(_0x1a28ff(0x1a4))[_0x1a28ff(0x28c)](_0x1a28ff(0x482)),
                _0x262451(_0x1a28ff(0x1a4))[_0x1a28ff(0x28c)](_0x1a28ff(0x377)));
            }, 0x64);
        });
    });
});


// --- Added Profile Functions ---

function saveTradeUrl() {
  const tradeUrl = document.getElementById("trade_url").value.trim();
  const feedback = document.getElementById("trade_url_feedback");

  if (!tradeUrl || !tradeUrl.startsWith("https://steamcommunity.com/tradeoffer/new/")) {
    feedback.innerHTML = "⚠️ Please enter a valid Steam Trade URL.";
    feedback.className = "small text-warning";
    return;
  }

  fetch("/api/trade_url", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ trade_url: tradeUrl })
  })
  .then(res => res.json())
  .then(data => {
    if (data.success) {
      feedback.innerHTML = "✅ Trade URL saved!";
      feedback.className = "small text-success";
    } else {
      feedback.innerHTML = "❌ Error saving trade URL.";
      feedback.className = "small text-danger";
    }
  });
}


// Updated joinBattle function
function joinBattle(id) {
  fetch(`/api/battles/join/${id}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({})
  })
    .then(r => r.json())
    .then(data => {
      if (data.success) {
        if (typeof loadBattles === "function") {
          loadBattles();
        }
      } else {
        alert(data.error || "Failed to join battle");
      }
    });
}

function autoSaveTradeUrl() {
  const url = document.getElementById("trade_url").value.trim();
  const feedback = document.getElementById("trade_url_feedback");

  if (!url) {
    feedback.textContent = "";
    return;
  }

  // Validate format
  if (!url.startsWith("https://steamcommunity.com/tradeoffer/new/?partner=")) {
    feedback.textContent = "❌ Invalid Steam trade URL.";
    feedback.className = "small text-danger mt-1";
    return;
  }

  // Save to backend
  fetch("/api/trade_url", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ trade_url: url })
  })
    .then(r => r.json())
    .then(data => {
      if (data.success) {
        feedback.textContent = "✅ Trade URL saved!";
        feedback.className = "small text-success mt-1";
      } else {
        feedback.textContent = "❌ Failed to save trade URL.";
        feedback.className = "small text-danger mt-1";
      }
    })
    .catch(() => {
      feedback.textContent = "❌ Network error.";
      feedback.className = "small text-danger mt-1";
    });
}
