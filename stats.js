/* สถิติของหน้าอควาเรียมขนฟู ส่งเข้า Google Analytics ชุดเดียวกับหน้าแรก (GTM-5QDRBVDV)
   โหลด Google เฉพาะคนที่กดยินยอม คำตอบจากหน้าแรกส่งต่อมากับลิงก์ จึงไม่ต้องถามซ้ำ */
(() => {
  if (location.hostname !== 'subsakana-th.github.io') return;            // ไม่นับหน้าทดสอบ
  const GTM = 'GTM-5QDRBVDV', KEY = 'subsakana-cookie';
  const get = () => { try { return localStorage.getItem(KEY); } catch { return null; } };
  const put = v => { try { localStorage.setItem(KEY, v); } catch {} };

  /* คำตอบและภาษาจากหน้าแรก แล้วลบออกจากลิงก์ทันที คนที่ได้ลิงก์ต่อจะได้ตอบเอง */
  const from = new URLSearchParams(location.hash.slice(1)), answer = from.get('ck');
  if (answer === 'yes' || answer === 'no') put(answer);
  if (location.hash) history.replaceState(null, '', location.pathname + location.search);
  const T = {
    th: ['ขอเก็บสถิติการเล่นด้วยคุกกี้ของ Google Analytics เช่น กดปุ่มอะไร เล่นกับปลาตัวไหน เพื่อดูว่าควรปรับตรงไหนต่อ', 'ไม่ยินยอม', 'ยินยอม', 'ตั้งค่าคุกกี้'],
    en: ['May we collect usage statistics with Google Analytics cookies, such as which buttons you press and which fish you play with? This helps us decide what to improve.', 'Decline', 'Accept', 'Cookie settings'],
    ja: ['Google アナリティクスのCookieで、押したボタンや遊んだ魚などの利用状況を記録してもよいですか？改善の参考にします。', '同意しない', '同意する', 'Cookieの設定'],
  };
  

  let on = false; const count = {};
  window.dataLayer = window.dataLayer || [];
  const gtag = window.gtag = window.gtag || function () { dataLayer.push(arguments); };
  // เหตุการณ์ละไม่เกิน 20 ครั้งต่อการเปิดหนึ่งครั้ง คนที่เล่นนานจะได้ไม่ทำให้ตัวเลขเพี้ยน
  const send = (name, data) => { if (on && (count[name] = (count[name] ?? 0) + 1) <= 20) gtag('event', name, data ?? {}); };
  const waiting = [];                                                  // สิ่งที่เกิดก่อนกดยินยอม: เก็บเฉพาะผลการโหลด
  const start = () => {
    if (on) return; on = true;
    gtag('consent', 'default', { ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied', analytics_storage: 'granted' });
    gtag('js', new Date());
    document.head.append(Object.assign(document.createElement('script'), { async: true, src: 'https://www.googletagmanager.com/gtm.js?id=' + GTM }));
    for (const w of waiting.splice(0)) send(...w);
  };
  const result = (...w) => on ? send(...w) : waiting.push(w);
  const GAME = location.pathname.includes('/keeper/'); window.keeperStat = send;   // เกมใน keeper/ ส่งเหตุการณ์ผ่านช่องนี้

  /* แถบขอความยินยอม */
  const css = document.createElement('style');
  css.textContent = `#ck{position:fixed;z-index:9;left:max(16px,env(safe-area-inset-left));bottom:max(16px,env(safe-area-inset-bottom));width:min(430px,calc(100vw - 32px));box-sizing:border-box;padding:18px 20px;background:var(--felt);color:var(--ink);border-radius:22px;box-shadow:0 8px 26px rgba(40,50,70,.28);font-size:14.5px;line-height:1.5}
#ck[hidden]{display:none}#ck p{margin:0 0 12px}#ck div{display:grid;grid-template-columns:1fr 1fr;gap:10px}#ck button{min-height:46px;border-radius:14px;background:#fff;border:2px solid var(--ink);font-weight:700;font-size:15px}#ck button:hover{background:var(--felt2)}
#ckset{margin-top:10px}@media(max-width:759px){#ck{bottom:calc(max(12px,env(safe-area-inset-bottom)) + 64px)}}`;
  document.head.append(css);
  const bar = document.createElement('section'); bar.id = 'ck'; bar.hidden = true;
  bar.innerHTML = '<p></p><div><button type="button"></button><button type="button"></button></div>';
  const [bNo, bYes] = bar.querySelectorAll('button'); document.body.append(bar);
  bYes.addEventListener('click', () => { put('yes'); bar.hidden = true; start(); });
  bNo.addEventListener('click', () => {
    put('no'); bar.hidden = true;
    for (const c of document.cookie.split(';')) { const n = c.split('=')[0].trim(); if (n.startsWith('_ga')) document.cookie = n + '=; Max-Age=0; path=/'; }
    if (on) location.reload();
  });
  const set = Object.assign(document.createElement('button'), { type: 'button', id: 'ckset', className: 'soft wide' });
  set.addEventListener('click', () => { bar.hidden = false; bNo.focus(); }); document.querySelector('#panel .scroll')?.append(set);
  const words = () => { const l = window.LANG in T ? window.LANG : 'en', [ask, no, yes, again] = T[l]; bar.lang = set.lang = l; bar.setAttribute('aria-label', again); bar.querySelector('p').textContent = ask; bNo.textContent = no; bYes.textContent = yes; set.textContent = again; };
  words(); addEventListener('reeflang', words);

  /* ปุ่มในหน้า */
  const BUTTONS = { feed: 'reef_feed', spa: 'reef_spa', tidy: 'reef_tidy', next: 'reef_look', whole: 'reef_look', above: 'reef_look', slow: 'reef_look', play: 'reef_panel', keeper: 'reef_open_keeper', home: 'reef_back_home', book: 'reef_book', book2: 'reef_book', cMore: 'reef_book', rosterBtn: 'reef_list', vote: 'reef_vote_open' };
  document.addEventListener('click', e => {
    const b = e.target.closest('button,a'); if (!b || GAME || b.closest('#ck')) return; const d = b.dataset;
    if (d.clip) send('reef_clip', { fish: d.fish, button: d.clip }); else if (d.lang) send('reef_language', { button: d.lang });
    else if (BUTTONS[b.id]) send(BUTTONS[b.id], { button: b.id });
    else if (d.time) send('reef_time', { button: d.time }); else if (d.water) send('reef_water', { button: d.water }); else if (d.mode) send('reef_hand', { button: d.mode }); else if (d.sound !== undefined) send('reef_sound', { button: b.getAttribute('aria-pressed') === 'true' ? 'on' : 'off' });
  });
  /* การเล่นกับสัตว์ หน้าเล่นเรียก onReef ทุกครั้งที่มีเหตุการณ์ เลือกเก็บเฉพาะที่คนทำเอง */
  const PLAY = { pet: 'reef_pet', follow: 'reef_follow', grab: 'reef_drag', nibble: 'reef_call', coat: 'reef_coat', match: 'reef_coat', add: 'reef_add', star: 'reef_star', remove: 'reef_remove' }, last = {};
  window.onReef = (what, who) => {
    if (what === 'photo' || what === 'share') return send('reef_' + what, { button: who }); if (what === 'vote') return send('reef_vote', { fish: who });
    if (!PLAY[what]) return; const fish = window.reef?.ANIMALS.find(a => a.name === who)?.K.label ?? window.reef?.KINDS[who]?.label ?? who, k = what + fish, now = performance.now();
    if (now - (last[k] ?? -1e9) < 15000) return; last[k] = now; send(PLAY[what], { fish });
  };
  /* โหลดได้หรือไม่ และเครื่องไหวไหม */
  const t0 = performance.now(), wait = GAME ? 0 : setInterval(() => {
    if (window.reef) { clearInterval(wait); result('reef_start', { seconds: Math.round((performance.now() - t0) / 100) / 10 }); setTimeout(() => { if (window.reef.level() >= 3) send('reef_slow_device'); }, 40000); }
    else if (document.getElementById('loadX')) { clearInterval(wait); result('reef_failed', { button: 'no_webgl' }); }
    else if (document.getElementById('load')?.dataset.fail) { clearInterval(wait); result('reef_failed', { button: 'load_error' }); }
  }, 250);

  const saved = get(); if (saved === 'yes') start(); else if (saved !== 'no') bar.hidden = false;
})();
