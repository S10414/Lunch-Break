// 118巷午餐生存戰：共用設定（遊戲 index.html 與大螢幕 board.html 都會讀這個檔）
// 想改店家名稱、排隊時間，只要改這裡。
window.LUNCH118 = {
  SUPABASE_URL: 'https://qjuevgidreeexnrkiowc.supabase.co',
  // publishable key：只能「新增」與「讀取」lunch118_posts，不能修改或刪除，放在前端是安全的
  SUPABASE_KEY: 'sb_publishable_YchGuZhKtGQxqR7lk55k3A_R9T1aQQT',
  TABLE: 'lunch118_posts',

  // 店家（名稱是示意，可改成真實店名）
  // r1Queue：第一輪「沒有任何資訊」時的排隊分鐘數；cook：點餐到拿到餐的分鐘數
  // typical：店家小手冊裡「平常」的樣子；demo：沒有人回報時，即時回報顯示的示範值（排隊等級 0–3、座位 0–2）
  SHOPS: [
    { id: 'bento',  name: '排隊便當', emoji: '🍱', r1Queue: 22, cook: 2, typical: '12:20–12:40 最滿｜內用 10 位', demo: { queue: 3, seat: 2 } },
    { id: 'noodle', name: '牛肉麵',   emoji: '🍜', r1Queue: 18, cook: 6, typical: '出餐較慢｜內用 16 位',       demo: { queue: 2, seat: 1 } },
    { id: 'curry',  name: '咖哩飯',   emoji: '🍛', r1Queue: 15, cook: 4, typical: '12:40 後人變少｜內用 8 位',  demo: { queue: 1, seat: 2 } },
    { id: 'cvs',    name: '便利商店', emoji: '🏪', r1Queue: 6,  cook: 1, typical: '結帳快｜沒有內用座位', demo: { queue: 1, seat: 2 }, light: true },
  ],
  QUEUE_LEVELS: [
    { label: '不用排', min: 1 },
    { label: '人少',   min: 5 },
    { label: '中等',   min: 11 },
    { label: '很長',   min: 21 },
  ],
  SEAT_LEVELS: ['有空位', '剩少數', '客滿'],
};

(function () {
  const C = window.LUNCH118;
  const base = C.SUPABASE_URL + '/rest/v1/' + C.TABLE;
  const headers = { apikey: C.SUPABASE_KEY };
  C.api = {
    async add(row) {
      const r = await fetch(base, {
        method: 'POST',
        headers: Object.assign({ 'Content-Type': 'application/json', Prefer: 'return=minimal' }, headers),
        body: JSON.stringify(row),
      });
      if (!r.ok) throw new Error('add ' + r.status);
    },
    async list(query) {
      const r = await fetch(base + '?' + query, { headers });
      if (!r.ok) throw new Error('list ' + r.status);
      return r.json();
    },
  };
  C.shopById = (id) => C.SHOPS.find((s) => s.id === id);
  C.esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  // 每台手機一個匿名代號，用來算參與人數
  C.sid = (function () {
    try {
      let v = localStorage.getItem('lunch118_sid');
      if (!v) { v = Math.random().toString(36).slice(2, 12); localStorage.setItem('lunch118_sid', v); }
      return v;
    } catch (e) { return Math.random().toString(36).slice(2, 12); }
  })();
  // 由最近 30 分鐘的回報算出每家店「現在」的狀況
  C.summarize = function (rows) {
    const out = {};
    for (const s of C.SHOPS) {
      const rs = rows.filter((r) => r.kind === 'report' && r.shop === s.id && r.queue != null);
      if (!rs.length) continue;
      rs.sort((a, b) => (a.created_at < b.created_at ? 1 : -1));
      const top = rs.slice(0, 3);
      const q = Math.round(top.reduce((a, r) => a + r.queue, 0) / top.length);
      const seatRow = rs.find((r) => r.seat != null);
      out[s.id] = { queue: q, seat: seatRow ? seatRow.seat : null, n: rs.length, last: rs[0].created_at };
    }
    return out;
  };
  C.ago = function (iso) {
    const m = Math.max(0, Math.round((Date.now() - new Date(iso).getTime()) / 60000));
    return m < 1 ? '剛剛' : m + ' 分鐘前';
  };
})();
