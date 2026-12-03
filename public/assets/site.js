/* Red Flag Drama sitesi */
(function () {
  'use strict';
  const $ = (s, el = document) => el.querySelector(s);
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const IKON = {
    bayrak: '<svg viewBox="0 0 34 34" aria-hidden="true"><defs><linearGradient id="lg" x1="0" y1="34" x2="34" y2="0"><stop offset="0" stop-color="#ff9a00"/><stop offset=".45" stop-color="#ff2d55"/><stop offset="1" stop-color="#b21fe0"/></linearGradient></defs><rect width="34" height="34" rx="9" fill="url(#lg)"/><path d="M11 8v19" stroke="#fff" stroke-width="3.2" stroke-linecap="round"/><path d="M11 8h13l-3.2 5 3.2 5H11z" fill="#fff" stroke="#fff" stroke-width="2.4" stroke-linejoin="round"/></svg>',
    instagram: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/></svg>',
    tiktok: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 3v12.5a3.5 3.5 0 1 1-3.5-3.5"/><path d="M14 3c.6 2.6 2.4 4.2 5 4.5"/></svg>',
    youtube: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="2.5" y="5.5" width="19" height="13" rx="4"/><path d="M10 9.5v5l4.5-2.5z" fill="currentColor"/></svg>',
    oynat: '<svg viewBox="0 0 24 24" fill="#fff" aria-hidden="true"><path d="M7 4l13 8-13 8z"/></svg>',
    geri: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>',
    liste: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M4 6h16M4 12h16M4 18h16"/></svg>',
    paylas: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12v7h16v-7M12 3v12M7 8l5-5 5 5"/></svg>',
    yukari: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 15l6-6 6 6"/></svg>',
    asagi: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>',
  };
  let SITE = {}; let DIZILER = [];

  async function veriYukle() {
    const al = async (u, v) => { try { const r = await fetch(u, { cache: 'no-cache' }); return r.ok ? r.json() : v; } catch (e) { return v; } };
    const [s, d] = await Promise.all([al('data/site.json', {}), al('data/diziler.json', { diziler: [] })]);
    SITE = s || {}; DIZILER = (d && d.diziler) || [];
  }

  function kapak(b) { return b.kapak || `https://i.ytimg.com/vi/${encodeURIComponent(b.youtube)}/hqdefault.jpg`; }
  function sosyalLinkler(on = '') {
    return ['instagram', 'tiktok', 'youtube'].filter((k) => SITE[on + k]).map((k) =>
      `<a href="${esc(SITE[on + k])}" target="_blank" rel="noopener" aria-label="${k}">${IKON[k]}</a>`).join('');
  }

  function kabuk(aktif) {
    const ust = $('#ust');
    if (ust) {
      ust.className = 'ust';
      ust.innerHTML = `<div class="kap"><a class="marka" href="./">${IKON.bayrak}<span>Red Flag <b>Drama</b></span></a>
        <nav class="menu" aria-label="Ana menü"><a href="./" ${aktif === 'ana' ? 'aria-current="page"' : ''}>Ana sayfa</a><a href="./#diziler">Diziler</a><a href="./#yeni">Yeni bölümler</a></nav>
        <div class="sosyal">${sosyalLinkler()}</div></div>`;
    }
    const alt = $('#alt');
    if (alt) {
      alt.className = 'alt';
      alt.innerHTML = `<div class="kap"><span>© ${new Date().getFullYear()} Red Flag Drama · Tüm diziler yapay zekâ ile üretilmiş özgün kurgulardır.</span>
        <nav aria-label="Alt menü"><a href="hakkimizda.html">Hakkımızda</a><a href="gizlilik.html">Gizlilik</a><a href="kullanim-kosullari.html">Kullanım Koşulları</a><a href="iletisim.html">İletişim</a></nav></div>`;
    }
    $$('[data-eposta]').forEach((el) => { el.textContent = SITE.eposta || 'iletisim adresi yakında'; if (SITE.eposta) el.href = 'mailto:' + SITE.eposta; });
  }
  function $$(s, el = document) { return [...el.querySelectorAll(s)]; }

  let reklamYuklendi = false;
  function reklamAlani(ek = '') {
    if (SITE.adsense_client && SITE.adsense_slot) {
      if (!reklamYuklendi) {
        const sc = document.createElement('script');
        sc.async = true; sc.crossOrigin = 'anonymous';
        sc.src = 'https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=' + encodeURIComponent(SITE.adsense_client);
        document.head.append(sc); reklamYuklendi = true;
      }
      return `<div class="reklam dolu ${ek}"><ins class="adsbygoogle" style="display:block;width:100%" data-ad-client="${esc(SITE.adsense_client)}" data-ad-slot="${esc(SITE.adsense_slot)}" data-ad-format="auto" data-full-width-responsive="true"></ins></div>`;
    }
    return `<div class="reklam ${ek}">Yeni bölümleri kaçırma: bizi takip et<div class="sosyal" style="margin-left:12px">${sosyalLinkler()}</div></div>`;
  }
  function reklamlariDoldur(kok = document) {
    $$('ins.adsbygoogle:not([data-dolu])', kok).forEach((el) => { el.dataset.dolu = '1'; try { (window.adsbygoogle = window.adsbygoogle || []).push({}); } catch (e) { /* */ } });
  }

  function sonSeciminTanitim() {
    if (!(SITE.ss_instagram || SITE.ss_tiktok || SITE.ss_youtube)) return '';
    return `<div class="tanitim"><div><h3>Korku sever misin? 👁️</h3><p>Seçimli korku hikayeleri: sonunu sen seç. <b>Son Seçimin</b>'i takip et.</p></div>
      <div class="btnlar sosyal">${sosyalLinkler('ss_')}</div></div>`;
  }

  /* ---------------- Ana sayfa */
  function anaSayfa() {
    const ic = $('#icerik');
    if (!DIZILER.length) {
      ic.innerHTML = `<div class="bos kap"><h2>İlk bölümler çok yakında 🚩</h2><p>İhanet, intikam, aşk ve her bölümde bir red flag. Yayına girdiğimizde ilk sen haberdar ol.</p><div class="sosyal" style="justify-content:center;margin-top:16px">${sosyalLinkler()}</div></div><div class="kap">${sonSeciminTanitim()}</div>`;
      return;
    }
    const one = DIZILER[0];
    const yeniler = DIZILER.flatMap((d) => d.bolumler.map((b) => ({ ...b, d }))).sort((a, b) => (b.tarih || '').localeCompare(a.tarih || '')).slice(0, 14);
    document.title = 'Red Flag Drama · Kısa diziler, her gün yeni bölüm';
    ic.innerHTML = `
      <div class="hero"><div class="hero-arka" style="background-image:url('${esc(one.afis || kapak(one.bolumler[0]))}')"></div>
        <div class="kap"><a class="hero-afis" href="dizi.html?d=${encodeURIComponent(one.slug)}">${one.afis ? `<img src="${esc(one.afis)}" alt="${esc(one.baslik)} afişi">` : ''}</a>
        <div class="hero-yazi"><div class="etiketler"><span class="etiket yeni">YENİ BÖLÜM</span>${one.turler.map((t) => `<span class="etiket">${esc(t)}</span>`).join('')}<span class="etiket">${one.bolumler.length} bölüm</span></div>
        <h1>${esc(one.baslik)}</h1><p>${esc(one.ozet)}</p>
        <div class="btnlar"><a class="btn ana" href="izle.html?d=${encodeURIComponent(one.slug)}&b=${one.bolumler[0].no}">${IKON.oynat}1. bölümden izle</a>
        <a class="btn" href="izle.html?d=${encodeURIComponent(one.slug)}&b=${one.bolumler.at(-1).no}">Son bölüm</a></div></div></div></div>
      <div class="kap">
        <section id="yeni"><div class="bolum-bas"><h2>Yeni bölümler</h2></div>
          <div class="sira">${yeniler.map((b) => `<a class="bkart" href="izle.html?d=${encodeURIComponent(b.d.slug)}&b=${b.no}"><div class="gorsel"><img loading="lazy" src="${esc(kapak(b))}" alt=""><span class="no">Bölüm ${b.no}</span></div><b>${esc(b.baslik)}</b><small>${esc(b.d.baslik)}</small></a>`).join('')}</div></section>
        ${reklamAlani()}
        <section id="diziler"><div class="bolum-bas"><h2>Tüm diziler</h2></div>
          <div class="izgara">${DIZILER.map((d) => `<a class="dkart" href="dizi.html?d=${encodeURIComponent(d.slug)}"><div class="afis ${d.afis ? 'resimli' : ''}">${d.afis ? `<img loading="lazy" src="${esc(d.afis)}" alt="">` : esc(d.baslik)}</div><b>${esc(d.baslik)}</b><small>${esc(d.turler.join(' · '))} · ${d.bolumler.length} bölüm</small></a>`).join('')}</div></section>
        ${sonSeciminTanitim()}
      </div>`;
    reklamlariDoldur();
  }

  /* ---------------- Dizi sayfası */
  function diziSayfa() {
    const slug = new URLSearchParams(location.search).get('d');
    const d = DIZILER.find((x) => x.slug === slug);
    const ic = $('#icerik');
    if (!d) { ic.innerHTML = '<div class="bos kap"><h2>Dizi bulunamadı</h2><p><a href="./">Ana sayfaya dön</a></p></div>'; return; }
    document.title = `${d.baslik} · Red Flag Drama`;
    const meta = document.querySelector('meta[name="description"]'); if (meta) meta.content = d.ozet;
    ic.innerHTML = `
      <div class="hero"><div class="hero-arka" style="background-image:url('${esc(d.afis || kapak(d.bolumler[0]))}')"></div>
      <div class="kap"><div class="hero-afis">${d.afis ? `<img src="${esc(d.afis)}" alt="${esc(d.baslik)} afişi">` : ''}</div>
      <div class="hero-yazi"><div class="etiketler">${d.turler.map((t) => `<span class="etiket">${esc(t)}</span>`).join('')}<span class="etiket">${d.bolumler.length} bölüm</span></div>
      <h1>${esc(d.baslik)}</h1><p>${esc(d.ozet)}</p>
      ${d.karakterler && d.karakterler.length ? `<p style="font-size:15px;color:var(--soluk)">Karakterler: ${d.karakterler.map((k) => `<b style="color:#fff">${esc(k.ad)}</b> (${esc(k.rol)})`).join(', ')}</p>` : ''}
      <div class="btnlar"><a class="btn ana" href="izle.html?d=${encodeURIComponent(d.slug)}&b=${d.bolumler[0].no}">${IKON.oynat}İzlemeye başla</a></div></div></div></div>
      <div class="kap" style="max-width:900px"><section><h2>Bölümler</h2>
      <div class="liste-bolum">${d.bolumler.map((b) => `<a class="lb" href="izle.html?d=${encodeURIComponent(d.slug)}&b=${b.no}"><img loading="lazy" src="${esc(kapak(b))}" alt=""><div><b>Bölüm ${b.no}: ${esc(b.baslik)}</b><p>${esc(b.ozet)}</p></div></a>`).join('')}</div></section>
      ${reklamAlani()}</div>`;
    reklamlariDoldur();
  }

  /* ---------------- İzleme akışı */
  let ytHazir = false; const ytBekleyen = [];
  function ytYukle() {
    if (window.YT && window.YT.Player) { ytHazir = true; return; }
    window.onYouTubeIframeAPIReady = () => { ytHazir = true; ytBekleyen.splice(0).forEach((f) => f()); };
    const sc = document.createElement('script'); sc.src = 'https://www.youtube.com/iframe_api'; document.head.append(sc);
  }

  function izleSayfa() {
    document.body.classList.add('izle');
    const q = new URLSearchParams(location.search);
    const slug = q.get('d'); const basNo = Number(q.get('b') || 0);
    const d = DIZILER.find((x) => x.slug === slug) || DIZILER[0];
    const ic = $('#icerik');
    if (!d) { document.body.classList.remove('izle'); ic.innerHTML = '<div class="bos kap"><h2>Henüz bölüm yok</h2><p><a href="./">Ana sayfa</a></p></div>'; return; }
    let ogeler = d.bolumler.filter((b) => b.no >= basNo).map((b) => ({ b, d }));
    if (!ogeler.length) ogeler = d.bolumler.map((b) => ({ b, d }));
    DIZILER.filter((x) => x.slug !== d.slug).forEach((x) => ogeler.push({ b: x.bolumler[0], d: x, yeniDizi: true }));
    const slaytlar = [];
    ogeler.forEach((o, i) => { slaytlar.push(o); if ((i + 1) % 3 === 0 && i + 1 < ogeler.length) slaytlar.push({ reklam: true }); });
    ytYukle();
    let etkilesim = false;
    ic.innerHTML = `
      <div class="ust-cubuk"><a class="yuvarlak" href="dizi.html?d=${encodeURIComponent(d.slug)}" aria-label="Dizi sayfasına dön">${IKON.geri}</a>
        <a class="marka" href="./" style="pointer-events:auto">${IKON.bayrak}</a>
        <button class="yuvarlak" id="bolumler-ac" aria-label="Bölüm listesi">${IKON.liste}</button></div>
      <div class="yan-dugmeler"><button class="yuvarlak" id="onceki" aria-label="Önceki">${IKON.yukari}</button><button class="yuvarlak" id="paylas" aria-label="Paylaş">${IKON.paylas}</button><button class="yuvarlak" id="sonraki" aria-label="Sonraki">${IKON.asagi}</button></div>
      <div class="akis" id="akis">${slaytlar.map((s, i) => s.reklam ? `
        <div class="slayt reklam-slayt" data-i="${i}"><span class="etiket">Reklam</span>${reklamAlani()}<p style="color:var(--soluk);margin:0">Devam etmek için kaydır ↓</p></div>` : `
        <div class="slayt" data-i="${i}" data-yt="${esc(s.b.youtube)}"><div class="bulanik" style="background-image:url('${esc(kapak(s.b))}')"></div>
          <div class="cerceve"><img class="poster" src="${esc(kapak(s.b))}" alt="" loading="${i < 2 ? 'eager' : 'lazy'}">
          <button class="oynat" aria-label="Oynat"><span>${IKON.oynat}</span></button>
          <div class="slayt-bilgi">${s.yeniDizi ? '<span class="etiket yeni" style="font-size:12px">YENİ DİZİ</span>' : ''}<b>${esc(s.d.baslik)}</b><small>Bölüm ${s.b.no}: ${esc(s.b.baslik)}</small></div></div></div>`).join('')}</div>
      <div class="ipucu-kaydir" id="ipucu">Sonraki bölüm için kaydır ↓</div>
      <div class="cekmece" id="cekmece" hidden><div class="ic" role="dialog" aria-label="Bölümler"><div style="display:flex;justify-content:space-between;align-items:center"><h2 style="font-size:20px">${esc(d.baslik)}</h2><button class="yuvarlak" id="cekmece-kapat" aria-label="Kapat">✕</button></div>
        <div class="liste-bolum">${d.bolumler.map((b) => `<a class="lb" href="izle.html?d=${encodeURIComponent(d.slug)}&b=${b.no}"><img loading="lazy" src="${esc(kapak(b))}" alt=""><div><b>Bölüm ${b.no}</b><p>${esc(b.baslik)}</p></div></a>`).join('')}</div></div></div>`;
    reklamlariDoldur();
    const akis = $('#akis');
    let aktif = -1; let oyuncu = null;

    function durdur(sl) {
      if (oyuncu && oyuncu.destroy) { try { oyuncu.destroy(); } catch (e) { /* */ } }
      oyuncu = null;
      $$('.cerceve .oynatici, .cerceve iframe', akis).forEach((x) => x.remove());
      $$('.oynat', akis).forEach((x) => { x.hidden = false; });
      if (sl) { /* */ }
    }
    function oynat(sl) {
      const id = sl.dataset.yt; if (!id) return;
      durdur();
      const cer = $('.cerceve', sl);
      $('.oynat', sl).hidden = true;
      const kutu = document.createElement('div'); kutu.className = 'oynatici'; cer.append(kutu);
      const baslat = () => {
        if (window.YT && window.YT.Player) {
          oyuncu = new window.YT.Player(kutu, {
            videoId: id, host: 'https://www.youtube-nocookie.com',
            playerVars: { autoplay: 1, playsinline: 1, rel: 0, modestbranding: 1, mute: etkilesim ? 0 : 1 },
            events: { onStateChange: (e) => { if (e.data === 0) git(aktif + 1); } },
          });
        } else {
          kutu.outerHTML = `<iframe class="oynatici" src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}?autoplay=1&playsinline=1&rel=0&modestbranding=1&mute=${etkilesim ? 0 : 1}" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen title="Video"></iframe>`;
        }
      };
      if (ytHazir) baslat(); else { ytBekleyen.push(baslat); setTimeout(() => { if (!oyuncu && kutu.isConnected) baslat(); }, 2500); }
    }
    function git(i) {
      const hedef = $$('.slayt', akis)[i];
      if (hedef) hedef.scrollIntoView({ behavior: 'smooth' });
    }
    const gozlemci = new IntersectionObserver((girdiler) => {
      girdiler.forEach((g) => {
        if (g.isIntersecting && g.intersectionRatio > 0.6) {
          const i = Number(g.target.dataset.i);
          if (i === aktif) return;
          aktif = i;
          const s = slaytlar[i];
          if (s.reklam) { durdur(); return; }
          history.replaceState(null, '', `izle.html?d=${encodeURIComponent(s.d.slug)}&b=${s.b.no}`);
          document.title = `${s.d.baslik} · Bölüm ${s.b.no}`;
          if (etkilesim) oynat(g.target); else durdur();
          if (i > 0) { const ip = $('#ipucu'); if (ip) ip.style.opacity = 0; }
        }
      });
    }, { root: akis, threshold: [0.6] });
    $$('.slayt', akis).forEach((s) => gozlemci.observe(s));
    akis.addEventListener('click', (e) => {
      const b = e.target.closest('.oynat'); if (!b) return;
      etkilesim = true; oynat(b.closest('.slayt'));
    });
    $('#sonraki').onclick = () => git(aktif + 1);
    $('#onceki').onclick = () => git(Math.max(0, aktif - 1));
    $('#paylas').onclick = async () => {
      const url = location.href;
      if (navigator.share) { try { await navigator.share({ title: document.title, url }); } catch (e) { /* */ } }
      else { try { await navigator.clipboard.writeText(url); alert('Bağlantı kopyalandı'); } catch (e) { prompt('Bağlantı:', url); } }
    };
    $('#bolumler-ac').onclick = () => { $('#cekmece').hidden = false; };
    $('#cekmece-kapat').onclick = () => { $('#cekmece').hidden = true; };
    $('#cekmece').onclick = (e) => { if (e.target.id === 'cekmece') e.currentTarget.hidden = true; };
    document.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowDown' || e.key === 'PageDown') { e.preventDefault(); git(aktif + 1); }
      if (e.key === 'ArrowUp' || e.key === 'PageUp') { e.preventDefault(); git(Math.max(0, aktif - 1)); }
      if (e.key === 'Escape') $('#cekmece').hidden = true;
    });
  }

  document.addEventListener('DOMContentLoaded', async () => {
    await veriYukle();
    const sayfa = document.body.dataset.sayfa;
    kabuk(sayfa);
    if (sayfa === 'ana') anaSayfa();
    else if (sayfa === 'dizi') diziSayfa();
    else if (sayfa === 'izle') izleSayfa();
  });
}());
