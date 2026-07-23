const pages = [
  {id:'overview',title:'Overview',badge:'Start Here',description:'افهمي كيف يوفّر Angular الاعتماديات ويدير SERVICES القابلة لReuse.'},
  {id:'creating-services',title:'Creating & Using Services',description:'أنشئي SERVICES، اختاري الـ decorators المناسبة، ثم احقنيها داخل المكوّنات وSERVICES.'},
  {id:'lazy-loading',title:'Lazy Loading Services',badge:'New',description:'حمّلي SERVICES الثقيلة أو قليلة الاستخدام عند الحاجة باستخدام injectAsync().'},
  {id:'providers',title:'Defining Dependency Providers',description:'تعرّفي على الرموز، وأنواع الـ providers، والنطاقات، وأماكن التسجيل.'},
  {id:'injection-context',title:'Injection Context',description:'اعرفي أين تعمل inject() وكيف تنشئين سياق حقن أو تتحققين منه.'},
  {id:'hierarchical',title:'Hierarchical Injectors',description:'تتبّعي شجرة الحاقنات وقواعد البحث ومحددات الوصول.'},
  {id:'lightweight-tokens',title:'Lightweight Injection Tokens',description:'حسّني tree-shaking وقلّلي حجم حزمة تطبيقات العملاء.'},
  {id:'di-in-action',title:'DI in Action',description:'استخدمي ElementRef وHOST_TAG_NAME وforwardRef() في مواقف حقيقية.'},
  {id:'debugging',title:'Debugging & Troubleshooting',badge:'New',description:'شخّصي مشاكل النطاق والرموز وCircular Dependencies وأخطاء Angular الشائعة.'}
];

const code = (label, body) => `<div class="code-wrap"><div class="code-head"><span>${label}</span><button class="copy-btn">نسخ</button></div><pre dir="ltr"><code>${escapeHtml(body)}</code></pre></div>`;
const cards = items => `<div class="grid grid-${Math.min(items.length,4)}">${items.map(i=>`<article class="card ${i.accent?'accent':''}"><div class="card-icon">${i.icon||'✦'}</div><h3>${i.title}</h3><p>${i.text}</p></article>`).join('')}</div>`;
const section = (n,title,desc,body,id='') => `<section id="${id||slug(title)}"><div class="section-head"><div><span class="section-index">${String(n).padStart(2,'0')}</span><h2>${title}</h2>${desc?`<p>${desc}</p>`:''}</div></div>${body}</section>`;
const callout = (type,title,text,icon='●') => `<div class="callout ${type}"><div>${icon}</div><div><strong>${title}</strong><p>${text}</p></div></div>`;
const flow = nodes => `<div class="visual">${nodes.map((n,i)=>`<div class="flow-node">${n}</div>${i<nodes.length-1?'<div class="flow-arrow">↓</div>':''}`).join('')}</div>`;
const timeline = items => `<div class="timeline">${items.map((i,x)=>`<div class="timeline-item"><div class="timeline-marker"><div class="timeline-dot">${x+1}</div><div class="timeline-line"></div></div><div class="timeline-content"><h3>${i[0]}</h3><p>${i[1]}</p></div></div>`).join('')}</div>`;
const quiz = (q,opts,answer) => `<div class="quiz" data-answer="${answer}"><strong>Quick Quiz</strong><h3>${q}</h3><div class="quiz-options">${opts.map((o,i)=>`<button class="quiz-option" data-index="${i}">${o}</button>`).join('')}</div></div>`;
const challenge = (title,text) => `<div class="challenge"><span class="pill">Mini Challenge</span><h2>${title}</h2><p>${text}</p></div>`;
const comparison = (left,right) => `<div class="comparison"><div class="side ${left.good?'good':'bad'}"><h3>${left.title}</h3><div class="mini-list">${left.items.map(x=>`<div>${x}</div>`).join('')}</div></div><div class="side ${right.good?'good':'bad'}"><h3>${right.title}</h3><div class="mini-list">${right.items.map(x=>`<div>${x}</div>`).join('')}</div></div></div>`;
const hero = (pill,title,desc,visual) => `<div class="hero"><div class="hero-grid"><div><span class="pill">${pill}</span><h1>${title}</h1><p>${desc}</p><div class="hero-actions"><a class="btn btn-primary" href="#first-section">ابدئي التعلّم</a><button class="btn btn-secondary" id="markComplete">تحديد كمكتملة</button></div></div>${visual}</div></div>`;

const pageContent = {
overview: () => hero('ANGULAR DEPENDENCY INJECTION','Angular Dependency Injection','أسلوب تنظيمي يجعل الكلاس يطلب ما يحتاجه بدل أن ينشئه بنفسه. يتولى Angular إنشاء الاعتمادية وتوفيرها، مما يجعل التطبيق أسهل في التوسعة والاختبار والصيانة.',flow(['Component أو Directive','inject()','Angular Injector','Provider','نسخة الاعتمادية']))+
section(1,'What is Dependency Injection?','الاعتمادية هي أي خدمة أو قيمة أو كائن يحتاجه الكلاس لكي يعمل، لكن لا ينشئه داخله.',comparison(
 {title:'Without DI',items:['المكوّن ينشئ الاعتمادية باستخدام new','ارتباط قوي بالتنفيذ','صعوبة الاستبدال أثناء الاختبار']},
 {title:'With Angular DI',good:true,items:['المكوّن يطلب ما يحتاجه فقط','Angular ينشئ القيمة ويوفرها','سهولة Reuse والاختبار']}
),'first-section')+
section(2,'Why Use DI?','يساعد DI على حل مشكلات معمارية تظهر كلما كبر التطبيق.',cards([
 {icon:'🧩',title:'Maintainability',text:'فصل الواجهة والحالة والوصول للبيانات والمنطق.'},
 {icon:'📈',title:'Scalability',text:'إعادة استخدام SERVICES في أكثر من ميزة أو صفحة.'},
 {icon:'🧪',title:'Testability',text:'استبدال SERVICES الحقيقية بنسخ وهمية أثناء الاختبار.'},
 {icon:'🔗',title:'Loose Coupling',text:'الكلاسات تعتمد على Tokens بدل إنشاء التنفيذ مباشرة.'}
]))+
section(3,'How DI Works','نسجّل قيمة في Injector، ثم نطلبها داخل Injection Context.',flow(['إنشاء الاعتمادية','تسجيل Provider','طلب Token عبر inject()','البحث داخل الحاقن','إرجاع النسخة']))+
section(4,'What Can Be Injected?','يمكن أن تكون الاعتمادية أي قيمة JavaScript تقريبًا.',cards([
 {icon:'⚙️',title:'Configuration',text:'روابط API والثوابت وFeature Flags.'},
 {icon:'🏭',title:'Factories',text:'دوال تنشئ قيمة حسب ظروف التشغيل.'},
 {icon:'🧠',title:'Services',text:'كلاسات تحتوي منطقًا أو حالة مشتركة.'},
 {icon:'🗝️',title:'Tokens',text:'معرّفات وقت التشغيل للقيم غير الكلاسات.'}
]))+
section(5,'Example Service','الخدمة كلاس TypeScript قابل للحقن وReuse.',code('analytics-logger.ts',`import {Service} from '@angular/core';

@Service()
export class AnalyticsLogger {
  trackEvent(category: string, value: string) {
    console.log({category, value});
  }
}`)+callout('note','Note','@Service() تنشئ خدمة root singleton قابلة للحذف من الحزمة إذا لم تُستخدم.','💡'))+
section(6,'Using inject()','يمكن طلب الخدمة داخل component أو directive أو service أو guard أو provider factory.',code('navbar.ts',`export class Navbar {
  private router = inject(Router);
  private analytics = inject(AnalyticsLogger);
}`))+
section(7,'Summary','Angular يدير إنشاء الكائنات والعلاقات بينها بدلًا منك.',quiz('ما العنصر الذي يبحث عن Provider ويعيد الاعتمادية؟',['Component','Template','Injector','Directive'],2)+challenge('Create a ProductService','أنشئي خدمة جذرية، احقنيها في مكوّن، ثم اعرضي المنتجات دون استخدام new ProductService().')),

'creating-services': () => hero('SERVICES','Creating & Using Services','أنشئي Services قابلة لReuse، وافهمي كيف تصبح متاحة، ومتى تختارين @Service أو @Injectable.',flow(['إنشاء Service','تسجيلها','inject(Service)','إعادة استخدام المنطق']))+
section(1,'Creating a Service','يمكن إنشاؤها عبر Angular CLI أو Manualًا.',code('Terminal',`ng generate service custom-name`)+code('data-store.ts',`@Service()
export class DataStore {
  private data: string[] = [];
  add(item: string) { this.data.push(item); }
  getAll() { return [...this.data]; }
}`),'first-section')+
section(2,'How Services Become Available','الخدمة الجذرية تقدم ثلاث فوائد رئيسية.',cards([
 {icon:'1️⃣',title:'Singleton',text:'نسخة واحدة مشتركة داخل التطبيق.'},
 {icon:'🌍',title:'Globally Available',text:'يمكن حقنها دون تكرار التسجيل.'},
 {icon:'🌳',title:'Tree-Shakable',text:'يمكن حذفها من الحزمة إذا لم تُستخدم.'}
]))+
section(3,'@Service vs @Injectable','استخدمي @Service للحالات الحديثة البسيطة، و@Injectable عندما تحتاجين Configuration Providers متقدمة.',`<div class="table-wrap"><table class="doc-table"><thead><tr><th>الميزة</th><th>@Service</th><th>@Injectable</th></tr></thead><tbody><tr><td>دعم inject()</td><td>نعم</td><td>نعم</td></tr><tr><td>Constructor DI</td><td>لا</td><td>نعم</td></tr><tr><td>Root Singleton Automatic</td><td>نعم</td><td>بحاجة إلى providedIn</td></tr><tr><td>useClass / useValue</td><td>لا</td><td>نعم</td></tr></tbody></table></div>`)+
section(4,'Service Factory','تتحكم الـ factory في التنفيذ الذي سينشئه Angular.',code('analytics.ts',`@Service({
  factory: () => inject(ENABLED)
    ? new RealAnalytics()
    : new MockAnalytics()
})
export class Analytics {}`))+
section(5,'Opting Out of Automatic Provisioning','استخدمي autoProvided: false عندما تريدين تسجيل الخدمة Manualًا أو داخل نطاق محدد.',code('logger.ts',`@Service({autoProvided: false})
export class Logger {}`))+
section(6,'Injecting into a Component','اطلبي الخدمة بUsing inject().',code('example.ts',`export class Example {
  store = inject(DataStore);
}`))+
section(7,'Summary','التسجيل في root مناسب لمعظم SERVICES المشتركة.',quiz('ما أمر CLI لإنشاء Service؟',['ng create service','ng generate service','ng service create','ng add service'],1)+challenge('Build a Reusable Store','Create a ProductService بدوال addProduct وgetProducts ثم استخدميها داخل ProductComponent.')),

'lazy-loading': () => hero('PERFORMANCE','Lazy Loading Services','استخدمي injectAsync() لفصل خدمة ثقيلة في JavaScript chunk مستقل وتحميلها عند الحاجة فقط.',flow(['الحزمة الأساسية','طلب المستخدم الميزة','Dynamic import','حل الاعتمادية','إعادة استخدام النسخة']))+
section(1,'Important Requirement','يجب أن تكون الخدمة Auto-provided حتى يستطيع Angular إنشاءها بعد تحميل الـ chunk.',callout('warn','Automatic Provisioning Required','استخدمي @Service() أو @Injectable({providedIn: "root"}).','⚠'),'first-section')+
section(2,'Why Lazy Loading?','مفيد للServices الثقيلة أو الميزات التي لا يفتحها معظم المستخدمين.',cards([
 {icon:'⚡',title:'Faster Startup',text:'إبعاد الكود الثقيل عن الحزمة الأولى.'},
 {icon:'📦',title:'Separate Chunks',text:'إنشاء ملف مستقل للخدمة الكسولة.'},
 {icon:'🎯',title:'On-Demand Loading',text:'لا يتم التنزيل إلا عند استخدام الميزة.'},
 {icon:'♻️',title:'Reuse',text:'الطلبات التالية تستخدم نفس Promise والنسخة.'}
]))+
section(3,'injectAsync() Example','أول استدعاء يحمّل الخدمة، ثم تُستخدم النسخة نفسها لاحقًا.',code('report.ts',`private exporter = injectAsync(() =>
  import('./report-exporter').then(m => m.ReportExporter)
);

async export() {
  const exporter = await this.exporter();
  exporter.export();
}`)+flow(['ضغط زر Export','تحميل Chunk','حل الخدمة عبر DI','تنفيذ export()']))+
section(4,'Prefetching Dependencies','يمكن بدء التحميل مبكرًا عند الخمول أو عند Trigger مخصص لتحسين التجربة.',callout('note','Helpful Tip','Prefetching Dependencies لا ينفذ الخدمة، بل يحمّل الكود مسبقًا لتقليل الانتظار لاحقًا.','💡'))+
section(5,'inject() vs injectAsync()',comparison(
 {title:'inject()',good:true,items:['تحميل مباشر','مناسب للServices الأساسية','لا يحتاج await']},
 {title:'injectAsync()',items:['On-Demand Loading','مناسب للكود الثقيل','يعيد Promise']}
))+
section(6,'Summary','استخدمي التحميل الكسول فقط عندما تكون فائدة تقليل الحزمة أكبر من تكلفة التعقيد.',quiz('أي API تُستخدم للتحميل الكسول لخدمة؟',['inject()','injectAsync()','resolve()','lazyInject()'],1)+challenge('Lazy Load an Export Service','أنشئي ExportService ثقيلة وحمّليها فقط عند ضغط زر التصدير.')),

providers: () => hero('PROVIDERS','Defining Dependency Providers','تعرّفي على InjectionToken وأنواع الـ providers وأماكن تسجيلها وكيف يختار Angular القيمة المناسبة.',flow(['Token','Provider Configuration','Injector','Resolved Value']))+
section(1,'Automatic vs Manual Provisioning','SERVICES قد تُسجّل Automaticًا في root أو Manualًا داخل bootstrap أو route أو component.',comparison(
 {title:'Automatic',good:true,items:['@Service()','Root singleton','Tree-Shakable']},
 {title:'Manual',items:['providers array','تحكم كامل في النطاق','إمكانية الاستبدال']}
),'first-section')+
section(2,'InjectionToken','نستخدمه عندما لا تكون الاعتمادية كلاسًا موجودًا وقت التشغيل.',code('tokens.ts',`export const API_URL =
  new InjectionToken<string>('API URL');`))+
section(3,'Provider Types','كل نوع يحدد كيف يحصل Angular على القيمة.',cards([
 {icon:'🧱',title:'useClass',text:'إنشاء كلاس بديل عند طلب Token.'},
 {icon:'💎',title:'useValue',text:'توفير قيمة ثابتة أو Configuration.'},
 {icon:'🔗',title:'useExisting',text:'استخدام نفس النسخة تحت Token آخر.'},
 {icon:'🏭',title:'useFactory',text:'إنشاء القيمة عبر دالة.'}
]))+
section(4,'أمثلة',code('providers.ts',`providers: [
  {provide: API_URL, useValue: '/api'},
  {provide: Logger, useClass: ConsoleLogger},
  {provide: OLD_LOGGER, useExisting: Logger},
  {provide: CONFIG, useFactory: createConfig}
]`))+
section(5,'Where Providers Can Be Registered',timeline([
 ['Application','Services عامة لكل التطبيق.'],
 ['Route','Services خاصة بميزة Lazy-loaded.'],
 ['Component','نسخة محلية لكل شجرة مكوّن.'],
 ['Directive','خدمة مرتبطة بعنصر محدد.']
]))+
section(6,'Summary','اختاري Token واضحًا وProvider مناسبًا ونطاقًا لا أوسع من المطلوب.',quiz('أي Provider يعيد نفس النسخة الموجودة تحت Token آخر؟',['useClass','useValue','useExisting','useFactory'],2)+challenge('Create APP_CONFIG','عرّفي InjectionToken لConfiguration التطبيق وقدّميه باستخدام useValue ثم احقنيه في مكوّن.')),

'injection-context': () => hero('Injection Context','Injection Context','لا تعمل inject() في أي مكان عشوائي؛ يجب أن يكون التنفيذ داخل سياق يعرف منه Angular الحاقن الحالي.',flow(['تنفيذ الكود','هل يوجد Injection Context؟','نعم: inject() تعمل','لا: NG0203']))+
section(1,'What is an Injection Context?','هو نطاق تنفيذ مؤقت يعرف فيه Angular أي Injector يجب استخدامه.',cards([
 {icon:'✅',title:'Field Initializer',text:'يعمل أثناء إنشاء الكلاس.'},
 {icon:'✅',title:'Constructor',text:'يعمل أثناء عملية construction.'},
 {icon:'✅',title:'Provider Factory',text:'Angular يشغّلها داخل سياق.'},
 {icon:'✅',title:'Functional Guards',text:'مثل route guards وresolvers.'}
]),'first-section')+
section(2,'Invalid Contexts','بعد انتهاء الإنشاء لا يبقى السياق متاحًا Automaticًا.',cards([
 {icon:'❌',title:'ngOnInit',text:'Lifecycle hooks تعمل بعد الإنشاء.'},
 {icon:'❌',title:'setTimeout',text:'Callback يعمل لاحقًا خارج السياق.'},
 {icon:'❌',title:'After await',text:'الاستئناف يحدث خارج التنفيذ المتزامن.'},
 {icon:'❌',title:'Event Handler',text:'يعمل بعد اكتمال إنشاء الكلاس.'}
]))+
section(3,'runInInjectionContext()','شغّلي callback داخل Injector محدد عندما يحتاج الكود المؤجل إلى inject().',code('context.ts',`runInInjectionContext(environmentInjector, () => {
  const service = inject(SomeService);
  service.doSomething();
});`))+
section(4,'assertInInjectionContext()','تستخدم داخل helper function لإظهار خطأ واضح عندما تُستدعى خارج السياق.',code('helper.ts',`export function injectNativeElement() {
  assertInInjectionContext(injectNativeElement);
  return inject(ElementRef).nativeElement;
}`))+
section(5,'Summary','الأفضل التقاط الاعتماديات أثناء إنشاء الكلاس، واستخدام Injector فقط للحالات المؤجلة.',quiz('أي API تشغّل callback داخل سياق Injector؟',['inject()','assertInInjectionContext()','runInInjectionContext()','provideContext()'],2)+challenge('Test NG0203','استخدمي inject() مرة داخل field initializer ومرة داخل event handler وقارني النتيجة.')),

hierarchical: () => hero('SCOPE & RESOLUTION','Hierarchical Injectors','يبحث Angular عن الاعتماديات عبر شجرتين أساسيتين: ElementInjector وEnvironmentInjector.',flow(['ElementInjector الحالي','الآباء','EnvironmentInjector','NullInjector']))+
section(1,'Types of Injector Hierarchies','لكل نوع وظيفة ونطاق مختلف.',`<div class="table-wrap"><table class="doc-table"><thead><tr><th>النوع</th><th>وظيفته</th></tr></thead><tbody><tr><td>EnvironmentInjector</td><td>مزودات التطبيق والـ routes والبيئة.</td></tr><tr><td>ElementInjector</td><td>حاقن مرتبط بكل عنصر ومكوّن في الشجرة.</td></tr><tr><td>ModuleInjector</td><td>يظهر في التطبيقات المبنية على NgModules.</td></tr></tbody></table></div>`,'first-section')+
section(2,'EnvironmentInjector & NullInjector','إذا لم يجد Angular القيمة في root أو platform يصل إلى NullInjector ويظهر خطأ.',`<div class="diagram-box"><img src="assets/environment-injector.png" alt="هرمية Environment Injector"><div class="diagram-caption">ينتهي البحث عند NullInjector ما لم يكن الطلب optional.</div></div>`)+
section(3,'ElementInjector','يمكن لكل component أو directive توفير نسخة محلية مرتبطة بعمر العنصر.',code('component.ts',`@Component({
  providers: [ItemService]
})
export class ItemView {}`)+`<div class="diagram-box" style="margin-top:16px"><img src="assets/component-hierarchy.png" alt="هرمية المكوّنات"></div>`)+
section(4,'Resolution Order','يبحث Angular أولًا في شجرة العناصر ثم ينتقل إلى شجرة البيئة.',timeline([
 ['الحاقن الحالي','يفحص ElementInjector الخاص بالعنصر الطالب.'],
 ['الحاقنات الأب','يصعد في شجرة العناصر.'],
 ['EnvironmentInjector','يفحص route ثم root ثم platform.'],
 ['NullInjector','يرمي الخطأ إذا لم توجد القيمة.']
]))+
section(5,'Resolution Modifiers','تغيّر نقطة بداية البحث أو نهايته أو سلوك الفشل.',cards([
 {icon:'?',title:'optional',text:'إرجاع null بدل رمي خطأ.'},
 {icon:'◎',title:'self',text:'البحث في الحاقن الحالي فقط.'},
 {icon:'↥',title:'skipSelf',text:'تجاوز الحالي والبدء من الأب.'},
 {icon:'⌂',title:'host',text:'التوقف عند حدود الـ host.'}
]))+
section(6,'providers vs viewProviders',comparison(
 {title:'providers',good:true,items:['مرئية داخل view','مرئية للمحتوى المسقَط','مناسبة للServices العامة']},
 {title:'viewProviders',items:['مرئية داخل view فقط','مخفية عن ng-content','مناسبة للتنفيذ الداخلي']}
))+
section(7,'Specialized Providers','أقرب Provider مطابق هو الذي يفوز لكل Token.',`<div class="diagram-box"><img src="assets/specialized-providers.png" alt="Root Parent Child Injectors"></div>`)+
section(8,'Summary','الهرمية تسمح بServices عامة أو محلية أو معزولة مع تحكم دقيق في الوصول.',quiz('أي modifier يبدأ البحث من الحاقن الأب؟',['self','host','optional','skipSelf'],3)+challenge('Trace the Service Instance','قدّمي Token في parent وchild ثم قارني inject العادي مع self وskipSelf.')),

'lightweight-tokens': () => hero('LIBRARY OPTIMIZATION','Lightweight Injection Tokens','نمط مهم لمطوري المكتبات يسمح بحذف المكوّنات الاختيارية غير المستخدمة من حزمة التطبيق.',flow(['مكوّن اختياري','مرجع Runtime','مشكلة Tree-shaking','Token خفيف','Smaller Bundles']))+
section(1,'The Problem','استخدام component class نفسه كـ Token قد يبقيه داخل الحزمة حتى لو لم يستخدمه التطبيق.',cards([
 {icon:'📦',title:'Smaller Bundles',text:'المستخدم يدفع فقط ثمن الميزات التي يستخدمها.'},
 {icon:'🌳',title:'Proper Tree-Shaking',text:'حذف الكود والقالب والستايل غير المستخدم.'},
 {icon:'📚',title:'Library Responsibility',text:'مطوّر المكتبة هو من يمنع الاحتفاظ غير الضروري.'}
]),'first-section')+
section(2,'Type Position vs Value Position','مرجع النوع يُحذف بعد TypeScript، أما مرجع القيمة فيجب أن يبقى وقت التشغيل.',comparison(
 {title:'Type Position',good:true,items:['Signal<LibHeader>','يُحذف بعد compilation','لا يمنع tree-shaking']},
 {title:'Value Position',items:['contentChild(LibHeader)','مطلوب وقت التشغيل','يبقي المكوّن داخل الحزمة']}
))+
section(3,'The Solution','استخدمي abstract class صغيرة كـ Token واربطِيها بالمكوّن عبر useExisting.',code('lightweight-token.ts',`abstract class LibHeaderToken {}

@Component({
  selector: 'lib-header',
  providers: [{
    provide: LibHeaderToken,
    useExisting: LibHeader
  }]
})
class LibHeader extends LibHeaderToken {}

class LibCard {
  header = contentChild(LibHeaderToken);
}`))+
section(4,'Defining an API with the Token','يمكن وضع abstract methods في الـ Token ليتواصل الأب مع المكوّن دون الإشارة المباشرة إليه.',code('token-api.ts',`abstract class LibHeaderToken {
  abstract doSomething(): void;
}`))+
section(5,'Naming Convention','الاسم المقترح هو اسم المكوّن مع اللاحقة Token.',comparison(
 {title:'Not Recommended',items:['LibHeaderComponentToken','اسم طويل وغير متناسق']},
 {title:'Recommended',good:true,items:['LibHeaderToken','واضح ويحافظ على العلاقة']}
))+
section(6,'Summary','الفكرة: Abstract Token صغير + Component يطبقه + useExisting + query أو inject باستخدام الـ Token.',quiz('ما النوع الأنسب للـ lightweight token؟',['Component كامل','Abstract class صغيرة','Interface فقط','String عادي'],1)+challenge('Refactor LibHeader','أنشئي LibHeaderToken واجعلي LibHeader يطبقه ثم استخدميه داخل contentChild.')),

'di-in-action': () => hero('PRACTICAL EXAMPLES','DI in Action','ثلاث حالات توضح استخدام DI للوصول إلى DOM وInject the Host Element Tag Name وحل المراجع المؤجلة.',flow(['ElementRef','HOST_TAG_NAME','forwardRef()']))+
section(1,'Inject the Component DOM Element','يتيح ElementRef الوصول إلى العنصر الحقيقي عند الحاجة لتأثير بصري أو مكتبة خارجية.',code('highlight.directive.ts',`export class HighlightDirective {
  private element = inject(ElementRef);
  update() {
    this.element.nativeElement.style.color = 'red';
  }
}`)+callout('warn','Use with Caution','الأفضل الاعتماد على Angular APIs بدل تعديل DOM مباشرة، إلا عند الحاجة.','⚠'),'first-section')+
section(2,'Inject the Host Element Tag Name','يتيح HOST_TAG_NAME معرفة هل الـ directive مطبق على button أو a أو عنصر آخر.',code('role-button.directive.ts',`private tagName = inject(HOST_TAG_NAME);

switch (this.tagName) {
  case 'button': break;
  case 'a': break;
}`)+callout('note','ng-container & ng-template','إذا كان العنصر قد لا يملك tag name، اجعلي الحقن optional.','💡'))+
section(3,'Resolve Circular Dependencies','تسمح forwardRef() بإنشاء مرجع غير مباشر يحله Angular لاحقًا.',flow(['Decorator يُنفذ','الكلاس لم يُعرّف بعد','forwardRef()','Angular يحل المرجع لاحقًا'])+code('menu-item.ts',`providers: [{
  provide: PARENT_MENU_ITEM,
  useExisting: forwardRef(() => MenuItem)
}]`))+
section(4,'Comparison',`<div class="table-wrap"><table class="doc-table"><thead><tr><th>الميزة</th><th>ElementRef</th><th>HOST_TAG_NAME</th><th>forwardRef()</th></tr></thead><tbody><tr><td>الوصول إلى DOM</td><td>✓</td><td>—</td><td>—</td></tr><tr><td>معرفة اسم العنصر</td><td>—</td><td>✓</td><td>—</td></tr><tr><td>حل مرجع مؤجل</td><td>—</td><td>—</td><td>✓</td></tr></tbody></table></div>`)+
section(5,'Summary','كل API تعالج مشكلة محددة؛ لا تستخدميها خارج الحاجة الفعلية.',quiz('أي API تحل المرجع إلى كلاس لم يُعرّف بعد؟',['ElementRef','HOST_TAG_NAME','forwardRef()','Injector.get()'],2)+challenge('Build a Smart Directive','غيّري لون العنصر باستخدام ElementRef وغيّري السلوك حسب HOST_TAG_NAME.')),

debugging: () => hero('DEBUGGING','Debugging & Troubleshooting Dependency Injection','اتّبعي منهجًا منظمًا لفهم سبب الخطأ بدل تغيير providers عشوائيًا.',flow(['قراءة الخطأ','فهم المسار','فحص النطاق','استخدام الأدوات','تطبيق The Solution']))+
section(1,'Service Not Available','Angular يبحث للأعلى فقط، لذلك الأب لا يستطيع الوصول لخدمة مسجلة داخل child.',flow(['Parent يطلب الخدمة','الخدمة موجودة في Child','البحث لا ينزل للأسفل','NullInjectorError'])+callout('success','The Solution','انقلي Provider إلى root أو إلى parent مشترك.','✓'),'first-section')+
section(2,'Multiple Instances Instead of a Singleton','تسجيل الخدمة داخل providers لكل component ينشئ نسخة منفصلة.',comparison(
 {title:'Component Providers',items:['نسخة لكل component','الحالة غير مشتركة','مناسب للحالة المحلية']},
 {title:'Root Service',good:true,items:['نسخة واحدة','حالة مشتركة','مناسب للServices العامة']}
))+
section(3,'Incorrect inject() Usage','لا تعمل inject() داخل lifecycle hook أو callback عادي خارج السياق.',code('wrong.ts',`ngOnInit() {
  const service = inject(UserClient); // NG0203
}`)+code('correct.ts',`private service = inject(UserClient);
ngOnInit() {
  this.service.load();
}`))+
section(4,'providers vs viewProviders','المحتوى المسقَط يرى providers لكنه لا يرى viewProviders.',comparison(
 {title:'providers',good:true,items:['متاحة للـ view','متاحة لـ ng-content']},
 {title:'viewProviders',items:['متاحة للـ view','مخفية عن ng-content']}
))+
section(5,'InjectionToken Issues','Angular يقارن Token بالهوية وليس بالنص المكتوب في الوصف.',callout('danger','Do Not Recreate the Same Token','new InjectionToken("app config") مرتين ينتج كائنين مختلفين. صدّري Token واحدًا واستورديه في كل مكان.','✕'))+
section(6,'Circular Dependencies','عندما تعتمد A على B وتعتمد B على A لا يستطيع Angular تحديد من ينشئ أولًا.',flow(['Service A','Service B','Service A','NG0200'])+timeline([
 ['إعادة الهيكلة','انقلي المنطق المشترك إلى خدمة ثالثة.'],
 ['Events','استخدمي تواصلًا قائمًا على الأحداث.'],
 ['Injector.get()','حل أخير لتأجيل أحد الأطراف.']
]))+
section(7,'Dependency Resolution Order','فهم Resolution Order يوضح أين يجب إضافة Provider.',flow(['ElementInjector الحالي','Parent ElementInjectors','EnvironmentInjector','NullInjectorError']))+
section(8,'Debugging Tools','استخدمي Angular DevTools والـ logs لتحديد مستوى التسجيل وعدد النسخ.',cards([
 {icon:'🌳',title:'Injector Tree',text:'شاهدي المزوّدات المتاحة عند كل مكوّن.'},
 {icon:'🧭',title:'Provider Location',text:'حددي هل هو في component أو route أو root.'},
 {icon:'📝',title:'Constructor Logs',text:'تتبعي عدد مرات إنشاء الخدمة.'},
 {icon:'?',title:'Optional Injection',text:'اختبري وجود الخدمة دون كسر التطبيق.'}
]))+
section(9,'Debugging Workflow','اتبعي الخطوات نفسها كل مرة.',timeline([
 ['اقرئي الخطأ','حددي الكود والـ token ومسار الاعتماديات.'],
 ['افحصي الإعداد','راجعي decorators وprovidedIn وproviders.'],
 ['تحققي من السياق','تأكدي أن inject() داخل Injection Context.'],
 ['استخدمي الأدوات','DevTools وconsole.trace وoptional injection.'],
 ['بسّطي The Problem','أنشئي مثالًا صغيرًا واعزلي كل مستوى.']
]))+
section(10,'DI Error Reference',`<div class="table-wrap"><table class="doc-table"><thead><tr><th>الخطأ</th><th>المعنى</th><th>أول شيء تفحصينه</th></tr></thead><tbody><tr><td>NullInjectorError</td><td>لا يوجد Provider للـ Token.</td><td>@Service أو providedIn أو providers.</td></tr><tr><td>NG0203</td><td>inject() خارج Injection Context.</td><td>انقلي الحقن إلى field initializer.</td></tr><tr><td>NG0200</td><td>اعتمادية دائرية.</td><td>أعيدي هيكلة العلاقات.</td></tr><tr><td>NG0204</td><td>لا يمكن حل constructor parameters.</td><td>Decorator والـ metadata.</td></tr><tr><td>NG0205</td><td>الحاقن تم تدميره.</td><td>كود async متأخر.</td></tr><tr><td>NG0207</td><td>EnvironmentProviders في مكان خاطئ.</td><td>انقلي provide* إلى bootstrap أو route.</td></tr></tbody></table></div>`)+
section(11,'Final Summary','غالبًا يكشف مسار الخطأ مع فهم النطاق والسياق السبب بسرعة.',quiz('أي خطأ يعني أن inject() استُدعيت خارج سياق صالح؟',['NG0200','NG0203','NG0205','NullInjectorError'],1)+challenge('DI Error Lab','أنشئي أمثلة لخدمة غير مسجلة وحقن خارج السياق ونسخ متعددة وToken مختلف واعتمادية دائرية، ثم أصلحيها.'))
};

function slug(s){return 'section-'+Math.random().toString(36).slice(2,8)}
function escapeHtml(s){return s.replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]))}
function currentId(){const id=location.hash.slice(1).split('/')[0];return pages.some(p=>p.id===id)?id:'overview'}
function renderNav(){navList.innerHTML=pages.map((p,i)=>`<a class="nav-link" href="#${p.id}" data-id="${p.id}"><span class="num">${i+1}</span><span>${p.title}</span>${p.badge==='New'?'<span class="new-badge">New</span>':''}</a>`).join('')}
function render(){const id=currentId(),idx=pages.findIndex(p=>p.id===id),p=pages[idx];document.title=`${p.title} · دليل Angular DI`;content.innerHTML=`<article class="page">${pageContent[id]()}${pageNav(idx)}</article>`;document.querySelectorAll('.nav-link').forEach(a=>a.classList.toggle('active',a.dataset.id===id));bindPage();content.focus({preventScroll:true});window.scrollTo({top:0,behavior:'instant'});sidebar.classList.remove('open');updateProgress()}
function pageNav(idx){const prev=pages[idx-1],next=pages[idx+1];return `<div class="page-nav">${prev?`<a href="#${prev.id}"><small>→ السابق</small><strong>${prev.title}</strong></a>`:'<span></span>'}${next?`<a href="#${next.id}"><small>التالي ←</small><strong>${next.title}</strong></a>`:''}</div>`}
function bindPage(){document.querySelectorAll('.copy-btn').forEach(btn=>btn.onclick=async()=>{const text=btn.closest('.code-wrap').querySelector('code').innerText;await navigator.clipboard.writeText(text);showToast('تم نسخ الكود');btn.textContent='تم النسخ';setTimeout(()=>btn.textContent='نسخ',1200)});document.querySelectorAll('.quiz-option').forEach(btn=>btn.onclick=()=>{const quiz=btn.closest('.quiz'),answer=Number(quiz.dataset.answer);quiz.querySelectorAll('.quiz-option').forEach((o,i)=>{o.disabled=true;if(i===answer)o.classList.add('correct')});if(Number(btn.dataset.index)!==answer)btn.classList.add('wrong');showToast(Number(btn.dataset.index)===answer?'إجابة صحيحة ✓':'راجعي الإجابة المظللة')});const mark=document.getElementById('markComplete');if(mark){const completed=getCompleted();mark.textContent=completed.includes(currentId())?'مكتملة ✓':'تحديد كمكتملة';mark.onclick=()=>{let arr=getCompleted();arr=arr.includes(currentId())?arr.filter(x=>x!==currentId()):[...arr,currentId()];localStorage.setItem('di-completed',JSON.stringify(arr));mark.textContent=arr.includes(currentId())?'مكتملة ✓':'تحديد كمكتملة';updateProgress();showToast(arr.includes(currentId())?'تم إكمال الصفحة':'تم إلغاء الإكمال')}}}
function getCompleted(){try{return JSON.parse(localStorage.getItem('di-completed')||'[]')}catch{return[]}}
function updateProgress(){const completed=getCompleted();const pct=Math.round(completed.length/pages.length*100);progressBar.style.width=pct+'%';progressText.textContent=pct+'%'}
function showToast(msg){toast.textContent=msg;toast.classList.add('show');clearTimeout(showToast.t);showToast.t=setTimeout(()=>toast.classList.remove('show'),1800)}
function doSearch(q){q=q.trim().toLowerCase();if(!q){searchPanel.hidden=true;return}const found=pages.filter(p=>(p.title+' '+p.description).toLowerCase().includes(q));searchPanel.innerHTML=found.length?found.map(p=>`<a class="search-result" href="#${p.id}"><strong>${p.title}</strong><small>${p.description}</small></a>`).join(''):'<div class="search-result"><strong>لا توجد نتيجة مطابقة</strong><small>جرّبي كلمة أخرى.</small></div>';searchPanel.hidden=false}

const navList=document.getElementById('navList'),content=document.getElementById('content'),sidebar=document.getElementById('sidebar'),progressBar=document.getElementById('progressBar'),progressText=document.getElementById('progressText'),toast=document.getElementById('toast'),searchPanel=document.getElementById('searchPanel'),searchInput=document.getElementById('searchInput');
renderNav();render();
window.addEventListener('hashchange',render);
document.getElementById('menuBtn').onclick=()=>sidebar.classList.toggle('open');
const savedTheme=localStorage.getItem('di-theme')||'light';document.documentElement.dataset.theme=savedTheme;document.getElementById('themeBtn').textContent=savedTheme==='dark'?'☀':'☾';document.getElementById('themeBtn').onclick=()=>{const next=document.documentElement.dataset.theme==='dark'?'light':'dark';document.documentElement.dataset.theme=next;localStorage.setItem('di-theme',next);document.getElementById('themeBtn').textContent=next==='dark'?'☀':'☾'};
searchInput.addEventListener('input',e=>doSearch(e.target.value));searchInput.addEventListener('focus',e=>doSearch(e.target.value));document.addEventListener('click',e=>{if(!e.target.closest('.search-box')&&!e.target.closest('.search-panel'))searchPanel.hidden=true});document.addEventListener('keydown',e=>{if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'){e.preventDefault();searchInput.focus();searchPanel.hidden=false}if(e.key==='Escape'){searchPanel.hidden=true;sidebar.classList.remove('open')}});
