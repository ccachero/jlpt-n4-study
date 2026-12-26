/* Installation and explicit download controls, independent of account credentials. */
(function(){
'use strict';
const el=id=>document.getElementById(id);
let registration,installPrompt,downloading=false,updating=false;
const status=(text)=>{const n=el('pwa-status');if(n)n.textContent=text};
function online(){const n=el('connection-status');if(n){n.hidden=navigator.onLine;n.textContent=navigator.onLine?'':'Offline · study progress stays on this device until you reconnect.'}}
function show(data){
 const n=el('pwa-download');if(!n)return;
 if(data.type==='error'){downloading=false;n.disabled=false;status('Offline storage could not be checked. Try again when connected.');return}
 const complete=data.shellReady&&data.audioCount===data.audioTotal;
 if(data.type==='complete')downloading=false;
 n.disabled=downloading||complete||!navigator.onLine;
 n.textContent=complete?'All audio downloaded':downloading?'Downloading…':'Download remaining audio';
 status(!data.shellReady?'Preparing offline study…':complete?'Ready for offline study, including all 660 recordings.':(downloading?'Downloading recordings: ':'Offline study ready (packed audio included). Extra audio downloaded: ')+data.audioCount+' / '+data.audioTotal+(data.failures?' — some failed; retry when connected.':''));
}
function ask(type){
 const worker=registration?.active;if(!worker){status('Preparing offline study. Check again in a moment.');return}
 const channel=new MessageChannel();
 channel.port1.onmessage=e=>{show(e.data);if(e.data.type!=='progress')channel.port1.close()};
 worker.postMessage({type},[channel.port2]);
}
function waiting(){const b=el('pwa-update');if(b)b.hidden=!registration?.waiting}
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();installPrompt=e;const b=el('pwa-install');if(b)b.hidden=false});
window.addEventListener('appinstalled',()=>{installPrompt=null;const b=el('pwa-install');if(b)b.hidden=true});
window.addEventListener('online',()=>{online();ask('STATUS')});window.addEventListener('offline',()=>{online();ask('STATUS')});
window.addEventListener('DOMContentLoaded',()=>{
 online();
 el('pwa-install')?.addEventListener('click',async()=>{if(installPrompt){await installPrompt.prompt();installPrompt=null;el('pwa-install').hidden=true}});
 el('pwa-download')?.addEventListener('click',()=>{if(downloading||!navigator.onLine||!registration?.active)return;downloading=true;status('Downloading remaining audio…');el('pwa-download').disabled=true;ask('DOWNLOAD_AUDIO')});
 el('pwa-update')?.addEventListener('click',()=>{if(registration?.waiting&&confirm('Update and reload the app? Unfinished quizzes or mock exams will be lost.')){updating=true;registration.waiting.postMessage({type:'ACTIVATE_UPDATE'})}});
 if(!('serviceWorker' in navigator)){status('Offline installation is not supported in this browser.');return}
 navigator.serviceWorker.addEventListener('controllerchange',()=>{if(updating)location.reload();else ask('STATUS')});
 navigator.serviceWorker.register('./sw.js',{updateViaCache:'none'}).then(async r=>{
  registration=r;waiting();
  r.addEventListener('updatefound',()=>{const worker=r.installing;worker?.addEventListener('statechange',()=>{waiting();if(worker.state==='activated')ask('STATUS')})});
  await navigator.serviceWorker.ready;ask('STATUS');
 }).catch(()=>status('Offline setup did not complete. Connect to the internet and reload.'));
});
})();
