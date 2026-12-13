/* ورود اجباری و نقش‌ها برای کل نرم‌افزار HSE.
   استفاده: اولین اسکریپت <head> هر صفحه:  <script src="auth.js"></script>
   صفحه‌ی فقط‌مدیر:  <script src="auth.js" data-roles="manager"></script> */
(function () {
  /* حالت دمو: تمام APIهای پایگاه داده به ذخیره‌سازی محلی مرورگر هدایت می‌شوند. */
  if (new URLSearchParams(location.search).has('localdemo') || (location.hostname.endsWith('github.io') || location.hostname.endsWith('.onrender.com') || location.hostname === 'raw.githack.com')) {
    const DBKEY='armangostar_hse_demo_db_v4';
    const seed={
      employees:[
        ['E-1001','آرمان','فرهمند','تولید','اپراتور خط','active'],['E-1002','نگار','دادخواه','آزمایشگاه','کارشناس آزمایشگاه','active'],
        ['E-1003','سامان','نیک‌پی','تعمیرات','تکنسین مکانیک','active'],['E-1004','هستی','راد','انبار','انباردار','active'],
        ['E-1005','پارسا','مهرگان','تولید','سرپرست شیفت','active'],['E-1006','یلدا','کیانی','اداری','کارشناس منابع انسانی','active'],
        ['E-1007','امیرعلی','شریفی','تأسیسات','تکنسین برق','active'],['E-1008','ترانه','موسوی','تولید','اپراتور بسته‌بندی','active'],
        ['E-1009','بهنام','ساعی','حمل‌ونقل','راننده لیفتراک','active'],['E-1010','آوا','نوری','کیفیت','کارشناس کنترل کیفیت','active'],
        ['E-1011','کیان','بهرامی','تعمیرات','سرپرست تعمیرات','active'],['E-1012','مهسا','جهانگیری','HSE','کارشناس ایمنی','active'],
        ['E-1013','نوید','اکبری','تولید','اپراتور فرایند','active'],['E-1014','سحر','پویان','انبار','کمک انباردار','active'],
        ['E-1015','شایان','رستگار','تأسیسات','تکنسین ابزار دقیق','active'],['E-1016','الناز','پارسا','تولید','اپراتور خط','active'],
        ['E-1017','مهراد','صالحی','حمل‌ونقل','راننده لیفتراک','active'],['E-1018','روژان','امینی','اداری','کارشناس اداری','active']
      ].map((x,i)=>({id:i+1,emp_id:x[0],first_name:x[1],last_name:x[2],unit:x[3],department:x[3],job_title:x[4],status:x[5],employment_type:'رسمی',hire_date:'1402/02/01',phone:'09'+String(120000000+i*137).slice(0,9)})),
      trainings:[
        {id:1,title:'آشنایی با خطرات محیط کار و گزارش‌دهی',training_type:'onboarding',training_date:'1405/09/12',duration:2,trainer:'مهسا امینی',location:'سالن آموزش سپهر'},
        {id:2,title:'کار ایمن با مواد شیمیایی',training_type:'periodic',training_date:'1405/09/18',duration:3,trainer:'مهندس نادری',location:'سالن آموزش سپهر'},
        {id:3,title:'اطفای حریق و تخلیه اضطراری',training_type:'periodic',training_date:'1405/10/02',duration:4,trainer:'مرکز آموزش ایمن',location:'محوطه مانور'},
        {id:4,title:'ایمنی لیفتراک و تردد داخلی',training_type:'on_job',training_date:'1405/10/08',duration:2,trainer:'سرپرست حمل‌ونقل',location:'انبار مرکزی'},
        {id:5,title:'اصول ارگونومی در کار با رایانه',training_type:'periodic',training_date:'1405/10/15',duration:1,trainer:'کارشناس HSE',location:'سالن جلسات'}
      ],
      training_attendees:Array.from({length:18},(_,i)=>({id:i+1,training_id:i<5?1:i<9?2:i<13?3:i<16?4:5,employee_id:i+1,attended:i!==7,score: i%3===0?90: i%3===1?85:78})),
      findings:[
        {id:1,title:'مسیر دسترسی به خاموش‌کننده مسدود است',module:'بازرسی عمومی',unit:'تولید',status:'open',priority:'high',assigned_to:'آرمان فرهمند',due_date:'1405-10-25',description:'جابجایی اقلام انباشته‌شده در مسیر دسترسی'},
        {id:2,title:'حفاظ متحرک دستگاه نیازمند تنظیم است',module:'بازرسی ماشین‌آلات',unit:'تعمیرات',status:'in_progress',priority:'medium',assigned_to:'کیان بهرامی',due_date:'1405-10-28',description:'بازبینی میکروسوئیچ و عملکرد حفاظ'},
        {id:3,title:'نقص در برچسب‌گذاری ظروف مواد',module:'مواد شیمیایی',unit:'آزمایشگاه',status:'closed',priority:'low',assigned_to:'نگار دادخواه',due_date:'1405-10-18',description:'برچسب‌گذاری مجدد ظروف مصرفی'},
        {id:4,title:'نیاز به اصلاح نوار هشدار محدوده تردد',module:'انبار',unit:'انبار',status:'open',priority:'medium',assigned_to:'هستی راد',due_date:'1405-11-02',description:'تجدید خط‌کشی مسیر عابر و لیفتراک'},
        {id:5,title:'ثبت ناقص چک‌لیست پیش از شروع شیفت',module:'بازرسی',unit:'تولید',status:'in_progress',priority:'low',assigned_to:'پارسا مهرگان',due_date:'1405-10-30',description:'تکمیل آموزش سرپرستان شیفت'}
      ],
      risks:[
        {id:1,activity:'جابجایی بار با لیفتراک',hazard:'برخورد وسیله نقلیه با عابر',unit:'انبار',probability:3,severity:4,risk_score:12,level:'زیاد',control:'تفکیک مسیر و محدودیت سرعت'},
        {id:2,activity:'شست‌وشوی تجهیزات',hazard:'تماس پوستی با ماده شیمیایی',unit:'تولید',probability:2,severity:4,risk_score:8,level:'متوسط',control:'دستکش مقاوم و دستورالعمل کار'},
        {id:3,activity:'تعمیر تابلو برق',hazard:'برق‌گرفتگی',unit:'تأسیسات',probability:2,severity:5,risk_score:10,level:'زیاد',control:'قفل و برچسب‌گذاری انرژی'},
        {id:4,activity:'کار با دستگاه برش',hazard:'گیرکردن دست در نقطه خطر',unit:'تولید',probability:3,severity:5,risk_score:15,level:'زیاد',control:'حفاظ ثابت و آموزش اپراتور'},
        {id:5,activity:'کار اداری با رایانه',hazard:'وضعیت نامناسب نشستن',unit:'اداری',probability:3,severity:2,risk_score:6,level:'متوسط',control:'تنظیم صندلی و وقفه فعال'}
      ],
      equipment:[
        {id:1,code:'FIR-001',name:'خاموش‌کننده پودر و گاز ۶ کیلوگرمی',category:'اطفای حریق',unit:'تولید',location:'سالن تولید A',status:'active',inspection_due:'1405/11/15'},
        {id:2,code:'LFT-001',name:'لیفتراک برقی ۲.۵ تن',category:'حمل‌ونقل',unit:'انبار',location:'انبار مرکزی',status:'active',inspection_due:'1405/11/10'},
        {id:3,code:'VEN-003',name:'هواکش موضعی میز توزین',category:'تهویه',unit:'آزمایشگاه',location:'آزمایشگاه کنترل',status:'active',inspection_due:'1405/12/01'},
        {id:4,code:'PRS-002',name:'مخزن هوای فشرده',category:'مخزن تحت فشار',unit:'تأسیسات',location:'اتاق کمپرسور',status:'active',inspection_due:'1405/11/20'},
        {id:5,code:'ELC-004',name:'تابلو برق توزیع سالن',category:'برق',unit:'تولید',location:'سالن تولید B',status:'active',inspection_due:'1405/12/05'},
        {id:6,code:'CRN-001',name:'جرثقیل سقفی ۵ تن',category:'حمل‌ونقل',unit:'تعمیرات',location:'سالن مونتاژ',status:'active',inspection_due:'1405/11/25'},
        {id:7,code:'PPE-014',name:'دوش و چشم‌شوی اضطراری',category:'تجهیزات اضطراری',unit:'آزمایشگاه',location:'ورودی آزمایشگاه',status:'active',inspection_due:'1405/10/30'}
      ],
      equipment_inspections:[
        {id:1,equipment_id:1,inspection_date:'1405/10/01',result:'قابل استفاده',inspector:'مهسا امینی',next_date:'1405/11/15'},
        {id:2,equipment_id:2,inspection_date:'1405/10/03',result:'نیازمند اصلاح جزئی',inspector:'کیان بهرامی',next_date:'1405/11/10'},
        {id:3,equipment_id:4,inspection_date:'1405/10/05',result:'قابل استفاده',inspector:'مهسا امینی',next_date:'1405/11/20'}
      ],
      chemicals:[
        {id:1,name:'ایزوپروپانول',cas:'67-63-0',unit:'آزمایشگاه',risk:'قابل اشتعال',storage:'کابینت مواد قابل اشتعال',sds:true},
        {id:2,name:'سدیم هیدروکسید',cas:'1310-73-2',unit:'تولید',risk:'خورنده',storage:'کابینت مواد خورنده',sds:true},
        {id:3,name:'استون',cas:'67-64-1',unit:'آزمایشگاه',risk:'قابل اشتعال',storage:'کابینت مواد قابل اشتعال',sds:true},
        {id:4,name:'اسید سیتریک',cas:'77-92-9',unit:'کنترل کیفیت',risk:'محرک',storage:'قفسه مواد عمومی',sds:true}
      ],
      incidents:[
        {id:1,incident_date:'1405/09/18',unit:'انبار',incident_type:'شبه‌حادثه',description:'لغزش پالت در زمان جابجایی بدون آسیب',status:'در دست بررسی',severity:'کم'},
        {id:2,incident_date:'1405/09/25',unit:'تولید',incident_type:'کمک‌های اولیه',description:'خراش سطحی دست هنگام جابجایی قطعه',status:'بسته‌شده',severity:'کم'},
        {id:3,incident_date:'1405/10/04',unit:'تأسیسات',incident_type:'شرایط ناایمن',description:'مشاهده کابل فرسوده در مسیر عبور',status:'اقدام اصلاحی',severity:'متوسط'}
      ],
      contractors:[{id:1,name:'فراز سازه ایمن',contract_no:'CTR-1405-07',status:'active',scope:'تعمیرات ساختمانی',supervisor:'بهرام یوسفی'},{id:2,name:'پویش تأسیسات نوین',contract_no:'CTR-1405-11',status:'active',scope:'سرویس تجهیزات',supervisor:'کامران رفیعی'},{id:3,name:'ره‌آورد حمل بار',contract_no:'CTR-1405-13',status:'active',scope:'حمل‌ونقل داخلی',supervisor:'مهدی زمانی'}],
      behavior_observations:[{id:1,observation_date:'1405/10/02',unit:'تولید',behavior:'استفاده صحیح از عینک ایمنی',type:'ایمن',observer:'مهسا امینی'},{id:2,observation_date:'1405/10/06',unit:'انبار',behavior:'عبور از مسیر غیرمجاز',type:'نیازمند اصلاح',observer:'هستی راد'},{id:3,observation_date:'1405/10/09',unit:'تعمیرات',behavior:'عدم استفاده از گوشی محافظ',type:'نیازمند اصلاح',observer:'کیان بهرامی'}],
      safety_cards:[{id:1,card_no:'SC-001',date:'1405/10/03',type:'پیشنهاد',unit:'تولید',description:'نصب آینه محدب در تقاطع مسیرها',status:'در حال پیگیری'},{id:2,card_no:'SC-002',date:'1405/10/07',type:'شبه‌حادثه',unit:'انبار',description:'نزدیک‌شدن بار به لبه قفسه',status:'اقدام اصلاحی'}],
      pollutants:[{id:1,unit:'تولید',parameter:'صدا',result:84,unit_measure:'dBA',standard:85,date:'1405/08/15'},{id:2,unit:'آزمایشگاه',parameter:'روشنایی',result:420,unit_measure:'lux',standard:500,date:'1405/08/16'},{id:3,unit:'تعمیرات',parameter:'صدا',result:88,unit_measure:'dBA',standard:85,date:'1405/08/17'},{id:4,unit:'انبار',parameter:'روشنایی',result:310,unit_measure:'lux',standard:200,date:'1405/08/18'}],
      clinic_visits:[{id:1,employee_id:2,visit_date:'1405/10/02',visit_type:'معاینه دوره‌ای',result:'ارجاع به پزشک',followup:'پیگیری نتیجه'},{id:2,employee_id:8,visit_date:'1405/10/04',visit_type:'کمک‌های اولیه',result:'اقدام اولیه انجام شد',followup:'بسته‌شده'}],
      occupational_diseases:[{id:1,employee_id:3,unit:'تعمیرات',case_type:'مشکوک به اختلال اسکلتی عضلانی',status:'در حال پیگیری',year:1405},{id:2,employee_id:9,unit:'حمل‌ونقل',case_type:'کاهش شنوایی نیازمند بررسی',status:'ارجاع طب کار',year:1405}],
      phonebook:[{id:1,unit:'HSE',name:'مهسا امینی',internal:'210',mobile:'09120000011'},{id:2,unit:'اورژانس',name:'مرکز فوریت‌های داخلی',internal:'115',mobile:'-'},{id:3,unit:'تأسیسات',name:'امیرعلی شریفی',internal:'230',mobile:'09120000007'},{id:4,unit:'نگهبانی',name:'اتاق کنترل',internal:'100',mobile:'-'}],
      committee_sessions:[{id:1,session_no:'1405-08',session_date:'1405/10/10',subject:'بررسی وضعیت اقدامات اصلاحی و برنامه مانور',status:'برگزارشده'},{id:2,session_no:'1405-09',session_date:'1405/11/10',subject:'بازنگری ارزیابی ریسک واحدهای عملیاتی',status:'برنامه‌ریزی‌شده'}],
      committee_actions:[{id:1,session_id:1,title:'تکمیل خط‌کشی مسیر تردد',responsible:'هستی راد',due_date:'1405/10/25',status:'در حال انجام'},{id:2,session_id:1,title:'بازبینی برنامه آموزش پیمانکاران',responsible:'مهسا امینی',due_date:'1405/11/01',status:'باز'}],
      objectives:[{id:1,title:'کاهش حوادث منجر به آسیب',indicator:'نرخ تکرار حادثه',target:10,current:12,unit:'HSE',year:1405},{id:2,title:'افزایش تکمیل آموزش‌های الزامی',indicator:'درصد تحقق آموزش',target:95,current:82,unit:'منابع انسانی',year:1405},{id:3,title:'بستن به‌موقع اقدامات اصلاحی',indicator:'درصد اقدام بسته‌شده',target:90,current:76,unit:'واحدهای عملیاتی',year:1405}],
      obligations:[{id:1,title:'پایش آلاینده‌های محیط کار',owner:'HSE',period:'شش‌ماهه',next_date:'1405/12/15',status:'در موعد'},{id:2,title:'بازرسی دوره‌ای تجهیزات حمل بار',owner:'تعمیرات',period:'سه‌ماهه',next_date:'1405/11/20',status:'نزدیک سررسید'},{id:3,title:'مانور تخلیه اضطراری',owner:'HSE',period:'سالانه',next_date:'1405/12/01',status:'برنامه‌ریزی'}],
      worklogs:[{id:1,employee:'مهسا امینی',date:'1405/10/10',activity:'بازرسی سالن تولید و پیگیری اقدامات',hours:3,status:'ثبت‌شده'},{id:2,employee:'کیان بهرامی',date:'1405/10/10',activity:'بازبینی حفاظ دستگاه برش',hours:2,status:'ثبت‌شده'}],
      weekly_verifications:[{id:1,week:'هفته دوم دی',unit:'تولید',verifier:'سرپرست تولید',result:'نیازمند پیگیری',notes:'تکمیل حفاظ دستگاه'},{id:2,week:'هفته دوم دی',unit:'انبار',verifier:'مدیر لجستیک',result:'قابل قبول',notes:'اصلاح مسیر عابر'}],
      ergo_followups:[{id:1,unit:'اداری',workstation:'میز کار رایانه',method:'ROSA',score:5,action:'تنظیم ارتفاع مانیتور و صندلی',status:'در حال اقدام'},{id:2,unit:'بسته‌بندی',workstation:'ایستگاه بسته‌بندی',method:'RULA',score:6,action:'اصلاح ارتفاع سطح کار',status:'باز'}],
      disciplinary_records:[{id:1,employee_id:9,date:'1405/09/28',type:'تذکر آموزشی',subject:'رعایت سرعت مجاز لیفتراک',status:'ثبت‌شده'},{id:2,employee_id:13,date:'1405/10/05',type:'تشویق',subject:'گزارش به‌موقع شرایط ناایمن',status:'ثبت‌شده'}],
      hse_quizzes:[{id:1,title:'آزمون ایمنی عمومی',date:'1405/10/12',question_count:10,pass_score:70,status:'فعال'},{id:2,title:'آزمون مواد شیمیایی',date:'1405/10/20',question_count:8,pass_score:70,status:'فعال'}],
      quiz_questions:[{id:1,quiz_id:1,question:'در زمان مشاهده شرایط ناایمن چه اقدامی اولویت دارد؟',answer:'گزارش به سرپرست و ثبت در سامانه'},{id:2,quiz_id:1,question:'کدام مسیر باید همواره باز بماند؟',answer:'مسیر خروج اضطراری'}],
      procedures:[{id:1,title:'روش اجرایی شناسایی و ارزیابی ریسک',code:'PR-HSE-01',revision:2,status:'مصوب'},{id:2,title:'دستورالعمل کار ایمن با مواد شیمیایی',code:'WI-HSE-04',revision:1,status:'مصوب'},{id:3,title:'روش اجرایی مدیریت پیمانکاران',code:'PR-HSE-07',revision:1,status:'در بازنگری'}],
      instructions:[{id:1,title:'راهنمای استفاده از خاموش‌کننده',category:'اطفای حریق',revision:1,status:'منتشرشده'},{id:2,title:'راهنمای ایمنی کار با لیفتراک',category:'حمل‌ونقل',revision:2,status:'منتشرشده'}],
      evaluations:[{id:1,unit:'تولید',period:'پاییز ۱۴۰۵',score:82,rank:'خوب'},{id:2,unit:'انبار',period:'پاییز ۱۴۰۵',score:76,rank:'قابل قبول'},{id:3,unit:'تعمیرات',period:'پاییز ۱۴۰۵',score:88,rank:'خوب'}],
      contractor_permits:[{id:1,contractor_id:1,permit_no:'PTW-105',work_type:'کار گرم',unit:'تأسیسات',status:'بسته‌شده'},{id:2,contractor_id:2,permit_no:'PTW-112',work_type:'کار در ارتفاع',unit:'تولید',status:'فعال'}],
      inspections:[{id:1,inspection_date:'1405/10/08',unit:'تولید',inspector:'مهسا امینی',checklist:'بازرسی عمومی سالن',score:86,status:'ثبت‌شده'},{id:2,inspection_date:'1405/10/09',unit:'انبار',inspector:'هستی راد',checklist:'بازرسی انبار و قفسه‌ها',score:78,status:'ثبت‌شده'},{id:3,inspection_date:'1405/10/10',unit:'تأسیسات',inspector:'کیان بهرامی',checklist:'بازرسی تأسیسات',score:91,status:'ثبت‌شده'}],
      inspection_logs:[{id:1,inspection_id:1,question:'مسیر خروج اضطراری آزاد است',result:'مطلوب',notes:''},{id:2,inspection_id:1,question:'حفاظ ماشین‌آلات سالم است',result:'نیازمند اصلاح',notes:'بازبینی حفاظ دستگاه برش'},{id:3,inspection_id:2,question:'قفسه‌ها مهار شده‌اند',result:'مطلوب',notes:''}],
      finding_followups:[{id:1,finding_id:1,followup_date:'1405/10/12',note:'درخواست جابجایی اقلام به سرپرست انبار ارسال شد',status:'در انتظار اقدام'},{id:2,finding_id:2,followup_date:'1405/10/13',note:'قطعه حفاظ سفارش‌گذاری شد',status:'در حال انجام'}],
      work_log:[{id:1,employee:'مهسا امینی',work_date:'1405/10/10',title:'بازرسی سالن تولید',description:'ثبت سه مورد مشاهده و پیگیری',hours:3},{id:2,employee:'کیان بهرامی',work_date:'1405/10/10',title:'بازبینی حفاظ دستگاه',description:'بررسی فنی و هماهنگی تعمیر',hours:2}],
      equipment_list:[{id:1,code:'SP-001',title:'جرثقیل سقفی ۳ تن',category:'جرثقیل سقفی',location:'سالن مونتاژ',active:true},{id:2,code:'SP-002',title:'لیفتراک برقی ۲ تن',category:'لیفتراک',location:'انبار مرکزی',active:true}],
      notices:[{id:1,title:'یادآوری تکمیل چک‌لیست شروع شیفت',date:'1405/10/10',unit:'تولید',status:'فعال'},{id:2,title:'برنامه مانور تخلیه اضطراری',date:'1405/11/01',unit:'همه واحدها',status:'فعال'}],
      clinic_followups:[{id:1,employee_id:2,title:'پیگیری نتیجه معاینه دوره‌ای',due_date:'1405/11/01',status:'باز'},{id:2,employee_id:8,title:'پیگیری مراقبت پس از کمک‌های اولیه',due_date:'1405/10/25',status:'بسته‌شده'}],
      clinic_exams:[{id:1,employee_id:2,exam_date:'1405/10/02',exam_type:'معاینه دوره‌ای',result:'نیازمند پیگیری',next_date:'1406/10/02'},{id:2,employee_id:9,exam_date:'1405/09/20',exam_type:'ادیومتری',result:'در محدوده قابل قبول',next_date:'1406/09/20'}],
      clinic_incidents:[{id:1,employee_id:8,incident_date:'1405/10/04',reason:'خراش سطحی دست',action:'شست‌وشو و پانسمان',status:'بسته‌شده'}],
      med_items:[{id:1,name:'گاز استریل',unit:'بسته',stock:24,min_stock:10},{id:2,name:'سرم شست‌وشو',unit:'عدد',stock:12,min_stock:5},{id:3,name:'چسب پانسمان',unit:'عدد',stock:35,min_stock:10}],
      med_stock:[{id:1,item_id:1,quantity:24,location:'قفسه کمک‌های اولیه'},{id:2,item_id:2,quantity:12,location:'قفسه کمک‌های اولیه'},{id:3,item_id:3,quantity:35,location:'قفسه کمک‌های اولیه'}],
      med_moves:[{id:1,item_id:1,move_type:'ورود',quantity:30,move_date:'1405/09/01',description:'شارژ دوره‌ای انبار'},{id:2,item_id:1,move_type:'مصرف',quantity:6,move_date:'1405/10/04',description:'مصرف در کمک‌های اولیه'}],
      hse_occ_disease_periods:[{id:1,year:1405,period:'شش‌ماهه اول',unit:'تولید',cases:1,notes:'یک مورد نیازمند پیگیری طب کار'},{id:2,year:1405,period:'شش‌ماهه اول',unit:'تعمیرات',cases:1,notes:'ارزیابی ارگونومی تکمیل شود'}],
      culture_surveys:[{id:1,title:'سنجش فرهنگ ایمنی نیم‌سال دوم',start_date:'1405/09/01',end_date:'1405/10/30',status:'فعال',participants:18},{id:2,title:'ارزیابی ادراک سرپرستان',start_date:'1405/07/01',end_date:'1405/07/30',status:'بسته‌شده',participants:12}],
      culture_responses:[{id:1,survey_id:1,unit:'تولید',dimension:'تعهد مدیریت',score:4.1},{id:2,survey_id:1,unit:'انبار',dimension:'مشارکت کارکنان',score:3.7},{id:3,survey_id:1,unit:'تعمیرات',dimension:'یادگیری سازمانی',score:3.9}],
      reward_evaluations:[{id:1,employee_id:13,employee_name:'نوید اکبری',unit:'تولید',score:92,rank:'نفر برتر ماه',period:'آذر ۱۴۰۵',reason:'گزارش به‌موقع خطر و مشارکت در اصلاح'},{id:2,employee_id:9,employee_name:'بهنام ساعی',unit:'حمل‌ونقل',score:87,rank:'شایسته تقدیر',period:'آذر ۱۴۰۵',reason:'رعایت مستمر الزامات تردد ایمن'}],
      expert_evaluations:[{id:1,employee_id:12,employee_name:'مهسا جهانگیری',period:'پاییز ۱۴۰۵',score:88,manager_score:90,notes:'پیگیری مناسب اقدامات اصلاحی'},{id:2,employee_id:11,employee_name:'کیان بهرامی',period:'پاییز ۱۴۰۵',score:84,manager_score:86,notes:'همکاری مؤثر در بازرسی تجهیزات'}],
      hse_user_sessions:[{id:1,user_name:'آرمان فرهمند',role:'manager',last_seen:'1405/10/15 09:42',status:'فعال'},{id:2,user_name:'مهسا جهانگیری',role:'expert',last_seen:'1405/10/15 09:35',status:'فعال'}],
      security_events:[{id:1,event_date:'1405/10/14 11:20',user_name:'مهسا جهانگیری',event:'ورود موفق',severity:'اطلاع‌رسانی'},{id:2,event_date:'1405/10/13 15:10',user_name:'آرمان فرهمند',event:'خروج از سامانه',severity:'اطلاع‌رسانی'}],
      quiz_attempts:[{id:1,quiz_id:1,employee_id:1,score:90,passed:true,attempt_date:'1405/10/12'},{id:2,quiz_id:1,employee_id:2,score:80,passed:true,attempt_date:'1405/10/12'},{id:3,quiz_id:2,employee_id:9,score:65,passed:false,attempt_date:'1405/10/20'}],
      ai_reports:[{id:1,title:'تحلیل روند یافته‌های بازرسی',created_at:'1405/10/14',summary:'بیشترین موارد مربوط به نظم و نگهداری و حفاظت ماشین‌آلات است.',status:'نمونه نمایشی'}],
      action_items:[{id:1,title:'اصلاح مسیر تردد انبار',unit:'انبار',responsible:'هستی راد',due_date:'1405/10/25',status:'باز'},{id:2,title:'تکمیل حفاظ دستگاه برش',unit:'تعمیرات',responsible:'کیان بهرامی',due_date:'1405/10/28',status:'در حال انجام'}]
    };
    let db;try{db=JSON.parse(localStorage.getItem(DBKEY)||'null')}catch(e){}
    if(!db||typeof db!=='object'){db=seed;try{localStorage.setItem(DBKEY,JSON.stringify(db))}catch(e){}}
    const persist=()=>{try{localStorage.setItem(DBKEY,JSON.stringify(db))}catch(e){}};
    const json=(data,status=200,headers={})=>new Response(data==null?null:JSON.stringify(data),{status,headers:{'Content-Type':'application/json',...headers}});
    const decode=v=>{try{return decodeURIComponent(v.replace(/\+/g,' '))}catch(e){return v}};
    const match=(row,params)=>{for(const [k,v] of params){if(['select','order','limit','offset','on_conflict'].includes(k))continue;const m=v.match(/^(eq|neq|gt|gte|lt|lte|ilike|like|is)\.(.*)$/);if(!m)continue;const a=row[k],b=decode(m[2]);if(m[1]==='eq'&&String(a)!==b)return false;if(m[1]==='neq'&&String(a)===b)return false;if(m[1]==='is'&&String(a)!==b)return false;if(m[1]==='ilike'||m[1]==='like'){const q=b.replace(/%/g,'').toLowerCase();if(!String(a||'').toLowerCase().includes(q))return false;}if(['gt','gte','lt','lte'].includes(m[1])){if(m[1]==='gt'&&!(a>b)||m[1]==='gte'&&!(a>=b)||m[1]==='lt'&&!(a<b)||m[1]==='lte'&&!(a<=b))return false;}}return true};
    const mockFetch=async(input,init={})=>{
      const url=typeof input==='string'?input:input.url;const u=new URL(url,location.href);
      const isSupabase=/supabase\.co\/(rest\/v1|storage\/v1|functions\/v1)/.test(u.href);
      if(u.origin!==location.origin&&!isSupabase)return json({error:'در حالت دمو، ارتباط با سرویس‌های بیرونی غیرفعال است.'},503);
      if(!isSupabase)return nativeFetch(input,init);
      if(u.pathname.includes('/storage/v1/'))return json({Key:'demo-local-file',message:'فایل فقط در محیط دمو نگهداری می‌شود.'});
      if(u.pathname.includes('/functions/v1/'))return json({ok:true,mode:'local-demo',message:'در نسخه دمو سرویس هوش مصنوعی اجرا نمی‌شود.'});
      const method=String(init.method||'GET').toUpperCase();
      if(u.pathname.includes('/rest/v1/rpc/'))return json({ok:true,mode:'local-demo',message:'عملیات نمایشی در محیط محلی اجرا شد.'});
      const table=decodeURIComponent(u.pathname.split('/').pop());db[table]=Array.isArray(db[table])?db[table]:[];
      const list=db[table],params=[...u.searchParams.entries()];
      if((method==='GET'||method==='HEAD')&&list.length===0){
        let cols=(u.searchParams.get('select')||'id,title,name,unit,status,date,description').split(',').map(x=>x.trim().split(':').pop().split('(')[0]).filter(Boolean);if(cols.length===1&&cols[0]==='*')cols=['id','code','title','name','unit','department','location','status','state','result','date','created_at','due_date','priority','category','type','description','notes','assigned_to','responsible','employee_id','score','year'];
        const value=(k,i)=>{const q=k.toLowerCase();if(q==='id'||q.endsWith('_id'))return i+1;if(/date|_at|_on/.test(q))return '1405/10/'+String(10+i).padStart(2,'0');if(/year/.test(q))return 1405;if(/score|rate|percent|duration|hours|count|quantity|stock/.test(q))return 80-i*5;if(/status|state|result/.test(q))return i===0?'در حال پیگیری':i===1?'در حال انجام':'بسته‌شده';if(/unit|department|location|hall|place/.test(q))return ['مونتاژ','انبار مرکزی','تأسیسات'][i];if(/name|person|employee|responsible|inspector|owner|trainer/.test(q))return ['آرمان فرهمند','نگار دادخواه','سامان نیک‌پی'][i];if(/code|number|no/.test(q))return 'DMO-'+String(100+i);if(/description|note|comment|detail|summary/.test(q))return 'نمونه آزمایشی برای نمایش گردش‌کار این بخش؛ اطلاعات واقعی نیست.';if(/type|category|priority|level/.test(q))return ['عمومی','متوسط','بالا'][i];if(/title|subject|activity|hazard|action|question/.test(q))return ['بازبینی شرایط ایمنی محیط کار','پیگیری اقدام اصلاحی','تکمیل چک‌لیست دوره‌ای'][i];return 'نمونه نمایشی';};
        for(let i=0;i<3;i++){const row={id:i+1};cols.forEach(k=>row[k]=value(k,i));for(const [k,v] of params){const m=v.match(/^(eq|neq)\\.(.*)$/);if(m&&m[1]==='eq'&&!(k in row))row[k]=decode(m[2]);}list.push(row);}
        persist();
      }
      let selected=list.filter(row=>match(row,params));
      if(method==='GET'||method==='HEAD'){
        const ord=u.searchParams.get('order');if(ord){const [field,dir]=ord.split('.');selected.sort((a,b)=>(a[field]>b[field]?1:a[field]<b[field]?-1:0)*(dir==='desc'?-1:1))}
        const off=Number(u.searchParams.get('offset')||0),lim=Number(u.searchParams.get('limit')||1000);selected=selected.slice(off,off+lim);
        const cols=u.searchParams.get('select');if(cols&&cols!=='*'){const names=cols.split(',').map(x=>x.trim().split(':').pop());selected=selected.map(r=>Object.fromEntries(names.filter(n=>n in r).map(n=>[n,r[n]])))}
        return json(selected,200,{'Content-Range':`0-${Math.max(0,selected.length-1)}/${selected.length}`});
      }
      let body=[];try{const b=init.body??(input instanceof Request?await input.clone().text():null);body=b?JSON.parse(b):null}catch(e){body=null}
      if(method==='POST'){
        const incoming=Array.isArray(body)?body:[body||{}];const created=incoming.map(item=>({...item,id:item.id??Math.max(0,...list.map(x=>Number(x.id)||0))+1}));list.push(...created);persist();return json(created,201);
      }
      if(method==='PATCH'){const patch=body||{};selected.forEach(row=>Object.assign(row,patch));persist();return json(selected)}
      if(method==='DELETE'){db[table]=list.filter(row=>!selected.includes(row));persist();return json(selected)}
      return json({message:'روش درخواست در دمو پشتیبانی نمی‌شود.'},200);
    };
    const nativeFetch=window.fetch.bind(window);window.fetch=mockFetch;
    const ready=Promise.resolve();window.HSEAuth={ready,email:'demo@armangostar.local',role:'manager',viewAs:false,MANAGERS:['demo@local'],EXPERTS:{},token:async()=>'local-demo-token',logout:()=>{location.reload()},canSeeExams:()=>true,isExamFollowup:()=>false,visibleFollowups:x=>x,switchToExpert:()=>{},switchToManager:()=>{}};
    window.HSEP={isTerminated:e=>!!(e&&e.termination_date),isActive:e=>!e||!e.termination_date,active:(a)=>a||[]};
    window.HSEDB={reset(){localStorage.removeItem(DBKEY);location.reload()},export(){return JSON.stringify(db,null,2)}};
    document.addEventListener('DOMContentLoaded',()=>{const b=document.createElement('div');b.textContent='نسخه دمو محلی | داده‌ها ساختگی‌اند و در همین مرورگر ذخیره می‌شوند | بازنشانی داده‌ها';b.style.cssText='position:sticky;top:0;z-index:99999;background:#fff2cc;color:#784b00;padding:8px 14px;text-align:center;font:13px Vazirmatn,sans-serif';b.onclick=()=>{if(confirm('تمام داده‌های آزمایشی به حالت اولیه برگردد؟'))HSEDB.reset()};document.body.prepend(b)});

    /* پاکسازی هویت سازمانی و داده‌ها برای دمو مستقل */
    const replacements = [
      [/گروه\s*صنعتی\s*سپهر\s*آیین|گروه\s*صنعتی\s*سپهرآیین|سپهر\s*آیین|سپهرآیین|سپهر|SepehrAyin/gi,'شرکت آرمان‌گستر ایمن'],
      [/شرکت\s*گسترش\s*فناوری\s*خوارزمی|گسترش\s*فناوری\s*خوارزمی|خوارزمی|Kharazmi/gi,'شرکت آرمان‌گستر ایمن'],
      [/گرم\s*دره|گرم‌دره|گَرمدره|Garmdareh/gi,'شهرک صنعتی نمونه'],
      [/کاتالیست|جاذب|هیدروتریتینگ|اکسیداسیون|Hydro[- ]?Treating|Active\s*Clay|\bODS\b|\bDRI\b|متانول|آمونیاک|اوره/gi,'فرایند تولید'],
      [/واحد\s*فناوری\s*اطلاعات|فناوری اطلاعات/g,'واحد سامانه‌ها و پشتیبانی'],
      [/سالن آموزش شرکت آرمان‌گستر ایمن/g,'سالن آموزش شماره ۱']
    ];
    const clean = v => { if(typeof v==='string'){let s=v;for(const [re,to] of replacements)s=s.replace(re,to);return s;} if(Array.isArray(v))return v.map(clean); if(v&&typeof v==='object'){for(const k of Object.keys(v))v[k]=clean(v[k]);} return v; };
    clean(db); persist();
    const scrubDom = root => {
      const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);
      const nodes=[]; while(w.nextNode())nodes.push(w.currentNode);
      nodes.forEach(n=>{let s=n.nodeValue;for(const [re,to] of replacements)s=s.replace(re,to);if(s!==n.nodeValue)n.nodeValue=s;});
      root.querySelectorAll('[title],[aria-label],[placeholder],img[alt]').forEach(el=>['title','aria-label','placeholder','alt'].forEach(k=>{if(el.hasAttribute(k)){let s=el.getAttribute(k);for(const [re,to] of replacements)s=s.replace(re,to);el.setAttribute(k,s);}}));
    };
    const addDemoGuide = () => {
      if(document.getElementById('demo-guide-launch'))return;
      scrubDom(document.body);
      const style=document.createElement('style');style.textContent='#demo-guide-launch{position:fixed;z-index:100001;left:16px;bottom:84px;border:0;border-radius:999px;background:#0f766e;color:white;padding:11px 16px;font:700 13px Vazirmatn,Tahoma;box-shadow:0 5px 20px #0003;cursor:pointer}#demo-guide{position:fixed;z-index:100002;inset:0;background:#07111dcc;display:none;align-items:center;justify-content:center;padding:18px;font-family:Vazirmatn,Tahoma;direction:rtl}#demo-guide.on{display:flex}#demo-guide .dg-card{background:var(--card,#fff);color:var(--tx,#17202a);width:min(560px,100%);border-radius:18px;padding:22px;box-shadow:0 20px 70px #0005}#demo-guide .dg-top{display:flex;justify-content:space-between;align-items:center;gap:12px}#demo-guide .dg-step{color:#0f766e;font-size:12px;font-weight:800}#demo-guide h2{margin:8px 0;font-size:20px}#demo-guide p{line-height:2;font-size:14px}#demo-guide .dg-actions{display:flex;gap:8px;justify-content:space-between;margin-top:18px}#demo-guide button{border:1px solid #cbd5e1;border-radius:10px;padding:9px 14px;font:inherit;cursor:pointer;background:transparent;color:inherit}#demo-guide .dg-primary{background:#0f766e;color:#fff;border-color:#0f766e}';
      document.head.appendChild(style);
      const launch=document.createElement('button');launch.id='demo-guide-launch';launch.textContent='راهنمای شروع کار';launch.onclick=()=>openGuide(0);document.body.appendChild(launch);
      const modal=document.createElement('div');modal.id='demo-guide';modal.innerHTML='<div class="dg-card" role="dialog" aria-modal="true" aria-labelledby="dg-title"><div class="dg-top"><span class="dg-step" id="dg-step"></span><button id="dg-close" type="button">بستن ×</button></div><h2 id="dg-title"></h2><p id="dg-body"></p><div class="dg-actions"><button id="dg-prev" type="button">مرحله قبل</button><button id="dg-next" class="dg-primary" type="button">مرحله بعد</button></div></div>';document.body.appendChild(modal);
      const file=(location.pathname.split('/').pop()||'index.html').replace('.html','');
      const guides={
       index:[['آشنایی با صفحه اصلی','از صفحه اصلی می‌توانید به ماژول‌های مختلف بروید. از جستجوی بالای فهرست برای پیدا کردن سریع ماژول استفاده کنید.'],['انتخاب ماژول','برای شروع، یکی از بخش‌های بازرسی، ارزیابی ریسک، آموزش یا تجهیزات را باز کنید.'],['بررسی اطلاعات نمونه','فهرست‌ها، شاخص‌ها و نمودارها با داده‌های ساختگی پر شده‌اند تا مسیر کار قابل مشاهده باشد.'],['ثبت و پیگیری','در ماژول‌ها فرم ثبت را باز کنید، یک مورد آزمایشی اضافه کنید و وضعیت آن را تغییر دهید.'],['بازنشانی دمو','از نوار دمو در بالای صفحه یا دکمه بازنشانی، داده‌ها را به حالت اولیه برگردانید.']],
       checklists:[['فهرست بازرسی','چک‌لیست یا محل بازرسی را انتخاب کنید و موارد ثبت‌شده را مرور کنید.'],['ثبت یافته','یک مورد عدم انطباق آزمایشی ثبت کنید و شدت و مسئول پیگیری را تعیین کنید.'],['پیگیری اقدام','وضعیت اقدام را تغییر دهید و نتیجه را در سوابق پیگیری ثبت کنید.']],
       action:[['مرکز اقدام','اقدامات باز، در حال انجام و بسته‌شده را بررسی کنید.'],['اولویت و مسئول','برای هر اقدام مسئول، مهلت و اولویت تعیین کنید.'],['بستن اقدام','پس از ثبت شواهد و توضیح، وضعیت را به بسته‌شده تغییر دهید.']],
       employees:[['فهرست کارکنان','اطلاعات پرسنل نمونه و واحد سازمانی را مرور کنید.'],['جستجو و فیلتر','با نام، کد پرسنلی یا واحد جستجو کنید و وضعیت فعال را فیلتر کنید.'],['حریم داده','تمام اشخاص و اطلاعات این محیط ساختگی‌اند و به سازمان واقعی ارتباط ندارند.']]
      };
      const common=guides[file]||[['آشنایی با ماژول','ابتدا فهرست اطلاعات نمونه را مرور کنید و از جستجو و فیلتر برای محدود کردن نتایج استفاده کنید.'],['ثبت اطلاعات آزمایشی','دکمه ثبت یا افزودن را انتخاب کنید، فیلدهای ضروری را تکمیل و ذخیره کنید.'],['ویرایش و پیگیری','یک ردیف را باز کنید و در صورت وجود، وضعیت یا مسئول پیگیری را تغییر دهید.'],['گزارش‌گیری','از بخش گزارش یا خروجی، خلاصه اطلاعات ماژول را بررسی کنید.']];
      let step=0;
      function render(){document.getElementById('dg-step').textContent='مرحله '+(step+1)+' از '+common.length;document.getElementById('dg-title').textContent=common[step][0];document.getElementById('dg-body').textContent=common[step][1];document.getElementById('dg-prev').disabled=step===0;document.getElementById('dg-next').textContent=step===common.length-1?'پایان راهنما':'مرحله بعد';}
      function openGuide(n){step=n;render();modal.classList.add('on');}
      document.getElementById('dg-close').onclick=()=>modal.classList.remove('on');document.getElementById('dg-prev').onclick=()=>{step=Math.max(0,step-1);render();};document.getElementById('dg-next').onclick=()=>{if(step===common.length-1)modal.classList.remove('on');else{step++;render();}};modal.addEventListener('click',e=>{if(e.target===modal)modal.classList.remove('on');});
      document.addEventListener('keydown',e=>{if(e.key==='Escape')modal.classList.remove('on');});
      /* نمایش خودکار راهنما در اولین ورود؛ دکمه آن همیشه در دسترس می‌ماند. */
      try{if(!sessionStorage.getItem('armangostar_demo_guide_seen')){sessionStorage.setItem('armangostar_demo_guide_seen','1');setTimeout(()=>{if(document.body.contains(launch))openGuide(0);},350);}}catch(_){setTimeout(()=>openGuide(0),350);}
      const observer=new MutationObserver(()=>{if(!document.body)return; scrubDom(document.body);});observer.observe(document.body,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:['title','aria-label','placeholder','alt']});
    };
    const startDemoGuide=()=>{if(document.body)addDemoGuide();else document.addEventListener('DOMContentLoaded',()=>{if(document.body)addDemoGuide();},{once:true});};
    startDemoGuide();

    return;
  }

  /* استایل واکنش‌گرا و یکپارچه در تمام ماژول‌ها */
  (function(){function add(){if(document.getElementById('hse-responsive-css'))return;var l=document.createElement('link');l.id='hse-responsive-css';l.rel='stylesheet';l.href='responsive.css?v=1';(document.head||document.documentElement).appendChild(l);}if(document.head)add();else document.addEventListener('DOMContentLoaded',add,{once:true});})();

  const SB = '', KEY = '', STORE = 'hse_auth';
  /* Preview host: only the manager account may sign in; all data APIs are read-only. */
  const PREVIEW = location.hostname === 'raw.githack.com';
  /* ===== نقش‌ها (ایمیل‌ها را اینجا تنظیم کنید) ===== */
  const MANAGERS = ['manager@sepehrayin.local'];
  const EXPERTS = { 'hse.expert@sepehrayin.local': 'مهسا امینی' };
  /* «کاربر»: استفاده از همهٔ ماژول‌های عمومی (مثل کارشناس) ولی با محافظ ضد کپی/استخراج کد. ایمیل‌ها را اینجا اضافه کنید، مثلاً: {'a@gmail.com':'نام'}.
     (حساب باید در Supabase هم ساخته شده باشد.) */
  const USERS = { 'demo.user@sepehrayin.local': 'آرمان فرهمند' }; /* ایمیل → نام نمایشی */
  /* سوییچ بین حساب مدیر و کارشناس (ورود واقعی با هر حساب؛ دسترسی‌ها دقیقاً همان دسترسی همان حساب است).
     false (امن، پیش‌فرض): رفتن به کارشناس یک‌کلیکی است، ولی بازگشت به مدیر رمز مدیر را می‌خواهد؛ چون اگر نشست مدیر در همین مرورگر بماند،
     هر کس پشت این مرورگر بنشیند با یک کلیک مدیر می‌شود و قفل معاینات طب کار بی‌اثر می‌شود.
     true: هر دو جهت یک‌کلیکی (فقط روی دستگاه شخصیِ خودتان فعال کنید). */
  const SWITCH_BACK_WITHOUT_PASSWORD = false;
  const STORE_ALT = 'hse_auth_alt', SW_FLAG = 'hse_switched', SESSION_STORE = 'hse_session_id';
  const STRICT_MANAGER_PAGES = ['pollutants.html', 'my_work_report.html']; /* فقط خود مدیر؛ حتی نقش «کاربر» (هفت‌لنگی) دسترسی ندارد */
  const MANAGER_ONLY_LINKS = ['report.html', 'reward_eval.html', 'committee.html', 'weekly_verify.html', 'unit_report.html', 'evaluation.html', 'culture.html', 'indices.html', 'mgmt.html', 'procedures.html', 'obligations.html', 'action.html', 'sessions.html', 'security.html', 'objectives.html', 'occupational_disease.html', 'my_work_report.html']; // برای کارشناس از منوها پنهان می‌شود (obligations: تعهدات دوره‌ای فقط مدیر؛ صفحه‌اش هم data-roles="manager" دارد)
  /* فقط در صفحهٔ اصلی و فقط برای کارشناس پنهان می‌شود (صفحه‌ها بسته نمی‌شوند؛ لینک‌های داخلی سایر صفحه‌ها کار می‌کنند). فهرست را اینجا کم/زیاد کنید */
  const EXPERT_HOME_HIDDEN = []; /* پیمانکاران، لیست تلفن و کتابخانهٔ دستورالعمل دوباره برای کارشناس نمایش داده می‌شوند */
  /* ================================================= */
  const SCR = document.currentScript, PAGE_ROLES = SCR && SCR.dataset.roles ? SCR.dataset.roles.split(',') : null;
  /* اتصال زودهنگام به Supabase: چند صد میلی‌ثانیه از اولین درخواست داده کم می‌کند */
  try { const pc = document.createElement('link'); pc.rel = 'preconnect'; pc.href = SB; pc.crossOrigin = ''; document.head.appendChild(pc); } catch (e) { }
  const rawFetch = window.fetch.bind(window);
  const load = () => { try { return JSON.parse(localStorage.getItem(STORE)); } catch (e) { return null; } };
  const save = s => localStorage.setItem(STORE, JSON.stringify(s));
  const mk = r => ({ access_token: r.access_token, refresh_token: r.refresh_token, expires_at: Math.floor(Date.now() / 1000) + (r.expires_in || 3600), user: { email: ((r.user && r.user.email) || '').toLowerCase() } });
  async function grant(type, body) {
    const r = await rawFetch(`${SB}/auth/v1/token?grant_type=${type}`, { method: 'POST', headers: { apikey: KEY, 'Content-Type': 'application/json' }, body: JSON.stringify(body) }).catch(() => null);
    if (!r || !r.ok) return null; return mk(await r.json());
  }
  async function token() {
    let s = load(); if (!s) return null;
    if (s.expires_at - 60 < Date.now() / 1000) { const n = await grant('refresh_token', { refresh_token: s.refresh_token }); if (!n) { localStorage.removeItem(STORE); location.reload(); return null; } save(n); s = n; }
    return s.access_token;
  }
  let done; const ready = new Promise(r => done = r);
  /* ===== قطع همکاری پرسنل: قاعده‌ی مشترک همه‌ی ماژول‌ها =====
     فردی که termination_date دارد تا همان تاریخ فعال حساب می‌شود و بعد از آن از گزارش‌ها/ارزیابی‌ها/فهرست‌های جاری حذف می‌شود؛
     اطلاعاتش در پرونده پرسنل و سوابق گذشته می‌ماند.
     HSEP.isActive(e)            → فعال بودن امروز (فهرست‌های جاری، انتخاب‌گرها، افراد پرخطر)
     HSEP.isActive(e, 'YYYY-MM-DD') → فعال بودن در بازه‌ای که از آن تاریخ شروع می‌شود (گزارش ماهانه/دوره‌ای) */
  window.HSEP = {
    isTerminated: e => !!(e && e.termination_date),
    isActive: (e, ref) => !e || !e.termination_date || String(e.termination_date).slice(0, 10) >= (ref || new Date().toISOString().slice(0, 10)),
    active: (list, ref) => (list || []).filter(e => window.HSEP.isActive(e, ref))
  };
  const A = window.HSEAuth = { EXPERTS, MANAGERS, ready, token, email: '', role: '', async logout() { try { await endCurrentSession(); } catch (_) {} localStorage.removeItem(STORE); localStorage.removeItem(STORE_ALT); localStorage.removeItem(SW_FLAG); localStorage.removeItem(SESSION_STORE); location.reload(); } };
  /* معاینات طب کار (clinic_exams) فقط برای مدیر؛ بعد از await HSEAuth.ready صدا بزنید.
     قفل اصلی در دیتابیس است (hse_clinic_exams_private.sql)؛ این تابع فقط برای جلوگیری از خواندن/نمایش بی‌مورد در رابط است. */
  A.canSeeExams = () => A.role === 'manager' && !A.viewAs;
  A.switchToExpert = () => switchToExpert(); A.switchToManager = () => switchToManager(); /* برای دکمه‌ی صفحه‌ی اصلی */
  /* پیگیری‌هایی که ثبت معاینه خودکار می‌سازد (عنوان با این دو پیشوند شروع می‌شود) حاوی یافته‌های پزشکی‌اند؛ برای غیرمدیر حذف می‌شوند.
     بعد از هر درخواست دیتا (که منتظر ورود می‌ماند) صدا بزنید؛ null را null برمی‌گرداند. قفل اصلی: hse_clinic_followups_exam_hide.sql */
  const EXAM_FU = /^\s*(پیگیری یافته‌های معاینه طب کار|معاینه طب کار بعدی)/;
  A.isExamFollowup = f => !!f && EXAM_FU.test(String(f.title || ''));
  A.visibleFollowups = list => (!Array.isArray(list) || A.canSeeExams()) ? list : list.filter(f => !A.isExamFollowup(f));

  /* همه‌ی درخواست‌های Supabase بعد از ورود و با توکن کاربر می‌روند (صفحه‌ها تغییری نمی‌خواهند) */
  /* جلوگیری از ثبت دوباره با دوبار لمس: درخواست POST کاملاً یکسان به دیتابیس در ۴ ثانیه یک‌بار فرستاده می‌شود */
  const recentPost = {};
  window.fetch = function (u, o) {
    const url = typeof u === 'string' ? u : (u && u.url) || String(u);
    if (o && o.method && String(o.method).toUpperCase() === 'POST' && url.startsWith(SB + '/rest/v1/') && typeof o.body === 'string') {
      const key = url + '|' + o.body, now = Date.now();
      if (recentPost[key] && now - recentPost[key].t < 4000) return recentPost[key].p.then(r => r.clone());
      const p = fetchCore(u, o); recentPost[key] = { t: now, p }; p.then(r => { if (!r.ok) delete recentPost[key]; }, () => { delete recentPost[key]; });
      return p.then(r => r.clone());
    }
    return fetchCore(u, o);
  };
  async function fetchCore(u, o) {

    const url = typeof u === 'string' ? u : (u && u.url) || String(u);
    if (url.startsWith(SB + '/rest/')) noteSecurityRead(url, String((o && o.method) || (u && u.method) || 'GET').toUpperCase());
    if (url.startsWith(SB + '/rest/') || url.startsWith(SB + '/storage/') || url.startsWith(SB + '/functions/')) {
      await ready; const t = await token();
      if (t) { const h = new Headers((o && o.headers) || (u && u.headers) || {}); h.set('Authorization', 'Bearer ' + t); h.set('apikey', KEY);
        if (typeof Request !== 'undefined' && u instanceof Request) u = new Request(u, { headers: h }); else o = { ...(o || {}), headers: h }; }
    }
    if (PREVIEW && (url.startsWith(SB + '/rest/') || url.startsWith(SB + '/storage/') || url.startsWith(SB + '/functions/'))) {
      const method = String((o && o.method) || (u && u.method) || 'GET').toUpperCase();
      if (!['GET', 'HEAD'].includes(method)) return new Response(JSON.stringify({ error: 'Preview is read-only' }), { status: 403, headers: { 'Content-Type': 'application/json' } });
    }
    return rawFetch(u, o);
  }

  // ===== Central session monitoring (requires hse_sessions.sql) =====
  const sessionDevice = () => {
    const ua = navigator.userAgent || '';
    const os = /Windows/i.test(ua) ? 'Windows' : /Android/i.test(ua) ? 'Android' : /iPhone|iPad|iPod/i.test(ua) ? 'iOS' : /Mac OS/i.test(ua) ? 'macOS' : /Linux/i.test(ua) ? 'Linux' : 'دستگاه نامشخص';
    const browser = /Edg\//i.test(ua) ? 'Edge' : /Chrome\//i.test(ua) ? 'Chrome' : /Firefox\//i.test(ua) ? 'Firefox' : /Safari\//i.test(ua) ? 'Safari' : 'مرورگر نامشخص';
    return `${os} / ${browser}`;
  };
  const sessionId = () => { let id = localStorage.getItem(SESSION_STORE); if (!id) { id = crypto.randomUUID(); localStorage.setItem(SESSION_STORE, id); } return id; };
  async function sessionRequest(path, method, body) {
    const t = await token(); if (!t) return null;
    const r = await rawFetch(`${SB}/rest/v1/${path}`, { method: method || 'GET', headers: { apikey: KEY, Authorization: `Bearer ${t}`, 'Content-Type': 'application/json', Prefer: 'return=minimal' }, body: body ? JSON.stringify(body) : undefined });
    if (!r.ok) return null; return r.status === 204 ? true : r.json().catch(() => true);
  }
  async function startCurrentSession() {
    const s = load(); if (!s || !s.user || !s.user.email) return;
    const id = sessionId();
    const payload = { id, user_id: (await getAuthUserId()), email: s.user.email.toLowerCase(), device_label: sessionDevice(), user_agent: navigator.userAgent || '' };
    if (!payload.user_id) return;
    let existing = await sessionRequest(`hse_user_sessions?id=eq.${encodeURIComponent(id)}&select=id,user_id,email,revoked_at,ended_at`, 'GET');
    if (Array.isArray(existing) && existing.length && (existing[0].user_id !== payload.user_id || String(existing[0].email).toLowerCase() !== payload.email)) {
      localStorage.removeItem(SESSION_STORE); payload.id = sessionId();
      existing = await sessionRequest(`hse_user_sessions?id=eq.${encodeURIComponent(payload.id)}&select=id,user_id,email,revoked_at,ended_at`, 'GET');
    }
    if (Array.isArray(existing) && existing.length) {
      if (existing[0].revoked_at || existing[0].ended_at) { localStorage.removeItem(SESSION_STORE); wipe(); location.reload(); return; }
    } else {
      const t = await token();
      const created = await rawFetch(`${SB}/rest/v1/hse_user_sessions`, { method: 'POST', headers: { apikey: KEY, Authorization: `Bearer ${t}`, 'Content-Type': 'application/json', Prefer: 'return=minimal' }, body: JSON.stringify(payload) }).catch(() => null);
      if (!created || !created.ok) { localStorage.removeItem(SESSION_STORE); return; }
    }
    if (!window.__hseSessionTimer) window.__hseSessionTimer = setInterval(checkCurrentSession, 20000);
    checkCurrentSession();
  }
  async function getAuthUserId() {
    const t = await token(); if (!t) return null;
    const r = await rawFetch(`${SB}/auth/v1/user`, { headers: { apikey: KEY, Authorization: `Bearer ${t}` } }).catch(() => null);
    if (!r || !r.ok) return null; const u = await r.json().catch(() => null); return u && u.id || null;
  }
  async function checkCurrentSession() {
    const id = localStorage.getItem(SESSION_STORE); if (!id || !load()) return;
    const rows = await sessionRequest(`hse_user_sessions?id=eq.${encodeURIComponent(id)}&select=id,revoked_at,ended_at`, 'GET');
    if (!Array.isArray(rows)) return;
    if (!rows.length || rows[0].revoked_at || rows[0].ended_at) {
      localStorage.removeItem(SESSION_STORE); wipe(); location.reload(); return;
    }
    await sessionRequest(`hse_user_sessions?id=eq.${encodeURIComponent(id)}`, 'PATCH', { last_seen_at: new Date().toISOString() });
  }
  async function endCurrentSession() {
    if (PREVIEW) return;
    const id = localStorage.getItem(SESSION_STORE); if (id) await sessionRequest('rpc/hse_end_my_session', 'POST', { p_session_id: id });
  }
  // ===== end session monitoring =====

  const roleOf = e => PREVIEW ? (MANAGERS.includes(e) ? 'manager' : null) : (MANAGERS.includes(e) ? 'manager' : EXPERTS[e] ? 'expert' : Object.keys(USERS).includes(e) ? 'user' : null);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  function overlay(html) {
    let d = document.getElementById('hse-auth');
    if (!d) { d = document.createElement('div'); d.id = 'hse-auth'; document.documentElement.appendChild(d); }
    d.style.cssText = 'position:fixed;inset:0;z-index:2147483647;background:#0f172a;color:#f1f5f9;display:flex;align-items:center;justify-content:center;font-family:Vazirmatn,Tahoma,sans-serif;direction:rtl;padding:16px';
    d.innerHTML = `<div style="background:#1e293b;border:1px solid #334155;border-radius:16px;padding:22px;width:100%;max-width:340px;line-height:1.9">${html}</div>`;
    return d;
  }
  const inp = 'width:100%;margin-top:8px;padding:10px;border-radius:10px;border:1px solid #334155;background:#0f172a;color:#f1f5f9;font:inherit;direction:ltr';
  function loginUI(msg) {
    const d = overlay(`<h2 style="margin:0 0 6px;font-size:18px">ورود به نرم‌افزار HSE</h2><div style="font-size:12px;color:#94a3b8">گروه صنعتی سپهرآیین</div>
      <input id="ha-e" type="email" placeholder="ایمیل" style="${inp}"><input id="ha-p" type="password" placeholder="رمز عبور" style="${inp}">
      <button id="ha-b" style="width:100%;margin-top:12px;padding:10px;border-radius:10px;border:0;background:#0f766e;color:#fff;font:inherit;cursor:pointer">ورود</button>
      <div id="ha-m" style="color:#f87171;font-size:13px;margin-top:6px">${esc(msg || '')}</div>`);
    const go = async () => {
      const e = d.querySelector('#ha-e').value.trim().toLowerCase(), p = d.querySelector('#ha-p').value;
      const s = await grant('password', { email: e, password: p });
      if (!s) { d.querySelector('#ha-m').textContent = 'ایمیل یا رمز عبور اشتباه است'; return; }
      s.user.email = s.user.email || e; save(s); location.reload();
    };
    d.querySelector('#ha-b').onclick = go; d.querySelector('#ha-p').onkeydown = ev => { if (ev.key === 'Enter') go(); };
  }
  function deny(email, why) {
    overlay(`<h2 style="margin:0 0 6px;font-size:17px;color:#f87171">${why}</h2><div style="font-size:13px;color:#94a3b8;direction:ltr;text-align:left">${esc(email)}</div>
      <div style="margin-top:12px;display:flex;gap:8px"><a href="index.html" style="color:#2dd4bf">صفحه اصلی</a><a href="#" id="ha-o" style="color:#2dd4bf;margin-right:auto">خروج</a></div>`).querySelector('#ha-o').onclick = e => { e.preventDefault(); A.logout(); };
  }
  /* ===== سوییچ حساب ===== */
  const loadAlt = () => { try { return JSON.parse(localStorage.getItem(STORE_ALT)); } catch (e) { return null; } };
  function askPassword(email, title) {
    return new Promise(res => {
      const d = overlay(`<h2 style="margin:0 0 6px;font-size:17px">${esc(title)}</h2><div style="font-size:13px;color:#94a3b8;direction:ltr;text-align:left">${esc(email)}</div>
        <input id="ha-sp" type="password" placeholder="رمز عبور" style="${inp}">
        <button id="ha-sb" style="width:100%;margin-top:12px;padding:10px;border-radius:10px;border:0;background:#0f766e;color:#fff;font:inherit;cursor:pointer">تأیید</button>
        <a href="#" id="ha-sc" style="display:block;margin-top:10px;color:#2dd4bf;text-align:center">انصراف</a>
        <div id="ha-sm" style="color:#f87171;font-size:13px;margin-top:6px"></div>`);
      const pw = d.querySelector('#ha-sp'), msg = d.querySelector('#ha-sm'); pw.focus();
      const go = async () => {
        const s = await grant('password', { email, password: pw.value });
        if (!s) { msg.textContent = 'رمز عبور اشتباه است'; return; }
        s.user.email = s.user.email || email; d.remove(); res(s);
      };
      d.querySelector('#ha-sb').onclick = go; pw.onkeydown = ev => { if (ev.key === 'Enter') go(); };
      d.querySelector('#ha-sc').onclick = ev => { ev.preventDefault(); d.remove(); res(null); };
    });
  }
  async function switchToExpert() {
    const email = Object.keys(EXPERTS)[0]; if (!email) { alert('ایمیل کارشناس تعریف نشده است'); return; }
    let s = null; const alt = loadAlt();
    if (alt && alt.user && alt.user.email === email) { const n = await grant('refresh_token', { refresh_token: alt.refresh_token }); if (n && n.user.email === email) s = n; }
    if (!s) s = await askPassword(email, 'ورود به حساب کارشناس');
    if (!s) return;
    if (roleOf(s.user.email) !== 'expert') { alert('این حساب کارشناس نیست'); return; }
    if (SWITCH_BACK_WITHOUT_PASSWORD) localStorage.setItem(STORE_ALT, JSON.stringify(load())); else localStorage.removeItem(STORE_ALT);
    save(s); localStorage.setItem(SW_FLAG, '1'); location.reload();
  }
  async function switchToManager() {
    const email = MANAGERS[0]; let s = null; const alt = loadAlt();
    if (SWITCH_BACK_WITHOUT_PASSWORD && alt && alt.user && alt.user.email === email) { const n = await grant('refresh_token', { refresh_token: alt.refresh_token }); if (n && n.user.email === email) s = n; }
    if (!s) s = await askPassword(email, 'بازگشت به حساب مدیر');
    if (!s) return;
    if (roleOf(s.user.email) !== 'manager') { alert('این حساب مدیر نیست'); return; }
    localStorage.setItem(STORE_ALT, JSON.stringify(load())); /* نشست کارشناس برای سوییچ یک‌کلیکی بعدی نگه داشته می‌شود */
    save(s); localStorage.removeItem(SW_FLAG); location.reload();
  }
  function chrome() {
    document.getElementById('hse-auth') && document.getElementById('hse-auth').remove();
    const b = document.createElement('div');
    b.style.cssText = 'position:fixed;top:6px;left:6px;z-index:99999;font:12px Vazirmatn,Tahoma,sans-serif;background:rgba(15,23,42,.85);color:#e2e8f0;border-radius:10px;padding:2px 10px;direction:rtl';
    b.className = 'np'; b.id = 'hse-user'; b.innerHTML = `${esc(EXPERTS[A.email] || USERS[A.email] || A.email.split('@')[0])} · <a href="#" style="color:#2dd4bf">خروج</a>`;
    b.querySelector('a').onclick = e => { e.preventDefault(); A.logout(); };
    const flagged = (() => { try { return localStorage.getItem(SW_FLAG) === '1'; } catch (_) { return false; } })();
    if (A.role === 'manager' || (A.role === 'expert' && flagged)) { /* سوییچ بین حساب مدیر و کارشناس */
      const sw = document.createElement('a'); sw.href = '#'; sw.style.cssText = 'color:#fbbf24';
      sw.textContent = A.role === 'manager' ? '🔁 سوییچ به حساب کارشناس' : '🔁 بازگشت به حساب مدیر';
      sw.onclick = e => { e.preventDefault(); (A.role === 'manager' ? switchToExpert : switchToManager)(); };
      const lo = b.querySelector('a'); b.insertBefore(sw, lo); b.insertBefore(document.createTextNode(' · '), lo);
    }
    const st = document.createElement('style'); st.textContent = '@media print{.np{display:none!important}}'; document.head.appendChild(st);
    document.body.appendChild(b);
    if (PREVIEW) {
      const notice = document.createElement('div');
      notice.id = 'hse-preview-notice';
      notice.className = 'np';
      notice.textContent = 'نسخهٔ آزمایشی · فقط مشاهده؛ ثبت و ویرایش اطلاعات غیرفعال است';
      notice.style.cssText = 'position:fixed;top:8px;left:50%;transform:translateX(-50%);z-index:99997;max-width:calc(100vw - 260px);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font:12px Vazirmatn,Tahoma,sans-serif;direction:rtl;background:#fff7ed;color:#9a3412;border:1px solid #fdba74;border-radius:999px;padding:5px 14px;box-shadow:0 2px 10px rgba(0,0,0,.12);pointer-events:none';
      document.body.appendChild(notice);
      const previewStyle = document.createElement('style');
      previewStyle.textContent = '@media(max-width:700px){#hse-preview-notice{top:48px!important;left:8px!important;right:8px!important;max-width:none!important;transform:none!important;text-align:center;font-size:11px!important}#hse-user{top:6px!important;left:8px!important}}@media print{#hse-preview-notice{display:none!important}}';
      document.head.appendChild(previewStyle);
    }
    /* لینک‌های دارای data-roles فقط برای نقش‌های مجاز نمایش داده می‌شوند. */
    const hideRoleLinks = () => document.querySelectorAll('a[data-roles]').forEach(a => {
      const allowed = (a.dataset.roles || '').split(',').map(x => x.trim()).filter(Boolean);
      a.style.display = allowed.includes(A.role) ? '' : 'none';
    });
    hideRoleLinks(); new MutationObserver(hideRoleLinks).observe(document.body, { childList: true, subtree: true });
    if (A.role !== 'manager' || A.viewAs) {
      const hideS = () => document.querySelectorAll(STRICT_MANAGER_PAGES.map(h => `a[href*="${h}"]`).join(',')).forEach(a => a.style.display = 'none');
      hideS(); new MutationObserver(hideS).observe(document.body, { childList: true, subtree: true });
    }
    if ((A.role !== 'manager' && A.role !== 'user') || A.viewAs) {
      const hide = () => document.querySelectorAll(MANAGER_ONLY_LINKS.map(h => `a[href*="${h}"]`).join(',')).forEach(a => a.style.display = 'none');
      hide(); new MutationObserver(hide).observe(document.body, { childList: true, subtree: true });
    }
    if (((A.role !== 'manager' && A.role !== 'user') || A.viewAs) && /(^|\/)(index\.html)?$/.test(location.pathname)) { /* صفحهٔ اصلیِ کارشناس: ماژول‌های غیرضروری و گروه‌های خالی پنهان */
      const hideHome = () => { EXPERT_HOME_HIDDEN.forEach(h => document.querySelectorAll('a.m[href*="' + h + '"]').forEach(a => a.style.display = 'none')); document.querySelectorAll('.grp').forEach(g => { const t = g.querySelectorAll('a.m'); if (t.length && [...t].every(a => a.style.display === 'none')) g.style.display = 'none'; }); };
      hideHome(); new MutationObserver(hideHome).observe(document.body, { childList: true, subtree: true });
    }
  }
  // ===== Security telemetry: ثبت فقط رویدادهای قابل مشاهده، نه ادعای تشخیص AI =====
  const securityCooldown = Object.create(null);
  let securityReads = [];
  async function securityEvent(type, details) {
    if (PREVIEW) return;
    try {
      if (!load() || !A.email) return;
      const now = Date.now(), key = type + '|' + String(details || '').slice(0,80);
      if (securityCooldown[key] && now - securityCooldown[key] < 30000) return;
      securityCooldown[key] = now;
      const t = await token(); if (!t) return;
      await rawFetch(SB + '/rest/v1/rpc/hse_log_security_event', {
        method: 'POST',
        headers: { apikey: KEY, Authorization: 'Bearer ' + t, 'Content-Type': 'application/json' },
        body: JSON.stringify({ p_event_type: type, p_details: String(details || '').slice(0,500) + ' | صفحه:' + location.pathname, p_device_label: sessionDevice(), p_user_agent: navigator.userAgent || '' })
      });
    } catch (_) {}
  }
  function securityWatch() {
    if (PREVIEW) return;
    if (window.__hseSecurityWatch) return; window.__hseSecurityWatch = true;
    const editable = t => !!(t && (/^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName) || t.isContentEditable));
    ['copy','cut','contextmenu','dragstart'].forEach(type => document.addEventListener(type, e => {
      if ((type === 'copy' || type === 'cut') && editable(e.target)) return;
      securityEvent(type === 'copy' ? 'copy_attempt' : type === 'cut' ? 'cut_attempt' : type === 'contextmenu' ? 'context_menu' : 'drag_attempt',
        'عنصر هدف: ' + (e.target && e.target.tagName || 'نامشخص'));
    }, true));
    document.addEventListener('keydown', e => {
      const k=(e.key||'').toLowerCase(), c=e.ctrlKey||e.metaKey;
      if (e.key==='F12' || (c && e.shiftKey && 'ijc'.includes(k)) || (c && 'usp'.includes(k)) || (e.metaKey && e.altKey && 'iuj'.includes(k)))
        securityEvent('devtools_shortcut','میانبر ابزار توسعه یا مشاهده منبع');
    }, true);
  }
  function noteSecurityRead(url, method) {
    if (method !== 'GET' || !url.startsWith(SB + '/rest/v1/') || /hse_(security_events|user_sessions)/.test(url)) return;
    const now=Date.now(); securityReads=securityReads.filter(t=>now-t<60000); securityReads.push(now);
    if (securityReads.length===80) securityEvent('high_read_volume','۸۰ درخواست خواندن داده در کمتر از ۶۰ ثانیه');
  }
  // ===== end security telemetry =====

  /* ===== محافظ نقش «کاربر»: جلوگیری از کپی/استخراج ساده‌ی کد (بازدارنده است، نه قفل مطلق؛ برنامه‌نویس با تلاش می‌تواند دور بزند) ===== */
  function guard() {
    const st = document.createElement('style');
    st.textContent = 'body{-webkit-user-select:none;user-select:none}input,textarea,select,[contenteditable]{-webkit-user-select:text;user-select:text}';
    document.head.appendChild(st);
    const ed = t => t && /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName) || (t && t.isContentEditable);
    const stop = e => { e.preventDefault(); e.stopPropagation(); return false; };
    document.addEventListener('contextmenu', stop, true);
    document.addEventListener('dragstart', stop, true);
    ['copy', 'cut'].forEach(n => document.addEventListener(n, e => { if (!ed(e.target)) stop(e); }, true));
    document.addEventListener('keydown', e => {
      const k = (e.key || '').toLowerCase(), c = e.ctrlKey || e.metaKey;
      if (e.key === 'F12' || (c && e.shiftKey && 'ijc'.includes(k)) || (c && 'usp'.includes(k) && k.length === 1) || (e.metaKey && e.altKey && 'iuj'.includes(k))) stop(e);
      else if (c && (k === 'a' || k === 'c' || k === 'x') && !ed(e.target)) stop(e);
    }, true);
  }

  /* ===== خروج خودکار پس از عدم فعالیت (برای وقتی که فراموش می‌کنید خروج بزنید) =====
     IDLE_MIN دقیقه بدون هیچ فعالیتی (کلیک/تایپ/لمس/اسکرول) → خروج کامل از حساب. بین تب‌ها مشترک است.
     اگر مرورگر بسته بماند و دوباره باز شود و زمان گذشته باشد، همان لحظه ورود لازم می‌شود. */
  const IDLE_MIN = 30, WARN_SEC = 60, ACT = 'hse_last_active';
  const lastAct = () => { try { return +localStorage.getItem(ACT) || 0; } catch (_) { return 0; } };
  const touch = () => { try { localStorage.setItem(ACT, String(Date.now())); } catch (_) { } };
  const wipe = () => { try { localStorage.removeItem(STORE); localStorage.removeItem(STORE_ALT); localStorage.removeItem(SW_FLAG); localStorage.removeItem(ACT); localStorage.removeItem(SESSION_STORE); } catch (_) { } };
  if (load() && lastAct() && Date.now() - lastAct() > IDLE_MIN * 60000) wipe(); /* ماندهٔ جلسهٔ قدیمی */
  function idleWatch() {
    touch(); let lastW = 0, bar = null;
    const bump = () => { const n = Date.now(); if (n - lastW > 5000) { lastW = n; if (!bar) touch(); } };
    ['click', 'keydown', 'mousemove', 'touchstart', 'scroll', 'wheel'].forEach(ev => window.addEventListener(ev, bump, { capture: true, passive: true }));
    setInterval(() => {
      if (!load()) { location.reload(); return; } /* در تب دیگر خروج زده شده */
      const left = IDLE_MIN * 60000 - (Date.now() - lastAct());
      if (left <= 0) { if (window.__hseEnding) return; window.__hseEnding = true; endCurrentSession().catch(() => { }).then(() => { wipe(); location.reload(); }); return; }
      if (left <= WARN_SEC * 1000) {
        if (!bar) {
          bar = document.createElement('div'); bar.className = 'np';
          bar.style.cssText = 'position:fixed;bottom:14px;left:50%;transform:translateX(-50%);z-index:2147483000;background:#7c2d12;color:#fff;border-radius:12px;padding:10px 16px;font:14px Vazirmatn,Tahoma,sans-serif;direction:rtl;box-shadow:0 6px 24px rgba(0,0,0,.35)';
          bar.innerHTML = 'به‌دلیل عدم فعالیت، تا <b id="hse-idle-s"></b> ثانیه دیگر از حساب خارج می‌شوید. <a href="#" style="color:#fde68a;margin-right:10px">ادامه می‌دهم</a>';
          bar.querySelector('a').onclick = e => { e.preventDefault(); bar.remove(); bar = null; touch(); };
          document.body.appendChild(bar);
        }
        const sp = bar.querySelector('#hse-idle-s'); if (sp) sp.textContent = Math.ceil(left / 1000);
      } else if (bar) { bar.remove(); bar = null; }
    }, 1000);
  }

  async function init() {
    const s = load(); if (!s) return loginUI();
    if (!(await token())) return loginUI('نشست شما منقضی شده است');
    const email = (load().user.email || '').toLowerCase(), role = roleOf(email);
    if (!role) return deny(email, 'این ایمیل برای نرم‌افزار تعریف نشده است');
    const page = location.pathname.split('/').filter(Boolean).pop() || 'index.html';
    if (STRICT_MANAGER_PAGES.some(p => location.pathname.endsWith('/' + p) || location.pathname === '/' + p) && role !== 'manager') return deny(email, 'این بخش فقط برای مدیر HSE است');
    if (PAGE_ROLES && !PAGE_ROLES.includes(role) && !(role === 'user' && PAGE_ROLES.includes('manager'))) return deny(email, 'دسترسی به این صفحه برای شما مجاز نیست');
    A.email = email; A.role = role; A.viewAs = false; securityWatch(); if (!PREVIEW) await startCurrentSession(); if (role === 'user') guard(); if (!PREVIEW) idleWatch(); try { localStorage.removeItem('hse_view_as'); } catch (_) { } /* «نمای کارشناس» قدیمی جایش را به سوییچ واقعی حساب داد */ done(); chrome();
  }

  /* تاریخ امروز به وقت تهران (toISOString در ۰۰:۰۰–۰۳:۳۰ بامداد تاریخ دیروز را می‌دهد). HSEToday(n) = n روز بعد/قبل */
  window.HSEToday = function (n) { const t = new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Tehran' }); return n ? new Date(new Date(t + 'T12:00:00Z').getTime() + n * 864e5).toISOString().slice(0, 10) : t; };

  /* ===== دریافت‌کنندهٔ مشترک داده (HSEDB): موازی، مرتب (بدون جاافتادگی/تکرار) و بدون سقف ۱۰۰۰ ردیف =====
     HSEDB.getAll('table?select=a,b&filter...') → آرایهٔ همهٔ ردیف‌ها یا null در صورت خطا.
     درخواست اول تعداد کل را می‌گیرد و بقیهٔ صفحه‌ها همزمان دریافت می‌شوند؛ درخواست‌های یکسانِ هم‌زمان یکی می‌شوند. */
  const inflight = {};
  async function pageAll(t, hdr) {
    const H0 = Object.assign({ apikey: KEY }, hdr || {}), hasOrd = /[?&]order=/.test(t);
    const url = (ord, o) => `${SB}/rest/v1/${t}${t.includes('?') ? '&' : '?'}${ord ? ord + '&' : ''}limit=1000&offset=${o}`;
    for (const ord of hasOrd ? [''] : ['order=id.asc', '']) {
      try {
        const r0 = await window.fetch(url(ord, 0), { headers: Object.assign({}, H0, { Prefer: 'count=exact' }) });
        if (!r0.ok) continue;
        const first = await r0.json(); if (!Array.isArray(first)) continue;
        if (first.length < 1000) return first;
        const m = /\/(\d+)\s*$/.exec(r0.headers.get('content-range') || ''), total = m ? +m[1] : null;
        let all = first, ok = true;
        if (total != null) {
          const offs = []; for (let o = 1000; o < total; o += 1000) offs.push(o);
          const out = new Array(offs.length);
          for (let i = 0; i < offs.length && ok; i += 6) {
            await Promise.all(offs.slice(i, i + 6).map(async (o, k) => { const r = await window.fetch(url(ord, o), { headers: H0 }); if (!r.ok) { ok = false; return; } const j = await r.json(); if (!Array.isArray(j)) { ok = false; return; } out[i + k] = j; }));
          }
          if (!ok) continue;
          out.forEach(a => { all = all.concat(a); });
          return all;
        }
        for (let o = 1000, n = 0; n < 80; n++) { const r = await window.fetch(url(ord, o), { headers: H0 }); if (!r.ok) { ok = false; break; } const j = await r.json(); if (!Array.isArray(j) || !j.length) break; all = all.concat(j); o += j.length; if (j.length < 1000) break; }
        if (ok) return all;
      } catch (e) { /* ادامه با حالت بعدی */ }
    }
    return null;
  }
  window.HSEDB = { getAll(t, hdr) { return inflight[t] || (inflight[t] = pageAll(t, hdr).finally(() => { delete inflight[t]; })); } };

  /* امضای طراح: روی همهٔ صفحه‌ها (و صفحهٔ ورود) دیده می‌شود */
  function credit() {
    if (document.getElementById('hse-credit')) return;
    const c = document.createElement('div'); c.id = 'hse-credit';
    c.style.cssText = 'position:fixed;bottom:8px;left:8px;z-index:99998;font:12px Vazirmatn,Tahoma,sans-serif;direction:rtl;background:rgba(15,23,42,.88);color:#cbd5e1;border:1px solid rgba(45,212,191,.45);border-radius:999px;padding:5px 12px;pointer-events:none;box-shadow:0 2px 10px rgba(0,0,0,.25)';
    c.innerHTML = 'طراح و سازنده نرم‌افزار: <b style="color:#2dd4bf">واحد فناوری اطلاعات</b>';
    const st = document.createElement('style'); st.textContent = '@media(max-width:700px){#hse-credit{bottom:72px!important;font-size:11px!important}}'; document.head.appendChild(st);
    document.body.appendChild(c);
  }
  if (document.body) credit(); else document.addEventListener('DOMContentLoaded', credit);

  if (document.body) init(); else document.addEventListener('DOMContentLoaded', init);
})();
