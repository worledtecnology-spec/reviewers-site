/* نسخة المحكّمين — لوحة تنقّل حرّة بين كل أجزاء البيئة (لا تُستخدم في نسخة الطلاب) */
(function(){
'use strict';
var D=window.FL_REVIEW_DATA||{lessons:[],units:[]};
var MODE=D.mode||'guided', OTHER=MODE==='guided'?'free':'guided';
var NAME={guided:'النمط الثاني: الأنشطة الموجهة',free:'النمط الأول: الأنشطة الحرة'};
var me=document.currentScript&&document.currentScript.src||'';
var BASE=me.replace(/assets\/review\.js.*$/,'');           // .../reviewers-site/guided/
var ROOT=BASE.replace(/(guided|free)\/$/,'');               // .../reviewers-site/
var byN={}; D.lessons.forEach(function(l){ byN[l.n]=l; });
function here(){ var p=location.pathname; var m=p.match(/Lesson(\d+)_(\w+)\.html$/); return m?{n:+m[1],k:m[2]}:null; }
function otherURL(){ return location.href.replace('/'+MODE+'/','/'+OTHER+'/'); }
function seen(){ try{ return localStorage.getItem('fl_review_hint')==='1'; }catch(e){ return true; } }
function esc(s){ return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];}); }

var CSS=":host{all:initial}*{box-sizing:border-box;font-family:'Tajawal','Cairo',system-ui,sans-serif}"+
".fab{position:fixed;left:14px;bottom:14px;z-index:2147483000;display:flex;align-items:center;gap:6px;background:#1E1B4B;color:#fff;border:2px solid #FBBF24;border-radius:999px;padding:9px 15px;font-size:14px;font-weight:800;cursor:pointer;box-shadow:0 6px 20px rgba(30,27,75,.35)}"+
".fab:hover{background:#312E81}.fab .tg{background:#FBBF24;color:#1E1B4B;border-radius:999px;padding:1px 8px;font-size:12px}"+
".dock{position:fixed;left:0;top:50%;transform:translateY(-50%);z-index:2147483000;display:flex;flex-direction:column;gap:8px;direction:rtl}"+".dock .fab,.dock .sw{position:static;writing-mode:vertical-rl;border-radius:0 14px 14px 0;border-left:0;padding:14px 8px;gap:8px;font-size:13.5px}"+".dock .fab .tg{padding:6px 1px}"+".sw{display:flex;align-items:center;gap:6px;text-decoration:none;background:#fff;color:#1E1B4B;border:2px solid #4338CA;border-radius:999px;padding:8px 14px;font-size:13.5px;font-weight:800;box-shadow:0 6px 20px rgba(30,27,75,.2)}.sw:hover{background:#EEF2FF}"+".hint{position:fixed;left:14px;top:calc(var(--rv-top,64px) + 10px);z-index:2147483000;max-width:290px;background:#FBBF24;color:#1E1B4B;border-radius:14px;padding:10px 14px;font-size:13.5px;font-weight:800;line-height:1.7;direction:rtl;box-shadow:0 8px 24px rgba(0,0,0,.2)}"+".hint:after{content:'';position:absolute;top:-8px;left:40px;border:8px solid transparent;border-bottom-color:#FBBF24;border-top:0}.hint button{display:block;margin-top:6px;background:#1E1B4B;color:#fff;border:0;border-radius:8px;padding:4px 12px;font-weight:800;cursor:pointer;font-family:inherit}"+".ov{position:fixed;inset:0;z-index:2147483001;background:rgba(15,23,42,.45);display:none}.ov.on{display:block}"+
".pn{position:fixed;top:0;bottom:0;left:0;width:min(420px,100vw);background:#F8FAFC;direction:rtl;display:flex;flex-direction:column;box-shadow:8px 0 30px rgba(0,0,0,.25)}"+
".hd{background:linear-gradient(135deg,#1E1B4B,#4338CA);color:#fff;padding:14px 16px}.hd h3{margin:0;font-size:17px;font-weight:900}.hd p{margin:4px 0 0;font-size:12.5px;opacity:.9;line-height:1.6}"+
".x{position:absolute;left:12px;top:12px;background:rgba(255,255,255,.15);border:0;color:#fff;width:32px;height:32px;border-radius:50%;font-size:18px;cursor:pointer}"+
".bd{flex:1;overflow:auto;padding:12px 14px 18px}"+
".mode{display:flex;gap:6px;margin:10px 0 2px}.mode a{flex:1;text-align:center;text-decoration:none;padding:8px 6px;border-radius:10px;font-size:13px;font-weight:800;border:2px solid #C7D2FE;color:#3730A3;background:#fff}.mode a.on{background:#4338CA;color:#fff;border-color:#4338CA}"+
".sec{font-size:13px;font-weight:900;color:#64748B;margin:14px 2px 6px}"+
".ql{display:grid;grid-template-columns:1fr 1fr;gap:6px}.ql a{display:block;text-decoration:none;background:#fff;border:1px solid #E2E8F0;border-radius:10px;padding:8px 10px;font-size:13px;font-weight:700;color:#0F172A}.ql a:hover{border-color:#6366F1}"+
".u{background:#fff;border:1px solid #E2E8F0;border-radius:12px;margin-bottom:8px;overflow:hidden}.u>b{display:block;background:#EEF2FF;color:#3730A3;padding:7px 10px;font-size:13.5px}"+
".l{padding:7px 10px;border-top:1px solid #F1F5F9}.l.cur{background:#FFFBEB}.lt{font-size:13.5px;font-weight:800;color:#0F172A;margin-bottom:5px}.lt i{font-style:normal;color:#94A3B8;font-size:12px;margin-left:4px}"+
".st{display:flex;flex-wrap:wrap;gap:4px}.st a{text-decoration:none;font-size:12px;font-weight:700;color:#334155;background:#F1F5F9;border-radius:999px;padding:3px 9px}.st a:hover{background:#E0E7FF;color:#3730A3}.st a.cur{background:#F59E0B;color:#fff}"+
".tools{display:flex;flex-direction:column;gap:6px}.tools button{background:#fff;border:1px solid #FCA5A5;color:#B91C1C;border-radius:10px;padding:9px;font-size:13px;font-weight:800;cursor:pointer}.tools button.sure{background:#DC2626;color:#fff}"+
".nt{font-size:12px;color:#64748B;line-height:1.7;margin-top:8px}"+
"@media (max-width:600px){.dock .fab,.dock .sw{padding:10px 5px;font-size:12px}.fab .lb{display:none}.hint{left:8px;max-width:270px;font-size:12.5px}}"+
"@media print{.dock,.ov,.hint{display:none!important}}";


function modeSwitch(){
  var css='.user-chip{display:none!important}nav .brand .badge{display:none!important}'+
   '.rv-modes{display:flex;gap:4px;background:#fff;border:2px solid #C4B5FD;border-radius:999px;padding:3px;margin-inline-start:8px;flex:0 0 auto;font-family:Tajawal,system-ui,sans-serif;direction:rtl}'+
   '.rv-modes a{text-decoration:none;white-space:nowrap;border-radius:999px;padding:7px 14px;font-size:14px;font-weight:800;color:#4C1D95;transition:.15s}'+
   '.rv-modes a:hover{background:#EDE9FE}'+
   '.rv-modes a.on{color:#fff;box-shadow:0 4px 12px rgba(76,29,149,.3);cursor:default}'+
   '.rv-modes a.f.on{background:linear-gradient(90deg,#0E7490,#0891B2)}.rv-modes a.g.on{background:linear-gradient(90deg,#6D28D9,#8B5CF6)}'+
   '.rv-modes.fx{position:fixed;top:10px;left:12px;z-index:2147482999}'+
   '@media (max-width:900px){.rv-modes a{padding:6px 10px;font-size:12.5px}}'+
   '@media (max-width:600px){.rv-modes a{padding:5px 8px;font-size:12px}.rv-modes{margin-inline-start:4px}}'+
   '@media print{.rv-modes{display:none!important}}';
  var st=document.createElement('style'); st.textContent=css; document.head.appendChild(st);
  var box=document.createElement('div'); box.className='rv-modes'; box.setAttribute('role','tablist'); box.title='بدّل بين النمطين لرؤية البيئة وفق كل نمط';
  var url=function(m){ return m===MODE?'#':otherURL(); };
  box.innerHTML='<a class="f'+(MODE==='free'?' on':'')+'" href="'+url('free')+'">🧩 نمط الأنشطة الحرة</a><a class="g'+(MODE==='guided'?' on':'')+'" href="'+url('guided')+'">🧭 نمط الأنشطة الموجهة</a>';
  box.querySelector('a.on').onclick=function(e){ e.preventDefault(); };
  var inner=document.querySelector('nav .inner');
  if(inner) inner.appendChild(box); else { box.classList.add('fx'); document.body.appendChild(box); }
  var r=box.getBoundingClientRect(); document.documentElement.style.setProperty('--rv-top',Math.round(r.bottom)+'px');
  return box;
}
function build(){
  modeSwitch();
  var st=document.createElement('style'); st.textContent='.user-chip .uc-out{display:none!important}'; document.head.appendChild(st);
  var host=document.createElement('div'); host.id='fl-review'; document.body.appendChild(host);
  var R=host.attachShadow({mode:'open'});
  var cur=here(), page=(location.pathname.split('/').pop()||'index.html');
  var units=D.units.map(function(u){
    return '<div class="u"><b>'+esc(u[0])+'</b>'+u[1].map(function(n){ var l=byN[n]; if(!l) return '';
      var isCur=cur&&cur.n===n;
      return '<div class="l'+(isCur?' cur':'')+'"><div class="lt"><i>'+n+'</i>'+esc(l.t)+'</div><div class="st">'+
        l.s.map(function(s){ return '<a class="'+(isCur&&cur.k===s[0]?'cur':'')+'" href="'+BASE+'lessons/Lesson'+n+'_'+s[0]+'.html">'+esc(s[1])+'</a>'; }).join('')+'</div></div>';
    }).join('')+'</div>';
  }).join('');
  R.innerHTML='<style>'+CSS+'</style>'+
   '<div class="dock"><button class="fab" title="لوحة المحكّم: التنقل بين الدروس"><span>🧭</span><span class="lb">لوحة المحكّم</span><span class="tg">أنت في: '+(MODE==='guided'?'الموجهة':'الحرة')+'</span></button>'+'</div>'+(seen()?'':'<div class="hint">👆 أنت الآن في '+NAME[MODE]+'. من الزرين أعلى يسار الصفحة تبدّل بين النمطين وتتصفح البيئة كاملة وفق كل نمط، ومن زر «🧭» على الحافة اليسرى تنتقل إلى أي درس.<button class="ok">فهمت</button></div>')+
   '<div class="ov"><div class="pn"><div class="hd"><button class="x" aria-label="إغلاق">×</button><h3>🧭 لوحة المحكّم</h3>'+
   '<p>كل الدروس والخطوات مفتوحة بلا قيود. ما تكتبه يُحفظ على هذا الجهاز فقط ولا يصل إلى بيانات الطلاب.</p>'+
   '<div class="mode"><a class="'+(MODE==='free'?'on':'')+'" href="'+(MODE==='free'?'#':otherURL())+'">النمط الأول: الحرة</a><a class="'+(MODE==='guided'?'on':'')+'" href="'+(MODE==='guided'?'#':otherURL())+'">النمط الثاني: الموجهة</a></div></div>'+
   '<div class="bd"><div class="sec">التبديل بين النمطين يفتح الصفحة نفسها في النمط الآخر للمقارنة</div>'+
   '<div class="ql"><a href="'+BASE+'index.html">🏠 الرئيسية</a><a href="'+BASE+'content.html">📚 المحتوى التعليمي</a>'+
   '<a href="'+BASE+'instructions.html">🧾 دليل المتعلم</a><a href="'+BASE+'portfolio.html">📁 ملف الإنجاز</a>'+
   '<a href="'+BASE+'admin.html">🛡️ لوحة الباحثة</a><a href="'+ROOT+'index.html">🔀 صفحة اختيار النمط</a></div>'+
   '<div class="sec">الدروس والأنشطة — انتقل مباشرة إلى أي خطوة</div>'+units+
   '<div class="sec">أدوات</div><div class="tools"><button class="rst">↺ مسح إجاباتي في هذا النمط والبدء من جديد</button></div>'+
   '<p class="nt">يفيد المسح لإعادة تجربة التقويم أو الاختبار النهائي (يُسلَّم مرة واحدة) كما يراه الطالب لأول مرة.</p></div></div></div>';
  var hn=R.querySelector('.hint'); if(hn){ var hide=function(){ hn.remove(); try{ localStorage.setItem('fl_review_hint','1'); }catch(e){} }; hn.querySelector('.ok').onclick=hide; setTimeout(function(){ if(hn.isConnected) hn.style.opacity='.95'; },0); }
  var ov=R.querySelector('.ov');
  R.querySelector('.fab').onclick=function(){ ov.classList.add('on'); var c=R.querySelector('.l.cur'); if(c) c.scrollIntoView({block:'center'}); };
  R.querySelector('.x').onclick=function(){ ov.classList.remove('on'); };
  ov.onclick=function(e){ if(e.target===ov) ov.classList.remove('on'); };
  document.addEventListener('keydown',function(e){ if(e.key==='Escape') ov.classList.remove('on'); });
  var rb=R.querySelector('.rst');
  rb.onclick=function(){
    if(!rb.classList.contains('sure')){ rb.classList.add('sure'); rb.textContent='اضغط مرة أخرى للتأكيد'; setTimeout(function(){ rb.classList.remove('sure'); rb.textContent='↺ مسح إجاباتي في هذا النمط والبدء من جديد'; },4000); return; }
    try{ var del=[]; for(var i=0;i<localStorage.length;i++){ var k=localStorage.key(i);
      if(k.indexOf('fl_'+MODE+'_')===0||k.indexOf('fl_welcome_')===0||(k.indexOf('fl_demo_')===0&&k!=='fl_demo_session'&&k!=='fl_demo_users')) del.push(k); }
      del.forEach(function(k){ localStorage.removeItem(k); }); }catch(e){}
    location.reload();
  };
}
if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',build); else build();
})();
