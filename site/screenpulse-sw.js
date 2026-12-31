const version="f8616e439819a8840998b6044829fe3d4de15668ee5b0d1a931c6269fbcac466", files=["_expo/static/js/web/index-a97c8fde6d7d5a0631d21b59ca778754.js","app-icon.png","assets/assets/demo/contact.70f61156b1678dd924989b5d26e33534.jpg","assets/assets/demo/event.ce2f71285448a5617bbb6f5375d4c7af.jpg","assets/assets/demo/receipt.ad598add1ce2cca95db5a61903efcd82.jpg","assets/assets/illustrations/event.2c0f5c2fdca13a18fa36225f31e8e935.png","assets/assets/illustrations/link.a850ab9d1970cb9ef42423e3d8084bd6.png","assets/assets/illustrations/note.29309e59fce5995e385f332c94944537.png","assets/assets/illustrations/place.7ab789eade1965fbb3b0536942bf2dc6.png","assets/assets/illustrations/product.2e23131d0f918b6a3c6fc00b5d2361df.png","assets/assets/illustrations/receipt.ea1ffdab8ce687fbefddc447df026d5a.png","assets/assets/illustrations/reminder.505d9f2ddfa05794d180462850dd299f.png","assets/node_modules/@expo/vector-icons/build/vendor/react-native-vector-icons/Fonts/AntDesign.3f78af31cca60105799838a1a7a59fbd.ttf","assets/node_modules/@expo/vector-icons/build/vendor/react-native-vector-icons/Fonts/Entypo.31b5ffea3daddc69dd01a1f3d6cf63c5.ttf","assets/node_modules/@expo/vector-icons/build/vendor/react-native-vector-icons/Fonts/EvilIcons.140c53a7643ea949007aa9a282153849.ttf","assets/node_modules/@expo/vector-icons/build/vendor/react-native-vector-icons/Fonts/Feather.ca4b48e04dc1ce10bfbddb262c8b835f.ttf","assets/node_modules/@expo/vector-icons/build/vendor/react-native-vector-icons/Fonts/FontAwesome.b06871f281fee6b241d60582ae9369b9.ttf","assets/node_modules/@expo/vector-icons/build/vendor/react-native-vector-icons/Fonts/FontAwesome5_Brands.3b89dd103490708d19a95adcae52210e.ttf","assets/node_modules/@expo/vector-icons/build/vendor/react-native-vector-icons/Fonts/FontAwesome5_Regular.1f77739ca9ff2188b539c36f30ffa2be.ttf","assets/node_modules/@expo/vector-icons/build/vendor/react-native-vector-icons/Fonts/FontAwesome5_Solid.605ed7926cf39a2ad5ec2d1f9d391d3d.ttf","assets/node_modules/@expo/vector-icons/build/vendor/react-native-vector-icons/Fonts/FontAwesome6_Brands.56c8d80832e37783f12c05db7c8849e2.ttf","assets/node_modules/@expo/vector-icons/build/vendor/react-native-vector-icons/Fonts/FontAwesome6_Regular.370dd5af19f8364907b6e2c41f45dbbf.ttf","assets/node_modules/@expo/vector-icons/build/vendor/react-native-vector-icons/Fonts/FontAwesome6_Solid.adec7d6f310bc577f05e8fe06a5daccf.ttf","assets/node_modules/@expo/vector-icons/build/vendor/react-native-vector-icons/Fonts/Fontisto.b49ae8ab2dbccb02c4d11caaacf09eab.ttf","assets/node_modules/@expo/vector-icons/build/vendor/react-native-vector-icons/Fonts/Foundation.e20945d7c929279ef7a6f1db184a4470.ttf","assets/node_modules/@expo/vector-icons/build/vendor/react-native-vector-icons/Fonts/Ionicons.b4eb097d35f44ed943676fd56f6bdc51.ttf","assets/node_modules/@expo/vector-icons/build/vendor/react-native-vector-icons/Fonts/MaterialCommunityIcons.6e435534bd35da5fef04168860a9b8fa.ttf","assets/node_modules/@expo/vector-icons/build/vendor/react-native-vector-icons/Fonts/MaterialIcons.4e85bc9ebe07e0340c9c4fc2f6c38908.ttf","assets/node_modules/@expo/vector-icons/build/vendor/react-native-vector-icons/Fonts/Octicons.871378c6eab492a3e689a9385dc45a12.ttf","assets/node_modules/@expo/vector-icons/build/vendor/react-native-vector-icons/Fonts/SimpleLineIcons.d2285965fe34b05465047401b8595dd0.ttf","assets/node_modules/@expo/vector-icons/build/vendor/react-native-vector-icons/Fonts/Zocial.1681f34aaca71b8dfb70756bca331eb2.ttf","favicon.ico","index.html","manifest.webmanifest","ocr/efficientdet-lite0.tflite","ocr/efficientnet-lite0.tflite","ocr/eng.traineddata.gz","ocr/fas.traineddata.gz","ocr/mobilenet-v3-small.tflite","ocr/tesseract-core-lstm.wasm","ocr/tesseract-core-lstm.wasm.js","ocr/tesseract-core-simd-lstm.wasm","ocr/tesseract-core-simd-lstm.wasm.js","ocr/tesseract.min.js","ocr/tf-core.min.js","ocr/tf-tflite.min.js","ocr/tflite_web_api_cc.js","ocr/tflite_web_api_cc.wasm","ocr/tflite_web_api_cc_simd.js","ocr/tflite_web_api_cc_simd.wasm","ocr/worker.min.js"];
// The export inserts a version and explicit list of public files before this script.
const prefix='ScreenPulse:'+self.registration.scope+':';
const cacheName=prefix+version;
const index=new URL('index.html',self.registration.scope).href;
const paths=new Set(files.map(file=>new URL(file,self.registration.scope).href));
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const cache=await caches.open(cacheName);
 // A transient hosting failure should retry only the affected asset.
 // Activate this version only after every file has been cached.
 const pending=[...paths];
 async function download(){
  while(pending.length){
   const url=pending.pop();
   for(let attempt=0;attempt<3;attempt++){
    try{await cache.add(new Request(url,{cache:'reload'}));break;}
    catch(error){
     if(attempt===2)throw error;
     await new Promise(resolve=>setTimeout(resolve,400*(attempt+1)));
    }
   }
  }
 }
 await Promise.all(Array.from({length:6},download));
 await self.skipWaiting();
})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 const old=(await caches.keys()).filter(key=>key.startsWith(prefix)&&key!==cacheName);
 await Promise.all(old.map(key=>caches.delete(key)));
 await self.clients.claim();
})()));
self.addEventListener('fetch',event=>{
 const request=event.request;
 if(request.method!=='GET')return;
 const url=new URL(request.url);
 url.search='';url.hash='';
 const key=url.href===self.registration.scope?index:url.href;
 if(!paths.has(key))return;
 event.respondWith((async()=>{
  if(key===index){
   try{
    const result=await fetch(request,{cache:'no-store'});
    if(result.ok)return result;
   }catch{/* use the last complete build */}
  }
  const cached=await caches.match(key,{cacheName});
  return cached||fetch(request);
 })());
});
