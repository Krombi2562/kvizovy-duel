/* Společné doplňky všech her: naposledy hrané, na mobilu připojení před pravidly, sdílení místnosti a QR kód.
   Do samotných her ani do multiplayeru nezasahuje. */
(()=>{
const slug=location.pathname.split('/').pop().replace('.html','');
try{const K='krombi25-recent',a=JSON.parse(localStorage.getItem(K)||'[]');localStorage.setItem(K,JSON.stringify([slug,...(Array.isArray(a)?a:[]).filter(s=>s!==slug)].slice(0,6)))}catch(e){}
const css=document.createElement('style');css.textContent=`
@media(max-width:860px){
 #lobby.lob{grid-template-areas:none!important;grid-template-columns:minmax(0,1fr)!important;gap:18px!important;min-height:0!important}
 #lobby.lob>*{grid-area:auto!important}
 #lobby.lob>div:first-child{display:contents}
 #lobby.lob>div:first-child>*{margin-top:0!important;margin-bottom:0!important}
 #lobby .ctl{order:1}
 #lobby .how{order:2;max-width:none!important}
 #lobby .lsk,#lobby .stage,#lobby.lob>div:first-child>.how~*{order:3}
 #bjoin{padding-inline:12px;min-width:max-content}
}
.qrb{display:grid;justify-items:center;gap:10px;width:max-content;max-width:100%;padding:16px;border-radius:18px;background:#fff;color:#111;font:600 14px/1.35 Inter,system-ui,sans-serif;text-align:center}
.qrb svg{display:block;width:min(220px,62vw);height:auto}`;
document.head.append(css);
let lib=null;
const load=()=>lib||(lib=new Promise((ok,ko)=>{const s=document.createElement('script');s.src='https://cdn.jsdelivr.net/npm/qrcode-generator@1.4.4/qrcode.js';s.onload=ok;s.onerror=()=>{lib=null;ko()};document.head.append(s)}));
const code=()=>{const m=/Místnost\s+([A-Z0-9]{4})\s*$/.exec((document.getElementById('chip')||{}).textContent||'');return m?m[1]:''};
const url=()=>location.origin+location.pathname+'?k='+code();
let open=false;
async function qr(acts){const old=document.querySelector('.qrb');if(old)old.remove();if(!open)return;
  try{await load()}catch(e){open=false;const b=acts.querySelector('[data-qr]');if(b)b.textContent='QR kód teď nejde načíst';return}
  if(!open||!acts.isConnected||document.querySelector('.qrb'))return;
  const q=window.qrcode(0,'M');q.addData(url());q.make();const d=document.createElement('div');d.className='qrb';d.innerHTML=q.createSvgTag({scalable:true,margin:0})+'<span>Namiř foťák a jsi v místnosti '+code()+'</span>';acts.after(d)}
function add(){const l=document.querySelector('#game [data-a="link"]');if(!l||!code())return;const acts=l.parentElement;if(acts.querySelector('[data-qr]'))return;
  const mk=(t,f)=>{const b=document.createElement('button');b.type='button';b.className=l.className;b.textContent=t;b.addEventListener('click',f);acts.append(b);return b};
  if(navigator.share)mk('Sdílet',()=>navigator.share({title:document.title,text:'Pojď si zahrát, místnost '+code(),url:url()}).catch(()=>{}));
  mk('QR kód',()=>{open=!open;qr(acts)}).dataset.qr='1';if(open)qr(acts)}
const g=document.getElementById('game');if(g)new MutationObserver(add).observe(g,{childList:true,subtree:true});
})();
