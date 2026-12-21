'use strict';
const MANIFEST = 'flutter-app-manifest';
const TEMP = 'flutter-temp-cache';
const CACHE_NAME = 'flutter-app-cache';

const RESOURCES = {"assets/AssetManifest.bin": "213dd0e2690fb68a7ddac42fb35b7722",
"assets/AssetManifest.bin.json": "5a0c637a734253dca206624ab8c3f4a1",
"assets/AssetManifest.json": "3c2a3277997b181a3c4d374902aeeb74",
"assets/assets/audio/between_the_pages.mp3": "be37992841783e3ca8fc77405e47bc7d",
"assets/assets/audio/confusion.mp3": "573b367f023bb5db2fedefdf78f03308",
"assets/assets/audio/drop_dead.mp3": "eacffb3c6971c9256eb4c8420caaf777",
"assets/assets/audio/globe.wav": "9ddd47349697f2e6e7b31d3265fa3b6c",
"assets/assets/audio/handa.mp3": "7bde2c561052e87482bd292f13eab634",
"assets/assets/audio/hot_to_go.mp3": "f3d92ccb91aedad05f5ea4ddc458b9c6",
"assets/assets/audio/love_is.mp3": "9256a836fc598537ae9ca29d5516ebfd",
"assets/assets/audio/maggots_for_brains.mp3": "8a21ad1ec7ba10522fd510196d2af440",
"assets/assets/audio/pinatahan.mp3": "c737e863cb02d1962d763eba2bd33add",
"assets/assets/audio/pink_pony_club.mp3": "ca8a2543328f1896a2fd48543de1cc59",
"assets/assets/audio/README.txt": "9f2eaba48a4f0baab276a55c00a2d96a",
"assets/assets/audio/red_wine_supernova.mp3": "3ea3a86d6c7436714b6c6b632384a534",
"assets/assets/audio/risk_it_all.mp3": "a4f4fcadb5d4749a60189e5fa4098bf0",
"assets/assets/audio/stuck.mp3": "ea4fd7d3ba951393df9929bdba477cde",
"assets/assets/audio/stupid_song.mp3": "19e932e28533f969d94d52fd81710726",
"assets/assets/audio/u_me.mp3": "948c713468014140a46af982ce724f5a",
"assets/assets/christmas/2026-10-17%2520First%2520kiss,%2520Mwaps.jpg": "1d6ca74e3293ef9b063581065b65ddac",
"assets/assets/christmas/2026-10-17%2520Laughing%2520is%2520the%2520main%2520context.jpg": "6efbb775cec3beeaf46b0b89d614b668",
"assets/assets/christmas/2026-10-31%2520They%2520day%2520that%2520I%2520could%2520not%2520resist%2520your%2520charm.JPG": "acc9ff0dcfdbe20be68adec8f2fd025a",
"assets/assets/christmas/2026-10-31%2520We%2520simply%2520became%2520present%2520and%2520not%2520allowing%2520anyone%2520nor%2520anything%2520will%2520ever%2520come%2520between%2520us.jpg": "9151fc67a963f73f5c96845122c73a4f",
"assets/assets/christmas/2026-10-31%2520You%2520are%2520indeed%2520the%2520prettiest%2520girl%2520I%2520have%2520ever%2520seen.jpg": "298f967414a10fc0eef40712318d7716",
"assets/assets/christmas/2026-11-21%2520Horror%2520daw,%2520mas%2520takot%2520nga%2520akong%2520mawala%2520ka%2520e.jpg": "03b5cce31528b5904578c5cd4b9d758b",
"assets/assets/christmas/2026-11-21%2520You're%2520looking%2520extra%2520pretty%2520in%2520that%2520dress%2520love.PNG": "6e10c12bc4b564be5def72e983d617ef",
"assets/assets/christmas/2026-12-01%2520Coffee%2520and%2520Vibes.jpg": "d6346f205a8b7525d18345112c1af52f",
"assets/assets/christmas/2026-12-05%2520Doing%2520photobooths%2520with%2520U%2520kahit%2520sinusungitan%2520moko.jpg": "51061f2ed358885ef24ce2b6906c5d72",
"assets/assets/christmas/2026-12-05%2520The%2520purple%2520theme%2520began.JPG": "839982b706a61687ea80bfbbe22d57f7",
"assets/assets/christmas/2026-12-06%2520Sexilicious.jpg": "0b9670fe1f04f9de596be0ded016614c",
"assets/assets/christmas/2026-12-20%2520Best%2520christmas%2520so%2520far,%2520because%2520I%2520got%2520to%2520celebrate%2520it%2520with%2520U%2520my%2520love.jpg": "cefd099f44d64609e98ec0e4f16ccbe6",
"assets/assets/christmas/2026-12-20%2520You%2520are%2520without%2520a%2520doubt%2520the%2520love%2520of%2520my%2520life.jpg": "5dbc7beb0f5b983d9e2ce58d6191e0ba",
"assets/assets/christmas/README.txt": "75557cea602a024c82212b0d10b0f781",
"assets/assets/ctog/01.webp": "9db6647e8a1acc58cee5046fdaec1755",
"assets/assets/ctog/02.webp": "2c6a14af4cdc1e8ae77f87c6f468e99c",
"assets/assets/ctog/03.webp": "6449ee5a465b9c1ccce56812b9ec3e92",
"assets/assets/ctog/04.webp": "5f16e3dcb2e2c3a96ca48c41cc2eaefc",
"assets/assets/ctog/05.webp": "02c14054b7d312110a2bcf8468c7cc19",
"assets/assets/ctog/06.webp": "efaa381036012bb4e51b66d3606e72b9",
"assets/assets/ctog/07.webp": "fb2333c2d9ee9daed51f0d266d06ed1c",
"assets/assets/ctog/08.webp": "584cdbf6274d45ced0f6dbd82986c766",
"assets/assets/ctog/09.webp": "662b72a333e1fd6d9f2820659f7c1ed4",
"assets/assets/ctog/10.webp": "12dcb51318df1ae3d1bde7516f5d48f4",
"assets/assets/ctog/11.webp": "4d175db8ad4c35ec3d584b614d59e636",
"assets/assets/ctog/12.webp": "44eafe2b93a711d361d0b2832bfc6ae2",
"assets/assets/ctog/13.webp": "f4f74e1e16cdf850f79b5cbc43471735",
"assets/assets/ctog/14.webp": "add2ac05fe2f7d761af68ae7d945dd68",
"assets/assets/ctog/15.webp": "3ce719624f5267a4e8ba1b3200864162",
"assets/assets/ctog/16.webp": "7540cf0654e6073d509a3b6a3a5ff4e5",
"assets/assets/ctog/17.webp": "44d5ce87eee4bd6fef4659607f0d94ac",
"assets/assets/ctog/18.webp": "b91b04904cacd402fd9a7463248fedb7",
"assets/assets/ctog/19.webp": "da368c73cd5d60be0cc73951ccebb5fc",
"assets/assets/ctog/20.webp": "a3adb7c492d0d01949b7d5ba3e09099d",
"assets/assets/ctog/21.webp": "f36178f9e0dbe2475064638f8ba96d0b",
"assets/assets/ctog/22.webp": "498fb5c07a006aac384de182937dc5a7",
"assets/assets/fonts/LiberationSerif-Bold.ttf": "3b415ca872931d7ee93bcb4ae8b307c1",
"assets/assets/fonts/LiberationSerif-Regular.ttf": "db9355834a9b809e226a87dc342e68db",
"assets/assets/fonts/Roboto-Bold.ttf": "ee7b96fa85d8fdb8c126409326ac2d2b",
"assets/assets/fonts/Roboto-Italic.ttf": "42bbe4eefcde1297b11dc4b6491e9746",
"assets/assets/fonts/Roboto-Regular.ttf": "3e1af3ef546b9e6ecef9f3ba197bf7d2",
"assets/assets/images/card_01.jpg": "6084a5c8a5795ddf5f82e7d85a4293dd",
"assets/assets/images/card_02.jpg": "3a4d095f6bd5328e1f0e42eba640209f",
"assets/assets/images/card_03.jpg": "7d3af59a78cf96e67ceb73c6d749147d",
"assets/assets/images/card_04.jpg": "ed451992e6693399b565a089b8054046",
"assets/assets/images/photo_01.jpg": "2210f6cd246accca1f3bcdc06443b058",
"assets/assets/images/photo_02.jpg": "d016876056b548d0e27eae4c1cf30640",
"assets/assets/images/photo_03.jpg": "b43c41bf294ba911a6258e15f7d3d843",
"assets/assets/images/photo_04.jpg": "64c5deb190283ab60cad650f31ada36b",
"assets/assets/images/photo_05.jpg": "4095d82c4ab426226970e36925b4ef98",
"assets/assets/images/photo_06.jpg": "4d2af2c3bc38af9a3ea8fbb19824eafb",
"assets/assets/images/photo_07.jpg": "bd251304a99f3916bd7d13d912c87d1f",
"assets/assets/images/photo_08.jpg": "51b115138d78c58b3249d7b9f85422f3",
"assets/assets/images/photo_09.jpg": "2df19bfe123a7590ada33d8949751431",
"assets/assets/images/README.txt": "f95d1ddeb3cc75b9b21d75992575fbf3",
"assets/FontManifest.json": "6b83eb30255065ea69d343006ab6f938",
"assets/fonts/MaterialIcons-Regular.otf": "9083495bb7508cc2fe216c4da3b3075e",
"assets/NOTICES": "01f312064382df082639f5be1e1b53d4",
"assets/packages/cupertino_icons/assets/CupertinoIcons.ttf": "33b7d9392238c04c131b6ce224e13711",
"assets/shaders/ink_sparkle.frag": "ecc85a2e95f5e9f53123dcaf8cb9b6ce",
"canvaskit/canvaskit.js": "728b2d477d9b8c14593d4f9b82b484f3",
"canvaskit/canvaskit.js.symbols": "bdcd3835edf8586b6d6edfce8749fb77",
"canvaskit/canvaskit.wasm": "7a3f4ae7d65fc1de6a6e7ddd3224bc93",
"canvaskit/chromium/canvaskit.js": "8191e843020c832c9cf8852a4b909d4c",
"canvaskit/chromium/canvaskit.js.symbols": "b61b5f4673c9698029fa0a746a9ad581",
"canvaskit/chromium/canvaskit.wasm": "f504de372e31c8031018a9ec0a9ef5f0",
"canvaskit/skwasm.js": "ea559890a088fe28b4ddf70e17e60052",
"canvaskit/skwasm.js.symbols": "e72c79950c8a8483d826a7f0560573a1",
"canvaskit/skwasm.wasm": "39dd80367a4e71582d234948adc521c0",
"favicon.png": "5dcef449791fa27946b3d35ad8803796",
"flutter.js": "83d881c1dbb6d6bcd6b42e274605b69c",
"flutter_bootstrap.js": "5b2c5604eaecb9987db8053a74f3fc01",
"icons/Icon-192.png": "ac9a721a12bbc803b44f645561ecb1e1",
"icons/Icon-512.png": "96e752610906ba2a93c65f8abe1645f1",
"icons/Icon-maskable-192.png": "c457ef57daa1d16f64b27b786ec2ea3c",
"icons/Icon-maskable-512.png": "301a7604d45b3e739efc881eb04896ea",
"index.html": "2d9342fa32eb064ba634a2cda012bb55",
"/": "2d9342fa32eb064ba634a2cda012bb55",
"main.dart.js": "4953cea5bcd6aeb081381ad7ffeeecc2",
"main.dart.mjs": "dd00ff2f0bec948cb10eb8743acb5300",
"main.dart.wasm": "106bae30ab9c7b5e000bb2182e0b8803",
"manifest.json": "9130c55af123084a41ba683536bb6323",
"version.json": "fac0533cd30cb1811d78466639576848"};
// The application shell files that are downloaded before a service worker can
// start.
const CORE = ["main.dart.js",
"main.dart.wasm",
"main.dart.mjs",
"index.html",
"flutter_bootstrap.js",
"assets/AssetManifest.bin.json",
"assets/FontManifest.json"];

// During install, the TEMP cache is populated with the application shell files.
self.addEventListener("install", (event) => {
  self.skipWaiting();
  return event.waitUntil(
    caches.open(TEMP).then((cache) => {
      return cache.addAll(
        CORE.map((value) => new Request(value, {'cache': 'reload'})));
    })
  );
});
// During activate, the cache is populated with the temp files downloaded in
// install. If this service worker is upgrading from one with a saved
// MANIFEST, then use this to retain unchanged resource files.
self.addEventListener("activate", function(event) {
  return event.waitUntil(async function() {
    try {
      var contentCache = await caches.open(CACHE_NAME);
      var tempCache = await caches.open(TEMP);
      var manifestCache = await caches.open(MANIFEST);
      var manifest = await manifestCache.match('manifest');
      // When there is no prior manifest, clear the entire cache.
      if (!manifest) {
        await caches.delete(CACHE_NAME);
        contentCache = await caches.open(CACHE_NAME);
        for (var request of await tempCache.keys()) {
          var response = await tempCache.match(request);
          await contentCache.put(request, response);
        }
        await caches.delete(TEMP);
        // Save the manifest to make future upgrades efficient.
        await manifestCache.put('manifest', new Response(JSON.stringify(RESOURCES)));
        // Claim client to enable caching on first launch
        self.clients.claim();
        return;
      }
      var oldManifest = await manifest.json();
      var origin = self.location.origin;
      for (var request of await contentCache.keys()) {
        var key = request.url.substring(origin.length + 1);
        if (key == "") {
          key = "/";
        }
        // If a resource from the old manifest is not in the new cache, or if
        // the MD5 sum has changed, delete it. Otherwise the resource is left
        // in the cache and can be reused by the new service worker.
        if (!RESOURCES[key] || RESOURCES[key] != oldManifest[key]) {
          await contentCache.delete(request);
        }
      }
      // Populate the cache with the app shell TEMP files, potentially overwriting
      // cache files preserved above.
      for (var request of await tempCache.keys()) {
        var response = await tempCache.match(request);
        await contentCache.put(request, response);
      }
      await caches.delete(TEMP);
      // Save the manifest to make future upgrades efficient.
      await manifestCache.put('manifest', new Response(JSON.stringify(RESOURCES)));
      // Claim client to enable caching on first launch
      self.clients.claim();
      return;
    } catch (err) {
      // On an unhandled exception the state of the cache cannot be guaranteed.
      console.error('Failed to upgrade service worker: ' + err);
      await caches.delete(CACHE_NAME);
      await caches.delete(TEMP);
      await caches.delete(MANIFEST);
    }
  }());
});
// The fetch handler redirects requests for RESOURCE files to the service
// worker cache.
self.addEventListener("fetch", (event) => {
  if (event.request.method !== 'GET') {
    return;
  }
  var origin = self.location.origin;
  var key = event.request.url.substring(origin.length + 1);
  // Redirect URLs to the index.html
  if (key.indexOf('?v=') != -1) {
    key = key.split('?v=')[0];
  }
  if (event.request.url == origin || event.request.url.startsWith(origin + '/#') || key == '') {
    key = '/';
  }
  // If the URL is not the RESOURCE list then return to signal that the
  // browser should take over.
  if (!RESOURCES[key]) {
    return;
  }
  // If the URL is the index.html, perform an online-first request.
  if (key == '/') {
    return onlineFirst(event);
  }
  event.respondWith(caches.open(CACHE_NAME)
    .then((cache) =>  {
      return cache.match(event.request).then((response) => {
        // Either respond with the cached resource, or perform a fetch and
        // lazily populate the cache only if the resource was successfully fetched.
        return response || fetch(event.request).then((response) => {
          if (response && Boolean(response.ok)) {
            cache.put(event.request, response.clone());
          }
          return response;
        });
      })
    })
  );
});
self.addEventListener('message', (event) => {
  // SkipWaiting can be used to immediately activate a waiting service worker.
  // This will also require a page refresh triggered by the main worker.
  if (event.data === 'skipWaiting') {
    self.skipWaiting();
    return;
  }
  if (event.data === 'downloadOffline') {
    downloadOffline();
    return;
  }
});
// Download offline will check the RESOURCES for all files not in the cache
// and populate them.
async function downloadOffline() {
  var resources = [];
  var contentCache = await caches.open(CACHE_NAME);
  var currentContent = {};
  for (var request of await contentCache.keys()) {
    var key = request.url.substring(origin.length + 1);
    if (key == "") {
      key = "/";
    }
    currentContent[key] = true;
  }
  for (var resourceKey of Object.keys(RESOURCES)) {
    if (!currentContent[resourceKey]) {
      resources.push(resourceKey);
    }
  }
  return contentCache.addAll(resources);
}
// Attempt to download the resource online before falling back to
// the offline cache.
function onlineFirst(event) {
  return event.respondWith(
    fetch(event.request).then((response) => {
      return caches.open(CACHE_NAME).then((cache) => {
        cache.put(event.request, response.clone());
        return response;
      });
    }).catch((error) => {
      return caches.open(CACHE_NAME).then((cache) => {
        return cache.match(event.request).then((response) => {
          if (response != null) {
            return response;
          }
          throw error;
        });
      });
    })
  );
}
