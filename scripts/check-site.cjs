const fs=require('node:fs');
const path=require('node:path');
const assert=require('node:assert/strict');
const {chromium,expect}=require('@playwright/test');

async function main(){
 const url=process.env.SCREENPULSE_LIVE_URL;
 assert(url&&new URL(url).hostname==='vdehdari.github.io','Use the expected public GitHub Pages host');
 const expected=JSON.parse(fs.readFileSync('site/build.json','utf8'));
 let ready=false;const deadline=Date.now()+60000;
 while(Date.now()<deadline){
  try{const published=await fetch(new URL('build.json',url),{cache:'no-store',signal:AbortSignal.timeout(8000)});if(published.ok&&(await published.json()).sourceCommit===expected.sourceCommit){ready=true;break;}}catch{}
  await new Promise(resolve=>setTimeout(resolve,3000));
 }
 assert(ready,'The expected deployed build metadata must be reachable');
 const browser=await chromium.launch();
 try{
  const page=await browser.newPage({viewport:{width:390,height:844}});
  const errors=[];page.on('pageerror',error=>errors.push(error.message));
  await page.goto(url,{waitUntil:'domcontentloaded'});
  await expect(page.getByRole('button',{name:'Start my inbox',exact:true})).toBeVisible({timeout:30000});
  await page.getByRole('button',{name:'Start my inbox',exact:true}).click();
  const findReceipt=directory=>{for(const entry of fs.readdirSync(directory,{withFileTypes:true})){const file=path.join(directory,entry.name);if(entry.isDirectory()){const found=findReceipt(file);if(found)return found;}else if(/^receipt\..*\.jpg$/.test(entry.name))return file;}};
  const receipt=findReceipt('site/assets');assert(receipt,'The bundled fictional receipt must be present');
  const chooser=page.waitForEvent('filechooser');
  await page.getByRole('button',{name:'Add screenshot',exact:true}).click();
  await(await chooser).setFiles(receipt);
  await page.getByRole('button',{name:'Read image text',exact:true}).click();
  await expect(page.getByLabel('Screenshot text or note',{exact:true})).toHaveValue(/TOTAL[\s\S]*105[.,]00/i,{timeout:90000});
  assert.deepEqual(errors,[],'The live app raised a browser error');
  console.log(`Live app and self-hosted OCR verified: ${url} (source ${expected.sourceCommit})`);
 }finally{await browser.close();}
}
main().catch(error=>{console.error(error);process.exitCode=1;});
