/* انتخابگر تاریخ شمسی سراسری برای فیلدهای date؛ مقدار ذخیره‌شده همچنان ISO/Gregorian است. */
(function () {
  'use strict';
  if (window.__hseJalaliDateControls) return;
  window.__hseJalaliDateControls = true;
  const months = ['فروردین','اردیبهشت','خرداد','تیر','مرداد','شهریور','مهر','آبان','آذر','دی','بهمن','اسفند'];
  const fa = n => String(n).replace(/\d/g, d => '۰۱۲۳۴۵۶۷۸۹'[d]);
  const en = s => String(s || '').replace(/[۰-۹]/g, d => '۰۱۲۳۴۵۶۷۸۹'.indexOf(d)).replace(/[٠-٩]/g, d => '٠١٢٣٤٥٦٧٨٩'.indexOf(d));
  const fmt = new Intl.DateTimeFormat('en-u-ca-persian-nu-latn', {year:'numeric',month:'numeric',day:'numeric',timeZone:'UTC'});
  function parts(iso) {
    if (!iso || !/^\d{4}-\d{2}-\d{2}$/.test(iso)) return null;
    const p = fmt.formatToParts(new Date(iso + 'T12:00:00Z'));
    const g = t => +p.find(x => x.type === t).value;
    return [g('year'),g('month'),g('day')];
  }
  function toISO(y,m,d) {
    const start = Date.UTC(y + 621, 2, 15);
    for (let i=0;i<400;i++) {
      const dt = new Date(start + i*86400000), iso = dt.toISOString().slice(0,10), p = parts(iso);
      if (p && p[0]===y && p[1]===m && p[2]===d) return iso;
    }
    return '';
  }
  function yearsFor(input, selected) {
    const now = parts(new Date().toISOString().slice(0,10))[0];
    const lo = input.min ? (parts(input.min)||[now-2])[0] : now-3;
    const hi = input.max ? (parts(input.max)||[now+3])[0] : now+5;
    const a = [];
    for (let y=Math.min(lo,selected||now); y<=Math.max(hi,selected||now); y++) a.push(y);
    return a;
  }
  function enhance(input) {
    if (input.dataset.jalaliReady === '1' || input.disabled || input.type !== 'date') return;
    input.dataset.jalaliReady = '1';
    const initial = parts(input.value);
    const wrap = document.createElement('div');
    wrap.className = 'hse-jalali-date';
    wrap.dir = 'rtl';
    wrap.style.cssText = 'display:flex;gap:5px;align-items:center;width:100%;';
    const selects = [document.createElement('select'),document.createElement('select'),document.createElement('select')];
    const placeholders = ['روز','ماه','سال'];
    selects.forEach((s,i) => {
      s.style.cssText = 'flex:1;min-width:0;max-width:100%;font:inherit;padding:7px 5px;border:1px solid var(--bd,#cbd5e1);border-radius:7px;background:var(--soft,#f8fafc);color:var(--tx,#0f172a);';
      s.setAttribute('aria-label', placeholders[i] + ' شمسی');
      s.innerHTML = '<option value="">' + placeholders[i] + '</option>';
    });
    function refillDays() {
      const y=+selects[2].value,m=+selects[1].value,old=selects[0].value;
      let max=31; while(max>0 && !toISO(y,m,max)) max--;
      selects[0].innerHTML='<option value="">روز</option>'+Array.from({length:max},(_,i)=>'<option value="'+(i+1)+'">'+fa(i+1)+'</option>').join('');
      if (+old<=max) selects[0].value=old;
    }
    function syncFromISO(iso) {
      const p=parts(iso);
      if (!p) { selects.forEach(s=>s.value=''); return; }
      const ys=yearsFor(input,p[0]);
      selects[2].innerHTML='<option value="">سال</option>'+ys.map(y=>'<option value="'+y+'">'+fa(y)+'</option>').join('');
      selects[2].value=String(p[0]);
      selects[1].innerHTML='<option value="">ماه</option>'+months.map((m,i)=>'<option value="'+(i+1)+'">'+m+'</option>').join('');
      selects[1].value=String(p[1]); refillDays(); selects[0].value=String(p[2]);
    }
    const currentYear=initial?initial[0]:parts(new Date().toISOString().slice(0,10))[0];
    selects[2].innerHTML='<option value="">سال</option>'+yearsFor(input,currentYear).map(y=>'<option value="'+y+'">'+fa(y)+'</option>').join('');
    selects[1].innerHTML='<option value="">ماه</option>'+months.map((m,i)=>'<option value="'+(i+1)+'">'+m+'</option>').join('');
    selects[0].innerHTML='<option value="">روز</option>'+Array.from({length:31},(_,i)=>'<option value="'+(i+1)+'">'+fa(i+1)+'</option>').join('');
    if (initial) syncFromISO(input.value);
    input.insertAdjacentElement('afterend',wrap);
    selects.forEach(s=>wrap.appendChild(s));
    input.style.position='absolute'; input.style.width='1px'; input.style.height='1px'; input.style.opacity='0'; input.style.pointerEvents='none'; input.style.margin='0'; input.tabIndex=-1;
    input.setAttribute('aria-hidden','true');
    function update() {
      const y=+selects[2].value,m=+selects[1].value,d=+selects[0].value;
      if (!y||!m||!d) return;
      const iso=toISO(y,m,d);
      if (!iso || (input.min && iso<input.min) || (input.max && iso>input.max)) return;
      input.value=iso;
      input.dispatchEvent(new Event('input',{bubbles:true}));
      input.dispatchEvent(new Event('change',{bubbles:true}));
    }
    selects[2].addEventListener('change',()=>{refillDays();selects[0].value='';update();});
    selects[1].addEventListener('change',()=>{refillDays();selects[0].value='';update();});
    selects[0].addEventListener('change',update);
    const clear=document.createElement('button');
    clear.type='button'; clear.textContent='×'; clear.title='پاک‌کردن تاریخ';
    clear.style.cssText='flex:none;border:1px solid var(--bd,#cbd5e1);border-radius:7px;background:transparent;color:var(--tx,#334155);padding:4px 9px;font:inherit;cursor:pointer;';
    clear.addEventListener('click',()=>{input.value='';selects.forEach(s=>s.value='');input.dispatchEvent(new Event('input',{bubbles:true}));input.dispatchEvent(new Event('change',{bubbles:true}));});
    wrap.appendChild(clear);
  }
  function scan(root) {
    if (root.matches && root.matches('input[type="date"]')) enhance(root);
    root.querySelectorAll && root.querySelectorAll('input[type="date"]').forEach(enhance);
  }
  function start() {
    scan(document);
    new MutationObserver(records=>records.forEach(r=>r.addedNodes.forEach(n=>{if(n.nodeType===1)scan(n);}))).observe(document.documentElement,{childList:true,subtree:true});
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',start,{once:true}); else start();
})();