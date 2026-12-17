// 118巷午餐生存戰：共用設定（遊戲 index.html 與大螢幕 board.html 都會讀這個檔）
// 想改店家、排隊人數、座位，只要改這裡。
window.LUNCH118 = {
  SUPABASE_URL: 'https://qjuevgidreeexnrkiowc.supabase.co',
  // publishable key：只能新增與讀取遊戲紀錄、只能新增（不能讀取）工作坊報名，放在前端是安全的
  SUPABASE_KEY: 'sb_publishable_YchGuZhKtGQxqR7lk55k3A_R9T1aQQT',
  TABLE: 'lunch118_posts',
  SIGNUP_TABLE: 'lunch118_signups',

  // 巷子裡的店：由巷口往裡走的順序（位置、人數、時間皆為示意）
  // queue：剛到時排隊人數範圍；serve：每服務一位客人要幾分鐘；cook：點完到拿到餐幾分鐘
  // tables：店內每張桌子的座位數；side：L 左邊 / R 右邊
  SHOPS: [
    { id: 'wujiu', name: '五九麵館',       short: ['五九', '麵館'],     side: 'L', color: '#B8432F', queue: [14, 18], serve: 1.0, cook: 4, tables: [4, 4, 4, 2, 2, 2] },
    { id: 'liji',  name: '李記水餃',       short: ['李記', '水餃'],     side: 'R', color: '#C0832A', queue: [12, 16], serve: 1.05, cook: 6, tables: [4, 4, 6, 2, 2] },
    { id: 'grape', name: '格瑞潘義大利麵', short: ['格瑞潘', '義大利麵'], side: 'L', color: '#5E7A3A', queue: [8, 12],  serve: 1.35, cook: 8, tables: [2, 2, 4, 4, 2] },
    { id: 'impasta', name: "I'm Pasta",    short: ["I'm", 'Pasta'],    side: 'R', color: '#35577A', queue: [11, 15], serve: 1.2,  cook: 7, tables: [2, 2, 2, 4, 4, 2] },
    { id: 'cvs',   name: '便利商店',       short: ['便利', '商店'],     side: 'L', color: '#7C8A8F', queue: [4, 6],   serve: 0.6,  cook: 0, tables: [], light: true },
  ],
  // 巷子裡其他不能進去的店面（只是街景）
  FILLERS: ['飲料', '影印', '文具', '住宅', '早餐（休息）', '服飾', '機車行', '住宅', '咖啡'],

  PAINS: ['人擠人走不動', '排隊太久', '找不到位子', '不知道哪家人少', '吃飯時間太趕'],
  SLOTS: ['平日 13:20 以後', '共同空堂', '都可以'],
};

(function () {
  const C = window.LUNCH118;
  const rest = C.SUPABASE_URL + '/rest/v1/';
  const headers = { apikey: C.SUPABASE_KEY };
  async function post(path, body, extra) {
    const r = await fetch(rest + path, {
      method: 'POST',
      headers: Object.assign({ 'Content-Type': 'application/json' }, headers, extra || {}),
      body: JSON.stringify(body),
    });
    if (!r.ok) throw new Error(path + ' ' + r.status);
    return r;
  }
  C.api = {
    add: (row) => post(C.TABLE, row, { Prefer: 'return=minimal' }),
    signup: (row) => post(C.SIGNUP_TABLE, row, { Prefer: 'return=minimal' }),
    async list(query) {
      const r = await fetch(rest + C.TABLE + '?' + query, { headers });
      if (!r.ok) throw new Error('list ' + r.status);
      return r.json();
    },
    async signupCount(since) {
      const r = await post('rpc/lunch118_signup_count', { since });
      return r.json();
    },
  };
  C.shopById = (id) => C.SHOPS.find((s) => s.id === id);
  C.esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  C.startOfToday = () => { const d = new Date(); d.setHours(0, 0, 0, 0); return d.toISOString(); };
  // 每台手機一個匿名代號，用來算參與人數
  C.sid = (function () {
    try {
      let v = localStorage.getItem('lunch118_sid');
      if (!v) { v = Math.random().toString(36).slice(2, 12); localStorage.setItem('lunch118_sid', v); }
      return v;
    } catch (e) { return Math.random().toString(36).slice(2, 12); }
  })();
  // 由當天的遊戲紀錄算出統計
  C.playStats = function (rows) {
    const plays = rows.filter((r) => r.kind === 'play');
    const n = plays.length;
    if (!n) return { n: 0 };
    const avg = (k) => plays.reduce((a, r) => a + (r[k] || 0), 0) / n;
    const full = plays.filter((r) => (r.ate || 0) >= 18).length;
    return { n, queued: avg('queued'), waited: avg('queued') + avg('cooked') + avg('seat_wait') + avg('walked'), ate: avg('ate'), fullPct: Math.round(full / n * 100) };
  };
})();
