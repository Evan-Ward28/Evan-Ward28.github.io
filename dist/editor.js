const sourceFiles = {html:"index.html",css:"styles.css",js:"script.js"};
let originals = {}, sources = {}, active = "html", timer, dirty = false;
const code = document.querySelector("#code");
const status = document.querySelector("#status");
const frame = document.querySelector("#preview");
function renderPreview(){
  const base = new URL(".",location.href).href;
  let html = sources.html.replace(/<link\b[^>]*href=["']styles\.css["'][^>]*>/i,"").replace(/<script\b[^>]*src=["']script\.js["'][^>]*><\/script>/i,"");
  const css = sources.css.replace(/<\/style/gi,"<\\/style");
  const js = sources.js.replace(/<\/script/gi,"<\\/script");
  const navigation = `document.addEventListener('click',event=>{const link=event.target.closest('a[href^="#"]');if(link){const target=document.getElementById(link.getAttribute('href').slice(1));if(target){event.preventDefault();target.scrollIntoView({behavior:'smooth'});}}});`;
  html = html.replace(/<head[^>]*>/i,match=>`${match}<base href="${base}">`).replace(/<\/head>/i,()=>`<style>${css}</style></head>`).replace(/<\/body>/i,()=>`<script>${js}\n${navigation}</script></body>`);
  frame.srcdoc=html;
  status.textContent="Preview updated. Changes have not been saved or published.";
}
function switchTab(key){sources[active]=code.value;active=key;code.value=sources[key];document.querySelector("#filename").textContent=sourceFiles[key];code.setAttribute("aria-label",`${key.toUpperCase()} source code`);document.querySelector("#source-panel").setAttribute("aria-labelledby",`tab-${key}`);document.querySelectorAll("[data-file]").forEach(button=>{button.setAttribute("aria-selected",String(button.dataset.file===key));button.tabIndex=button.dataset.file===key?0:-1;});}
function download(name,text,type){const blob=new Blob([text],{type});const url=URL.createObjectURL(blob);const link=document.createElement("a");link.href=url;link.download=name;link.click();setTimeout(()=>URL.revokeObjectURL(url),1000);}
code.addEventListener("input",()=>{sources[active]=code.value;dirty=true;clearTimeout(timer);timer=setTimeout(renderPreview,650);});
code.addEventListener("keydown",event=>{if(event.key==="Tab"){event.preventDefault();const start=code.selectionStart,end=code.selectionEnd;code.setRangeText("  ",start,end,"end");code.dispatchEvent(new Event("input"));}});
document.querySelectorAll("[data-file]").forEach(button=>button.addEventListener("click",()=>switchTab(button.dataset.file)));
document.querySelector(".tabs").addEventListener("keydown",event=>{const keys=Object.keys(sourceFiles);let i=keys.indexOf(active);if(event.key==="ArrowRight")i=(i+1)%3;else if(event.key==="ArrowLeft")i=(i+2)%3;else if(event.key==="Home")i=0;else if(event.key==="End")i=2;else return;event.preventDefault();switchTab(keys[i]);document.querySelector(`[data-file="${keys[i]}"]`).focus();});
document.querySelector("#run").addEventListener("click",renderPreview);
const stage = document.querySelector("#preview-stage");
let previewWidth = 1280;
function sizePreview(){
  const available = stage.clientWidth;
  const scale = Math.min(1,available/previewWidth);
  Object.assign(frame.style,{width:`${previewWidth}px`,maxWidth:"none",height:`${stage.clientHeight/scale}px`,position:"absolute",left:`${(available-previewWidth*scale)/2}px`,top:"0",transform:`scale(${scale})`,transformOrigin:"top left",transition:"none"});
}
stage.style.position="relative";
new ResizeObserver(sizePreview).observe(stage);
document.querySelectorAll("[data-width]").forEach(button=>button.addEventListener("click",()=>{previewWidth=button.dataset.width==="mobile"?390:1280;stage.classList.toggle("mobile",button.dataset.width==="mobile");document.querySelectorAll("[data-width]").forEach(item=>item.setAttribute("aria-pressed",String(item===button)));sizePreview();}));
document.querySelector("#download-file").addEventListener("click",()=>{download(sourceFiles[active],sources[active],"text/plain;charset=utf-8");status.textContent=`Downloaded ${sourceFiles[active]}. Save it beside the original assets folder.`;});
document.querySelector("#download-all").addEventListener("click",()=>{download("portfolio-changes.json",JSON.stringify({format:"engineering-portfolio-v1",sources},null,2),"application/json");dirty=false;status.textContent="Downloaded a backup of all three source files. Use Import changes to restore it.";});
document.querySelector("#import").addEventListener("click",()=>document.querySelector("#import-file").click());
document.querySelector("#import-file").addEventListener("change",async event=>{const file=event.target.files[0];if(!file)return;try{if(file.size>3000000)throw new Error("Backup is too large.");const data=JSON.parse(await file.text());if(data.format!=="engineering-portfolio-v1"||!Object.keys(sourceFiles).every(key=>typeof data.sources?.[key]==="string"))throw new Error("Choose a portfolio-changes.json backup from this editor.");sources={...data.sources};code.value=sources[active];dirty=true;renderPreview();status.textContent="Backup imported into the editor. Nothing has been published.";}catch(error){status.textContent=error.message;}event.target.value="";});
document.querySelector("#reset").addEventListener("click",()=>{if(!confirm("Discard your editor changes and restore the original source files?"))return;sources={...originals};code.value=sources[active];dirty=false;renderPreview();status.textContent="Original source files restored.";});
window.addEventListener("beforeunload",event=>{if(dirty){event.preventDefault();event.returnValue="";}});
(async()=>{try{const loaded=await Promise.all(Object.entries(sourceFiles).map(async([key,file])=>{const response=await fetch(file,{cache:"no-store"});if(!response.ok)throw new Error(`Could not load ${file}.`);return[key,await response.text()];}));originals=Object.fromEntries(loaded);sources={...originals};code.value=sources.html;renderPreview();status.textContent="Ready. Edit any file to update the preview.";}catch(error){status.textContent=`${error.message} Open the editor through the live site or local preview server.`;}})();
