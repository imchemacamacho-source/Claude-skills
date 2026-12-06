const {chromium}=require('playwright');
(async()=>{const [,, html, out]=process.argv;const FPS=30;
const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920},deviceScaleFactor:1});
p.on('pageerror',e=>console.log('ERR',e.message));
await p.goto('file://'+html);await p.evaluate(()=>window.ready);
const N=Math.round(await p.evaluate(()=>window.DUR)*FPS);
for(let i=0;i<N;i++){await p.evaluate(t=>render(t),i/FPS);await p.screenshot({path:`${out}/f${String(i).padStart(5,'0')}.jpg`,type:'jpeg',quality:93});}
await b.close();console.log('frames',N);})();
