/* Keeps the whole card on the device so it opens with no connection.
   The build fills in the two values below (see vite.config.js). */
const VERSION = '35768ce5ab2b';
const FILES = ["assets/0-DWyAR4El.webp","assets/1-DcsT7Jyk.webp","assets/2-CRwekE9J.webp","assets/3-BEjXSd4H.webp","assets/4-KFR73OcF.webp","assets/5-CA5IKe_Y.webp","assets/6-Cx0zhPuz.webp","assets/actors-CZWcalWh.js","assets/ball-gold-Djs1J9sf.webp","assets/ball-red-CWFiFWjj.webp","assets/basis_transcoder-VXdx5NbI.wasm","assets/basis_transcoder-o4Hde_L7.js","assets/blink-color-BL0oCI3-.ktx2","assets/blink-normal-Cl6GXP1O.ktx2","assets/blink-orm-IX_x7yma.ktx2","assets/card-20e6LuNQ.js","assets/cat-BCB47ChK.glb","assets/cat-cut-BtKFIhau.webp","assets/cat-peGnBkt6.webp","assets/closing-BWbTCM3f.js","assets/cover-D5Fs5Htr.bin","assets/cover-color-DKyLcvzj.ktx2","assets/cover-color-large-DfMBE9zU.ktx2","assets/cover-normal-T-gMu5IF.ktx2","assets/cover-normal-large-BECbtVy0.ktx2","assets/cover-orm-DgIfSmOO.ktx2","assets/cover-orm-large-D5YCWwCi.ktx2","assets/eight-Bbs8tu5P.js","assets/eleven-eACGaics.js","assets/five-DEmrnACT.js","assets/greeting-JgC1QUqW.webp","assets/her-Bo0GGdr6.webp","assets/her-Bq6dh1hq.glb","assets/her-cut-CGk6aYK6.webp","assets/index-Biebd6ug.js","assets/index-DzRlQD1x.css","assets/kit-DKAShLr5.js","assets/la-belle-aurore-latin-400-normal-CQ9B_fxW.woff","assets/la-belle-aurore-latin-400-normal-D1eTpURF.woff2","assets/leather-n-lFAC07Lz.webp","assets/leather-sWN0nXIz.webp","assets/music-bells-CFJyyDQY.mp3","assets/music-harp-HbC12mO5.mp3","assets/music-melody-Diz9NNqg.mp3","assets/music-pizz-B9T4dGua.mp3","assets/music-strings-kpFalvQu.mp3","assets/p1-basket-UynS2-Up.webp","assets/p1-basket-cut-BXB0YpRe.webp","assets/p1-bauble-CLR33X-C.webp","assets/p1-bauble-cut-BphiXKRK.webp","assets/p1-bell-DhGrQRNU.webp","assets/p1-bell-cut-DaHaVkU_.webp","assets/p1-cottage-CgY6imt5.webp","assets/p1-cottage-cut-D95TrMn0.webp","assets/p1-fir-C3zKm712.webp","assets/p1-fir-cut-D396SFhE.webp","assets/p1-firebox-CXyFWlKl.webp","assets/p1-fireplace-cut-P_W_SFqx.webp","assets/p1-floor-Ct6O81jA.webp","assets/p1-globe-cut-O9K0j76O.webp","assets/p1-globe-n6wdUlhc.webp","assets/p1-hearth-Dm8UcRa_.webp","assets/p1-hill-C1pFVVAk.webp","assets/p1-house-C7ODtQEC.webp","assets/p1-house-cut-D5C2Xlzo.webp","assets/p1-logs-Df6NLlP6.webp","assets/p1-mouse-D8nlh0y2.webp","assets/p1-mouse-cut-C2NrmyBM.webp","assets/p1-outside-CYqT87NY.webp","assets/p1-sill-B-etXnmG.webp","assets/p1-sill-cut-CxWUPuhq.webp","assets/p1-sky-DZ4X3Gz7.webp","assets/p1-sky-cut-DjCS6YQV.webp","assets/p1-soldier-BN3AiF7v.webp","assets/p1-soldier-cut-DV9fXWFu.webp","assets/p1-tree-CzJ0GAyZ.webp","assets/p1-tree-cut-BV0TJ2SP.webp","assets/p1-wall-WkAlvhvt.webp","assets/p1-wall-cut-C7XNTRCN.webp","assets/p1-window--7nBmF-R.webp","assets/p1-window-cut-D9i589XM.webp","assets/p2-bag-CWYdFUPE.webp","assets/p2-bag-cut-CDP6PTfL.webp","assets/p2-bowl-CnmlU2y4.webp","assets/p2-bowl-cut-DSHC5eIR.webp","assets/p2-cookie-CQZ9VWpc.webp","assets/p2-cupboard-bCRFRFiA.webp","assets/p2-cupboard-cut-BNXxSW1x.webp","assets/p2-dough-DN_r-Zkg.webp","assets/p2-dough-cut-tZcLHZU4.webp","assets/p2-floor-Dlsj7Ojh.webp","assets/p2-mixing-B3sfeQa7.webp","assets/p2-mixing-cut-DLHjWYsm.webp","assets/p2-mouse-CnHinzIA.webp","assets/p2-mouse-cut-B2OV0yCv.webp","assets/p2-pin-B70i-FN0.webp","assets/p2-pin-cut-DU222jcZ.webp","assets/p2-pot-C_Vfotew.webp","assets/p2-pot-cut-D7jUO-5g.webp","assets/p2-print-DYEgLy0v.webp","assets/p2-range-XGvPf-qW.webp","assets/p2-range-cut-CtL9d0wL.webp","assets/p2-stool-cut-FhEO8GiL.webp","assets/p2-stool-fYBq_iyZ.webp","assets/p2-table-cut-D4xzHTsb.webp","assets/p2-table-jtXf-E_U.webp","assets/p2-top-D8IOTUag.webp","assets/p2-top-cut-D6knokmm.webp","assets/p2-wall-BgOFRV8u.webp","assets/p2-wall-cut-wMtm4IvW.webp","assets/p3-bob-DdeYeYOu.webp","assets/p3-chest-BbN52JJL.webp","assets/p3-chest-cut-BokTTKHg.webp","assets/p3-clock-CeE0e1d8.webp","assets/p3-clock-cut-DKdnnBAh.webp","assets/p3-curtains-DSBYzWzg.webp","assets/p3-curtains-cut-D2lD3j_T.webp","assets/p3-floor-PGDWcOZr.webp","assets/p3-frame-2P2ugcXZ.webp","assets/p3-glimpse-r9bRmOEy.webp","assets/p3-home-DwftlTVS.webp","assets/p3-lantern-EktQAhlO.webp","assets/p3-lantern-cut-BaMvcsJF.webp","assets/p3-lit-7HNkt_QM.webp","assets/p3-mouse-cut-DzndeBGy.webp","assets/p3-mouse-rSKrfqEj.webp","assets/p3-wall-CtzJWuXi.webp","assets/p3-wall-cut-VA-WZD3k.webp","assets/p4-bed-DSDmr5iK.webp","assets/p4-bed-cut-D4Dtsniy.webp","assets/p4-boards-DG_GdO0b.webp","assets/p4-clock-Dllob40G.webp","assets/p4-cloth-CF1XfJq6.webp","assets/p4-floor-DoWs9Ob4.webp","assets/p4-hall-BshrLHd8.webp","assets/p4-hallw-CtfAo1VW.webp","assets/p4-mini-BahSCE2t.webp","assets/p4-nightstand-BZHuSgVd.webp","assets/p4-nightstand-cut-D91O4RRE.webp","assets/p4-quilt-cut-CWQ_-YP-.webp","assets/p4-slippers-Dg_OLqEI.webp","assets/p4-slippers-cut-h1XRCULX.webp","assets/p4-stairs-CJXxv91t.webp","assets/p4-tread-Be0d1Q8o.webp","assets/p4-wall-CgFnOCNu.webp","assets/p4-wall-cut-FX6-1MEW.webp","assets/p5-cardinal-DkHbMHZS.webp","assets/p5-drift-DHHhtSl6.webp","assets/p5-drift-cut-vXrEvR0N.webp","assets/p5-far-firs-CJ9wKxsw.webp","assets/p5-far-left-Bg4c21ry.webp","assets/p5-far-right-Cqc0d4Jd.webp","assets/p5-fir-DH00Gy8R.webp","assets/p5-firs-C694obPx.webp","assets/p5-firs-cut-Bm6ObLIi.webp","assets/p5-floor-CtCmv1j5.webp","assets/p5-front-D3yNeJgp.webp","assets/p5-front-cut-Bsk4nyVF.webp","assets/p5-step-C3BI8dB9.webp","assets/p5-step-cut-DwKzC_Vt.webp","assets/p5-wall-DKJxPjW3.webp","assets/p5-wall-cut-xAboetZE.webp","assets/p6-firs-BD6oSIGw.webp","assets/p6-firs-cut-BunT2rnU.webp","assets/p6-floor-DamK-jSj.webp","assets/p6-hall-C7M3nRkd.webp","assets/p6-hall-cut-q3-V1TdW.webp","assets/p6-house-cut-DJSvIvdc.webp","assets/p6-house-yO6U0DXS.webp","assets/p6-mouse-DGiF_mga.webp","assets/p6-mouse-cut-_sqaKvDm.webp","assets/p6-seal-abOu-NjD.webp","assets/p6-wall-QnWZZRES.webp","assets/p6-wall-cut-BXPORtet.webp","assets/page1-Cgzk3th9.webp","assets/page1-orm-BPEpoYkF.webp","assets/page2-DSFOCVnL.webp","assets/page2-orm-CGlGlQ_t.webp","assets/page3-CC5DlDVp.webp","assets/page3-orm-D0sdkxWl.webp","assets/page4-ismXX737.webp","assets/page4-orm-nGNfPEXN.webp","assets/page5--R7jM-xL.webp","assets/page5-orm-DWwKZd5D.webp","assets/page6-CEhy3WE1.webp","assets/page6-orm-c5JqFBsp.webp","assets/paw-B3v-g2pS.webp","assets/plain-DsDADIuv.js","assets/preload-helper-R788qrqa.js","assets/rolldown-runtime-P3Pd_6ND.js","assets/room-1-B-EJN6ZK.mp3","assets/room-2-CvjqXHEK.mp3","assets/room-3-BnHZj6na.mp3","assets/room-4-DRoJHCpX.mp3","assets/room-5-CN2KtwOz.mp3","assets/room-6-D7AHWdTW.mp3","assets/set-CDAcE65R.js","assets/seven-PY3z9LWr.js","assets/sfx-bauble-BRzGqov0.mp3","assets/sfx-bell-BFql_VH_.mp3","assets/sfx-chime-CHtErcam.mp3","assets/sfx-clasp-D0NryBO8.mp3","assets/sfx-cover-B33VeE1O.mp3","assets/sfx-fold-CYMj65Di.mp3","assets/sfx-page-BxJTofJ4.mp3","assets/sfx-pop-C5QVgaHJ.mp3","assets/sfx-purr-Chwr3aVP.mp3","assets/sfx-squeak-DZXkjSM5.mp3","assets/signature-l1nO6lxD.webp","assets/spine-BFm0cxH-.bin","assets/spine-color-DS54682q.ktx2","assets/spine-normal-CdCvm_8x.ktx2","assets/spine-orm-CdnShDRR.ktx2","assets/stage-4wepRlOb.js","assets/stage-D4jON1ac.js","assets/story-BbhwCssq.js","assets/three-Bk03zHnr.js","assets/through-eight-RKaNh0cn.webp","assets/through-eleven-DOTXoZnV.webp","assets/through-five-DCANh3dn.webp","assets/through-seven-z9uCplZy.webp","assets/through-three-CxnapOQK.webp","assets/uncial-antiqua-latin-400-normal-DPalS0aZ.woff2","assets/uncial-antiqua-latin-400-normal-WePRk9CT.woff","assets/velvet-R2Cc1LYL.webp","assets/velvet-n-DYfEU6vz.webp","assets/verse-BQkRf0wQ.woff2","assets/verse-italic-DwISUpp5.woff2","assets/verso-XW9WOidG.webp","assets/verso-orm-DpepVqb6.webp","basis/basis_transcoder.js","basis/basis_transcoder.wasm","icons/icon-192.png","icons/icon-512.png","icons/maskable-512.png","index.html","manifest.webmanifest"];
const SHELL = `hours-shell-${VERSION}`, ASSETS = 'hours-assets';
const HASHED = /^assets\//; // file names that contain a hash of their content never change

const scope = new URL('./', self.location).pathname;
const known = new Set(FILES);

async function store(cache, file) {
  const res = await fetch(new Request(file, { cache: HASHED.test(file) ? 'default' : 'reload' }));
  if (!res.ok) throw new Error(`${file}: ${res.status}`);
  await cache.put(file, res);
}

self.addEventListener('install', e => e.waitUntil((async () => {
  const shell = await caches.open(SHELL), assets = await caches.open(ASSETS);
  await Promise.all(FILES.filter(f => !HASHED.test(f)).map(f => store(shell, f)));
  // A few at a time, skipping what is already here, so a dropped connection resumes where it stopped.
  const todo = FILES.filter(f => HASHED.test(f));
  await Promise.all(Array.from({ length: 4 }, async () => {
    for (let f; (f = todo.shift());) if (!await assets.match(f, { ignoreVary: true })) await store(assets, f);
  }));
  await self.skipWaiting();
})()));

self.addEventListener('activate', e => e.waitUntil((async () => {
  for (const k of await caches.keys()) if (k.startsWith('hours-') && k !== SHELL && k !== ASSETS) await caches.delete(k);
  await self.clients.claim();
})()));

// The page sends this once it has started from this version, so nothing an older page needs is removed early.
self.addEventListener('message', e => {
  if (e.data?.type !== 'started' || !FILES.includes(e.data.entry)) return;
  e.waitUntil((async () => {
    const assets = await caches.open(ASSETS);
    for (const r of await assets.keys()) if (!known.has(new URL(r.url).pathname.slice(scope.length))) await assets.delete(r);
  })());
});

const within = (ms, p) => Promise.race([p, new Promise((_, no) => setTimeout(no, ms, new Error('slow')))]);

self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== self.location.origin || !url.pathname.startsWith(scope)) return;
  const file = url.pathname.slice(scope.length);
  if (e.request.mode === 'navigate') {
    if (file !== '' && file !== 'index.html') return; // README.html and anything else is not ours
    // Newest page first, so a new release shows on the very next visit; the saved one when offline or slow.
    e.respondWith(within(3000, fetch(e.request, { cache: 'no-cache' }).then(r => r.ok ? r : Promise.reject(r)))
      .catch(async () => await caches.match('index.html', { cacheName: SHELL, ignoreVary: true }) || fetch(e.request)));
    return;
  }
  if (HASHED.test(file)) e.respondWith((async () => {
    const assets = await caches.open(ASSETS), hit = await assets.match(file, { ignoreVary: true });
    if (hit) return hit;
    const res = await fetch(e.request);
    if (res.status === 200) e.waitUntil(assets.put(file, res.clone()));
    return res;
  })());
  else if (known.has(file)) e.respondWith(caches.match(file, { cacheName: SHELL, ignoreVary: true }).then(r => r || fetch(e.request)));
});
