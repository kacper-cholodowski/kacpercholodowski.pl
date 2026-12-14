const { chromium, webkit } = require('playwright');
const fs = require('node:fs');
const assert = require('node:assert/strict');
fs.mkdirSync('mobile-report',{recursive:true});
(async()=>{
 const report=[]; const failures=[];
 for(const [name,engine] of [['chromium',chromium],['webkit',webkit]]){
 const browser=await engine.launch({headless:true});
 try {
 for(const width of [320,375,390,430,768,1024,1440]){
 const height=width>=1024?900:844;
 const heights=[];
 for(const [version,port] of [['before',8100],['after',8101]]){
 const page=await browser.newPage({viewport:{width,height},isMobile:width<768,hasTouch:width<1024,deviceScaleFactor:1,reducedMotion:'reduce'});
 const errors=[];page.on('pageerror',e=>errors.push(e.message));
 try{
 await page.goto('http://127.0.0.1:'+port+'/',{waitUntil:'networkidle'});
 await page.evaluate(()=>document.fonts.ready);
 await page.waitForTimeout(800);
 const metrics=await page.evaluate(()=>({height:document.documentElement.scrollHeight,width:document.documentElement.scrollWidth,viewport:innerWidth,sections:[...document.querySelectorAll('main>section')].map(e=>({id:e.id||e.getAttribute('aria-label')||e.getAttribute('aria-labelledby'),height:Math.round(e.getBoundingClientRect().height)}))}));
 heights.push(metrics.height);
 await page.screenshot({path:'mobile-report/'+name+'-'+width+'-'+version+'.png',fullPage:true,animations:'disabled'});
 if(version==='after'){
 assert(metrics.width<=metrics.viewport+1,'horizontal overflow '+metrics.width+'/'+metrics.viewport);
 assert.equal(await page.locator('h1').count(),1);
 assert.equal(await page.locator('#kontakt form').count(),1);
 const booking=await page.locator('a[href="/rezerwacja"]').count();assert(booking>0,'booking link missing');
 if(width<1024){
 const details=page.locator('#wspolpraca article details').first();
 await details.locator('summary').click();assert(await details.evaluate(e=>e.open),'offer details failed');
 await details.locator('summary').click();
 const gallery=page.locator('#metamorfozy ul').filter({has:page.locator('button[aria-label^="Powiększ"]')}).first();
 assert(await gallery.evaluate(e=>e.scrollWidth>e.clientWidth),'gallery not scrollable');
 const tab=page.locator('#metamorfozy [role=tab]').nth(1);await tab.click();assert.equal(await tab.getAttribute('aria-selected'),'true');
 const slider=page.locator('#metamorfozy [role=slider]');await slider.focus();await slider.press('ArrowRight');assert(Number(await slider.getAttribute('aria-valuenow'))>50);
 const faq=page.locator('#faq button[aria-expanded]').first();let expanded=await faq.getAttribute('aria-expanded');await faq.click();assert.notEqual(await faq.getAttribute('aria-expanded'),expanded);
 }
 assert.equal(errors.length,0,errors.join('; '));
 }
 report.push({name,width,version,...metrics,errors});
 }catch(e){failures.push({name,width,version,error:String(e)});}
 finally{await page.close();}
 }
 if(heights.length===2)console.log(name,width,'before',heights[0],'after',heights[1],'reduction',((1-heights[1]/heights[0])*100).toFixed(1)+'%');
 }
 }finally{await browser.close();}
 }
 fs.writeFileSync('mobile-report/results.json',JSON.stringify({report,failures},null,2));
 console.log(JSON.stringify({report,failures}));if(failures.length)process.exitCode=1;
})().catch(e=>{console.error(e);process.exitCode=1});
