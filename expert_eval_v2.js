/* Seven-indicator specialist evaluation */
(function(){
"use strict";
const URL_="https://priopguwfjawybffarhd.supabase.co",KEY="sb_publishable_fKFQePO9qiFhj4qU3Vq4lQ_OAFi7rfu",EMAIL="m.mohammadi@gmail.com";
const W={quality:20,schedule:10,accuracy:20,followup:20,feedback:5,training:10,incident:15};
const N={quality:"کیفیت ثبت عدم‌انطباق‌ها",schedule:"رعایت برنامه زمان‌بندی بازرسی‌ها",accuracy:"صحت‌سنجی و اثربخشی بازدیدها",followup:"پیگیری و اثربخشی اقدامات اصلاحی",feedback:"بازخورد مثبت و همکاری",training:"آموزش و مداخله ایمنی در محل",incident:"مشارکت در بررسی حوادث و شبه‌حوادث"};
const $=id=>document.getElementById(id), E=v=>String(v??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c])), F=v=>String(v??"").replace(/\d/g,d=>"۰۱۲۳۴۵۶۷۸۹"[d]), P=v=>v==null?"—":F(Math.round(v))+"٪";
const pf=new Intl.DateTimeFormat("en-u-ca-persian-nu-latn",{year:"numeric",month:"2-digit",day:"2-digit",timeZone:"UTC"}), parts=d=>pf.formatToParts(d), key=d=>{let p=parts(d);return p.find(x=>x.type==="year").value+"-"+p.find(x=>x.type==="month").value;}, day=v=>{let d=new Date(String(v).length===10?String(v)+"T12:00:00Z":v);return isNaN(d)?null:+parts(d).find(x=>x.type==="day").value;}, jkey=v=>{let s=String(v||"").replace(/[۰-۹]/g,d=>"۰۱۲۳۴۵۶۷۸۹".indexOf(d));let m=/^(1[34]\d{2})[\/\-.](\d{1,2})/.exec(s);if(m)return m[1]+"-"+m[2].padStart(2,"0");let d=new Date(s.length===10?s+"T12:00:00Z":s);return isNaN(d)?null:key(d);};
const mdates=k=>{let y=+k.slice(0,4)+621,s=Date.UTC(y,2,15),a=[];for(let i=0;i<400;i++){let d=new Date(s+i*864e5);if(key(d)===k)a.push(d.toISOString().slice(0,10));}return a;};
const mkeys=()=>{let a=[],s=new Set();for(let i=0;i<390;i++){let k=key(new Date(Date.now()-i*864e5));if(!s.has(k)){s.add(k);a.push(k);}}return a.slice(0,12);};
const ml=k=>["فروردین","اردیبهشت","خرداد","تیر","مرداد","شهریور","مهر","آبان","آذر","دی","بهمن","اسفند"][+k.slice(5)-1]+" "+F(k.slice(0,4));
const dateLabel=v=>{let d=new Date(String(v).slice(0,10)+"T12:00:00Z");return isNaN(d)?"—":d.toLocaleDateString("fa-IR",{year:"numeric",month:"long",day:"numeric",timeZone:"UTC"});};
const all=q=>HSEDB.getAll(q).then(a=>Array.isArray(a)?a:[]);
async function api(path,method,body,prefer){let t=await HSEAuth.token(),h={apikey:KEY,"Content-Type":"application/json",Prefer:prefer||"return=representation"};if(t)h.Authorization="Bearer "+t;let r=await fetch(URL_+"/rest/v1/"+path,{method,headers:h,body:body==null?undefined:JSON.stringify(body)}),s=await r.text();if(!r.ok)throw Error(s||r.status);return s?JSON.parse(s):[];}
let D={},S=[],month="",expert=EMAIL,manager=false,busy=false;
const SCH=HSE_SCHED.SCHED, MOD=HSE_SCHED.MODS, EQC=HSE_SCHED.EQC, EQMOD={0:"CR",1:"LF",2:"FK",17:"PV",18:"AC",19:"BL",20:"PJ"}, WD=[6,0,1,2,3], today=new Date().toISOString().slice(0,10);
function name(e){return e===EMAIL?"مجتبی محمدی":((HSEAuth.EXPERTS||{})[e]||e);}
function inM(v,k){return jkey(v)===k;}
function ownIns(){return (D.ins||[]).filter(x=>String(x.inspector||"").toLowerCase()===expert.toLowerCase());}
function ownFind(){return (D.find||[]).filter(x=>String(x.inspector||"").toLowerCase()===expert.toLowerCase()&&x.status!=="cancelled"&&x.module!=="MED");}
async function load(){
 const since=new Date(Date.now()-430*864e5).toISOString();
 const qs=[
 ["ins","inspections?select=id,module,location,total,nc,created_at,inspector,equipment_code&created_at=gte."+encodeURIComponent(since)],
 ["find","findings?select=id,status,module,location,question,note,severity,photos_before,created_at,closed_at,due_date,inspector,root_cause,responsible,assigned_to,assign_note,category&created_at=gte."+encodeURIComponent(since)],
 ["fu","finding_followups?select=finding_id,followed_at,followed_by,next_due,result"],
 ["ek","ekhtars?select=*"],["tr","trainings?select=*"],
 ["inc","clinic_incidents?select=incident_date,expert_opinion,expert_opinion_by,corrective_action,action_status,action_due_date"],
 ["ctr","contractors?select=name,start_date,end_date,status"],["waive","ctr_waive?select=contractor_name,day"],
 ["eq","equipment?select=code,category,requires_inspection,active"],
 ["samples","expert_eval_samples?select=*&month_key=eq."+encodeURIComponent(month)+"&expert=eq."+encodeURIComponent(expert)]
 ];
 let pairs=await Promise.all(qs.map(async x=>[x[0],await all(x[1])]));D=Object.fromEntries(pairs);S=D.samples||[];
}
function schedule(k){
 let ds=mdates(k),cur=k===key(new Date()),by={};
 ownIns().filter(x=>inM(x.created_at,k)).forEach(x=>{let d=String(x.created_at).slice(0,10),ids=(MOD[x.module]||[]).slice();if(x.module==="S"&&/فنی/.test(x.location||""))ids.push(6);ids.forEach(i=>{by[i]=by[i]||{days:new Set(),eq:new Set(),legacy:new Set()};by[i].days.add(d);if(x.equipment_code)by[i].eq.add(x.equipment_code);else by[i].legacy.add(d);});});
 let scores=[];
 SCH.forEach((it,i)=>{
  if(it.daily){if(k<"1405-07"||k>"1405-12")return;let eligible=ds.filter(d=>WD.includes(new Date(d+"T12:00:00Z").getUTCDay())&&d<=today);if(eligible.length)scores.push([i,eligible.filter(d=>by[i]&&by[i].days.has(d)).length/eligible.length]);return;}
  let due=it.m&&it.m[k];if(!due)return;let eq=EQMOD[i],b=by[i];
  if(eq&&EQC[eq]){let cats=EQC[eq][0],count=(D.eq||[]).filter(x=>x.active!==false&&x.requires_inspection!==false&&cats.includes(x.category)).length;if(count){let need=Math.max(1,Math.ceil(count/EQC[eq][1])),done=b?b.eq.size+b.legacy.size:0;if(cur&&done<need&&(day(today)||1)<25)return;scores.push([i,Math.min(1,done/need)]);return;}}
  let last=b&&b.days.size?[...b.days].sort().pop():null;if(last)scores.push([i,Math.max(0,1-.2*Math.max(0,(day(last)||0)-due[1]))]);else if(!cur||(day(today)||1)>due[1])scores.push([i,0]);
 });
 return scores.length?scores.reduce((a,b)=>a+b[1]*(HSE_SCHED.SW[b[0]]||1),0)/scores.reduce((a,b)=>a+(HSE_SCHED.SW[b[0]]||1),0)*100:null;
}
function contractor(k){
 let ds=mdates(k).filter(d=>WD.includes(new Date(d+"T12:00:00Z").getUTCDay())&&d<=today),wa=new Set((D.waive||[]).map(x=>x.contractor_name+"|"+String(x.day).slice(0,10))),exp=[];
 (D.ctr||[]).forEach(c=>{let st=String(c.start_date||"").slice(0,10),en=String(c.end_date||(c.status==="finished"?c.start_date:"")||"").slice(0,10);ds.filter(d=>d>=st&&(!en||d<=en)&&!wa.has(c.name+"|"+d)).forEach(d=>exp.push({name:c.name,date:d}));});
 if(!exp.length)return null;let ins=ownIns().filter(x=>x.module==="CT"&&inM(x.created_at,k)),done=exp.filter(e=>ins.some(x=>String(x.created_at).slice(0,10)===e.date&&String(x.location||"").includes(e.name)));return done.length/exp.length*100;
}
function followup(k){
 let ds=mdates(k),start=ds[0],end=ds[ds.length-1]||today,cut=end<today?end:today,fs=ownFind(),fu=(D.fu||[]).filter(x=>String(x.followed_by||"").toLowerCase()===expert.toLowerCase()),monthFu=fu.filter(x=>String(x.followed_at||"").slice(0,10)>=start&&String(x.followed_at||"").slice(0,10)<=cut),logged=0,ontime=0,over=0;
 monthFu.forEach(f=>{let row=fs.find(x=>String(x.id)===String(f.finding_id));if(!row)return;logged++;let due=String(row.due_date||"").slice(0,10);if(!due){let d=new Date(row.created_at);d.setUTCDate(d.getUTCDate()+10);due=d.toISOString().slice(0,10);}if(!due||String(f.followed_at).slice(0,10)<=due)ontime++;});
 fs.filter(f=>String(f.created_at).slice(0,10)<=cut&&(f.status==="open"||(f.closed_at&&String(f.closed_at).slice(0,10)>cut))).forEach(f=>{let due=String(f.due_date||"").slice(0,10);if(!due){let d=new Date(f.created_at);d.setUTCDate(d.getUTCDate()+10);due=d.toISOString().slice(0,10);}let last=fu.filter(x=>String(x.finding_id)===String(f.id)&&String(x.followed_at).slice(0,10)<=cut).sort((a,b)=>String(b.followed_at).localeCompare(String(a.followed_at)))[0];if(last&&last.next_due)due=String(last.next_due).slice(0,10);if(due&&due<cut)over++;});
 if(!logged&&!over&&!fs.some(f=>String(f.created_at).slice(0,10)<=cut&&f.status==="open"))return null;
 return Math.max(0,((logged?ontime/logged:1)-.1*over)*100);
}
function feedback(k){let n=(D.ek||[]).filter(x=>inM(x.record_date,k)&&String(x.registered_by||"").toLowerCase()===expert.toLowerCase()&&x.record_type==="تشویق").length;return n?Math.min(100,n/3*100):null;}
function training(k){
 let ds=mdates(k),st=ds[0],end=ds[ds.length-1]||today,cut=end<today?end:today,surname=name(expert).trim().split(/\s+/).pop()||"محمدی";
 let own=(D.tr||[]).filter(x=>String(x.training_date||"").slice(0,10)>=st&&String(x.training_date||"").slice(0,10)<=cut&&String(x.trainer||"").includes(surname)&&!String(x.title||"").includes("پیشگیری از اعتیاد و سبک زندگی سالم"));
 let regular=own.filter(x=>x.training_type!=="safety_talk").length,talks=own.filter(x=>x.training_type==="safety_talk"),weeks=new Set(talks.map(x=>Math.floor((new Date(String(x.training_date).slice(0,10)+"T12:00:00Z")-new Date(st+"T12:00:00Z"))/604800000))).size;
 return Math.min(1,regular/4)*50+Math.min(1,weeks/4)*50;
}
function incident(k){let ds=mdates(k),st=ds[0],end=ds[ds.length-1]||today,cut=end<today?end:today,rows=(D.inc||[]).filter(x=>{let d=String(x.incident_date||"").slice(0,10);return d>=st&&d<=cut;});if(!rows.length)return null;return rows.filter(x=>x.expert_opinion&&String(x.expert_opinion_by||"").toLowerCase()===expert.toLowerCase()).length/rows.length*100;}
function quality(){let a=S.filter(x=>x.sample_type==="finding_quality"&&x.status==="reviewed"&&x.score!=null);return a.length?a.reduce((s,x)=>s+Number(x.score),0)/a.length:null;}
function accuracy(){let a=S.filter(x=>x.sample_type==="inspection_accuracy"&&x.status==="reviewed"&&x.score!=null);if(!a.length)return null;let pen=0,critical=0;a.forEach(x=>{let d=x.detail||{};pen+=Number(d.missed_low||0)+3*Number(d.missed_medium||0)+5*Number(d.missed_high||0)+5*Number(d.missed_critical||0);if(Number(d.missed_critical||0)>0&&d.eligible!==false)critical++;});let v=Math.max(0,100-pen);return critical>=2?Math.min(v,20):critical===1?Math.min(v,50):v;}
function vals(){let a=schedule(month),b=contractor(month),sc=a!=null&&b!=null?a*.8+b*.2:(a??b);return{quality:quality(),schedule:sc,accuracy:accuracy(),followup:followup(month),feedback:feedback(month),training:training(month),incident:incident(month)};}
function total(v){let s=0,w=0;Object.keys(W).forEach(k=>{if(v[k]!=null&&Number.isFinite(v[k])){s+=v[k]*W[k];w+=W[k];}});return w?{score:s/w,weight:w}:{score:null,weight:0};}
function source(s){let a=s.sample_type==="finding_quality"?(D.find||[]):(D.ins||[]);return a.find(x=>String(x.id)===String(s.source_id));}
function card(s){
 let q=s.sample_type==="finding_quality",src=source(s),d=s.detail||{},html='<article class="sample" data-sample="'+s.id+'"><div class="sample-head"><b>'+(q?"نمونه کیفیت ثبت عدم‌انطباق":"نمونه صحت‌سنجی چک‌لیست")+'</b><span>'+ (s.status==="reviewed"?"ارزیابی شده":"در انتظار ارزیابی")+'</span></div>';
 html+='<div class="muted">'+dateLabel(s.source_date)+' · '+E(src?(src.location||src.module||"محل نامشخص"):"رکورد اصلی پیدا نشد")+'</div>';
 if(src)html+='<div class="muted">'+E(q?(src.question||src.note||"شرح ثبت نشده"):((src.module||"")+" · "+(src.nc||0)+" عدم‌انطباق از "+(src.total||0)+" سؤال"))+'</div>';
 if(q&&src){let photos=src.photos_before||[];html+='<div class="photo-strip">'+photos.map(p=>'<a href="'+URL_+'/storage/v1/object/public/photos/'+encodeURIComponent(p)+'" target="_blank" rel="noopener"><img src="'+URL_+'/storage/v1/object/public/photos/'+encodeURIComponent(p)+'" alt="عکس عدم‌انطباق" loading="lazy"></a>').join("")+'</div><div class="muted">عکس قبل از اصلاح: '+F(photos.length)+' · شدت: '+E(src.severity??"—")+'</div>';}
 if(q&&src)html+='<div class="muted">دسته: '+E(src.category||"—")+' · مسئول: '+E(src.responsible||src.assigned_to||"—")+' · مهلت: '+E(src.due_date||"—")+' · علت ریشه‌ای: '+E(src.root_cause||"ثبت نشده")+' · توضیح اقدام: '+E(src.assign_note||"ثبت نشده")+'</div>';
 if(manager&&src){
  if(q){let labels=["شرح دقیق و روشن","تعیین محل/تجهیز/فعالیت","عکس مناسب و مستند","اولویت‌بندی صحیح ریسک","تعیین مسئول و مهلت مناسب اقدام اصلاحی"],old=Array.isArray(d.criteria)?d.criteria:[];html+='<div class="criteria">'+labels.map((x,i)=>'<label><input type="checkbox" data-c="'+i+'" '+(old[i]===true?"checked":"")+'> '+x+' <b>۲۰</b></label>').join("")+'</div>';}
  else{html+='<label class="eligible"><input type="checkbox" data-f="eligible" '+(d.eligible===true?"checked":"")+'> بازدید تأییدی مستقل انجام شده و موارد قابل مشاهده و در محدوده وظیفه کارشناس بررسی شده‌اند</label><div class="miss-grid">'+[["missed_low","کم"],["missed_medium","متوسط"],["missed_high","زیاد"],["missed_critical","بحرانی"]].map(x=>'<label>موارد ازقلم‌افتاده '+x[1]+'<input type="number" min="0" max="99" data-f="'+x[0]+'" value="'+Math.max(0,Number(d[x[0]]||0))+'"></label>').join("")+'</div>';}
  html+='<label class="note-label">توضیح ارزیاب<textarea data-f="note" rows="2">'+E(s.note||"")+'</textarea></label><button data-action="save">ذخیره ارزیابی نمونه</button>';
 }else if(!src)html+='<div class="warning">رکورد اصلی پیدا نشد؛ نمونه قابل ارزیابی نیست.</div>';
 else html+='<div class="muted">وضعیت: '+(s.status==="reviewed"?"ارزیابی شده":"در انتظار ارزیابی")+' · امتیاز: '+P(s.score)+'</div>';
 html+='<div class="sample-foot">امتیاز ثبت‌شده: <b>'+P(s.score)+'</b></div></article>';return html;
}
function panel(type){
 let q=type==="finding_quality",rows=S.filter(x=>x.sample_type===type),active=rows.filter(x=>x.status!=="excluded"),done=rows.filter(x=>x.status==="reviewed").length,pending=rows.filter(x=>x.status==="pending").length;
 let html='<section class="panel"><div class="panel-title"><h3>'+(q?"نمونه‌برداری کیفیت گزارش‌ها":"نمونه‌برداری صحت‌سنجی چک‌لیست‌ها")+'</h3>';
 if(manager)html+='<button data-action="sample" data-type="'+type+'" '+(busy||active.length>=5?"disabled":"")+'>'+(active.length?"تکمیل نمونه تا ۵ مورد":"انتخاب ۵ نمونه تصادفی")+'</button>';
 html+='</div><p class="muted">'+(q?"۵ گزارش تصادفی؛ هر گزارش با ۵ معیار و امتیاز ۲۰ بررسی می‌شود.":"۵ چک‌لیست تصادفی؛ ارزیاب باید صحت بازدید را با مشاهده مستقل محل بسنجد. جزئیات پاسخ هر سؤال در سوابق فعلی ذخیره نشده است؛ فقط موارد ازقلم‌افتاده قابل مشاهده و در محدوده وظیفه کسر امتیاز می‌گیرند.")+'</p><div class="sample-stats">'+F(active.length)+' نمونه · '+F(done)+' ارزیابی‌شده · '+F(pending)+' در انتظار · '+F(Math.max(0,5-active.length))+' جای خالی</div>';
 html+=rows.filter(x=>x.status!=="excluded").map(card).join("")||'<div class="empty">برای این ماه هنوز نمونه‌ای انتخاب نشده است.</div>';
 let excluded=rows.filter(x=>x.status==="excluded").length;if(excluded)html+='<div class="muted">'+F(excluded)+' نمونه خارج از دامنه؛ برای آن‌ها نمونه جایگزین انتخاب کنید.</div>';
 return html+'</section>';
}
function render(){
 let v=vals(),t=total(v),active=S.filter(x=>x.status!=="excluded"),fc=ownFind().filter(x=>inM(x.created_at,month)).length,ic=ownIns().filter(x=>inM(x.created_at,month)).length;
 let html='<div id="eval_notice" class="notice" style="display:none"></div><section class="summary"><div><div class="muted">ارزیابی ماهانه '+ml(month)+' · '+E(name(expert))+'</div><div class="big">'+(t.score==null?"—":F(Math.round(t.score)))+'<small> / ۱۰۰</small></div><div class="muted">وزن دارای داده: '+F(t.weight)+' از ۱۰۰؛ شاخص فاقد داده از محاسبه حذف و امتیاز نهایی نرمال می‌شود.</div></div><div class="summary-stats"><div><b>'+F(ic)+'</b><span>چک‌لیست</span></div><div><b>'+F(fc)+'</b><span>عدم‌انطباق</span></div><div><b>'+F(active.filter(x=>x.sample_type==="finding_quality").length)+'/۵</b><span>نمونه کیفیت</span></div><div><b>'+F(active.filter(x=>x.sample_type==="inspection_accuracy").length)+'/۵</b><span>نمونه صحت‌سنجی</span></div></div></section>';
 html+='<section class="panel"><h3>شاخص‌ها و امتیازها</h3>';
 Object.keys(W).forEach(k=>{let x=v[k],pts=x==null?null:x*W[k]/100;html+='<div class="metric"><div class="metric-top"><b>'+N[k]+'</b><span>'+(x==null?"فاقد داده کافی":P(x))+'</span></div><div class="bar"><i style="width:'+(x==null?0:Math.max(0,Math.min(100,x)))+'%"></i></div><div class="muted">'+(pts==null?"از امتیاز نهایی خارج است":"سهم: "+F(pts.toFixed(1))+" از "+F(W[k]))+' · وزن '+F(W[k])+'٪</div></div>';});
 html+='<p class="muted footnote">صحت‌سنجی: کم=۱، متوسط=۳، زیاد=۵ و بحرانی=۵ امتیاز کسر می‌شود. یک مورد بحرانی تأییدشده سقف شاخص را ۵۰ و تکرار آن در دو نمونه مستقل سقف را ۲۰ می‌کند. موارد غیرقابل مشاهده یا خارج از محدوده وظیفه کسر امتیاز ندارند.</p></section>';
 html+=panel("finding_quality")+panel("inspection_accuracy");
 html+='<section class="panel"><h3>روش محاسبه</h3><ul><li>کیفیت ثبت: میانگین ۵ معیار × ۲۰ امتیاز برای هر گزارش نمونه.</li><li>زمان‌بندی: چک‌لیست‌های برنامه‌ریزی‌شده و چک‌لیست روزانه پیمانکاران.</li><li>صحت‌سنجی: نمونه‌برداری تصادفی از ۵ چک‌لیست؛ لازم نیست مدیر همه چک‌لیست‌ها را بررسی کند.</li><li>پیگیری: ثبت پیگیری به‌موقع و موارد باز و معوق منتسب به کارشناس.</li><li>بازخورد مثبت: نبود شکایت به‌تنهایی امتیاز مثبت محسوب نمی‌شود.</li><li>آموزش: تعداد آموزش‌های تخصصی و پوشش هفتگی جلسه کوتاه ایمنی.</li><li>حوادث: در ماه بدون حادثه، شاخص فاقد داده است.</li></ul></section>';
 $("out").innerHTML=html;
}
function note(msg,bad){let x=$("eval_notice");if(x){x.textContent=msg;x.className=bad?"notice bad":"notice ok";x.style.display="block";}}
async function sample(type){
 if(!manager||busy)return;busy=true;let msg="نمونه‌برداری به‌روزرسانی شد.",bad=false;
 try{
  let old=S.filter(x=>x.sample_type===type),valid=old.filter(x=>x.status!=="excluded"),need=Math.max(0,5-valid.length);
  if(!need){msg="۵ نمونه فعال وجود دارد.";return;}
  let used=new Set(old.map(x=>String(x.source_id))),src=(type==="finding_quality"?ownFind():ownIns()).filter(x=>inM(x.created_at,month)&&!used.has(String(x.id)));
  for(let i=src.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[src[i],src[j]]=[src[j],src[i]];}
  let chosen=src.slice(0,need);if(!chosen.length){msg="برای این ماه داده کافی جهت نمونه‌برداری وجود ندارد.";bad=true;return;}
  let body=chosen.map(x=>({month_key:month,expert:expert,sample_type:type,source_id:x.id,source_date:String(x.created_at).slice(0,10)}));
  await api("expert_eval_samples?on_conflict=month_key,expert,sample_type,source_id","POST",body,"resolution=ignore-duplicates,return=representation");await load();
 }catch(e){msg="خطا در انتخاب نمونه: "+e.message;bad=true;}
 finally{busy=false;render();note(msg,bad);}
}
async function save(cardEl){
 let id=cardEl.dataset.sample,s=S.find(x=>String(x.id)===String(id));if(!s||!manager)return;
 let q=s.sample_type==="finding_quality",d=Object.assign({},s.detail||{}),status="reviewed",score=null,noteEl=cardEl.querySelector('[data-f="note"]'),nt=noteEl?noteEl.value.trim():"";
 if(q){d.criteria=[0,1,2,3,4].map(i=>!!cardEl.querySelector('[data-c="'+i+'"]')?.checked);score=d.criteria.filter(Boolean).length*20;}
 else{
  d.eligible=!!cardEl.querySelector('[data-f="eligible"]')?.checked;
  ["missed_low","missed_medium","missed_high","missed_critical"].forEach(k=>d[k]=Math.max(0,Number(cardEl.querySelector('[data-f="'+k+'"]')?.value||0)));
  if(!d.eligible){status="excluded";d.exclusion_reason="غیرقابل مشاهده یا خارج از محدوده وظیفه";}
  else score=Math.max(0,100-d.missed_low-3*d.missed_medium-5*d.missed_high-5*d.missed_critical);
 }
 try{await api("expert_eval_samples?id=eq."+encodeURIComponent(id),"PATCH",{status,score,detail:d,note:nt,reviewed_by:HSEAuth.email,reviewed_at:new Date().toISOString(),updated_at:new Date().toISOString()});await load();render();note("ارزیابی نمونه ذخیره شد.");}
 catch(e){note("خطا در ذخیره ارزیابی: "+e.message,true);}
}
function init(){
 $("msel").innerHTML=mkeys().map(k=>'<option value="m:'+k+'">'+ml(k)+'</option>').join("");month=$("msel").value.slice(2);
 manager=HSEAuth.role==="manager";let people=Object.keys(HSEAuth.EXPERTS||{});
 if(manager){$("esel").innerHTML=people.map(e=>'<option value="'+E(e)+'">'+E(name(e))+'</option>').join("");$("esel").style.display=people.length>1?"":"none";expert=$("esel").value||people[0]||EMAIL;}
 else{$("esel").style.display="none";expert=HSEAuth.email;}
 $("who").textContent=manager?"ارزیابی عملکرد کارشناسان HSE — مدل هفت‌شاخصی":"ارزیابی عملکرد شخصی شما — مدل هفت‌شاخصی";
 $("msel").onchange=()=>{month=$("msel").value.slice(2);refresh();};$("esel").onchange=()=>{expert=$("esel").value;refresh();};
 $("out").addEventListener("click",async ev=>{let b=ev.target.closest("[data-action]");if(!b)return;if(b.dataset.action==="sample")await sample(b.dataset.type);if(b.dataset.action==="save"){let c=b.closest("[data-sample]");if(c)await save(c);}});
}
async function refresh(){if(busy)return;busy=true;$("out").innerHTML='<div class="panel">در حال دریافت اطلاعات…</div>';try{await load();}catch(e){$("out").innerHTML='<div class="panel warning">خطا: '+E(e.message||e)+'</div>';}finally{busy=false;}if(S)render();}
HSEAuth.ready.then(()=>{init();refresh();}).catch(e=>{$("out").innerHTML='<div class="panel warning">'+E(e.message||e)+'</div>';});
})();