/* รับดาวปลาและเซฟเกมจากที่อยู่เดิม (suphanutn.github.io/subsakana-website/reef/) ครั้งแรกที่เปิด แล้วลบออกจากลิงก์
   รับเฉพาะเมื่อมาจากหน้าเดิมจริง และไม่ทับของที่ใหม่กว่า */
(() => {
  const q = new URLSearchParams(location.hash.slice(1)), raw = q.get('move'); if (!raw) return; q.delete('move'); history.replaceState(null, '', location.pathname + location.search + (q.size ? '#' + q : ''));
  if (!document.referrer.startsWith('https://suphanutn.github.io/')) return;
  try {
    const d = JSON.parse(raw), at = v => { try { return JSON.parse(v).at || 0; } catch { return 0; } };
    for (const [k, v] of Object.entries(d)) {
      if (!/^(reef-star|reef-lang|reef-vote-[\w-]+|keeper:(guest|admin|opts|mode))$/.test(k) || typeof v !== 'string' || /[<>&]|\\"/.test(v)) continue;
      const old = localStorage.getItem(k); if (old === null || /^keeper:(guest|admin)$/.test(k) && at(v) > at(old)) localStorage.setItem(k, v);
    }
  } catch { }
})();
