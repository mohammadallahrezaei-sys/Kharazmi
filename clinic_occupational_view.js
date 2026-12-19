
(()=>{const q=new URLSearchParams(location.search),view=q.get('occupationalView');if(!['checkup','followup'].includes(view))return;
document.body.classList.add('occupational-standalone');
const title=document.querySelector('.hd h1'),sub=document.querySelector('.hd .mu');
if(title)title.textContent=view==='checkup'?'معاینات طب کار':'ارجاعات و موارد مشروط';
if(sub)sub.textContent=view==='checkup'?'سوابق، یافته‌ها و روند معاینات کارکنان':'ثبت نتیجه و پیگیری ارجاعات و محدودیت‌های شغلی';const back=document.querySelector('.hd .back');if(back)back.href='occupational_health.html';
const btn=document.querySelector('[data-tab="checkup"]');if(btn)btn.click();
document.querySelectorAll('.tabBtn').forEach(x=>{if(x.dataset.tab!=='checkup')x.hidden=true});
['paneNew','paneList','paneIncident','paneStats','paneFollow'].forEach(id=>{const el=document.getElementById(id);if(el)el.hidden=true});
const exam=document.getElementById('paneExam');if(exam)exam.hidden=false;
if(view==='followup'){const panel=document.getElementById('occFuPanel');if(panel){Array.from(exam.children).forEach(x=>{if(x!==panel)x.hidden=true});panel.classList.add('occ-followup-focus');setTimeout(()=>panel.scrollIntoView({block:'start'}),700)}}
})();
