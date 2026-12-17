// 118巷午餐生存戰：共用設定（遊戲 index.html 與大螢幕 board.html 都會讀這個檔）
window.LUNCH118 = {
  SUPABASE_URL: 'https://qjuevgidreeexnrkiowc.supabase.co',
  // publishable key：只能新增與讀取遊戲紀錄、只能新增（不能讀取）工作坊報名，放在前端是安全的
  SUPABASE_KEY: 'sb_publishable_YchGuZhKtGQxqR7lk55k3A_R9T1aQQT',
  TABLE: 'lunch118_posts',
  SIGNUP_TABLE: 'lunch118_signups',

  // ---------------------------------------------------------------
  // 巷子：照第二組「118巷南半段」地圖。y 是地圖上的縱向位置（數字越大越靠南、越靠巷口），
  // side：W 西側（往北走時在左手邊）／E 東側（右手邊）。
  // ---------------------------------------------------------------
  // 可以進去排隊的店（排隊人數、出餐時間、桌數為示意）
  SHOPS: [
    { id: 'amon',    name: '阿孟石碗燒河粉', short: '阿孟', side: 'E', y: 1100, queue: [11, 15], serve: 1.0,  cook: 5, tables: [4, 4, 2, 2, 4],
      sign: { bg: '#F7F6F1', fg: '#D52B2E', lines: ['阿孟', '石碗燒河粉'], sub: 'Phở MANH 越南小吃店' } },
    { id: 'liji',    name: '李記水餃',       short: '李記', side: 'W', y: 880,  queue: [12, 16], serve: 1.05, cook: 6, tables: [4, 4, 6, 2, 2],
      sign: { bg: '#FFFFFF', fg: '#E02B2B', lines: ['李記水餃'], vertical: true, awning: '#2E7D4F' } },
    { id: 'wujiu',   name: '五九麵館',       short: '五九', side: 'E', y: 735,  queue: [14, 18], serve: 1.0,  cook: 4, tables: [4, 4, 4, 2, 2, 2],
      sign: { bg: '#ECEEF0', fg: '#2B8C9E', lines: ['五九麵館'], sub: 'NOODLE SPECIALTY' } },
    { id: 'impasta', name: "I'm Pasta",      short: "I'm Pasta", side: 'W', y: 698, queue: [11, 15], serve: 1.2, cook: 7, tables: [2, 2, 2, 4, 4, 2],
      sign: { bg: '#1E2A4D', fg: '#FFFFFF', lines: ["I'm PASTA"], sub: "Once, I hate Pasta. Now, it's my life.", oval: true, glow: '#C8322E' } },
    // 以下 16 家也可以排隊。招牌先用通用樣式，等拿到照片再換成真的樣子（sign 留空就會自動產生）
    { id: 'tw1',      name: '台灣第一麵',       side: 'E', y: 1150, queue: [6, 10],  serve: 0.8,  cook: 3, tables: [4, 4, 2, 2] },
    { id: 'dingding', name: '叮叮食堂',         side: 'E', y: 1124, queue: [5, 9],   serve: 0.9,  cook: 4, tables: [4, 4, 4, 2] },
    { id: 'erba',     name: '二八麵堂',         side: 'E', y: 1012, queue: [7, 11],  serve: 0.9,  cook: 4, tables: [4, 2, 2, 2, 4] },
    { id: 'linji',    name: '林記海南雞飯',     side: 'E', y: 960,  queue: [8, 12],  serve: 0.85, cook: 3, tables: [4, 4, 2, 2] },
    { id: 'xinjiye',  name: '鑫吉野烤肉飯',     side: 'E', y: 862,  queue: [9, 13],  serve: 0.8,  cook: 3, tables: [4, 2, 2, 2] },
    { id: 'xiaoxixi', name: '笑嘻嘻港式現炒飯館', side: 'E', y: 759, queue: [6, 10],  serve: 1.1,  cook: 6, tables: [4, 4, 4, 2] },
    { id: 'jiaxiang', name: '家湘精緻簡餐',     side: 'E', y: 606,  queue: [4, 8],   serve: 1.0,  cook: 5, tables: [4, 4, 2, 2, 2] },
    { id: 'mazu',     name: '馬祖麵館',         side: 'E', y: 500,  queue: [7, 11],  serve: 0.9,  cook: 4, tables: [4, 4, 2, 2] },
    { id: 'qiaowei',  name: '巧味快餐',         side: 'E', y: 327,  queue: [5, 9],   serve: 0.7,  cook: 2, tables: [4, 4, 4, 2] },
    { id: 'weiji',    name: '唯雞館',           side: 'E', y: 192,  queue: [4, 8],   serve: 0.9,  cook: 4, tables: [2, 2, 4, 2] },
    { id: 'congbao',  name: '蔥爆牛肉麵',       side: 'W', y: 935,  queue: [6, 10],  serve: 1.0,  cook: 5, tables: [4, 4, 2, 2] },
    { id: 'wenge',    name: '文哥巷仔口米粉湯', side: 'W', y: 600,  queue: [8, 12],  serve: 0.75, cook: 2, tables: [4, 4, 2, 2, 2] },
    { id: 'onegood',  name: 'ONE GOOD烤肉飯',   side: 'W', y: 515,  queue: [9, 13],  serve: 0.8,  cook: 3, tables: [2, 2, 4, 4] },
    { id: 'zhongcheng', name: '忠誠山東蔥油餅', side: 'W', y: 400,  queue: [5, 9],   serve: 0.7,  cook: 3, tables: [2, 2] },
    { id: 'haruya',   name: '餃子酒場 晴屋',    side: 'W', y: 342,  queue: [4, 8],   serve: 1.1,  cook: 6, tables: [2, 2, 4, 4, 2] },
    { id: 'laoge',    name: '老哥雞肉飯乾拌麵', side: 'W', y: 237,  queue: [6, 10],  serve: 0.8,  cook: 3, tables: [4, 4, 2, 2] },
  ],
  // 路口與巷弄（照 Google 地圖）：y 同上，sides 是往哪一側開，w 是寬度（公尺）
  CROSS: [
    { y: 315,  sides: ['W'],      w: 4.5, name: '118巷' },
    { y: 575,  sides: ['W', 'E'], w: 6,   name: '十字路口' },
    { y: 915,  sides: ['W'],      w: 4.5, name: '118巷52弄' },
    { y: 1185, sides: ['W'],      w: 4.5, name: '118巷54弄' },
  ],
  // 巷子裡的其他店面（只是街景，名稱照地圖）
  FILLERS: [
    { name: '倉家', side: 'E', y: 1063 },
    
    { name: '憶馬當鮮', side: 'E', y: 808 }, { name: '大易園早午餐', side: 'E', y: 783 }, 
    { name: '台南周氏冰鎮滷味', side: 'E', y: 523 }, 
    { name: '福州魚丸', side: 'E', y: 463 }, { name: '揚飛豆花', side: 'E', y: 437 }, 
    { name: 'Barkers', side: 'E', y: 293 }, { name: '滬賽雲泰料理', side: 'E', y: 148 },
    { name: 'tc shop', side: 'W', y: 1104, drink: true }, { name: 'EKI', side: 'W', y: 1068, drink: true }, 
    { name: 'COMEBUY', side: 'W', y: 640, drink: true }, 
    { name: '星藏室', side: 'W', y: 429 }, 
    { name: 'Oneway CAFE', side: 'W', y: 281, drink: true }, 
  ],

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
  C.sid = (function () {
    try {
      let v = localStorage.getItem('lunch118_sid');
      if (!v) { v = Math.random().toString(36).slice(2, 12); localStorage.setItem('lunch118_sid', v); }
      return v;
    } catch (e) { return Math.random().toString(36).slice(2, 12); }
  })();
  C.playStats = function (rows) {
    const plays = rows.filter((r) => r.kind === 'play');
    const n = plays.length;
    if (!n) return { n: 0 };
    const avg = (k) => plays.reduce((a, r) => a + (r[k] || 0), 0) / n;
    const full = plays.filter((r) => (r.ate || 0) >= 18).length;
    return { n, queued: avg('queued'), waited: avg('queued') + avg('cooked') + avg('seat_wait') + avg('walked'), ate: avg('ate'), fullPct: Math.round(full / n * 100) };
  };
})();
