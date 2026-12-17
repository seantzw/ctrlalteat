// Keeps a copy of the site on the device so it works without reception.
// scripts/offline.mjs fills in the file list after each build.
const NAME = 'ctrlalteat';
const VERSION = '0a30b006a7';
const FILES = {"404.html":"070a8f98e9bb5f5b","_astro/Base.loSnETl6.css":"aa1fd7e874035ecc","_astro/_id_.astro_astro_type_script_index_0_lang.CKuY-6a3.js":"4f79a89c434ceb88","_astro/gabarito-latin-ext-wght-normal.C-_vgDbo.woff2":"d38497efbc5dbb9c","_astro/gabarito-latin-wght-normal.ZpvQqcqY.woff2":"780dd129f53815f2","_astro/index.astro_astro_type_script_index_0_lang.lDKEj-3O.js":"039c03be9fa69ebc","_astro/nunito-sans-latin-ext-wght-normal.DMEAsnHD.woff2":"c648ee5bfda70d44","_astro/nunito-sans-latin-wght-normal.BWQ3gi2K.woff2":"29e3890496844a9e","baked-char-siew-bao/":"7cf0fa6443c844df","baked-italian-chicken-leek-risoni/":"baf869ed544ae42d","baked-mushroom-rosemary-risotto/":"f7aef33f8e6202d4","baked-oreo-cheesecake/":"d74791e0bcf8ec32","bas-best-bolognese/":"6ca1c13418ac3034","beef-cheek-noodles/":"03e7e2aa2757c2e1","blueberry-cake/":"938bf6eed9481412","blueberry-lavender-cornbread/":"5ab86741728e1b9d","brookies/":"b85e24479d47fa24","browned-butter-cornbread/":"e31936b72bb0305f","brownies/":"7e8f5d5ad4e288c7","caramelised-fennel-pasta/":"6a72475c9c5ab305","cheesy-beef-taco-rice/":"021586507894a42e","chilli-broccoli-salad/":"d0199683e031d34b","chilli-crisp-honey-salmon/":"8696ed50e4d7bb65","chorizo-cherry-tomato-gnocchi-bake/":"b42ec17ba5420870","cinnamon-apple-cake/":"14b587e3362712d2","cinnamon-rolls/":"103232ba24db1dfc","copyright/":"0c444fc51ef0a311","crab-salad/":"7efcf118b59aadf7","crispy-smashed-potatoes/":"b06a4173d44c6818","crying-tiger/":"8a547a3cc34bede4","dan-dan-pappardelle/":"b00598a74ea767a5","dark-chocolate-ice-cream/":"fecc80e9a160c942","dinners/":"3b4ec7fcbb593007","dumpling-cucumber-salad/":"42cfdcff1d9f9860","espresso-chocolate-shortbread/":"7dae4605ea2bd2c6","garlic-naan/":"80879237bf8fc37d","garlic-parmesan-bread-sticks/":"72ffaef5b9e081f3","garlic-pull-apart-bread/":"9f88218a240eae6e","gateau-invisible/":"eaa36f1f16e16d3b","german-sunken-apple-cake/":"48ad0c0ea8cecb31","gingerbread-cupcakes/":"ed2fc6e4527961cd","gochujang-caramel-cookies/":"af1e47314b0264cd","guides/grilling-smoking/":"e096bfa56f72b967","guides/sous-vide/":"bfb31e644400587a","honey-cake/":"88826d4d7165b9c0","hot-cross-buns/":"21d2e6d35b4a28ef","hummingbird-cake/":"858bec93696b85a8","icon.svg":"dca7556acb183285","icons/apple-touch-icon.png":"64a7aa09fdda80b3","icons/icon-192.png":"279c1e0be6f7079b","icons/icon-512.png":"4c3b37fb9e7a11ed","icons/maskable-512.png":"aebb5c1b4d0cb2f3","":"c30116b7bb8b2126","jamaican-spiced-beef-chilli/":"641373999c479924","larb-gai/":"43b12de6aea6eb42","lemon-thyme-prawn-risotto/":"5bbd483148ebaea0","ligurian-focaccia/":"f73f4a118ef819fb","madeleines/":"a28a14256fc7a977","mango-bread/":"433078b41e2fe746","manifest.webmanifest":"4cf715425c063097","mascarpone-ice-cream-base/":"805c9407b65e36de","massaman-curry/":"5342985012465c34","mexican-shredded-chicken/":"a66fbf7b132539ca","middle-eastern-chickpea-tomato-stew/":"71b565bb7bd1c778","miso-mushroom-leek-pasta/":"cfd476dd6420e25f","mole-beef-stew/":"f6c13b1673825bb0","montreal-bagels/":"d3c2043018cd1565","mulled-wine-sorbet/":"62e943f40981a846","new-york-cheesecake/":"49080ba1e88b3593","oatmeal-raisin-cookies/":"54eec0da888758d6","one-pot-orzo-meatballs/":"6057025990d8e912","pandan-chiffon-cake/":"cc1488488cba115b","parmesan-shortbread/":"053b0a80999e153a","pear-ginger-riesling-sorbet/":"21d5730066860f2d","pepper-steak-celery-stir-fry/":"5a07d6b6345e8196","photos/baked-char-siew-bao-400.webp":"bfb128334e174810","photos/baked-oreo-cheesecake-400.webp":"13a15d1a7ee9f180","photos/bas-best-bolognese-400.webp":"9c1bf8bd9e6f745a","photos/beef-cheek-noodles-400.webp":"32cead8a8826b4a8","photos/blueberry-cake-400.webp":"16bbe57cfdfb79e5","photos/blueberry-lavender-cornbread-400.webp":"c9b8e24ecf276e19","photos/brookies-400.webp":"0c43e39a80e42de7","photos/browned-butter-cornbread-400.webp":"50b602498c4f936f","photos/brownies-400.webp":"a691f0fbaea1ec84","photos/chilli-broccoli-salad-400.webp":"8ffbcf3ae801f8d7","photos/cinnamon-apple-cake-400.webp":"370f7edd7ea4dfbf","photos/cinnamon-rolls-400.webp":"24e949bc17923a92","photos/crispy-smashed-potatoes-400.webp":"b6a8eb663a751296","photos/dan-dan-pappardelle-400.webp":"a48d092c5e43c46f","photos/dark-chocolate-ice-cream-400.webp":"ae41dea9ed7f4b5a","photos/dumpling-cucumber-salad-400.webp":"374b1b78ba179b15","photos/espresso-chocolate-shortbread-400.webp":"eb932041e94c8ff8","photos/garlic-naan-400.webp":"14dc9ce85f75edc6","photos/garlic-parmesan-bread-sticks-400.webp":"5dded9d9529a254d","photos/garlic-pull-apart-bread-400.webp":"e2dabf90df8a2f46","photos/gateau-invisible-400.webp":"384ee54039536b4d","photos/german-sunken-apple-cake-400.webp":"86c13b4595974a46","photos/gingerbread-cupcakes-400.webp":"4fad3b5083a7f78e","photos/gochujang-caramel-cookies-400.webp":"e4728ec65e2ea25d","photos/hot-cross-buns-400.webp":"f98869071c5ade68","photos/hummingbird-cake-400.webp":"bdcd4e48f98367c9","photos/ligurian-focaccia-400.webp":"4527ca203636650b","photos/madeleines-400.webp":"316e64c660b02261","photos/mango-bread-400.webp":"65880b5e5e324280","photos/montreal-bagels-400.webp":"52a431eb2859f029","photos/mulled-wine-sorbet-284.webp":"4e1985c24ecf8ce6","photos/new-york-cheesecake-400.webp":"d0e6d36d301a7f0b","photos/oatmeal-raisin-cookies-400.webp":"0947f6ec95791b76","photos/pandan-chiffon-cake-400.webp":"433c78722fc2537d","photos/parmesan-shortbread-400.webp":"a3fa7a8207f16235","photos/pear-ginger-riesling-sorbet-400.webp":"07b2a03c8e39c5a3","photos/porcini-ragu-400.webp":"19389f297bb0a5c6","photos/raspberry-rose-sorbet-400.webp":"559cd518d9d6cc46","photos/salted-burnt-toffee-bars-400.webp":"eba73744e1068bc9","photos/shepherds-pie-400.webp":"e91423ba3f7bd5d7","photos/slow-cooker-chipotle-honey-chicken-tacos-400.webp":"a0f0b0594c8140fe","photos/smoky-roasted-tomato-soup-400.webp":"74241abb8d6be704","photos/smore-cakes-400.webp":"27a1bc1ca20ecb95","photos/smore-slice-400.webp":"1aea6b86c4d52a3c","photos/sourdough-bread-400.webp":"8dc17157e3834417","photos/sourdough-starter-400.webp":"b86489eb7b8af987","photos/spicy-sweet-sambal-pork-noodles-400.webp":"3305aa0159f9fe79","photos/toblerone-mousse-400.webp":"d2039a0c99ca97c3","photos/torta-caprese-400.webp":"79dea034badc7604","photos/triple-chocolate-hot-cross-buns-400.webp":"2c6ed682ff83f03a","photos/turkey-meatballs-romesco-400.webp":"9842488509441dca","photos/yoghurt-spice-roasted-salmon-400.webp":"204a19c954c2bfea","pineapple-mint-ice-cream/":"37612b29287b71c0","porcini-ragu/":"faf1e261a910e61d","quick-char-siu-beef-noodles/":"5bd6e38857566d03","raspberry-rose-sorbet/":"871ef438b4f2186d","roasted-gochujang-cabbage/":"8ea87615cd98ebf6","salted-burnt-toffee-bars/":"04844a7d40ac261a","shepherds-pie/":"87ae383c70e1fa4e","skillet-tortellini-sausage-kale/":"d87be33dd2f64e73","slow-cooker-chipotle-honey-chicken-tacos/":"335309c506ce416e","smoky-roasted-tomato-soup/":"da49e44ebb4dd850","smore-cakes/":"974e6f4591c48786","smore-slice/":"9c5dc345139baab3","sourdough-bread/":"276e9b5a451c0c15","sourdough-starter/":"3fca0dd0772007e1","spiced-beef/":"d4f3ad38bb7d7d81","spiced-chicken-brussels-sprouts-toss/":"1c766e43e70db648","spicy-sweet-sambal-pork-noodles/":"c1edf6dd81e9020a","sticky-toffee-pudding/":"1a115bf1ae4c7da9","toblerone-mousse/":"75b0d9950fba3097","torta-caprese/":"28d1a1d3489440ff","triple-chocolate-hot-cross-buns/":"0c93cd46459107fc","turkey-meatballs-romesco/":"62e0390a404a6cd2","warm-rice-salad-salmon-rocket/":"4cba8479d87b3dc6","yoghurt-spice-roasted-salmon/":"2af8adc1652d2548"}; // path -> fingerprint of every page, style, script, font, icon and small photo
const SMALL = {"bas-best-bolognese":"photos/bas-best-bolognese-400.webp","baked-char-siew-bao":"photos/baked-char-siew-bao-400.webp","baked-oreo-cheesecake":"photos/baked-oreo-cheesecake-400.webp","beef-cheek-noodles":"photos/beef-cheek-noodles-400.webp","blueberry-cake":"photos/blueberry-cake-400.webp","blueberry-lavender-cornbread":"photos/blueberry-lavender-cornbread-400.webp","brookies":"photos/brookies-400.webp","browned-butter-cornbread":"photos/browned-butter-cornbread-400.webp","brownies":"photos/brownies-400.webp","chilli-broccoli-salad":"photos/chilli-broccoli-salad-400.webp","slow-cooker-chipotle-honey-chicken-tacos":"photos/slow-cooker-chipotle-honey-chicken-tacos-400.webp","cinnamon-apple-cake":"photos/cinnamon-apple-cake-400.webp","cinnamon-rolls":"photos/cinnamon-rolls-400.webp","madeleines":"photos/madeleines-400.webp","crispy-smashed-potatoes":"photos/crispy-smashed-potatoes-400.webp","dan-dan-pappardelle":"photos/dan-dan-pappardelle-400.webp","dark-chocolate-ice-cream":"photos/dark-chocolate-ice-cream-400.webp","dumpling-cucumber-salad":"photos/dumpling-cucumber-salad-400.webp","espresso-chocolate-shortbread":"photos/espresso-chocolate-shortbread-400.webp","garlic-naan":"photos/garlic-naan-400.webp","garlic-parmesan-bread-sticks":"photos/garlic-parmesan-bread-sticks-400.webp","garlic-pull-apart-bread":"photos/garlic-pull-apart-bread-400.webp","gateau-invisible":"photos/gateau-invisible-400.webp","german-sunken-apple-cake":"photos/german-sunken-apple-cake-400.webp","gingerbread-cupcakes":"photos/gingerbread-cupcakes-400.webp","gochujang-caramel-cookies":"photos/gochujang-caramel-cookies-400.webp","hot-cross-buns":"photos/hot-cross-buns-400.webp","hummingbird-cake":"photos/hummingbird-cake-400.webp","ligurian-focaccia":"photos/ligurian-focaccia-400.webp","mango-bread":"photos/mango-bread-400.webp","montreal-bagels":"photos/montreal-bagels-400.webp","mulled-wine-sorbet":"photos/mulled-wine-sorbet-284.webp","new-york-cheesecake":"photos/new-york-cheesecake-400.webp","oatmeal-raisin-cookies":"photos/oatmeal-raisin-cookies-400.webp","pandan-chiffon-cake":"photos/pandan-chiffon-cake-400.webp","parmesan-shortbread":"photos/parmesan-shortbread-400.webp","pear-ginger-riesling-sorbet":"photos/pear-ginger-riesling-sorbet-400.webp","porcini-ragu":"photos/porcini-ragu-400.webp","raspberry-rose-sorbet":"photos/raspberry-rose-sorbet-400.webp","smore-cakes":"photos/smore-cakes-400.webp","smore-slice":"photos/smore-slice-400.webp","salted-burnt-toffee-bars":"photos/salted-burnt-toffee-bars-400.webp","shepherds-pie":"photos/shepherds-pie-400.webp","smoky-roasted-tomato-soup":"photos/smoky-roasted-tomato-soup-400.webp","sourdough-bread":"photos/sourdough-bread-400.webp","sourdough-starter":"photos/sourdough-starter-400.webp","spicy-sweet-sambal-pork-noodles":"photos/spicy-sweet-sambal-pork-noodles-400.webp","toblerone-mousse":"photos/toblerone-mousse-400.webp","torta-caprese":"photos/torta-caprese-400.webp","triple-chocolate-hot-cross-buns":"photos/triple-chocolate-hot-cross-buns-400.webp","turkey-meatballs-romesco":"photos/turkey-meatballs-romesco-400.webp","yoghurt-spice-roasted-salmon":"photos/yoghurt-spice-roasted-salmon-400.webp"}; // recipe id -> its small photo

const BASE = new URL('./', self.location).pathname;
const SITE = `${NAME}-site-${VERSION}`;
const PHOTOS = `${NAME}-photos`; // full-size photos, saved as they are viewed
const LIST = `${BASE}__files`;

const fingerprint = async (buffer) => [...new Uint8Array(await crypto.subtle.digest('SHA-256', buffer))].slice(0, 8).map((b) => b.toString(16).padStart(2, '0')).join('');
const siteCaches = async () => (await caches.keys()).filter((k) => k.startsWith(`${NAME}-site-`) && k !== SITE);

// Save everything. Files that have not changed are copied from the last version, not downloaded again.
async function install() {
  const cache = await caches.open(SITE), old = [];
  for (const k of await siteCaches()) {
    const c = await caches.open(k), list = await c.match(LIST);
    if (list) old.push([c, await list.json()]);
  }
  const jobs = Object.entries(FILES);
  const work = async () => {
    for (let job; (job = jobs.pop());) {
      const [file, mark] = job, path = BASE + file;
      const from = old.find(([, list]) => list[file] === mark);
      const saved = (await cache.match(path)) ?? (from && await from[0].match(path));
      if (saved) { await cache.put(path, saved); continue; }
      const res = await fetch(path, { cache: 'no-cache' });
      // A half-updated site must never be saved, so every file has to match this version.
      if (!res.ok || await fingerprint(await res.clone().arrayBuffer()) !== mark) throw new Error(`Could not save ${file}`);
      await cache.put(path, res);
    }
  };
  await Promise.all(Array.from({ length: 6 }, work));
  await cache.put(LIST, new Response(JSON.stringify(FILES)));
  await self.skipWaiting();
}

async function activate() {
  for (const k of await siteCaches()) await caches.delete(k);
  await self.clients.claim();
}

// Full-size photos: the saved one, else the network, else the small one if reception is poor.
async function photo(event, path) {
  const cache = await caches.open(PHOTOS), saved = await cache.match(path);
  const fresh = fetch(path, { cache: 'no-cache' }).then(async (res) => { if (res.ok) await cache.put(path, res.clone()); return res; });
  event.waitUntil(fresh.catch(() => {}));
  if (saved) return saved;
  const id = path.slice(`${BASE}photos/`.length).replace(/-\d+\.webp$/, '');
  const small = SMALL[id] && await caches.match(BASE + SMALL[id], { cacheName: SITE });
  if (!small) return fresh;
  const wait = new Promise((r) => setTimeout(r, 4000));
  return (await Promise.race([fresh.catch(() => null), wait])) ?? small;
}

async function answer(event, url) {
  let path = url.pathname;
  const page = event.request.mode === 'navigate';
  if (page && !path.endsWith('/') && !/\.\w+$/.test(path)) path += '/';
  const saved = await caches.match(path, { cacheName: SITE });
  if (saved) return saved;
  if (/\/photos\/[^/]+-\d+\.webp$/.test(path)) return photo(event, path);
  try { return await fetch(event.request); } catch (e) {
    const missing = page && await caches.match(`${BASE}404.html`, { cacheName: SITE });
    if (missing) return missing;
    throw e;
  }
}

self.addEventListener('install', (e) => e.waitUntil(install()));
self.addEventListener('activate', (e) => e.waitUntil(activate()));
self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== self.location.origin || !url.pathname.startsWith(BASE)) return;
  e.respondWith(answer(e, url));
});
