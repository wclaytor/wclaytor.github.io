/*
 * Offline support. build-tools/offline.ts fills in the version and the file list.
 *
 * Every path is relative to this file, so the app works from any sub-folder. Other apps share this
 * origin on GitHub Pages, so cache names carry a prefix and only our own caches are ever deleted.
 */
const VERSION = "fe729c136a1b";
/** @type {{url: string, revision: string}[]} */
const FILES = [{"url":"./assets/bark-albedo-7oVOIGxM.ktx2","revision":"04f92695da9be051"},{"url":"./assets/bark-detail-B4SRGn9-.ktx2","revision":"be96072acd971c8e"},{"url":"./assets/basis_transcoder-o4Hde_L7.js","revision":"8478b5b6d6b74e7d"},{"url":"./assets/basis_transcoder-VXdx5NbI.wasm","revision":"6cf17dc889352c42"},{"url":"./assets/bay--qB8xvkE.glb","revision":"95c5934d3c0f4b41"},{"url":"./assets/bay-w23BACmu.webp","revision":"443743742794cacd"},{"url":"./assets/bed-albedo-Nz3EjFao.ktx2","revision":"d2004e9db978a750"},{"url":"./assets/bed-detail-CvJVJLuL.ktx2","revision":"7e6033be5868172f"},{"url":"./assets/black-crappie-BkRwHgO4.webp","revision":"77dacfb3a5c5d7a7"},{"url":"./assets/black-crappie-BN3AU4uC.glb","revision":"1813cb9c9c9d8c78"},{"url":"./assets/black-drum-BI4X92GW.webp","revision":"6966a297dcae6e1f"},{"url":"./assets/black-drum-DJgwQUDX.glb","revision":"7b5892caf26667b0"},{"url":"./assets/bluefish-Ci06PhcD.webp","revision":"152726eea56df7c3"},{"url":"./assets/bluefish-CikcRqRC.glb","revision":"d809df38897de8a9"},{"url":"./assets/bluegill-Cuxg5bYR.webp","revision":"36c8b1117c9e4b29"},{"url":"./assets/bluegill-DlW4Choj.glb","revision":"79166830de4f660f"},{"url":"./assets/body-albedo-B2yl9YDj.ktx2","revision":"ec4cb462f252de9e"},{"url":"./assets/body-albedo-BdDCFEpy.ktx2","revision":"0f5161a70f725ba5"},{"url":"./assets/body-albedo-BELAcar-.ktx2","revision":"6382e892bccc7ecf"},{"url":"./assets/body-albedo-BIKtLnvm.ktx2","revision":"2874c5eaf784c5ae"},{"url":"./assets/body-albedo-BMh5gzg6.ktx2","revision":"4be8d440de061eb6"},{"url":"./assets/body-albedo-BQmzof36.ktx2","revision":"1db810119ac37b0d"},{"url":"./assets/body-albedo-C0aMEL_3.ktx2","revision":"dc4d966df6238833"},{"url":"./assets/body-albedo-C32i-WGL.ktx2","revision":"8caf4ca053ca8c23"},{"url":"./assets/body-albedo-C6tmh4cj.ktx2","revision":"f3af5eae7cad1299"},{"url":"./assets/body-albedo-CAkhPQIx.ktx2","revision":"cff99455de57b097"},{"url":"./assets/body-albedo-CbM-LO6F.ktx2","revision":"f7003090e2d1740a"},{"url":"./assets/body-albedo-Cdp0HzXv.ktx2","revision":"5673709b4b228d0f"},{"url":"./assets/body-albedo-CluOBEmd.ktx2","revision":"ea2e80ecb17b4b5f"},{"url":"./assets/body-albedo-COT-m4H5.ktx2","revision":"2f56f54a10653d63"},{"url":"./assets/body-albedo-CrAw4hMi.ktx2","revision":"b9631a40792ff860"},{"url":"./assets/body-albedo-CuPDuwbN.ktx2","revision":"1d232d08aded7bff"},{"url":"./assets/body-albedo-D5VL8LjY.ktx2","revision":"2d71a2e2045831b1"},{"url":"./assets/body-albedo-D8OQcxFp.ktx2","revision":"bd0951de14ee6fbb"},{"url":"./assets/body-albedo-DK8hP9S1.ktx2","revision":"8147c5f4f19172fe"},{"url":"./assets/body-albedo-h3r8hrH3.ktx2","revision":"c45a7eee9844a705"},{"url":"./assets/body-albedo-pdOkRFmC.ktx2","revision":"7b581348830aba85"},{"url":"./assets/body-albedo-tD9zJ7xM.ktx2","revision":"f2ed52e676645660"},{"url":"./assets/body-albedo-UGGefqEX.ktx2","revision":"9d40988c202d9ee9"},{"url":"./assets/body-normal-ATt8d93g.ktx2","revision":"10619e8383b96d7f"},{"url":"./assets/body-normal-B-iJ4Xkf.ktx2","revision":"2390e01cbd56601d"},{"url":"./assets/body-normal-B2z3vLc9.ktx2","revision":"915fb4deac5d387c"},{"url":"./assets/body-normal-BrTcMXxf.ktx2","revision":"0d07a47c6de47fc7"},{"url":"./assets/body-normal-C2Xf1-th.ktx2","revision":"edbe1087e6d42bda"},{"url":"./assets/body-normal-CCYlG2Li.ktx2","revision":"683d7004504f23c4"},{"url":"./assets/body-normal-CfMSXVsi.ktx2","revision":"562c5d9f823910b9"},{"url":"./assets/body-normal-CkdkknPE.ktx2","revision":"87afd29544a911ba"},{"url":"./assets/body-normal-Cm88Te60.ktx2","revision":"3e9a23928ff7f093"},{"url":"./assets/body-normal-CoP5qk08.ktx2","revision":"2eed439e57ff9137"},{"url":"./assets/body-normal-CwdSlOTW.ktx2","revision":"13126f75c612cb7d"},{"url":"./assets/body-normal-D21hUN-V.ktx2","revision":"a81efc2e15ef3399"},{"url":"./assets/body-normal-DBH8gYXR.ktx2","revision":"6c536a8895c6882d"},{"url":"./assets/body-normal-DI8oNfWi.ktx2","revision":"fb1a4e66749be4a5"},{"url":"./assets/body-normal-Dia3bYqH.ktx2","revision":"10611441f1ac9b6e"},{"url":"./assets/body-normal-DluT3C3Q.ktx2","revision":"d4c35a7c8fcb2646"},{"url":"./assets/body-normal-DQXxi-fy.ktx2","revision":"41df6f16968fb347"},{"url":"./assets/body-normal-DuD4CdtQ.ktx2","revision":"059f1d29b777d850"},{"url":"./assets/body-normal-DV_XvwQE.ktx2","revision":"cd439131bf27ce3f"},{"url":"./assets/body-normal-Ev2sTZfz.ktx2","revision":"46d69ed12f637d7a"},{"url":"./assets/body-normal-TwQXahHT.ktx2","revision":"9d62cfd7f02c2bf3"},{"url":"./assets/body-normal-UohmF06E.ktx2","revision":"8f02b1df271cfbcf"},{"url":"./assets/body-normal-wNm0ZsC0.ktx2","revision":"088807bc8a013841"},{"url":"./assets/body-orm-6Rzv_cs4.ktx2","revision":"d544a9c94c92b50a"},{"url":"./assets/body-orm-b_2B9QVr.ktx2","revision":"ada73acb1b717bab"},{"url":"./assets/body-orm-BaLxdTfS.ktx2","revision":"dd2c81b741fe7d2a"},{"url":"./assets/body-orm-BJ4ZPG8e.ktx2","revision":"77549bee93e48309"},{"url":"./assets/body-orm-BYeOJaZR.ktx2","revision":"388e6410ec56e60c"},{"url":"./assets/body-orm-C_P99-tZ.ktx2","revision":"f2e528642005b1fe"},{"url":"./assets/body-orm-CeuO-pcw.ktx2","revision":"6b5b6b62d19829f9"},{"url":"./assets/body-orm-CLrYZlUg.ktx2","revision":"59caccb7a4e0a3c0"},{"url":"./assets/body-orm-CNxkRtJS.ktx2","revision":"451806b091f92bca"},{"url":"./assets/body-orm-CoHPsT4z.ktx2","revision":"a8c74bdf72b25d27"},{"url":"./assets/body-orm-CoysOtBC.ktx2","revision":"4c79b700c68ee6ed"},{"url":"./assets/body-orm-CReogaLf.ktx2","revision":"c8269b8424f2af82"},{"url":"./assets/body-orm-CTL_wuqt.ktx2","revision":"4fb2aa89e3fced64"},{"url":"./assets/body-orm-CZc8-oJn.ktx2","revision":"62e095450c19fe21"},{"url":"./assets/body-orm-D7tLazwN.ktx2","revision":"c35c89ddd048499e"},{"url":"./assets/body-orm-DA1jrI3I.ktx2","revision":"866d7da710f299c0"},{"url":"./assets/body-orm-DKBZGKZq.ktx2","revision":"e731a33ce9471c29"},{"url":"./assets/body-orm-DzcuI7tH.ktx2","revision":"1f3a50f7e5cef3db"},{"url":"./assets/body-orm-F3UCjgGc.ktx2","revision":"6443f7d883e01939"},{"url":"./assets/body-orm-Gm7sgDe7.ktx2","revision":"c0d0bc38afeab21b"},{"url":"./assets/body-orm-ldnRpzMT.ktx2","revision":"14e6cef72426398e"},{"url":"./assets/body-orm-w-2KXANW.ktx2","revision":"3648ab15c73c30ce"},{"url":"./assets/body-orm-xM4ViOgB.ktx2","revision":"d216245d4a3b79ab"},{"url":"./assets/brook-trout-CFvJnHNC.webp","revision":"9f8e21453d9e1f75"},{"url":"./assets/brook-trout-DDU06YTs.glb","revision":"cea5ab588b551673"},{"url":"./assets/brown-trout-5h4myUHd.glb","revision":"75fb88a93e59962f"},{"url":"./assets/brown-trout-D_a4aH4c.webp","revision":"234ed07bddd6c5c3"},{"url":"./assets/cards-albedo-BspTPh99.ktx2","revision":"31848b68d8d6638a"},{"url":"./assets/cards-albedo-Bt0-8KH_.ktx2","revision":"94302ec5e09f32a9"},{"url":"./assets/cards-normal-BPRyNa1X.ktx2","revision":"d4f7437f6d410f1c"},{"url":"./assets/cards-normal-Cu68OSxk.ktx2","revision":"a23202d2946993d2"},{"url":"./assets/caustics-BxjOSd6r.ktx2","revision":"86bf819248d22fcc"},{"url":"./assets/chain-pickerel-Dru4gwS5.glb","revision":"632a1adfd7ce160e"},{"url":"./assets/chain-pickerel-jimjP0tA.webp","revision":"4955198f45625561"},{"url":"./assets/channel-catfish-BAFwnxbH.glb","revision":"408ce9d4db44e121"},{"url":"./assets/channel-catfish-D5vyVK7F.webp","revision":"f0975d12240f36d7"},{"url":"./assets/cloth-albedo-CsYRV8Ob.ktx2","revision":"9c63df9d600ff35b"},{"url":"./assets/cloth-detail-C83i8RwB.ktx2","revision":"08123026588f5e71"},{"url":"./assets/cobble-albedo-CJ0C9s3a.ktx2","revision":"28bb7a349be3f191"},{"url":"./assets/cobble-detail-DsZ5vz7T.ktx2","revision":"3b2e9d80fd74504f"},{"url":"./assets/cobia-BhalGku4.webp","revision":"f863571fc081c527"},{"url":"./assets/cobia-CcDwcHG0.glb","revision":"949892327766f46a"},{"url":"./assets/croaker-Bnk0ld5i.glb","revision":"4b035431903e9499"},{"url":"./assets/croaker-Dh7XtWAL.webp","revision":"f763cfdb42c831bf"},{"url":"./assets/far-albedo-DkgWWSzD.ktx2","revision":"092de6213ee5bff8"},{"url":"./assets/far-normal-BtycWWQW.ktx2","revision":"48e5decf9e972164"},{"url":"./assets/fins-albedo-B1juLTdy.ktx2","revision":"33e8bb644b896bd6"},{"url":"./assets/fins-albedo-B6iFJ-ui.ktx2","revision":"7930e1b97e47415f"},{"url":"./assets/fins-albedo-BAq8aukT.ktx2","revision":"88e46a4506ceadb8"},{"url":"./assets/fins-albedo-BcwpzyuM.ktx2","revision":"13d3e8207edcd69f"},{"url":"./assets/fins-albedo-Bi3DZ4Wv.ktx2","revision":"3e8577c653791476"},{"url":"./assets/fins-albedo-Bmh5qHvi.ktx2","revision":"d959fe8dc50cb34a"},{"url":"./assets/fins-albedo-BtOAhcJT.ktx2","revision":"7569d0ac2bb7bd70"},{"url":"./assets/fins-albedo-BVgoHzGa.ktx2","revision":"5331db104ebb73e5"},{"url":"./assets/fins-albedo-BZoy3EXA.ktx2","revision":"c44d015ba9e00075"},{"url":"./assets/fins-albedo-C5Vcv4-E.ktx2","revision":"459c3caa91f96be8"},{"url":"./assets/fins-albedo-CfeAYLOX.ktx2","revision":"322e761d79161236"},{"url":"./assets/fins-albedo-CGWHF5QB.ktx2","revision":"4018ef583156521f"},{"url":"./assets/fins-albedo-CIeZQ_lH.ktx2","revision":"9eab7e58b6624f1f"},{"url":"./assets/fins-albedo-CRnXxH7j.ktx2","revision":"4bdf51c5cef01ca0"},{"url":"./assets/fins-albedo-CVvRTRWG.ktx2","revision":"d8fb9cd7d2244ff3"},{"url":"./assets/fins-albedo-DfWwMGGx.ktx2","revision":"9a6801d1a8d88b44"},{"url":"./assets/fins-albedo-DkI4QesZ.ktx2","revision":"fe36455c7c667c7d"},{"url":"./assets/fins-albedo-DKX7PySB.ktx2","revision":"b0dd0d30b3fd13ba"},{"url":"./assets/fins-albedo-DtDj8y8W.ktx2","revision":"9cb026b824380ee4"},{"url":"./assets/fins-albedo-i5xbdIBu.ktx2","revision":"25ee064815ce29aa"},{"url":"./assets/fins-albedo-IB1grI-K.ktx2","revision":"cca408a423b84a8b"},{"url":"./assets/fins-albedo-wjdVmRZA.ktx2","revision":"c8d2080c6ca86dfb"},{"url":"./assets/fins-albedo-ys68BU9B.ktx2","revision":"9885269361b7e3c5"},{"url":"./assets/fins-normal-2p-WvFQ8.ktx2","revision":"7e729c2fd0b0776a"},{"url":"./assets/fins-normal-AherMJsn.ktx2","revision":"7aa2b6145b490452"},{"url":"./assets/fins-normal-B2gQ1mHE.ktx2","revision":"2cffd2cf863c57a2"},{"url":"./assets/fins-normal-B8jqAXKZ.ktx2","revision":"4fd1c14caa5d1ec8"},{"url":"./assets/fins-normal-Bd4w_g5n.ktx2","revision":"6f007005a8a34a42"},{"url":"./assets/fins-normal-BleCf7nn.ktx2","revision":"bf35648988f5ef8c"},{"url":"./assets/fins-normal-BQFsO_VB.ktx2","revision":"162cb9b619dfba75"},{"url":"./assets/fins-normal-BR0Zo2yd.ktx2","revision":"44fcc83e7a56b58e"},{"url":"./assets/fins-normal-BueJXK2c.ktx2","revision":"4e64ebce5bf72ab9"},{"url":"./assets/fins-normal-BuvKmZ4l.ktx2","revision":"bdf464f18a19c8d7"},{"url":"./assets/fins-normal-C61TpmVR.ktx2","revision":"476a807c8369ebcc"},{"url":"./assets/fins-normal-CAiTz7wu.ktx2","revision":"4b00b59b539ae55b"},{"url":"./assets/fins-normal-CcHJiVsf.ktx2","revision":"14d2b4b7e173d539"},{"url":"./assets/fins-normal-ChcDidmx.ktx2","revision":"fc2b260dbab4c1ec"},{"url":"./assets/fins-normal-CpRr91pu.ktx2","revision":"98fa00f9a040df68"},{"url":"./assets/fins-normal-DI-_2sxF.ktx2","revision":"d712f329b7c25f85"},{"url":"./assets/fins-normal-DM1O3AfP.ktx2","revision":"8ff990e701e1c318"},{"url":"./assets/fins-normal-DrjvSEYC.ktx2","revision":"488602ecb4284c37"},{"url":"./assets/fins-normal-gnj0ktwe.ktx2","revision":"0339ceb5fc0b903a"},{"url":"./assets/fins-normal-hX_U4Sg9.ktx2","revision":"6a160edc7264cbd9"},{"url":"./assets/fins-normal-izJ9GpY6.ktx2","revision":"7005f2e7b0a93943"},{"url":"./assets/fins-normal-m7MJ72m7.ktx2","revision":"52f8e84cd1415a60"},{"url":"./assets/fins-normal-SI-4zsjx.ktx2","revision":"d85629ae76508798"},{"url":"./assets/hands-ydLuamoW.glb","revision":"333e34430166f322"},{"url":"./assets/index-3a0u5wH9.css","revision":"0e82b15c23d39f4c"},{"url":"./assets/index-eOjGgjkP.js","revision":"c16952d1ac4f2fe8"},{"url":"./assets/kingfish-DOIcuGJB.glb","revision":"07baa8f14111fc71"},{"url":"./assets/kingfish-DU7kBpCy.webp","revision":"e355142b9b999f98"},{"url":"./assets/kit.worker-d_lOrjWY.js","revision":"edddf1ff3d4b1b1c"},{"url":"./assets/lake-CibwnuNs.webp","revision":"52f5ec8d4530b21e"},{"url":"./assets/largemouth-CHjK90HE.webp","revision":"8b0d6db01672f43f"},{"url":"./assets/largemouth-M7fV131o.glb","revision":"8588858d2422e419"},{"url":"./assets/litter-albedo-DrE5uZ6K.ktx2","revision":"a3bdb751d72b16c6"},{"url":"./assets/litter-detail--oKDf01m.ktx2","revision":"3e2d7c6bbdbb2fec"},{"url":"./assets/moss-albedo-D5q2mW6Q.ktx2","revision":"2e92afd02cc1edf3"},{"url":"./assets/moss-detail-CsqxewXZ.ktx2","revision":"6b1d564123d2a07b"},{"url":"./assets/noise-Dn14vr7u.ktx2","revision":"b215bbd2dc85a54d"},{"url":"./assets/pad-albedo-BGLUClVf.ktx2","revision":"9fd1ca8f9b715e97"},{"url":"./assets/pad-detail-C6aP3p29.ktx2","revision":"17b66d342ef613e8"},{"url":"./assets/planks-albedo-2N_cwRF5.ktx2","revision":"8632247d97302307"},{"url":"./assets/planks-detail-DO5gUiG4.ktx2","revision":"16c5ba0f6deeccac"},{"url":"./assets/pompano-DQVQJP9-.webp","revision":"5476bbe5f0c541ab"},{"url":"./assets/pompano-vh5YM2Sf.glb","revision":"637e3c767773a2ad"},{"url":"./assets/props-Ces_iAwM.glb","revision":"e930a5b3487c8fc0"},{"url":"./assets/rainbow-trout-B1jyqW-q.glb","revision":"cd06f3c452c63dc6"},{"url":"./assets/rainbow-trout-CPGSQYQf.webp","revision":"13c92f08b6b3b5c4"},{"url":"./assets/red-drum-C_lZGwYr.webp","revision":"338aa1b74d6c4c54"},{"url":"./assets/red-drum-DwpMa5kW.glb","revision":"ea76c6f06ad88926"},{"url":"./assets/ripples-DXEPW-QM.ktx2","revision":"4f056216c8883f82"},{"url":"./assets/river-B7IvzD-R.webp","revision":"dabaca1c2c5864ff"},{"url":"./assets/river-DiYWUcml.glb","revision":"9261fe6e08002638"},{"url":"./assets/rock-albedo-D2ZlnbVI.ktx2","revision":"223fd2c98f31c55b"},{"url":"./assets/rock-detail-CrqJACVn.ktx2","revision":"5c55f0f7b0030ea1"},{"url":"./assets/sand-albedo-ByMnyGkI.ktx2","revision":"4954fc51b44f5df2"},{"url":"./assets/sand-detail-FEheLGy-.ktx2","revision":"820b34ac4fdda27f"},{"url":"./assets/shells-albedo-C_k7Z6KW.ktx2","revision":"f33ed9b672712c90"},{"url":"./assets/shells-detail-DSlIDUvs.ktx2","revision":"656e5ae48be6399a"},{"url":"./assets/skin-albedo-BNXgDDq_.ktx2","revision":"292a7ee8c6d8cbb1"},{"url":"./assets/skin-detail-D1bH0sU_.ktx2","revision":"cee7e66b80c01e40"},{"url":"./assets/smallmouth-BwGecc7R.webp","revision":"47d8ec8c4706fa48"},{"url":"./assets/smallmouth-DZpZZC81.glb","revision":"06c249792a5702d7"},{"url":"./assets/spanish-mackerel-BHGJZAUp.webp","revision":"af2719a99a73de47"},{"url":"./assets/spanish-mackerel-CJnUqENR.glb","revision":"7d97681e819dd352"},{"url":"./assets/speckled-trout-_KkFyuM-.webp","revision":"86e7ebf6a2ce705a"},{"url":"./assets/speckled-trout-B63ELQXN.glb","revision":"dd300c677a0c0b5d"},{"url":"./assets/striped-bass-BhCgmi-6.glb","revision":"4179e8d72937c5cf"},{"url":"./assets/striped-bass-C3Vx4yJV.webp","revision":"1bfd8231be8e4e42"},{"url":"./assets/summer-flounder-BNrfzI89.webp","revision":"6eb9a05446b31d23"},{"url":"./assets/summer-flounder-wd5QmT91.glb","revision":"32709e3f1e8794a7"},{"url":"./assets/surf-DoxQgUAn.glb","revision":"3cac64f7177a27f5"},{"url":"./assets/surf-DVybWu-M.webp","revision":"7178191de013c999"},{"url":"./assets/sycamore-albedo-DQqcB9yk.ktx2","revision":"899130fed7ec8b18"},{"url":"./assets/sycamore-detail-CcZnQ1S2.ktx2","revision":"85090830b717208c"},{"url":"./assets/trees-CF43uF9w.glb","revision":"4aff417b5713a822"},{"url":"./assets/vollkorn-latin-400-italic-JwsC91NA.woff2","revision":"ac791f9264b4bb19"},{"url":"./assets/vollkorn-latin-400-normal-BaltSqSR.woff2","revision":"dce19b6da3afe25a"},{"url":"./assets/vollkorn-latin-600-normal-Bg0efxoh.woff2","revision":"15c72cc70776e584"},{"url":"./assets/walleye-_W0umnUb.glb","revision":"bc6dab2a946617db"},{"url":"./assets/walleye-DAxWxAzS.webp","revision":"605c8c49e3c79a71"},{"url":"./assets/white-perch-BuPRyDc0.glb","revision":"23bfdf83d6320d2e"},{"url":"./assets/white-perch-pTfCCBsG.webp","revision":"871fe2956ba74182"},{"url":"./assets/yellow-perch-D8EDme5I.webp","revision":"0b606484a621f2b7"},{"url":"./assets/yellow-perch-DZbR36za.glb","revision":"a7d9929d33274751"},{"url":"./icons/apple-touch-icon.png","revision":"a8c47c5eb727218f"},{"url":"./icons/icon-192.png","revision":"b1310dc313625fc2"},{"url":"./icons/icon-512.png","revision":"6c9b13d717e1a8a8"},{"url":"./icons/maskable-512.png","revision":"cb74ad5812eac8ba"},{"url":"./index.html","revision":"68a5f4cd2c779336"},{"url":"./manifest.webmanifest","revision":"210e64863cf5f753"}];

const PREFIX = 'catch-and-release/';
const CACHE = PREFIX + VERSION;
const SCOPE = new URL('./', self.location.href);
const APP_PAGE = new URL('./index.html', SCOPE).href;
const KNOWN = new Map(FILES.map((f) => [new URL(f.url, SCOPE).href, f.revision]));

/** Cache entries remember their revision, so an update only downloads what changed. */
const REVISION = 'x-revision';

async function keep(cache, url, revision, older) {
  // A download that was cut short carries on from where it stopped.
  if ((await cache.match(url))?.headers.get(REVISION) === revision) return undefined;
  for (const old of older) {
    const hit = await old.match(url);
    if (hit && hit.headers.get(REVISION) === revision) return cache.put(url, hit);
  }
  const response = await fetch(url, { cache: 'no-cache' });
  if (!response.ok) throw new Error(`${response.status} for ${url}`);
  const headers = new Headers(response.headers);
  headers.set(REVISION, revision);
  // The stored body is already decoded.
  headers.delete('content-encoding');
  headers.delete('content-length');
  return cache.put(url, new Response(await response.blob(), { status: 200, headers }));
}

self.addEventListener('install', (event) => {
  event.waitUntil(
    (async () => {
      const cache = await caches.open(CACHE);
      const names = (await caches.keys()).filter((n) => n.startsWith(PREFIX) && n !== CACHE);
      const older = await Promise.all(names.map((n) => caches.open(n)));
      const queue = [...KNOWN];
      let kept = 0;
      // Word for the settings page of how far the download has got.
      const report = async () => {
        for (const page of await self.clients.matchAll({ includeUncontrolled: true })) page.postMessage({ kept, total: KNOWN.size });
      };
      const worker = async () => {
        for (let next = queue.shift(); next; next = queue.shift()) {
          const [url, revision] = next;
          // A shaky connection gets a few tries before the whole install is abandoned.
          for (let attempt = 0; ; attempt++) {
            try {
              await keep(cache, url, revision, older);
              kept++;
              void report();
              break;
            } catch (error) {
              if (attempt >= 3) throw error;
              await new Promise((done) => setTimeout(done, 800 * 2 ** attempt));
            }
          }
        }
      };
      await Promise.all([worker(), worker(), worker(), worker()]);
    })(),
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      for (const name of await caches.keys()) {
        if (name.startsWith(PREFIX) && name !== CACHE) await caches.delete(name);
      }
      await self.clients.claim();
    })(),
  );
});

// The app decides when to switch versions, so an update can never interrupt a fight.
self.addEventListener('message', (event) => {
  if (event.data === 'use-new-version') self.skipWaiting();
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  url.search = '';
  url.hash = '';

  let key = url.href;
  if (request.mode === 'navigate') {
    // Only the game's own page opens the game. README.html and anything else goes to the network untouched.
    if (key !== SCOPE.href && key !== APP_PAGE) return;
    key = APP_PAGE;
  }
  if (!KNOWN.has(key)) return;
  event.respondWith(caches.match(key, { cacheName: CACHE }).then((hit) => hit ?? fetch(request)));
});
