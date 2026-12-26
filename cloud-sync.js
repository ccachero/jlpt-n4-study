/* Optional Firebase integration; guest studying and hosted audio work even if the CDN fails. */
const bridge=window.N4Study, core=window.N4SyncCore;
const root='nihongo-n4-sync-v1:', sdk='https://www.gstatic.com/firebasejs/13.5.1/';
const config={
 apiKey:'AIzaSyCEZZA4V0BXMiIjR-CNLX6thDlLNt8es2Y',
 authDomain:'jlpt-n4-study-13249.firebaseapp.com',
 projectId:'jlpt-n4-study-13249',
 messagingSenderId:'324398510749',
 appId:'1:324398510749:web:fc2f5d12e794304417da74'
}; // Firebase web configuration is public; Firestore rules enforce access.
let auth,db,api,ctx=null,ready=false,busy=true,initializing=false,signingOut=false,message='Checking cloud sync…';
const accountKey=root+'last-account';
function remember(user){try{if(user)localStorage.setItem(accountKey,JSON.stringify({uid:user.uid,email:user.email||user.displayName||'Google account'}));else localStorage.removeItem(accountKey)}catch{}}
function remembered(){try{const u=JSON.parse(localStorage.getItem(accountKey)||'null');return u&&typeof u.uid==='string'&&u.uid.length>0&&typeof u.email==='string'?u:null}catch{return null}}
let device;
try{
 device=localStorage.getItem(root+'device');
 if(!device){device=crypto.randomUUID();localStorage.setItem(root+'device',device)}
}catch{device=null}
const prefix=uid=>root+uid+':event:';
function cache(c,id,event,pending){
 try{localStorage.setItem(prefix(c.uid)+id,JSON.stringify({event,pending}));}
 catch{c.cacheError=true}
}
function readCache(c){
 try{
  for(let i=0;i<localStorage.length;i++){
   const key=localStorage.key(i);if(!key?.startsWith(prefix(c.uid)))continue;
   const id=key.slice(prefix(c.uid).length),data=JSON.parse(localStorage.getItem(key)||'null');
   if(data?.event?.v!==1)continue;
   c.events.set(id,data.event);
   if(data.pending)c.pending.add(id);else{c.pending.delete(id);c.confirmed.add(id)}
  }
 }catch{c.cacheError=true}
}
function status(){
 const c=ctx;
 let text=message;
 if(c){
  text=!c.verified?'Cached account — reconnect to verify and sync'+(c.pending.size?' '+c.pending.size+' pending change(s).':'.'):c.error?'Sync needs attention: '+c.error:c.pending.size?c.pending.size+' change(s) waiting to sync.':!navigator.onLine?'Offline — progress will sync when connected.':!c.connected?'Checking the cloud…':'All study progress synced.';
  if(c.cacheError)text+=' Browser storage is unavailable or full; keep this tab open until changes sync.';
 }
 bridge.status({signedIn:!!c,email:c?.email,ready,busy,status:text,
  canImport:!!(c&&c.verified&&c.connected&&device&&!c.events.has('legacy-'+device)&&core.hasProgress(core.clean(bridge.guest())))});
}
function projection(c){return core.reduce(c.events)}
function refresh(c){if(ctx!==c)return;c.previous=projection(c);bridge.update(c.previous);status()}
function add(c,id,e){
 c.events.set(id,e);c.pending.add(id);cache(c,id,e,true);
 c.previous=projection(c);status();flush(c);
}
function capture(c,next){
 if(ctx!==c)return;
 let last=0;for(const event of c.events.values())last=Math.max(last,event.at||0);
 const e=core.diff(c.previous,next,Math.max(Date.now(),last+1));
 if(!e)return;
 add(c,crypto.randomUUID(),e);
}
function flush(c){
 if(ctx!==c||!c.verified||!api||auth?.currentUser?.uid!==c.uid||!navigator.onLine)return;
 for(const id of c.pending){
  if(c.inflight.has(id))continue;
  c.inflight.add(id);
  const e=c.events.get(id);
  api.setDoc(api.doc(db,'users',c.uid,'events',id),e).then(()=>{
   c.pending.delete(id);c.confirmed.add(id);c.error='';cache(c,id,e,false);if(ctx===c)status();
  }).catch(err=>{
   if(ctx===c){c.error=err.code==='permission-denied'?'Access denied. Check your account or database rules.':'Unable to upload. Your local changes are retained; retry when connected.';status()}
  }).finally(()=>c.inflight.delete(id));
 }
}
function cachedAccount(){
 if(ctx)return;const user=remembered();if(!user)return;
 const c={uid:user.uid,email:user.email,events:new Map(),pending:new Set(),confirmed:new Set(),inflight:new Set(),verified:false,connected:false,error:'',cacheError:false};
 ctx=c;readCache(c);c.previous=projection(c);bridge.account(true,c.previous,next=>capture(c,next));busy=false;status();
}
function activate(user){
 if(!user&&!navigator.onLine&&ctx&&!ctx.verified&&!signingOut){busy=false;status();return}
 remember(user);
 if(ctx&&ctx.uid===user?.uid){busy=false;if(!ctx.verified){ctx.verified=true;subscribe(ctx);flush(ctx)}status();return}
 const previous=ctx;ctx?.unsubscribe?.();ctx=null;busy=false;
 if(!user){if(previous)bridge.account(false);message='Cloud sync is optional. Sign in to study across devices.';status();return}
 const c={uid:user.uid,email:user.email||user.displayName,events:new Map(),pending:new Set(),confirmed:new Set(),inflight:new Set(),verified:true,connected:false,error:'',cacheError:false};
 ctx=c;readCache(c);c.previous=projection(c);
 bridge.account(true,c.previous,next=>capture(c,next));status();
 subscribe(c);flush(c);
}
function subscribe(c){
 if(!c.verified||!api||auth?.currentUser?.uid!==c.uid)return;
 c.unsubscribe?.();
 c.unsubscribe=api.onSnapshot(api.collection(db,'users',c.uid,'events'),{includeMetadataChanges:true},snapshot=>{
  if(ctx!==c)return;
  for(const d of snapshot.docs){
   if(d.metadata.hasPendingWrites)continue;
   const e=d.data();if(e?.v!==1)continue;
   // Only the same immutable event can be uploaded twice.
   c.events.set(d.id,e);if(!snapshot.metadata.fromCache&&!c.confirmed.has(d.id)){c.pending.delete(d.id);c.confirmed.add(d.id);cache(c,d.id,e,false)}
  }
  c.connected=!snapshot.metadata.fromCache;if(c.connected)c.error=''
  refresh(c);flush(c);
 },err=>{if(ctx===c){c.connected=false;c.listenerFailed=true;c.error=err.code==='permission-denied'?'Database access denied.':'Could not connect to the database. Local progress is retained.';status()}});
 flush(c);
}
function errorMessage(error){
 switch(error?.code){
 case 'auth/popup-blocked':return 'Sign-in popup was blocked. Allow popups and try again.';
 case 'auth/popup-closed-by-user':return 'Sign-in canceled. Guest study is still available.';
 case 'auth/unauthorized-domain':return 'This site is not authorized for Google sign-in.';
 case 'auth/network-request-failed':return 'Network unavailable. Try again when connected.';
 default:return 'Google sign-in could not complete. Please try again.';
 }
}
document.addEventListener('click',async e=>{
 const id=e.target.closest('button')?.id;if(!id?.startsWith('sync-'))return;
 if(id==='sync-signin'&&ready&&!busy){
  busy=true;message='Opening Google sign-in…';status();
  try{await api.signInWithPopup(auth,new api.GoogleAuthProvider())}
  catch(err){message=errorMessage(err)}finally{busy=false;status()}
 }else if(id==='sync-signout'&&ctx&&!busy&&ready&&api){
  if(ctx.pending.size&&!confirm('Some changes are not synced yet. They will remain on this browser and retry when you sign into this account again. Sign out?'))return;
  busy=true;signingOut=true;status();try{await api.signOut(auth);activate(null)}catch{if(ctx)ctx.error='Could not sign out. Please retry.'}finally{signingOut=false;busy=false;status()}
 }else if(id==='sync-retry'&&ctx){if(!ready){if(navigator.onLine)init();return}ctx.error='';if(ctx.listenerFailed){ctx.listenerFailed=false;subscribe(ctx)}flush(ctx);status()}
 else if(id==='sync-import'&&ctx?.connected&&device){
  const c=ctx,id='legacy-'+device;
  if(c.events.has(id))return;
  if(!confirm('Copy this browser’s guest study progress into the signed-in account? The guest backup will remain on this browser. Import only once if you have copied this backup to another device.'))return;
  add(c,id,core.legacy(bridge.guest()));refresh(c);
 }
});
window.addEventListener('online',()=>{if(!ready){init();return}if(ctx&&!ctx.verified){activate(auth.currentUser);return}if(ctx){if(ctx.listenerFailed){ctx.listenerFailed=false;subscribe(ctx)}flush(ctx);status()}});
window.addEventListener('offline',status);
window.addEventListener('storage',e=>{
 if(e.key===accountKey&&ctx&&!ctx.verified&&remembered()?.uid!==ctx.uid){ctx=null;bridge.account(false);status();return}
 if(ctx&&e.key?.startsWith(prefix(ctx.uid))){readCache(ctx);refresh(ctx);flush(ctx)}
});
async function init(){
 if(initializing||ready)return;
 if(!navigator.onLine){cachedAccount();busy=false;message='Offline — guest study is available. Connect to sign in.';status();return}
 initializing=true;
 try{
  const [app,authApi,firestore]=await Promise.all([import(sdk+'firebase-app.js'),import(sdk+'firebase-auth.js'),import(sdk+'firebase-firestore.js')]);
  api={...authApi,...firestore};
  const instance=app.initializeApp(config);auth=api.getAuth(instance);db=api.getFirestore(instance);
  await api.setPersistence(auth,api.browserLocalPersistence);
  ready=true;api.onAuthStateChanged(auth,activate,()=>{busy=false;cachedAccount();message='Cloud sign-in is unavailable. Guest study is still available.';status()});
 }catch{busy=false;ready=false;cachedAccount();message='Cloud sync unavailable. Guest study still works; reconnect to retry.';status()}finally{initializing=false}
}
if(bridge&&core)init();
