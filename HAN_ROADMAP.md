# نقشه راه و دفتر تصمیم‌های پروژه HAN

> سند مرجع پروژه؛ وضعیت و تصمیم‌ها باید در پایان هر گام به‌روزرسانی شوند. تاریخ آخرین ثبت: 2026-12-11

## اصول ثابت همکاری و توسعه

1. فقط مخزن `kalaghkocholo/HAN` و شاخه `main` مرجع توسعه است؛ از شاخه‌سازی غیرضروری پرهیز می‌شود.
2. اولویت کیفیت محصول: روانی، سرعت، پایداری، امنیت، تجربه کاربری ممتاز و سازگاری واقعی با آیفون.
3. **در هر گام نقشه راه، تحقیق فنی کامل و مستقل انجام می‌شود.** تحقیق باید متناسب با موضوع همان گام باشد و یافته‌ها، منابع، گزینه‌ها، ریسک‌ها و تصمیم نهایی در همین سند ثبت شوند.
4. منابع تحقیق باید معتبر و قابل‌ردیابی باشند: مستندات رسمی پلتفرم‌ها و کتابخانه‌ها، استانداردهای وب، مقالات پژوهشی و گزارش‌های فنی معتبر. مطالب انجمن‌ها فقط سرنخ‌اند و به‌تنهایی مبنای تصمیم حساس نیستند.
5. می‌توان از محصولات موفق مانند Telegram برای الهام گرفتن از الگوهای UX، همگام‌سازی، تحویل پیام، بازیابی پس از قطع اتصال و کارایی استفاده کرد؛ اما کپی مستقیم راه‌حل بدون تطبیق با معماری، نیازها و محدودیت‌های HAN مجاز نیست.
6. وضعیت هر قابلیت باید دقیقاً با یکی از برچسب‌های «پیشنهاد تحقیق‌شده»، «تصویب‌شده»، «اجراشده»، «آزمون‌شده» و «تأییدشده روی دستگاه واقعی» مشخص شود. موفقیت build یا CI به‌تنهایی تأیید عملکرد نیست.
7. پیش از هر تغییر کد یا تنظیمات، اجازه صریح کاربر لازم است. تغییرات باید کوچک، قابل بازبینی و قابل بازگشت باشند؛ از بازنویسی گسترده بدون دلیل فنی پرهیز شود.
8. هیچ‌گاه اطلاعات محرمانه، توکن‌ها، کلیدها یا رمزها در گزارش، تست یا log ثبت نشوند.

## روش اجباری تحقیق در هر گام

برای هر مرحله:
- مسئله و معیار موفقیت را دقیق تعریف کن.
- وضعیت واقعی کد و رفتار فعلی HAN را بررسی کن.
- مستندات رسمی و منابع پژوهشی تازه و مرتبط را جست‌وجو کن.
- در صورت ارتباط، الگوهای محصولات مرجع مانند Telegram و الگوهای بومی iOS را مقایسه کن.
- دست‌کم گزینه‌های معقول را از نظر تجربه کاربری، کارایی، پیچیدگی، امنیت، هزینه نگهداری و سازگاری مرور کن.
- پیشنهاد را همراه دلیل و منبع ثبت کن؛ تصمیم تصویب‌شده را از ایده پیشنهادی جدا نگه دار.
- معیار آزمون و شواهد لازم برای تأیید را پیش از پیاده‌سازی تعیین کن.
- پس از اجرا، تست خودکار و تست دستی دستگاه واقعی را جداگانه ثبت کن.

## وضعیت کلی

- مخزن مرجع: `kalaghkocholo/HAN`
- شاخه مرجع: `main`
- اولویت انتشار/آزمایش کاربر: GitHub Pages؛ Vercel در گذشته روی دستگاه کاربر درست باز نشده و نباید صرفاً به موفقیت deployment اکتفا کرد.
- وضعیت نقشه راه: **گام‌های ۱ و ۲ تکمیل‌شده؛ گام ۳ با تأیید کاربر نهایی شده؛ گام ۴ (احراز هویت و ذخیره‌سازی) در حال ممیزی و تحقیق است.**
- هیچ اصلاح اجرایی بر اساس این سند هنوز مجاز/انجام‌شده تلقی نمی‌شود، مگر اینکه کاربر جداگانه اجازه دهد.

## نقشه راه اصلی

| گام | عنوان | خروجی مورد انتظار | وضعیت |
|---|---|---|---|
| ۱ | شناخت کامل معماری و ساختار مخزن | نقشه ماژول‌ها، ترتیب بارگذاری، مالکیت state و eventها، مسیرهای انتشار و فهرست ریسک‌ها | تکمیل‌شده ـ ممیزی ایستا |
| ۲ | نقشه اجرای برنامه و جریان‌های اصلی | نمودار startup، ورود، بازیابی نشست، گفتگو، گروه، فوروارد، تماس و خطا | تکمیل‌شده ـ نقشه جریان ایستا |
| ۳ | مالکیت قابلیت‌ها و وضعیت مشترک | قرارداد تفصیلی سه کنترلر، API بین ماژول‌ها، چرخه عمر و آزمون‌های regression | **تکمیل‌شده ـ قرارداد و آزمون‌ها با تأیید کاربر تصویب شد؛ اجرا نشده** |
| ۴ | احراز هویت و ذخیره‌سازی | معماری نشست پایدار، چرخه refresh، ذخیره محلی و بازیابی امن | **در حال انجام ـ ممیزی ایستا و تحقیق رسمی؛ بدون تغییر اجرایی** |
| ۵ | رابط کاربری و تعاملات آیفون | تجربه صحیح keyboard، viewport، safe area، لمس، پیمایش و حالت standalone | در انتظار |
| ۶ | پیام‌ها، فوروارد، گروه‌ها و تماس‌ها | مسیرهای واحد و قابل آزمون، فهرست مخاطبان کامل، کنترل‌های تماس پایدار | در انتظار |
| ۷ | ساخت، انتشار و کش | نسخه‌بندی هماهنگ assetها، نصب/به‌روزرسانی امن SW و انتشار قابل اعتماد | در انتظار |
| ۸ | طراحی معماری نهایی | معماری ساده، ماژولار، قابل نگهداری و بدون مسیرهای موازی ناخواسته | در انتظار |
| ۹ | اصلاح مرحله‌ای | اجرای تغییرات کوچک با تست و ثبت نتیجه پس از هر تغییر | در انتظار |
| ۱۰ | آزمون نهایی و تأیید روی آیفون | آزمون end-to-end و تأیید صریح کاربر روی دستگاه واقعی | در انتظار |

## یافته‌های اولیه گام ۱ ـ 2026-12-11

### ساختار و انتشار
- در بررسی قبلی، فقط شاخه `main` دیده شد؛ بنابراین فعلاً شواهدی از چند شاخه Git وجود ندارد.
- دو مسیر انتشار بررسی شده‌اند: GitHub Pages از فایل‌های اصلی مخزن و Vercel با build به `dist/`.
- Service Worker بررسی‌شده cache نسخه‌دار `farnaz-shell-v321` داشت.
- استراتژی cache برای assetها stale-while-revalidate و برای navigation، network-first گزارش شده است.
- نصب Service Worker از `cache.addAll(SHELL)` استفاده می‌کند؛ شکست دریافت یک asset می‌تواند نصب cache جدید را ناکام بگذارد.
- در بررسی قبلی، نسخه CSS در `index.html` با شناسه `20261107-viewport1` و نسخه controller جاوااسکریپت با شناسه `20261211-keyboard-anchor1` متفاوت بود. این ناهماهنگی باید بررسی شود؛ علت قطعی باگ اعلام نشده است.
- loader فایل‌های ماژول را به‌ترتیب بارگذاری می‌کند، اما لازم است رفتار آن هنگام شکست بارگذاری یک ماژول و اجرای boot بررسی شود.

### تداخل احتمالی ولی ساختاریِ اثبات‌شده در ارسال پیام
- `js/chat-menu-v5.js` روی فرم مشترک `#sendMessageForm`، listener ارسال خصوصی ثبت می‌کند.
- `js/spaces.js` نیز برای همان فرم `onsubmit` جداگانه ثبت می‌کند و روی همان textarea handler صفحه‌کلید دیگری دارد.
- بنابراین مالکیت submit و Enter بین دست‌کم دو ماژول تقسیم شده است. این یک تداخل ساختاری قطعی است؛ اما اینکه در هر سناریو روی آیفون دقیقاً چه رفتار runtime رخ می‌دهد هنوز با آزمون دستگاه اثبات نشده است.
- جهت بررسی/پیشنهاد: یک مالک واحد برای composer و submit تعیین شود و بر اساس نوع گفتگو، مسیر private یا group انتخاب شود.

### فوروارد
- مسیر فوروارد فعلی ابتدا حالت انتخاب پیام و نوار ابزار انتخاب را فعال می‌کند و سپس picker را فرا می‌خواند؛ با خواسته کاربر برای باز شدن مستقیم انتخاب مخاطب هم‌خوان نیست.
- مخاطبان picker از پیام‌های اخیر و جدول contacts ساخته می‌شوند؛ کامل بودن این منابع برای همه مخاطبان هنوز اثبات نشده است.
- تست‌های موجود بیشتر وجود تابع/overlay و بستن backdrop را بررسی می‌کنند و جای آزمون رفتاری کامل و فهرست کامل گیرندگان خالی است.

### احراز هویت
- پیکربندی مشاهده‌شده در `core.js` شامل `persistSession: true`، `autoRefreshToken: true` و storage سفارشی/محلی است.
- بازیابی نشست از `getSession()` در core انجام می‌شود.
- تست storage به‌تنهایی اثبات نمی‌کند که PWA نصب‌شده در Safari/iOS پس از بسته و باز شدن، نشست را درست بازیابی می‌کند.
- باید چرخه عمر واقعی storage، refresh token و startup به‌صورت end-to-end بررسی شود؛ هیچ توکنی نباید در گزارش ثبت شود.

### صفحه‌کلید و تماس
- `chat-viewport-controller.js` از `visualViewport.height` برای تنظیم ارتفاع استفاده می‌کند؛ تست شبیه‌سازی‌شده، رفتار keyboard واقعی Safari در حالت Home Screen را اثبات نمی‌کند.
- مسیر تماس پیش‌فرض WebRTC قدیمی است و LiveKit با `livekitPilot=1` فعال می‌شود. باید روشن شود در هیچ شرایطی دو مسیر تماس هم‌زمان مالک یک تماس نشوند.

### خلأهای آزمون شناخته‌شده
1. آزمون end-to-end نشست Supabase در PWA نصب‌شده روی iOS.
2. آزمون ترکیبی ارسال private/group و Enter/دکمه ارسال روی composer مشترک.
3. آزمون رفتاری فوروارد، مسیر مستقیم picker و کامل بودن گیرندگان.
4. آزمون واقعی keyboard/viewport در Safari و Home Screen.
5. آزمون نصب، به‌روزرسانی و بازیابی پس از شکست Service Worker.

## تحقیق مقدماتی و منابع معتبر ثبت‌شده در گام ۱

این منابع برای جهت‌دهی تحقیق و ساخت معیارهای بررسی اولیه استفاده شده‌اند؛ هنوز به معنی تصویب تغییر معماری نیستند.

1. **Telegram — Client-Side Optimization**: توضیح رسمی درباره quick acknowledgment، تطبیق پیام ارسالی با شناسه سرور پس از اختلال، و تجمیع updateهای عقب‌افتاده. الهام قابل بررسی برای وضعیت ارسال پیام، جلوگیری از پیام تکراری و بازیابی پس از قطع اتصال.
   - https://core.telegram.org/api/optimisation
2. **Telegram — MTProto**: توضیح رسمی مفهوم session و ارتباط آن با کلاینت/دستگاه، مستقل از یک اتصال منفرد. برای مطالعه تفکیک session از transport مفید است؛ به معنی پیشنهاد استفاده از MTProto در HAN نیست.
   - https://core.telegram.org/mtproto/
3. **Supabase — User Sessions**: چرخه access token و refresh token، refresh خودکار در supabase-js و توقف/ادامه refresh در پس‌زمینه/foreground را شرح می‌دهد. مبنای بررسی نشست HAN.
   - https://supabase.com/docs/guides/auth/sessions
4. **Supabase — JavaScript Auth Overview**: جزئیات persistSession و storage سفارشی در مرورگر.
   - https://supabase.com/docs/reference/javascript/auth
5. **Apple — Configuring Web Applications**: رفتار web app در حالت standalone و تنظیمات Home Screen در iOS.
   - https://developer.apple.com/library/archive/documentation/AppleApplications/Reference/SafariWebContent/ConfiguringWebApplications/ConfiguringWebApplications.html
6. **Apple — Configuring the Viewport**: توضیح viewport و فضای قابل مشاهده در Safari iOS؛ برای بررسی keyboard/viewport باید همراه آزمون عملی دستگاه استفاده شود.
   - https://developer.apple.com/library/archive/documentation/AppleApplications/Reference/SafariWebContent/UsingtheViewport/UsingtheViewport.html
7. **MDN — Using Service Workers**: چرخه نصب/فعال‌سازی و به‌روزرسانی Service Worker و رفتار نسخه جدید در حضور صفحه‌های باز.
   - https://developer.mozilla.org/en-US/docs/Web/API/Service_Worker_API/Using_Service_Workers

## معیار عبور از گام ۱

گام ۱ فقط وقتی تمام می‌شود که:
- تمام فایل‌های entry point و ماژول‌های اصلی و وابستگی‌هایشان فهرست شوند.
- برای هر قابلیت، مالک کد، state، event listener و نقطه ورود مشخص باشد.
- مسیرهای متعارض/تکراری و مسیرهای legacy در نقشه ثبت شوند.
- مسیرهای انتشار و cache با شواهد فعلی مشخص شوند.
- برای هر ریسک مهم، روش بازتولید و آزمون تعریف شود.
- یافته‌ها با منابع معتبر و سطح اطمینان ثبت شوند.

## تصمیم معماری مصوب ـ 2026-12-11

کاربر گزینه B را تأیید کرد. از این تاریخ، معماری مبنا برای HAN سه هماهنگ‌کننده سبک با JavaScript بومی و بدون افزودن کتابخانه جدید است:
1. **ConversationController**: تنها مرجع نوع و شناسه گفتگوی فعال، با snapshot، transitionهای مشخص، subscribe و generation.
2. **ComposerCoordinator**: تنها مالک submit و Enter فرم مشترک؛ dispatch بر اساس وضعیت ConversationController به API ارسال private یا space.
3. **RecoveryCoordinator**: تنها مالک orchestration رویدادهای online، visibilitychange و pageshow؛ reconcile از منبع حقیقت DB متناسب با نوع گفتگوی فعال.

این تصویب فقط تصمیم طراحی است و مجوز تغییر کد اجرایی محسوب نمی‌شود. پیش از هر تغییر کد/پیکربندی، اجازه صریح جداگانه لازم است.

## نقطه ادامه

قرارداد تفصیلی گام ۳ و ماتریس آزمون‌ها با تأیید کاربر در 2026-12-11 تصویب شد؛ گام ۳ نهایی است. گام ۴ با ممیزی کد فعلی، بررسی مستندات رسمی Supabase/WebKit و طراحی آزمون‌های نشست و ذخیره‌سازی ادامه می‌یابد. هیچ کد اجرایی یا تنظیمات backend بدون اجازه صریح جداگانه تغییر نکند.


## نتایج تکمیلی بررسی معماری و تحقیق گام ۱ ـ 2026-12-11

### نقشه فعلی ماژول‌ها و مالکیت تقریبی

| بخش | فایل/نقطه ورود | مسئولیت مشاهده‌شده | وابستگی مهم / ریسک |
|---|---|---|---|
| پوسته و DOM | `index.html` | ساختار صفحات، فرم مشترک گفتگو، بارگذاری SDK و ماژول‌ها | DOM مشترک میان private/group/channel |
| راه‌اندازی و احراز هویت | `js/core.js` | ساخت Supabase client، نشست، پروفایل، ناوبری، مخاطبان، حضور و وضعیت خصوصی | فایل بزرگ و مالک چندین state سراسری |
| نگهداری نشست | `js/auth-storage.js` | storage سفارشی cookie-first با localStorage به‌عنوان مسیر پشتیبان/همگام | به سیاست کوکی و رفتار WebKit وابسته؛ آزمون مرورگر واقعی لازم |
| داده محلی | `js/local-store.js` | IndexedDB: پیام‌ها، draft، snapshot، outbox، فایل موقت و عکس مخاطب | باید در برابر logout، quota و خرابی DB مقاوم بماند |
| مدل پیام خصوصی | `js/private-chat-model.js` | ترتیب پیام، ادغام بدون تکرار، cursor و صفحه‌بندی | منطق خالص و مناسب آزمون واحد |
| هاب گفتگوی خصوصی | `js/private-chat-hub.js` | اطلاعات مخاطب، محتوای مشترک، عکس اختصاصی و مدیریت گفتگو | به state سراسری core وابسته |
| منوی پیام و ارسال خصوصی | `js/chat-menu-v5.js` | نمایش پیام خصوصی، واکنش، reply/edit/delete، forward، outbox و ارسال خصوصی | listener ارسال خصوصی روی فرم مشترک نصب می‌شود |
| گروه و کانال | `js/spaces.js` | ساخت/عضویت/مدیریت فضا، پیام‌ها، حضور و ارسال گروهی | برای همان فرم و textarea مشترک handler جدا نصب می‌کند |
| viewport گفتگو | `js/chat-viewport-controller.js` | اندازه viewport، تشخیص keyboard و اندازه header/composer | تست فعلی شبیه‌سازی است، نه Safari واقعی |
| تماس قدیمی | `js/calls.js` | مسیر تماس WebRTC خصوصی | مسیر پیش‌فرض موجود |
| تماس LiveKit | `js/livekit-*.js` | مسیر جایگزین LiveKit و اجزای session/controller/UI | بارگذاری مشروط؛ شرط pilot و جلوگیری از هم‌زمانی باید تا انتها ردیابی شود |
| انتشار PWA | `service-worker.js`, `manifest.webmanifest` | cache پوسته، navigation، به‌روزرسانی، push و standalone | نصب cache جدید به موفقیت همه منابع SHELL وابسته است |
| build | `scripts/build.mjs` | minify جداگانه فایل‌های JS/CSS برای `dist/` | اسکریپت‌ها classic/global می‌مانند؛ bundle/module isolation ندارند |

### یافته مهم: مالکیت مشترک composer و ارسال private/group

این مورد اکنون با خواندن مسیر واقعی کد دقیق‌تر شد:

- `js/chat-menu-v5.js` یک listener دائمی `submit` روی `#sendMessageForm` ثبت می‌کند که `sendMessage` خصوصی را اجرا می‌کند.
- `js/spaces.js` در `wire()`، همان فرم را با `onsubmit=send` به ارسال گروه/کانال متصل می‌کند.
- کنترلر مرکزی `FarnazConversationController.openSpace()` نوع گفتگو را به `space` تغییر می‌دهد، اما `currentChatUser` خصوصی را پاک یا بی‌اعتبار نمی‌کند.
- تابع `sendMessage` خصوصی فقط `currentUser` و `currentChatUser` را بررسی می‌کند و پیش از ارسال، نوع فعلی گفتگو را از کنترلر مرکزی نمی‌سنجد.
- بنابراین اگر کاربر ابتدا یک گفتگوی خصوصی را باز کرده و سپس گروه/کانال را باز کند، مسیر submit مشترک می‌تواند هر دو handler را اجرا کند: مسیر خصوصی با مخاطب قبلی و مسیر گروه با فضای فعال. این یک مسیر معیوب قابل استنتاج مستقیم از کد است؛ رخداد واقعی و شرایط دقیق آن باید با آزمون رفتاری تأیید شود.
- هر دو ماژول برای Enter نیز handler مستقل دارند که `requestSubmit()` را فراخوانی می‌کنند؛ این یعنی رویداد Enter نیز دو مالک دارد و می‌تواند submit تکراری ایجاد کند، هرچند guardهای فعلی بخشی از ارسال تکراری را متوقف می‌کنند.
- **نتیجه معماری پیشنهادی برای گام ۳:** فرم و textarea فقط یک مالک داشته باشند؛ submit و Enter یک بار مدیریت شوند و handler بر اساس نوع گفتگو در `FarnazConversationController` به private یا space dispatch کند. هر مسیر ارسال باید علاوه بر شناسه حساب، شناسه و نوع گفتگوی آغازکننده را تا پایان عملیات اعتبارسنجی کند.
- وضعیت: «پیشنهاد تحقیق‌شده»؛ هنوز تصویب/اجرا نشده است.

### Startup و مدیریت خطا

- ترتیب بارگذاری فعلی: Supabase SDK ← core ← viewport controller ← private model ← private hub ← chat menu ← spaces ← calls ← (در صورت فعال بودن pilot) اجزای LiveKit ← سپس `FarnazBoot()`.
- این ترتیب کمک می‌کند listenerهای ماژول‌ها پیش از restore نشست نصب شوند.
- در صورت شکست دریافت یکی از feature scriptها، loader خطا را ثبت می‌کند اما سپس به ماژول بعدی می‌رود و در پایان همچنان `FarnazBoot()` را اجرا می‌کند. در نتیجه ممکن است برنامه با بخشی از قابلیت‌ها غایب، ولی با نشست بازیابی‌شده بالا بیاید. این رفتار باید در گام ۲/۳ تصمیم‌گیری شود: آیا ماژول حیاتی باید startup را متوقف کند و آیا ماژول اختیاری باید degraded mode شفاف داشته باشد؟
- خطای runtime یک feature نیز الزاماً جلوی رویداد load و اجرای boot را نمی‌گیرد؛ گزارش خطا در صفحه ذخیره می‌شود، اما سازوکار فعلی همه وابستگی‌های featureها را به‌صورت قراردادی اعتبارسنجی نمی‌کند.

### نشست و ذخیره‌سازی در iOS

- تنظیمات Supabase در core: `persistSession=true`، `autoRefreshToken=true`، `detectSessionInUrl=true`، `flowType=pkce` و storage سفارشی.
- `auth-storage.js` نشست را ابتدا از کوکی‌های chunk شده می‌خواند، در صورت نبودن از localStorage استفاده می‌کند و در حالت نوشتن هر دو مسیر را به‌روز می‌کند. کوکی‌ها با `SameSite=Lax` و در HTTPS با `Secure` نوشته می‌شوند؛ مقدار کوکی برای جاوااسکریپت قابل خواندن است.
- تست `auth-storage.test.mjs` شبیه‌سازی storage است: round-trip کوکی chunk شده، بازیابی پس از پاک شدن localStorage و مهاجرت localStorage به کوکی را می‌سنجد. این تست، Supabase واقعی یا Safari/PWA واقعی را اجرا نمی‌کند.
- مستندات رسمی WebKit می‌گویند از iOS/iPadOS 17.2 هنگام Add to Home Screen کوکی‌های موجود سایت به web app منتقل می‌شوند، اما localStorage و سایر داده‌های سایت منتقل نمی‌شوند؛ پس از نصب نیز داده‌های مرورگر و web app از هم جدا می‌مانند. این موضوع از انتخاب کوکی برای انتقال وضعیت اولیه پشتیبانی می‌کند، اما پایداری کوکی پس از نصب باید روی دستگاه و نسخه iOS واقعی آزمایش شود.
- Supabase توضیح می‌دهد refresh token یک‌بارمصرف است و supabase-js هنگام مخفی بودن صفحه refresh خودکار را متوقف و پس از visible شدن از سر می‌گیرد. بنابراین آزمون نشست باید شامل suspend/resume، چند بار foreground/background و بازیابی پس از بسته‌شدن کامل باشد.
- ذخیره کوکی با جاوااسکریپت به معنی HttpOnly نیست؛ نباید ادعا شود توکن در برابر XSS غیرقابل دسترسی است. هرگونه تغییر storage باید همراه با threat model و بررسی CSP/XSS انجام شود.

### Service Worker و انتشار

- cache پوسته `farnaz-shell-v321` است و در `index.html`، `chat-viewport.css` نسخه `20261107-viewport1` دارد، درحالی‌که controller JS نسخه `20261211-keyboard-anchor1` است. این mismatch اثبات‌کننده باگ نیست، اما نسخه‌بندی ناهماهنگ مانع تشخیص مطمئن cache skew می‌شود.
- `install` همه فایل‌های SHELL را با `cache.addAll()` در یک زنجیره دریافت می‌کند. طبق مستندات MDN، اگر promise مربوط به `waitUntil()` رد شود، نصب Service Worker شکست می‌خورد و worker جدید کنار گذاشته می‌شود؛ پس یک فایل ناموجود/ناموفق می‌تواند کل به‌روزرسانی را متوقف کند.
- worker پس از نصب `skipWaiting()` و در activate، `clients.claim()` را اجرا می‌کند و cacheهای قدیمی را پاک می‌کند. باید این رفتار با صفحه‌های باز و نسخه‌های قبلی به‌صورت عملی آزموده شود.
- استراتژی navigation، network-first با timeout چهار ثانیه و fallback به cache است؛ assetهای کد stale-while-revalidate هستند.
- `manifest.webmanifest` حالت `standalone` دارد و `index.html` نیز metaهای iOS web app و viewport-fit را تنظیم می‌کند.

### آزمون‌ها و CI

- تست‌های موجود در مخزن: auth storage، viewport controller، service worker، private chat model، private message outbox و پنج تست مربوط به LiveKit؛ در مجموع ۱۰ فایل تست.
- workflow فعلی روی push به `main` و pull request اجرا می‌شود؛ syntax، validation ایستا، تست‌ها، type-check و build را اجرا می‌کند.
- پس از ثبت این سند، اجرای Validate و GitHub Pages در commit `458a4ac1752b03a9a41257481c24705c9069a0cd` با نتیجه success گزارش شده است. این فقط سلامت pipeline و انتشار فایل‌ها را نشان می‌دهد، نه عملکرد واقعی روی iPhone.
- خلأ مهم: آزمون integration برای مالکیت composer/submit خصوصی-گروهی، آزمون end-to-end Supabase session در PWA واقعی و آزمون Safari keyboard وجود ندارد.

### تحقیق فنی تکمیلی و منابع

1. **WebKit — Safari 17.2 features (official)**: کوکی‌ها هنگام Add to Home Screen به web app منتقل می‌شوند؛ localStorage منتقل نمی‌شود و پس از نصب storage جداست.
   - https://webkit.org/blog/14787/webkit-features-in-safari-17-2/
2. **Apple — Safari 17.2 Release Notes**: قابلیت کپی کوکی هنگام ذخیره وب‌سایت در Home Screen را ثبت می‌کند.
   - https://developer.apple.com/documentation/safari-release-notes/safari-17_2-release-notes
3. **WebKit — Storage Policy**: quota، eviction، Storage API و درخواست persistent storage را توضیح می‌دهد؛ persistent storage باید با `persisted()` و `persist()` سنجیده شود و quota تضمین‌شده نیست.
   - https://webkit.org/blog/14403/updates-to-storage-policy/
4. **Supabase — User Sessions**: چرخه access/refresh token، یک‌بارمصرف بودن refresh token و توقف/ادامه auto-refresh در background/foreground.
   - https://supabase.com/docs/guides/auth/sessions
5. **Supabase — JavaScript Auth Overview**: رفتار پیش‌فرض persistSession و قرارداد storage سفارشی.
   - https://supabase.com/docs/reference/javascript/auth
6. **MDN — Using Service Workers**: چرخه install/activate، update و cache versioning.
   - https://developer.mozilla.org/en-US/docs/Web/API/Service_Worker_API/Using_Service_Workers
7. **MDN — ExtendableEvent.waitUntil()**: reject شدن promise نصب باعث شکست نصب worker می‌شود.
   - https://developer.mozilla.org/en-US/docs/Web/API/ExtendableEvent/waitUntil
8. **MDN — Cache.addAll()**: پاسخ ناموفق/غیر 2xx موجب شکست addAll می‌شود.
   - https://developer.mozilla.org/en-US/docs/Web/API/Cache/addAll
9. **Telegram — Client-Side Optimization**: quick acknowledgement و تطبیق شناسه پیام با پیام سرور پس از اختلال؛ الگوی الهام برای جلوگیری از ارسال تکراری و reconciliation، نه لزوماً پیاده‌سازی عین MTProto.
   - https://core.telegram.org/api/optimisation

### وضعیت و نقطه ادامه پس از بررسی تکمیلی

- گام ۱ همچنان «در حال انجام» است؛ نقشه سطح بالای ماژول‌ها و چند مسیر پرریسک شناسایی شده، اما audit کامل CSS، تماس‌ها، startup dependency contracts و جدول نهایی مالکیت تمام eventها هنوز لازم است.
- ریسک با اولویت بسیار بالا: dual submit در composer خصوصی/گروهی به‌علت دو مالک submit و باقی ماندن currentChatUser خصوصی هنگام باز کردن space.
- ریسک با اولویت بالا: startup نیمه‌کاره پس از شکست feature script؛ ناهماهنگی version query رشته‌های CSS/JS/SW؛ فقدان آزمون واقعی Safari/iOS.
- در ادامه گام ۱، جدول کامل «قابلیت ← مالک ← state ← eventها ← تست» و audit CSS/تماس‌ها را تکمیل کن؛ سپس گام ۲ را با نمودار جریان startup و جریان‌های کاربر آغاز کن. هیچ کد اجرایی را بدون تأیید جداگانه کاربر تغییر نده.


### تکمیل بررسی CSS و معماری تماس ـ 2026-12-11

#### CSS و composer / viewport

- صفحه از چند لایه CSS استفاده می‌کند: inline styles در `index.html`، `styles.css`، `spaces.css`، `chat-viewport.css` و `call-ui.css`.
- `styles.css` خودش حدود 105 KB و 1428 خط است؛ `spaces.css` حدود 21 KB و 748 خط؛ `chat-viewport.css` حدود 6.9 KB و 81 خط.
- layout مشترک composer و header در `styles.css` تعریف شده، اما قوانین خاص گروه و پیام‌ها در `spaces.css` و موقعیت ثابت composer/viewport در `chat-viewport.css` نیز اعمال می‌شوند.
- برای `#messageList` و `.space-message` چندین دسته قانون تکراری در `spaces.css` وجود دارد؛ در `styles.css` نیز header و call-button در چند بخش متوالی دوباره override می‌شوند.
- استفاده گسترده از `!important` در layout گفتگو نشان می‌دهد CSS طی اصلاحات مرحله‌ای لایه‌لایه شده است. این به‌خودی‌خود اثبات‌کننده خطای ظاهری نیست، اما تغییر کوچک می‌تواند به selectorهای دیرتر وابسته باشد.
- نتیجه: گام ۵ باید به‌جای افزودن override جدید، ابتدا cascade و ترتیب بارگذاری را به‌صورت جدول selector/property audit کند؛ سپس مالکیت CSS هر جزء را مشخص کند. تست viewport فعلی، controller را در VM با mockهای visualViewport و ResizeObserver اجرا می‌کند، نه در Safari standalone.

#### معماری تماس

- `calls.js` مسیر WebRTC قدیمی را پیاده‌سازی می‌کند و همیشه در فهرست feature scriptها بارگذاری می‌شود.
- مسیر LiveKit فقط با query string `livekitPilot=1` فعال می‌شود؛ در آن حالت index، ماژول‌های LiveKit را نیز بارگذاری می‌کند.
- `calls.js` در `startCall()` و `setUser()` براساس همان flag به LiveKit delegate می‌کند و مسیر قدیمی را teardown/پنهان می‌کند؛ بنابراین در کد، انتخاب مسیر به‌صورت feature flag طراحی شده و قرار نیست دو موتور تماس هم‌زمان مالک یک تماس باشند.
- با این حال باید تست integration بررسی کند که تغییر flag/صفحه، auth event، تماس در حال اجرا و ورود مجدد باعث فعال ماندن دو subscription یا دو UI نشود. تست‌های موجود LiveKit عمدتاً اجزای LiveKit را جداگانه تست می‌کنند؛ رفتار همزیستی با موتور قدیمی و کل اپ هنوز پوشش end-to-end ندارد.

#### وضعیت تست‌ها و مخزن

- شمارش دقیق پوشه `tests/`: ۱۰ فایل تست.
- آخرین workflowهای مخزن پس از ثبت roadmap روی commit `458a4ac`، Validate و Pages build/deployment را با conclusion=success گزارش کردند. commit بعدی مستندات معماری نیز اکنون در `main` ثبت شده است؛ این نتیجه‌ها را نباید به‌عنوان تأیید runtime آیفون تعبیر کرد.
- شاخه‌های Git در پاسخ API فقط `main` را نشان می‌دهند. Branch protection در وضعیت فعلی فعال نیست؛ این موضوع برای تصمیم‌های آینده درباره محافظت از شاخه اصلی قابل بررسی است، اما در این گام تغییری اعمال نمی‌شود.


### جدول نهایی مالکیت قابلیت‌ها، state، رویداد و آزمون ـ خروجی گام ۱

| قابلیت | مالک فعلی/نقطه ورود | state اصلی مشاهده‌شده | رویدادها و مسیرهای ورودی | پوشش آزمون فعلی / خلأ |
|---|---|---|---|---|
| Startup و ترتیب بارگذاری | `index.html` loader، سپس `FarnazBoot` در core | `farnazBootStarted`، پرچم‌های startup error | script load/error/timeout، سپس `FarnazBoot()` | تست اختصاصی ترتیب و failure-mode وجود ندارد |
| احراز هویت و نشست | `core.js` + `auth-storage.js` | `currentUser`، `farnazClient`، session storage | Supabase Auth، `farnaz-auth-user`، visibility/online برای retry | storage mock تست دارد؛ Supabase/PWA واقعی ندارد |
| پروفایل و مخاطبان | `core.js` | profile request counters، contact caches، `currentUser` | فرم‌ها، input/click، auth event | عمدتاً static validation؛ integration test محدود |
| انتخاب گفتگوی خصوصی | `core.js: openChat` | `currentChatUser`، `FarnazConversationController.current` | انتخاب contact، navigate | مدل پیام تست دارد؛ route integration ندارد |
| مدل پیام خصوصی | `private-chat-model.js` | داده ورودی تابعی؛ بدون state پایدار | فراخوانی توابع merge/sort/cursor | `private-chat-model.test.mjs` |
| نمایش/تعامل پیام خصوصی | `chat-menu-v5.js` | `messageSelectionMode`، `selectedMessageIds`، reply/edit state | click/pointerdown/keydown، message actions | تست رفتاری کامل DOM ندارد |
| ارسال خصوصی و outbox | `chat-menu-v5.js` | outbox و fingerprint پیام، sender/receiver | submit فرم، Enter، online/visibility | `private-message-outbox.test.mjs`؛ تست فرم مشترک ندارد |
| گروه و کانال | `spaces.js` | `active`، `spaces`، `sub`، `sendingMessage`، draft map | انتخاب فضا، submit فرم، Enter، realtime | تست end-to-end group send ندارد |
| فوروارد | `chat-menu-v5.js` | `selectedMessageIds`، picker state | long press/context menu → Forward → query گیرندگان → picker | تست کامل مسیر و جامعیت گیرندگان ندارد |
| viewport و keyboard | `chat-viewport-controller.js` | CSS variables، `keyboard-open`، baseline height | focusin/out، resize، orientationchange، pageshow، visualViewport resize/scroll | VM mock test دارد؛ Safari iOS واقعی ندارد |
| ذخیره‌سازی محلی | `local-store.js` | IndexedDB stores، user generation، clear locks | فراخوانی API از core/chat modules | تست مستقل جامع local-store در فهرست فعلی نیست |
| تماس | `calls.js` legacy؛ LiveKit modules در pilot | `activeCall`، `signedInUserId`، inbox channel؛ stateهای LiveKit | click start/accept/reject، `farnaz-auth-user`، Realtime | تست‌های واحد LiveKit دارد؛ integration کامل دو مسیر ندارد |
| Service Worker | `service-worker.js`؛ registration از core | cache version و cache entries | install/activate/fetch/push/notificationclick | `service-worker.test.mjs` |
| CSS/layout | `styles.css`، `spaces.css`، `chat-viewport.css`، `call-ui.css` | CSS cascade و class/attributeهای حالت | body/app/page classها و viewport variables | validation ساختاری دارد؛ visual regression واقعی ندارد |

### روش بازتولید ریسک بحرانی composer (کد-محور؛ هنوز اجرا روی دستگاه نشده)

1. با یک حساب وارد شو.
2. یک گفتگوی خصوصی با مخاطب A باز کن تا `currentChatUser=A` شود.
3. به یک گروه یا کانال برو؛ `spaces.js` مقدار `active` را تنظیم و کنترلر مرکزی نوع گفتگو را `space` می‌کند، ولی `currentChatUser` قبلی را پاک نمی‌کند.
4. در composer گروه متنی بنویس و دکمه ارسال را بزن یا Enter را فشار بده.
5. طبق کد فعلی، listener خصوصی `sendMessage` روی submit اجرا می‌شود و چون هنوز `currentUser` و `currentChatUser=A` موجودند، پیام خصوصی را به مسیر outbox می‌فرستد؛ سپس `onsubmit` گروه `send` پیام را در فضای فعال ثبت می‌کند.
6. نتیجه مورد انتظار برای آزمون کنترل‌شده: یک پیام ناخواسته در گفتگوی خصوصی A و یک پیام در گروه. این نتیجه از مسیر کد استنتاج شده و تا اجرای آزمایش واقعی هنوز «مشاهده‌شده» ثبت نمی‌شود.

### تصمیم‌های پیشنهادی برای مراحل بعد (هنوز تصویب نشده)

- اولویت ۱: composer واحد با یک submit owner و یک Enter handler؛ dispatch براساس نوع گفتگو، همراه با guard نوع/شناسه گفتگو در شروع و پایان عملیات.
- اولویت ۲: قرارداد startup برای ماژول‌های ضروری و اختیاری؛ شکست ماژول ضروری باید مانع boot شود و ماژول اختیاری باید degraded state مشخص داشته باشد.
- اولویت ۳: نسخه‌بندی یکپارچه assetها و آزمون نصب/فعال‌سازی Service Worker در حضور صفحه قدیمی.
- اولویت ۴: ممیزی CSS بر مبنای حذف overrideهای تکراری، نه افزودن selectorهای بیشتر.
- اولویت ۵: آزمون نشست واقعی در iOS standalone و تفکیک خطاهای storage، cookie transfer، refresh و startup.

### نتیجه و تحویل گام ۱

- ممیزی ایستای معماری، entry pointها، ماژول‌های اصلی، stateهای مهم، رویدادهای اصلی، CSSهای اصلی، مسیرهای تماس، build، Service Worker و پوشش تست انجام شد.
- گام ۱ برای **شناخت ساختاری و ایستا** تکمیل شد. آزمون روی دستگاه واقعی و مشاهده runtime در گام ۱۰ انجام خواهد شد و جزو ادعاهای تکمیل گام ۱ نیست.
- هیچ کد اجرایی، تنظیمات Supabase، workflow یا تنظیمات انتشار تغییر نکرده است؛ فقط این سند مستندات به‌روزرسانی شده است.
- **گام بعد: گام ۲ ـ ترسیم جریان اجرای برنامه و جریان‌های کاربر**؛ شامل نمودار startup، restore session، ورود/خروج، private/group/channel، ارسال/forward، تماس، قطع و وصل شبکه و به‌روزرسانی PWA.


# گام ۲ ـ نقشه اجرای برنامه و جریان‌های اصلی

## ۲.۱ جریان Startup و بارگذاری

```mermaid
flowchart TD
 A[index.html parsed] --> B[local-store.js + auth-storage.js]
 B --> C[Set LiveKit pilot flag + startup diagnostics]
 C --> D[Load Supabase SDK]
 D -->|SDK ready| E[Load core.js]
 E --> F[Load feature scripts sequentially]
 F --> G[viewport / private model / private hub]
 G --> H[chat-menu / spaces / calls]
 H --> I{LiveKit pilot enabled?}
 I -->|Yes| J[Load LiveKit modules]
 I -->|No| K[Skip LiveKit modules]
 J --> L[FarnazBoot]
 K --> L
 L --> M[Request persistent storage]
 M --> N[restoreSavedSession]
 N --> O{getSession result}
 O -->|No session| P[Guest / signup screen]
 O -->|Recovery callback| Q[Password recovery UI]
 O -->|Valid session| R[Set currentUser]
 R --> S[Dispatch farnaz-auth-user]
 S --> T[Load profile independently]
 R --> U[Subscribe private inbox]
 U --> V[Refresh inbox + contacts]
 V --> W[Connected app]
```

**نکته‌های اجرایی ثبت‌شده:**
- `local-store.js` و `auth-storage.js` پیش از loader و core به‌صورت مستقیم در HTML بارگذاری می‌شوند.
- Supabase SDK باید قبل از core آماده شود؛ core سپس به‌ترتیب feature modules را دریافت می‌کند.
- `FarnazBoot` فقط پس از پایان زنجیره feature scripts فراخوانی می‌شود؛ هدف این است که event listenerهای spaces/calls پیش از dispatch رویداد احراز هویت نصب شده باشند.
- restore نشست از `getSession()` با timeout هجده ثانیه و retry محدود برای خطاهای گذرا استفاده می‌کند.
- در restore و ورود دستی، `currentUser` قبل از بارگذاری profile/inbox تنظیم می‌شود؛ پروفایل به‌صورت غیرمسدودکننده و inbox/realtime در مسیر جداگانه بارگذاری می‌شوند.
- در signup بدون session (نیازمند تأیید ایمیل)، برنامه در صفحه احراز هویت می‌ماند و pending signup/resend را مدیریت می‌کند.
- Google OAuth با redirect به origin فعلی انجام می‌شود؛ پس از برگشت، `detectSessionInUrl=true` و restore از `getSession()` مسیر بازیابی را تکمیل می‌کنند.

## ۲.۲ جریان ورود و خروج

```mermaid
flowchart TD
 A[User submits auth form] --> B{Mode}
 B -->|Signup| C[Supabase signUp]
 C --> D{Session returned?}
 D -->|No| E[Email confirmation + pending signup]
 D -->|Yes| F[Set currentUser]
 B -->|Login| G[signInWithPassword]
 G --> F
 B -->|Google| H[signInWithOAuth redirect]
 H --> I[Return to app]
 I --> J[restore getSession]
 J --> F
 F --> K[closeAuth + navigate chats]
 K --> L[showUser]
 K --> M[subscribeToMessages]
 M --> N[refresh inbox + contacts]
 O[Logout] --> P[signOut local with 5s bound]
 P --> Q{Normal cleanup?}
 Q -->|No| R[Clear persisted auth key]
 Q -->|Yes| S[showGuest]
 R --> S
 S --> T[Dispatch farnaz-auth-user null]
 T --> U[Spaces + calls teardown]
```

**یافتهٔ معماری:** جست‌وجوی کد برنامه، ثبت listener مستقیم `supabase.auth.onAuthStateChange()` را در core نشان نداد. وضعیت کاربر عمدتاً با مسیرهای دستی sign-in، restore و logout و رویداد داخلی `farnaz-auth-user` نگهداری می‌شود. مستندات Supabase، `onAuthStateChange` را راه رسمی دریافت رویدادهای `INITIAL_SESSION`، `SIGNED_IN`، `SIGNED_OUT`، `TOKEN_REFRESHED` و `PASSWORD_RECOVERY` معرفی می‌کنند. این مورد در گام ۴ باید از نظر sign-out خارجی/ابطال نشست/بازیابی پس‌زمینه ارزیابی شود؛ فعلاً به‌عنوان نقص قطعی اعلام نمی‌شود.

## ۲.۳ جریان گفتگوی خصوصی

1. انتخاب مخاطب در inbox/contact list، `openChat(contact)` را اجرا می‌کند.
2. `currentChatUser` و کنترلر مرکزی با `type=private` تنظیم می‌شوند.
3. draft قبلی از IndexedDB بازیابی و پیام‌ها از cache و سپس سرور بارگذاری می‌شوند.
4. کانال realtime سراسری کاربر (`farnaz-inbox-{userId}`) رویدادهای messages، receipts، reactions و pins را دریافت می‌کند.
5. پیام جدید مربوط به گفتگوی باز، در صورت نبودن شناسه تکراری به DOM افزوده می‌شود؛ inbox نیز refresh می‌شود.
6. هنگام ارسال، پیام ابتدا در outbox محلی ثبت می‌شود و سپس با بررسی session/block و upload/insert به سرور فرستاده می‌شود.
7. در SUBSCRIBED، صف outbox flush می‌شود؛ در قطع ارتباط، reconnect با backoff و reconciliation انجام می‌شود.

## ۲.۴ جریان گروه/کانال

1. انتخاب فضا، `spaces.js:open(id)` را اجرا می‌کند.
2. اطلاعات فضا از سرور خوانده می‌شود و در صورت خطا، snapshot محلی بررسی می‌شود.
3. membership و مجوز ارسال تعیین می‌شود.
4. `FarnazConversationController.openSpace()` نوع گفتگو را `space` ثبت می‌کند؛ `active` در spaces.js فضای فعلی را نگه می‌دارد.
5. پیام‌های اخیر از `space_messages` (یا cache) خوانده می‌شوند.
6. کانال مختص فضا برای postgres_changes و typing broadcast ساخته و subscribe می‌شود.
7. ارسال از همان `#sendMessageForm` مشترک انجام می‌شود؛ این فرم هنوز listener خصوصی و handler گروهی مجزا دارد.
8. بازگشت از فضا channel را حذف، ضبط صوت را متوقف و composer را به draft خصوصی قبلی برمی‌گرداند.

## ۲.۵ جریان reconnect و بازیابی داده

```mermaid
flowchart TD
 A[Network online / app visible] --> B[core recoverConnection]
 B --> C[subscribeToMessages]
 C --> D[Refresh open private chat if condition matches]
 D --> E[Refresh inbox]
 E --> F[Refresh saved contacts]
 F --> G[Clear connection banner]
 C -->|Failure| H[Exponential backoff]
 H --> B
```

- کانال خصوصی callback وضعیت `SUBSCRIBED`، `CHANNEL_ERROR`، `TIMED_OUT` و `CLOSED` دارد؛ در اتصال موفق outbox flush می‌شود و در خطا reconnect زمان‌بندی می‌شود.
- `spaces.js` برای کانال فعال گروه/کانال، `.subscribe()` را بدون status callback فراخوانی می‌کند؛ پس وضعیت subscribe و خطاها در این ماژول به‌صورت صریح گزارش نمی‌شوند.
- مسیر `recoverConnection()` در core، refresh گفتگوی خصوصی را با شرط `currentChatUser && body.chat-mode` انجام می‌دهد؛ شرط، نوع گفتگو را از `FarnazConversationController` نمی‌پرسد.
- هنگام باز بودن group/channel، `navigate("chatPage")` کلاس `chat-mode` را فعال می‌کند و باز کردن space کلاس `spaces-chat-mode` را نیز فعال می‌کند؛ همچنین currentChatUser خصوصی قبلی باقی می‌ماند.
- بنابراین در بازگشت از background یا online شدن در حالی که یک space باز است، مسیر بازیابی می‌تواند `loadPrivateMessages()` را برای مخاطب خصوصی قبلی روی همان `#messageList` اجرا کند؛ در همان زمان، گروه همچنان active است. این یک مسیر معیوب قابل استنتاج از کد است و باید در آزمون ترکیبی reconnect/group بررسی شود.
- افزون بر آن، مسیر بازیابی فعلی به‌صورت صریح `loadMessages(activeSpaceId)` را برای فضای باز فراخوانی نمی‌کند. اگر رویدادهای realtime هنگام قطع اتصال از دست بروند، تازگی پیام‌های group/channel پس از reconnect باید با query سرور reconcile شود.
- پیشنهاد تحقیق‌شده: یک recovery dispatcher بر مبنای نوع گفتگو؛ private → `loadPrivateMessages`، space → `loadMessages(active.id)`، none → فقط inbox/contacts. هر دو مسیر باید cursor/dedup و حفظ scroll را رعایت کنند.

## ۲.۶ جریان فوروارد

1. نگه‌داشتن پیام، `showMessageActions` را باز می‌کند.
2. انتخاب Forward فعلاً یک شناسه را در `selectedMessageIds` قرار می‌دهد، `messageSelectionMode` را فعال و selection toolbar را به‌روزرسانی می‌کند.
3. `forwardSelectedMessages()` پیام‌ها را می‌خواند، گیرندگان را از ترکیب ۱۰۰۰ رکورد پیام اخیر و جدول contacts می‌سازد و profileها را دریافت می‌کند.
4. `showForwardRecipientPicker()` یک overlay انتخاب مخاطب با search نمایش می‌دهد.
5. پس از انتخاب مخاطب، پیوست‌ها دانلود و دوباره در مسیر مقصد upload و پیام‌ها درج می‌شوند.
6. منبع گیرندگان محدودیت دارد: مخاطب غیرذخیره‌شده‌ای که در ۱۰۰۰ رکورد اخیر حضور ندارد ممکن است در picker ظاهر نشود. برای اثبات کامل بودن فهرست، باید منبع canonical فهرست گفتگوها/مخاطبان و pagination بررسی شود.
7. مسیر فعلی پیش از picker حالت انتخاب پیام و toolbar را فعال می‌کند؛ این با خواسته UX کاربر برای باز شدن مستقیم picker هم‌راستا نیست. اصلاح آن به گام ۶ موکول می‌شود.

## ۲.۷ جریان تماس

- ورود کاربر، رویداد داخلی `farnaz-auth-user` را به `calls.js` می‌فرستد.
- حالت پیش‌فرض: WebRTC legacy؛ inbox channel برای call_sessions ساخته و تماس‌های ringing اخیر هنگام اتصال مجدد بررسی می‌شوند.
- حالت آزمایشی: query `livekitPilot=1` باعث بارگذاری ماژول‌های LiveKit و delegation در `startCall/setUser` می‌شود؛ مسیر legacy teardown/hide می‌شود.
- تماس خروجی: بررسی مخاطب مسدود، پاک‌سازی call session قدیمی، فراخوانی RPC امن `start_farnaz_call`، ایجاد PeerConnection و signaling.
- تماس ورودی: رویداد realtime، دریافت پروفایل تماس‌گیرنده، نمایش UI و ringtone؛ پس از پذیرش media آماده می‌شود.
- پایان تماس: signaling با timeout محدود و سپس teardown محلی trackها و peer connection.
- مسیر LiveKit و legacy باید در آزمون integration و lifecycle (logout/account switch/foreground) بررسی شوند.

## ۲.۸ به‌روزرسانی PWA

1. Service Worker پس از load و در زمان idle ثبت می‌شود.
2. registration.update در شروع و هنگام visibility/focus/online و دوره‌ای هر ۵ دقیقه فراخوانی می‌شود.
3. updatefound و controllerchange، پرچم reload را تنظیم می‌کنند.
4. reload تنها وقتی انجام می‌شود که صفحه visible باشد و `farnazHasUnsavedInteraction()` false برگرداند.
5. Service Worker در install cache را پر و skipWaiting می‌کند؛ activate cacheهای قدیمی را حذف و clients.claim می‌کند.

## ۲.۹ تحقیق و تصمیم‌های طراحی برای گام ۲

### منابع رسمی و الگوهای مرجع
1. **Supabase — onAuthStateChange**: رویدادهای چرخه احراز هویت و روش رسمی subscription.
   - https://supabase.com/docs/reference/javascript/auth-onauthstatechange
2. **Supabase — getSession**: خواندن نشست از storage متصل به client و رفتار refresh.
   - https://supabase.com/docs/reference/javascript/auth-getsession
3. **Supabase — Realtime subscribe**: status callback و گزارش خطا در join کانال.
   - https://supabase.com/docs/reference/javascript/subscribe
4. **Supabase — Realtime troubleshooting**: بررسی SUBSCRIBED، CHANNEL_ERROR، TIMED_OUT و CLOSED؛ نیاز به مدیریت reconnect و status.
   - https://supabase.com/kb/troubleshooting/realtime-messages-not-arriving
5. **Supabase — Realtime Postgres Changes**: روش subscribe به تغییرات DB و توصیه‌های انتشار/امنیت.
   - https://supabase.com/docs/guides/realtime/postgres-changes
6. **Telegram — Working with Updates**: ترتیب updateها، dedup، gap detection و بازیابی با getDifference پس از offline/reconnect.
   - https://core.telegram.org/api/updates
7. **MDN — Page Visibility API**: visibilitychange برای تشخیص hidden/visible؛ این رویداد مکمل reconnect است، نه جایگزین reconciliation.
   - https://developer.mozilla.org/en-US/docs/Web/API/Page_Visibility_API
8. **MDN — pageshow**: رویداد pageshow می‌تواند پس از restore شدن صفحه freeze شده روی موبایل یا BFCache اجرا شود.
   - https://developer.mozilla.org/en-US/docs/Web/API/Window/pageshow_event

### الگوی پیشنهادی برای HAN با الهام از Telegram

- Supabase Realtime را به‌عنوان کانال سریع notification نگه داریم، اما منبع حقیقت پیام‌ها Postgres باقی بماند.
- پس از SUBSCRIBED مجدد یا بازگشت از background، وضعیت گفتگوی فعال از دیتابیس reconcile شود؛ صرفاً فرض نکنیم همه رویدادهای هنگام قطع اتصال replay شده‌اند.
- پیام‌ها بر اساس UUID یکتا deduplicate شوند؛ sort و cursor پایدار با `created_at + id` به‌کار رود.
- برای private/group/channel یک recovery dispatcher مشترک داشته باشیم تا هیچ نوع گفتگو از مسیر اشتباه refresh نشود.
- از پیاده‌سازی مستقیم MTProto یا تقلید پروتکل تلگرام پرهیز شود؛ فقط اصول sequence/reconciliation/idempotency متناسب با Supabase اقتباس شوند.

### وضعیت گام ۲

- نقشه startup، auth، private، group/channel، reconnect، forward، calls و PWA update ثبت شد.
- ریسک جدید با اولویت بسیار بالا: reconnect در حالت space ممکن است به‌دلیل شرط `currentChatUser && chat-mode`، پیام‌های خصوصی مخاطب قبلی را در messageList گروه بارگذاری کند.
- ریسک جدید با اولویت بالا: فضای باز پس از reconnect به‌صورت صریح reconcile نمی‌شود و status callback کانال space ثبت نشده است.
- ریسک متوسط/بالا: listener رسمی `onAuthStateChange` در کد اپ مشاهده نشد؛ باید در گام ۴ تصمیم‌گیری شود.
- گام ۲ هنوز در حال انجام است؛ برای تکمیل باید sequence کامل back/navigation، restore روی pageshow، و همه callbackهای group/call هنگام account switch با بررسی جزئی‌تر تأیید شوند. هیچ کد اجرایی تغییر نکرده است.


### تکمیل نهایی گام ۲ ـ مسیر بازگشت، رویدادهای lifecycle و مالکیت reconnect

- خروج از چت از `backFromChat()` انجام می‌شود. اگر کنترلر نوع `space` داشته باشد، `FarnazConversationController.back()`، closer ثبت‌شده در spaces را اجرا می‌کند و سپس مقصد بازگشت را به `navigate()` می‌دهد.
- `navigate()` رویداد داخلی `farnaz:navigate` را dispatch می‌کند. `spaces.js` در صورت خروج از `chatPage` و وجود فضای فعال، controller.back() را اجرا می‌کند؛ closer گروه channel را حذف، ضبط صوت را متوقف و UI مشترک composer را بازنشانی می‌کند.
- رویداد `farnaz-auth-user` از `showUser()` و `showGuest()` منتشر می‌شود. در logout، `showGuest()` currentUser و currentChatUser را null می‌کند؛ `spaces.js` controller را reset، channel را حذف و state/draftهای کاربر را پاک می‌کند؛ `calls.js` نیز user/channel تماس را تغییر می‌دهد.
- `chat-menu-v5.js` روی `online` و `visibilitychange`، `recoverConnection()` را اجرا می‌کند. `core.js` نیز روی online، `scheduleReconnect()` را زمان‌بندی می‌کند. guardهای `recoveryInProgress` و `messageSubscriptionSetupPromise` از بخش زیادی از اجرای هم‌زمان جلوگیری می‌کنند، اما دو نقطه ورود برای orchestration اتصال وجود دارد؛ مالک واحد reconnect باید در گام ۳ مشخص شود.
- `chat-viewport-controller.js` رویداد `pageshow` را برای sync هندسه viewport دریافت می‌کند؛ اما در core/chat recovery، listener صریح pageshow مشاهده نشد. بازیابی واقعی در resume باید با visibilitychange/online و pageshow روی iOS آزمایش شود.
- `spaces.js` در حال حاضر برای channel فضای باز status callback در `.subscribe()` ندارد و listener اختصاصی online/visibility برای reconcile پیام‌های فضای فعال هم ندارد.
- `calls.js` به رویداد داخلی auth گوش می‌دهد؛ در حالت LiveKit، مسیر legacy channel و UI را teardown/hide و `FarnazLiveKitCallUI.setUser()` را فراخوانی می‌کند. در حالت legacy، channel قبلی حذف و channel جدید user-specific ساخته می‌شود.
- مسیر فعلی فوروارد در کد یک modal/overlay انتخاب مخاطب است، نه فرم ورود شماره تلفن؛ با این حال قبل از نمایش picker حالت selection و toolbar فعال می‌شود. رفتار نهایی روی دستگاه باید با خواسته کاربر مقایسه شود.
- loader برای core، وجود قرارداد `FarnazBoot` را بررسی می‌کند؛ برای feature scriptهای بعدی قرارداد readiness مشابهی ندارد و در خطای بارگذاری یک feature، ادامه زنجیره ممکن است. این موضوع در گام ۳ به قرارداد module readiness منتقل می‌شود.

### معیار عبور از گام ۲

- جریان Startup، auth/restore/logout، private, group/channel، forward، calls، reconnect و PWA update به همراه ورودی‌ها و stateهای مهم مستند شد.
- مسیرهای بازگشت و رویدادهای auth/navigation/lifecycle بررسی شدند.
- دو ریسک اصلی reconnect ثبت شدند: اجرای refresh خصوصی در حالت space و نبود reconcile صریح فضای فعال.
- وضعیت گام ۲: **تکمیل‌شده از نظر نقشه و ممیزی ایستا**؛ صحت runtime همچنان به آزمون‌های گام ۱۰ وابسته است.
- گام بعد: **گام ۳ ـ مالکیت قابلیت‌ها و وضعیت مشترک**؛ هدف طراحی قرارداد واحد برای conversation state، composer، event ownership، reconnect، module readiness و lifecycle است. قبل از هر تغییر اجرایی، طرح به کاربر ارائه و تأیید گرفته شود.


# گام ۳ ـ مالکیت قابلیت‌ها و وضعیت مشترک

## ۳.۱ مسئله‌ای که باید حل شود

در HAN چند ماژول classic script و IIFE روی یک DOM و چند state سراسری کار می‌کنند. جداسازی فایل‌ها هنوز به معنی مالکیت مستقل نیست:

- کنترلر `FarnazConversationController` در core یک state محدود با `type/id/returnTo` نگه می‌دارد.
- core متغیر `currentChatUser` را به‌عنوان مخاطب خصوصی نگه می‌دارد و این نام در core، chat-menu، calls و private-chat-hub در مجموع بیش از ۱۰۰ ارجاع دارد.
- `spaces.js` یک state جداگانه `active` برای فضای باز دارد.
- composer در DOM مشترک است؛ `chat-menu-v5.js` با `addEventListener("submit", sendMessage)` مسیر خصوصی را نصب می‌کند و `spaces.js` در `wire()`، `form.onsubmit=send` مسیر گروه را تنظیم می‌کند.
- هر دو ماژول برای Enter روی `#messageText` handler دارند و هر دو `requestSubmit()` فراخوانی می‌کنند.
- reconnect نیز دو نقطه ورود دارد: core `scheduleReconnect()` و chat-menu `recoverConnection()` را از listenerهای online/visibility اجرا می‌کند.

**نکته فنی مهم از MDN:** handler ثبت‌شده با `addEventListener` مستقل از propertyهایی مثل `onsubmit` است. تنظیم `form.onsubmit=null`، listener خصوصی ثبت‌شده با `addEventListener` را حذف نمی‌کند. بنابراین راه‌حل پایدار، تغییر مقدار onsubmit در زمان باز و بسته شدن گروه نیست؛ باید یک مالک واقعی برای submit وجود داشته باشد.

## ۳.۲ گزینه‌های معماری بررسی‌شده

| گزینه | توضیح | مزیت | ضعف/هزینه | ارزیابی |
|---|---|---|---|---|
| A ـ وصله حداقلی | اضافه کردن guard نوع گفتگو به sendMessage و recoverConnection؛ خاموش کردن مسیرهای اشتباه | سریع و کم‌تغییر | دو مالک submit و دو orchestration reconnect باقی می‌ماند؛ باگ مشابه می‌تواند برگردد | فقط mitigation موقت |
| B ـ کنترلرهای واحد سبک با JavaScript بومی | توسعه ConversationController موجود، یک ComposerCoordinator و یک RecoveryCoordinator؛ API صریح بین ماژول‌ها | بدون dependency جدید، تغییر تدریجی، تست‌پذیر و مناسب ساختار فعلی | نیازمند بازآرایی دقیق و قرارداد بین ماژول‌ها | **پیشنهاد اصلی** |
| C ـ Redux Toolkit یا XState | انتقال state و transitionها به کتابخانه اختصاصی | الگوهای بالغ برای single source of truth، guard و state machine؛ ابزار تست/visualization | dependency، تغییر معماری بیشتر و سربار مهاجرت در اپ فعلی classic script | فعلاً توجیه کافی ندارد؛ فقط در صورت پیچیده‌تر شدن stateها دوباره ارزیابی شود |

## ۳.۳ طرح پیشنهادی: یک منبع حقیقت، سه هماهنگ‌کننده

### الف) ConversationController ـ مالک یگانه نوع و شناسه گفتگوی فعال

کنترلر موجود حفظ و تدریجی توسعه داده شود؛ کتابخانه جدید لازم نیست.

ساختار مفهومی state:

```js
{ type: "none", id: null, generation: 0, returnTo: "chatsPage" }
{ type: "private", id: "<user-id>", generation: 1, returnTo: "chatsPage" }
{ type: "space", id: "<space-id>", spaceType: "group|channel", generation: 2, returnTo: "chatsPage" }
```

قرارداد مورد نیاز:
- فقط کنترلر اجازه تغییر نوع/شناسه گفتگوی فعال را دارد.
- `get()` یک snapshot خواندنی برگرداند؛ مصرف‌کننده‌ها state داخلی را مستقیم تغییر ندهند.
- `openPrivate`، `openSpace`، `back` و `reset` transitionهای مشخص باشند.
- `subscribe(listener)` برای اطلاع‌رسانی به ماژول‌های UI، composer و reconnect اضافه شود.
- هر transition مقدار `generation` را افزایش دهد تا پاسخ async متعلق به گفتگوی قبلی پس از تغییر گفتگو نتواند UI یا پیام گفتگوی جدید را دستکاری کند.
- `currentChatUser` در مهاجرت اول می‌تواند برای اطلاعات profile/cache باقی بماند، اما دیگر منبع تصمیم‌گیری برای نوع گفتگو یا dispatch ارسال/reconnect نباشد؛ شناسه آن باید با `controller.get().id` تطبیق داده شود.
- `spaces.active` می‌تواند داده کامل فضای بارگذاری‌شده را نگه دارد، اما فقط وقتی معتبر است که controller.type برابر space و controller.id برابر active.id باشد.

### ب) ComposerCoordinator ـ مالک یگانه ارسال و Enter

- فقط یک listener برای `submit` فرم `#sendMessageForm` نصب شود.
- فقط یک listener برای Enter/Shift+Enter روی `#messageText` نصب شود.
- submit handler نوع گفتگو را از ConversationController بخواند:
  - private → فراخوانی API ارسال خصوصی
  - space → فراخوانی API ارسال گروه/کانال
  - none/نامعتبر → عدم ارسال و نمایش پیام مناسب
- `chat-menu-v5.js` و `spaces.js` توابع ارسال را به‌عنوان API ماژول ارائه کنند، اما مستقیماً listener submit یا Enter روی composer مشترک نصب نکنند.
- قبل از شروع ارسال، snapshot شامل userId، conversation type، conversation id و generation ثبت شود؛ پس از هر await حساس و قبل از درج/تغییر UI، اعتبار همان snapshot بررسی شود.
- قفل ارسال در سطح composer مانع submit هم‌زمان شود، ولی idempotency پیام و outbox نیز مستقل باقی بمانند.

### ج) RecoveryCoordinator ـ مالک یگانه online/visibility/pageshow

- ثبت listenerهای lifecycle در یک نقطه انجام شود؛ ماژول‌های feature فقط APIهای `reconcile` و `ensureSubscribed` را ارائه کنند.
- بر اساس state فعلی:
  - private → بازیابی کانال inbox و `loadPrivateMessages` همان peer
  - space → اطمینان از کانال همان space و اجرای `loadMessages(activeSpaceId)`
  - none → فقط inbox/contacts و سرویس‌های account
- بعد از reconnect، query سرور منبع حقیقت باشد و پیام‌ها با ID deduplicate شوند؛ realtime صرفاً مسیر سریع event است.
- دو listener جداگانه core/chat-menu برای reconnect حذف و backoff فقط یک مالک داشته باشد.
- `pageshow`، `visibilitychange` و `online` می‌توانند ورودی‌های مختلف یک coordinator باشند، نه سه مسیر مستقل.

## ۳.۴ قرارداد module readiness و وابستگی‌ها

- loader باید ماژول‌های ضروری و اختیاری را تفکیک کند.
- هر ماژول ضروری پس از اجرا باید API readiness مشخص و قابل بررسی ارائه کند؛ نمونه مفهومی: `window.FarnazModules.privateChat.ready === true`.
- شکست بارگذاری/آماده‌سازی ماژول ضروری باید boot را متوقف کند و خطای قابل فهم بدهد؛ اجرای نیمه‌کاره با قابلیت‌های ناقص مجاز نباشد.
- ماژول اختیاری مثل pilot تماس LiveKit باید degraded mode تعریف‌شده داشته باشد؛ در صورت شکست، یا fallback کنترل‌شده به موتور legacy یا پیام واضح عدم دسترسی، نه نیمه‌فعال ماندن دو مسیر.
- این قرارداد باید به‌تدریج اضافه شود؛ همه ماژول‌ها را یکباره بازنویسی نکنیم.

## ۳.۵ مدیریت چرخه عمر listenerها و async work

- listenerهای دائمی اپ فقط یک بار در startup ثبت شوند.
- listenerهای وابسته به یک گفتگو/overlay با `AbortController` و گزینه `{signal}` گروه‌بندی و هنگام خروج/تغییر گفتگو آزاد شوند.
- برای عملیات async، generation/request token همچنان لازم است؛ abort کردن listener به‌تنهایی پاسخ queryهای Supabase را باطل نمی‌کند.
- کانال Realtime باید با `removeChannel`/API خودش teardown شود؛ `AbortController` جایگزین lifecycle کانال Supabase نیست.
- از `stopPropagation` یا `stopImmediatePropagation` برای پنهان کردن چند مالک استفاده نشود؛ این کار علت معماری را حل نمی‌کند.

## ۳.۶ معیارهای آزمون پیش از پیاده‌سازی

1. Transition: none → private A → space G → private B → none؛ هر snapshot باید type/id/generation درست داشته باشد.
2. ارسال در private A فقط API خصوصی را یک بار اجرا کند.
3. پس از private A → group G، submit و Enter فقط API گروه را اجرا کنند؛ هیچ outbox خصوصی برای A ساخته نشود.
4. پس از group G → private B، submit فقط به B ارسال شود و هیچ ارسال گروهی باقی نماند.
5. reconnect در private فقط private را reconcile کند؛ reconnect در group فقط group را؛ هیچ پاسخ خصوصی در messageList گروه ظاهر نشود.
6. اگر حین await ارسال، کاربر به گفتگوی دیگری رفت، پاسخ قدیمی نباید composer یا messageList جدید را تغییر دهد.
7. logout/account switch باید controller، channelها، draftهای متعلق به حساب قبلی و عملیات async همان حساب را ایمن reset کند.
8. شکست یک ماژول ضروری مانع FarnazBoot شود؛ شکست ماژول اختیاری مطابق fallback مستند رفتار کند.
9. یک submit و یک Enter نباید دو مسیر ارسال را اجرا کنند؛ تست باید تعداد invocationها را بشمارد، نه صرفاً وجود رشته‌ها را در فایل.

## ۳.۷ تحقیق و منابع معتبر گام ۳

1. **MDN — addEventListener**: listenerهای addEventListener مستقل‌اند و با `signal` می‌توان آن‌ها را در یک چرخه عمر حذف کرد.
   - https://developer.mozilla.org/en-US/docs/Web/API/EventTarget/addEventListener
2. **MDN — DOM Events**: تفاوت handler property مثل `onsubmit` با listenerهای addEventListener و ترتیب dispatch را توضیح می‌دهد.
   - https://developer.mozilla.org/en-US/docs/Web/API/Document_Object_Model/Events
3. **MDN — AbortSignal**: الگوی cancellation و پاک‌سازی listenerها/کار async.
   - https://developer.mozilla.org/en-US/docs/Web/API/AbortSignal
4. **Redux — Single Source of Truth**: هر داده مشترک باید یک محل authoritative داشته باشد؛ selectorها مصرف‌کننده state را از تکرار منطق حفظ می‌کنند. اینجا فقط اصل معماری اقتباس می‌شود، نه الزام به نصب Redux.
   - https://redux.js.org/tutorials/fundamentals/part-2-concepts-data-flow
5. **Stately/XState — Transitions and Guards**: transition قطعی با event و guard همگام/خالص؛ برای جلوگیری از stateهای نامعتبر و تعریف مسیرهای مجاز.
   - https://stately.ai/docs/xstate/v5/transitions
   - https://stately.assurant.com/docs/xstate/v5/guards
6. **Stately/XState — Graph paths**: مدل state machine می‌تواند مسیرهای آزمون را برای پوشش transitionها تولید کند؛ در HAN فعلاً می‌توان همین روش را دستی/با تست ساده پیاده کرد.
   - https://prod.stately.ai/docs/xstate/v5/graph

## ۳.۸ پیشنهاد نهایی و وضعیت تصمیم

- پیشنهاد اصلی: **گزینه B، توسعه تدریجی کنترلرهای سبک بومی؛ بدون Redux/XState و بدون بازنویسی کلی.**
- دلیل: ریشه مشکلات فعلی چندگانگی مالکیت است، نه کمبود یک کتابخانه state management. گزینه B مستقیماً مالکیت state، submit، Enter، reconnect و module readiness را حل می‌کند و هزینه/ریسک کمتری دارد.
- ترتیب اجرای پیشنهادی بعد از تصویب:
  1. تست‌های regression برای dual submit و reconnect/group نوشته شوند.
  2. ConversationController authoritative شود و generation/subscribe اضافه شود.
  3. ComposerCoordinator با یک submit/Enter handler معرفی شود.
  4. RecoveryCoordinator یکپارچه شود.
  5. readiness قرارداد ماژول‌ها اضافه شود.
  6. بعد از هر بخش، CI و تست رفتاری اجرا شود.
- وضعیت تصمیم: **تصویب‌شده توسط کاربر در 2026-12-11**؛ گزینه B مبنای طراحی HAN است: سه هماهنگ‌کننده سبک با JavaScript بومی، بدون Redux/XState و بدون dependency جدید.
- تصمیم مصوب شامل توسعه تدریجی ConversationController به‌عنوان منبع یگانه نوع/شناسه گفتگو، ComposerCoordinator به‌عنوان مالک واحد submit و Enter، و RecoveryCoordinator به‌عنوان مالک واحد online/visibility/pageshow و reconciliation است.
- قرارداد module readiness، generation token، cleanup چرخه عمر listenerها و آزمون‌های regression بخش‌های الزامی طراحی هستند.
- تصویب معماری به‌معنی اجازه تغییر کد اجرایی نیست. **هیچ کد اجرایی، تنظیمات انتشار یا Supabase در این مرحله تغییر نکرده است.** پیش از هر پیاده‌سازی همچنان اجازه صریح جداگانه لازم است.
- وضعیت گام ۳: **تصمیم معماری تصویب‌شده؛ طراحی تفصیلی و طرح آزمون باید پیش از ارائه پیشنهاد پیاده‌سازی تکمیل شود.**


---

# تکمیل طراحی تفصیلی گام ۳ ـ 2026-12-11

## ۳.۹ ممیزی دوباره کد فعلی روی main

این بخش بر اساس فایل‌های فعلی شاخه main تهیه شده است؛ هنوز هیچ تغییری در کد ایجاد نشده است.

| فایل | وضعیت مشاهده‌شده | نتیجه طراحی |
|---|---|---|
| `js/core.js` | `FarnazConversationController` فعلی فقط `type/id/returnTo` را نگه می‌دارد؛ `generation`، `subscribe` و اعتبارسنجی snapshot ندارد. `recoverConnection()` نوع گفتگوی فعال را از controller نمی‌خواند و شرط private را با `currentChatUser` و کلاس DOM تشخیص می‌دهد. | controller باید مرجع authoritative شود؛ recovery نباید از متغیر قدیمی یا CSS class نوع گفتگو را حدس بزند. |
| `js/chat-menu-v5.js` | روی فرم مشترک listener دائمی `submit` برای `sendMessage` دارد؛ Enter را نیز جداگانه به `requestSubmit()` وصل می‌کند. listenerهای `online` و `visibilitychange` مستقیماً `recoverConnection()` را اجرا می‌کنند. | این ماژول باید API ارسال خصوصی و outbox را ارائه کند، نه مالک submit/Enter یا lifecycle سراسری باشد. |
| `js/spaces.js` | state مستقل `active/sub` دارد؛ روی فرم مشترک `onsubmit=send` تنظیم می‌کند و برای Enter listener جدا دارد. کانال فضای فعال با `.subscribe()` بدون status callback ساخته می‌شود. | API ارسال و `ensureSubscribed/reconcile` فضای فعال باید قابل فراخوانی از هماهنگ‌کننده‌ها باشد؛ callback وضعیت کانال الزامی است. |
| `index.html` | loader اسکریپت‌های feature را به ترتیب بارگذاری می‌کند و سپس `FarnazBoot` را بررسی/اجرا می‌کند؛ قرارداد readiness یکسان برای همه قابلیت‌ها دیده نمی‌شود. | پس از بارگذاری اسکریپت‌ها، readiness قابلیت‌های ضروری باید صریح بررسی شود؛ اختیاری‌ها نباید بی‌دلیل کل برنامه را متوقف کنند. |
| `package.json` و `tests/*.test.mjs` | آزمون‌ها با Node test runner اجرا می‌شوند؛ تست‌های مدل خالص و تست‌های مبتنی بر `vm`/mock وجود دارند. | برای controller و coordinatorها از Node built-in test و harnessهای فعلی استفاده شود؛ dependency تست جدید لازم نیست. |

**سطح اطمینان:** مالکیت چندگانه submit/Enter و دو نقطه ورود recovery در کد قابل مشاهده و قطعی است. اثر دقیق آن بر رفتار واقعی Safari/iOS هنوز باید در آزمون دستگاه سنجیده شود.

## ۳.۱۰ قرارداد نهایی پیشنهادی ConversationController

### شکل state

```js
{
  type: "none" | "private" | "space",
  id: null | string,
  spaceType: null | "group" | "channel",
  accountId: null | string,
  returnTo: "chatsPage" | "contactsPage",
  generation: number
}
```

قواعد:
- در حالت `none`، مقدار `id` و `spaceType` باید `null` باشند.
- در حالت `private`، `id` شناسه مخاطب و `spaceType=null` است.
- در حالت `space`، `id` شناسه فضا و `spaceType` فقط `group` یا `channel` است.
- `accountId` حسابی را مشخص می‌کند که این گفتگو به آن تعلق دارد؛ تعویض حساب باید state قبلی را بی‌اعتبار کند.
- `generation` در هر transition، حتی بازکردن دوباره همان گفتگو، افزایش یابد؛ پس از logout نیز صفر نشود تا snapshot قدیمی تصادفاً معتبر نشود.
- `get()` باید snapshot تازه و غیرقابل‌تغییر از state بدهد؛ تغییر شیء برگشتی نباید state داخلی را تغییر دهد.

### API مورد نیاز

- `get()`: snapshot خواندنی.
- `openPrivate(peerId, returnTo)`: ورود به گفتگوی خصوصی.
- `openSpace(spaceType, spaceId, returnTo)`: ورود به گروه/کانال.
- `back()`: بستن گفتگوی فعال، اجرای cleanup مربوط به space در صورت نیاز و برگرداندن مقصد ناوبری.
- `reset(reason)`: خروج، تعویض حساب یا پاک‌سازی کامل state.
- `subscribe(listener)`: اطلاع‌رسانی transition؛ مقدار برگشتی تابع unsubscribe باشد.
- `isCurrent(snapshot)`: اعتبارسنجی generation، accountId، type و id.

برای مهاجرت تدریجی، نام و امضای فعلی `openSpace(type,id,returnTo)` و `get()` حفظ می‌شود؛ توسعه API نباید همه فراخواننده‌ها را یکباره بشکند. `currentChatUser` و `spaces.active` در دوره سازگاری می‌توانند برای داده profile و جزئیات فضا باقی بمانند، اما مرجع dispatch ارسال و recovery نخواهند بود.

## ۳.۱۱ قرارداد ComposerCoordinator و ارسال پیام

### مالکیت رویداد
- تنها `ComposerCoordinator` یک listener برای `submit` فرم `#sendMessageForm` نصب می‌کند.
- تنها همین هماهنگ‌کننده یک listener برای `keydown` روی `#messageText` نصب می‌کند.
- کلیک دکمه ارسال و submit بومی فرم از همان مسیر عبور می‌کنند.
- Enter بدون Shift، در صورت نبودن IME composition، `requestSubmit()` می‌کند؛ Shift+Enter newline را حفظ می‌کند.
- هنگام `event.isComposing` یا کلید IME با `keyCode===229`، Enter نباید پیام را ارسال کند. این guard برای تایپ فارسی/صفحه‌کلیدهای ترکیبی مهم است.
- ماژول‌های private و spaces دیگر listener مستقل submit/Enter روی composer مشترک نصب نمی‌کنند.

### API ارسال ماژول‌ها
- private sender یک API صریح مانند `FarnazPrivateMessageSender.send(snapshot)` ارائه می‌کند.
- space sender یک API صریح مانند `FarnazSpaceMessageSender.send(snapshot)` ارائه می‌کند.
- هر sender پیش از شروع، نوع گفتگو، شناسه، accountId و generation را اعتبارسنجی می‌کند.
- داده فرم/فایل مورد ارسال در لحظه submit ثبت می‌شود تا تغییر گفتگو در حین upload، payload را عوض نکند.
- جلوگیری از submit تکراری در سطح coordinator انجام می‌شود؛ قفل باید حداقل به حساب و مقصد گفتگو scope شود تا ارسال یک گفتگوی قبلی، بی‌دلیل ارسال در گفتگوی جدید را مسدود نکند.
- idempotency و private outbox همچنان در لایه ارسال باقی می‌مانند؛ قفل UI جایگزین آن‌ها نیست.

### قاعده حیاتی عملیات async
اگر کاربر هنگام upload یا insert به گفتگوی دیگری رفت:
- عملیات معتبر ارسال قبلی نباید صرفاً به‌خاطر تغییر صفحه لغو یا از پایگاه داده حذف شود.
- نتیجه موفق باید وضعیت outbox/cache همان پیام را درست تکمیل کند.
- اما نتیجه async قدیمی حق ندارد composer، متن draft، selection یا messageList گفتگوی جدید را تغییر دهد.
- پیش از هر اثر UI، `isCurrent(snapshot)` و شناسه حساب دوباره بررسی شود.
- پاک‌کردن متن composer فقط وقتی مجاز است که متن فعلی همان payload ارسال‌شده باشد و snapshot هنوز متعلق به گفتگوی باز باشد.

## ۳.۱۲ قرارداد RecoveryCoordinator

### ورودی‌های lifecycle
یک هماهنگ‌کننده واحد مالک recovery خواهد بود:
- `window.online`: شروع recovery پس از بازگشت شبکه.
- `document.visibilitychange`: فقط هنگام visible شدن؛ با coalescing/throttle.
- `window.pageshow`: برای بازگشت از page cache یا resume موبایل.
- `offline`: فقط ثبت وضعیت و نمایش حالت آفلاین؛ retry در زمان قطع شبکه اجرا نشود.

چک‌های به‌روزرسانی Service Worker و UI update باقی می‌مانند؛ این‌ها recovery پیام/Realtime نیستند و نباید بی‌دلیل در همان مسئولیت ادغام شوند.

### dispatch بر اساس snapshot
| وضعیت controller | عملیات مجاز |
|---|---|
| `private` | اطمینان از inbox subscription حساب؛ reconcile تاریخچه همان peer؛ refresh محدود inbox/contacts در صورت نیاز |
| `space` | اطمینان از subscription همان space؛ reconcile پیام‌های همان space؛ جلوگیری از اجرای `loadPrivateMessages` |
| `none` | refresh inbox/contacts و subscription حساب؛ بدون تغییر messageList یک گفتگوی بسته |

### وضعیت Supabase Realtime
- callback وضعیت `subscribe(status, err)` برای inbox و space الزامی است؛ `SUBSCRIBED`، `CHANNEL_ERROR`، `TIMED_OUT` و `CLOSED` باید قابل تشخیص باشند و خطای کامل برای عیب‌یابی ثبت شود، بدون token یا داده محرمانه.
- `SUBSCRIBED` پس از reconnect، محرک reconcile دیتابیس است؛ Realtime فقط مسیر سریع اعلان باقی می‌ماند.
- در خطا، کانال دوم روی کانال موجود ساخته نشود. ابتدا state کانال فعلی بررسی شود؛ تنها یک مالک اجازه retry/backoff یا ساخت مجدد کانال را داشته باشد.
- برای حذف کانال space از API رسمی Supabase یعنی `removeChannel` استفاده شود؛ `AbortController` فقط listenerهای DOM را cleanup می‌کند و جایگزین teardown کانال نیست.
- query دیتابیس منبع حقیقت باقی می‌ماند؛ پیام‌ها با شناسه یکتا deduplicate شوند و cursor مرتب‌سازی پایدار `created_at + id` باشد.
- flush کردن private outbox پس از اتصال باید یک بار و از orchestration مرکزی انجام شود، نه از listenerهای مستقل feature.

## ۳.۱۳ قرارداد readiness ماژول‌ها

- هر قابلیت پس از آماده‌شدن API واقعی خود، وضعیت `ready` را در registry مشترک اعلام کند؛ اعلام زودهنگام پیش از تعریف توابع/اتصال‌های لازم ممنوع است.
- قابلیت‌های ضروری برای تجربه پیام‌رسانی (core، conversation، private messaging، spaces و composer/recovery) باید پیش از boot کامل بررسی شوند.
- قابلیت اختیاری مانند pilot تماس LiveKit باید وضعیت unavailable/degraded روشن داشته باشد و شکست آن نباید کل پیام‌رسان را از کار بیندازد.
- برای تماس، fallback فقط وقتی مجاز است که مسیر دیگر کاملاً teardown شده باشد؛ دو موتور تماس نباید هم‌زمان مالک یک session باشند.
- readiness باید امکان انتظار برای `readyPromise` را نیز داشته باشد اگر initialization واقعاً async است؛ در غیر این صورت یک boolean ساده کافی است.
- loader در صورت نبودن قابلیت ضروری، boot را متوقف و خطای قابل فهم نشان می‌دهد؛ در قابلیت اختیاری، UI همان قابلیت را غیرفعال/در دسترس نبودن اعلام می‌کند.

## ۳.۱۴ آزمون‌های regression و معیار پذیرش

آزمون‌ها با Node test runner و mockهای فعلی، بدون dependency جدید نوشته شوند.

1. **Transitionها:** `none → private A → space G → private B → none`؛ شناسه، accountId و generation در هر مرحله درست باشد.
2. **اعتبار snapshot:** snapshot مربوط به private A بعد از رفتن به space G یا logout نامعتبر شود.
3. **ارسال private:** submit و Enter فقط private sender را دقیقاً یک بار اجرا کند.
4. **ارسال space:** پس از private A → space G، فقط space sender اجرا شود و هیچ outbox خصوصی برای A ساخته نشود.
5. **بازگشت به private:** پس از space G → private B، فقط sender مخاطب B اجرا شود.
6. **IME فارسی:** Enter در حال composition ارسال نکند؛ Shift+Enter خط جدید بسازد.
7. **ارسال هم‌زمان:** double tap/submit تکراری برای همان مقصد یک ارسال ایجاد کند؛ تغییر مقصد در حین ارسال باعث پاک‌شدن draft جدید نشود.
8. **نتیجه دیررس:** ارسال قبلی پس از تغییر گفتگو می‌تواند عملیات persistence خود را تمام کند، اما UI گفتگوی جدید را تغییر ندهد.
9. **Recovery خصوصی:** reconnect در private A فقط تاریخچه A را reconcile کند.
10. **Recovery گروه:** reconnect در space G فقط پیام‌های G را reconcile کند و هیچ query/نمایش private A رخ ندهد.
11. **Recovery هم‌زمان:** online + pageshow + visibilitychange هم‌زمان، یک recovery مؤثر بسازند نه چند channel یا چند query تکراری.
12. **Realtime status:** SUBSCRIBED پس از قطع اتصال یک reconcile انجام دهد؛ خطاها status و علت را ثبت کنند و channel duplicate نسازند.
13. **Logout/account switch:** همه snapshotهای حساب قبلی، عملیات UI قدیمی و channelهای وابسته بی‌اعتبار شوند.
14. **Readiness:** شکست required module مانع boot؛ شکست optional module فقط قابلیت مربوط را degraded کند.
15. **یکپارچگی ارسال:** تعداد فراخوانی sender برای هر submit/Enter دقیقاً یک باشد.

**گیت‌های پذیرش قبل از ادعای تکمیل:**
- `npm test`، `npm run validate` و `npm run build` موفق باشند.
- تغییرات هر بخش محدود و قابل بازبینی باشند؛ هیچ secret/token در test/log نباشد.
- CI روی commit دقیق بررسی شود.
- رفتار واقعی Safari و PWA نصب‌شده روی iPhone جداگانه آزموده شود؛ تست Node یا CI جای آن را نمی‌گیرد.

## ۳.۱۵ ترتیب مهاجرت اجرایی پیشنهادی

این ترتیب برای مرحله اجرای آینده است و فعلاً مجوز اجرای کد محسوب نمی‌شود:
1. تست‌های خالص ConversationController و تست‌های regression ارسال/recovery اضافه شوند.
2. controller با generation، account binding، subscribe و isCurrent توسعه یابد؛ فراخواننده‌های قدیمی از طریق API سازگار مهاجرت کنند.
3. sender adapterهای private و space ارائه شوند؛ سپس مالکیت submit/Enter به ComposerCoordinator منتقل و listenerهای قبلی حذف شوند.
4. RecoveryCoordinator معرفی شود؛ ابتدا APIهای reconcile/ensureSubscribed ماژول‌ها آماده و سپس listenerهای پراکنده حذف شوند.
5. readiness registry و boot gate اضافه شود.
6. بعد از هر بخش، تست و CI اجرا و diff بازبینی شود؛ در پایان، آزمون iPhone انجام شود.

## ۳.۱۶ منابع رسمی تحقیق تکمیلی گام ۳

1. **MDN — DOM events / AbortSignal**: استفاده از یک AbortSignal برای پاک‌سازی چند listener مرتبط و تفاوت handlerهای event با listenerهای ثبت‌شده.
   - https://developer.mozilla.org/en-US/docs/Web/API/Document_Object_Model/Events
2. **Supabase — JavaScript subscribe**: callback اشتراک status و err را دریافت می‌کند؛ خطای کامل برای یافتن cause مهم است.
   - https://supabase.com/docs/reference/javascript/subscribe
3. **Supabase — Realtime troubleshooting**: وضعیت‌های CHANNEL_ERROR، TIMED_OUT و CLOSED و ضرورت بررسی status و خطای کانال.
   - https://supabase.com/kb/troubleshooting/realtime-messages-not-arriving
4. **Supabase — removeChannel**: روش رسمی unsubscribe/remove/teardown یک کانال.
   - https://supabase.com/docs/reference/javascript/removechannel
5. **Node.js — Test runner**: چارچوب built-in برای تست‌های `node:test`، بدون نیاز به framework اضافی.
   - https://nodejs.org/api/test.html

## وضعیت گام ۳ پس از طراحی تفصیلی

- معماری B: تصویب‌شده توسط کاربر.
- قرارداد state، sender API، recovery lifecycle، readiness و test matrix: **تصویب‌شده توسط کاربر در 2026-12-11**.
- گام ۳: **تکمیل‌شده از نظر طراحی و معیارهای آزمون**؛ پیاده‌سازی انجام نشده و همچنان نیازمند اجازه صریح جداگانه است.
- گام بعد: گام ۴ ـ احراز هویت و ذخیره‌سازی؛ ممیزی و تحقیق آن آغاز شده است.


---

# گام ۴ ـ ممیزی احراز هویت و ذخیره‌سازی ـ 2026-12-11

## ۴.۱ دامنه و وضعیت

- وضعیت: **در حال انجام ـ ممیزی ایستا و تحقیق منابع رسمی**.
- دامنه: چرخه ورود/ثبت‌نام/OAuth، بازیابی نشست پس از restart، refresh token، ذخیره‌سازی محلی، پاک‌سازی داده در logout، امنیت origin و رفتار Safari/Home Screen Web App.
- محدودیت اجرا: فقط کد و تنظیمات خوانده شده‌اند. هیچ کد اجرایی، داده، policy، تنظیم Supabase یا مسیر انتشار تغییر نکرده است.
- پروژه Supabase با شناسه `iemykhluluoymsbqpjsn` هنگام بررسی در وضعیت `ACTIVE_HEALTHY` بود.

## ۴.۲ وضعیت واقعی کد روی main

### پیکربندی Supabase Auth

در `js/core.js`، client با یک storage key ثابت و این گزینه‌ها ساخته می‌شود:

- `storageKey: "sb-iemykhluluoymsbqpjsn-auth-token"`
- `storage: window.FarnazAuthStorage || window.localStorage`
- `persistSession: true`
- `autoRefreshToken: true`
- `detectSessionInUrl: true`
- `flowType: "pkce"`

یک client سراسری ساخته و reuse می‌شود. بازیابی نشست در startup با `auth.getSession()` و timeout هجده‌ثانیه‌ای انجام می‌شود. برای جلوگیری از refresh هم‌زمان، `sessionRestorePromise` وجود دارد و کد صریحاً از retry موازی در حین refresh-token request پرهیز می‌کند. پس از یافتن session، `session.user` در `currentUser` قرار می‌گیرد و سپس profile، inbox و contacts بارگذاری می‌شوند.

در `core.js` هیچ subscription به `auth.onAuthStateChange()` و هیچ handler برای eventهای `INITIAL_SESSION`، `SIGNED_IN`، `SIGNED_OUT` یا `TOKEN_REFRESHED` مشاهده نشد. این یک خلأ قابل بررسی در همگام نگه‌داشتن state رابط با چرخه عمر SDK است؛ به‌تنهایی اثبات نمی‌کند که علت خروج ناخواسته کاربر همین مورد باشد.

### ذخیره‌سازی نشست سفارشی

فایل `js/auth-storage.js` یک storage سفارشی cookie-first دارد:

- نشست به قطعات ۲۸۰۰ نویسه‌ای تقسیم می‌شود؛ حداکثر ۱۶ قطعه.
- cookieها با `Path=/`، `SameSite=Lax`، `Max-Age=31536000` و در HTTPS با `Secure` نوشته می‌شوند.
- پس از نوشتن، مقدار از cookie دوباره خوانده و تطبیق داده می‌شود.
- در صورت موفقیت cookie، مقدار در localStorage نیز mirror می‌شود.
- اگر cookie قابل نوشتن نباشد، localStorage مسیر جایگزین است.
- اگر cookie موجود باشد، در `getItem` بر localStorage اولویت دارد و مقدار آن به localStorage همگام می‌شود.
- مهاجرت از localStorage قدیمی به cookie نیز وجود دارد.
- diagnostics فقط وضعیت وجود/ساختار، تعداد قطعه‌ها، منبع انتخاب‌شده و زمان انقضا را گزارش می‌کند؛ خود token را چاپ نمی‌کند.

نکته امنیتی: چون این storage از JavaScript و `document.cookie` استفاده می‌کند، این cookieها HttpOnly نیستند و کد JavaScript همان origin می‌تواند به آن‌ها دسترسی داشته باشد. مستندات Supabase می‌گویند HttpOnly برای برنامه‌ای که منطق اصلی آن در مرورگر اجرا می‌شود راه‌حل مستقیم نیست؛ برای آن به معماری server-only/BFF نیاز است. بنابراین افزودن ظاهری `HttpOnly` به این پیاده‌سازی ممکن نیست و نباید بدون تغییر معماری پیشنهاد شود.

### رفتار PWA در iOS

فایل manifest مقدار `display: standalone` دارد. مستندات WebKit و Apple تصریح می‌کنند:

- Home Screen Web App در iOS، cookie و storage جدا از Safari دارد.
- در iOS/iPadOS 17.2 به بعد، هنگام ساخت web app از طریق Add to Home Screen، cookieهای فعلی مرورگر به web app کپی می‌شوند.
- localStorage و سایر انواع storage در زمان نصب کپی نمی‌شوند.
- پس از نصب، دو محیط داده‌هایشان را به‌صورت زنده با یکدیگر share نمی‌کنند.

نتیجه عملی برای HAN: اگر کاربر پس از نصب برنامه در Safari وارد حساب شود، نباید انتظار داشت نشست به‌صورت خودکار به نسخه Home Screen منتقل شود. اگر ورود در خود Home Screen Web App انجام شود، storage همان محیط باید نشست را برای اجرای بعدی حفظ کند. این تفاوت محیطی یک فرضیه مهم برای بررسی مشکل ورود مجدد است، اما هنوز علت مشکل مشاهده‌شده روی دستگاه کاربر اثبات نشده است.

### داده‌های محلی و IndexedDB

فایل `js/local-store.js` پایگاه `farnaz-local-v1` با نسخه ۴ را مدیریت می‌کند و storeهای زیر را دارد:

- پیام‌های خصوصی و پیام‌های گروه/کانال
- draftها
- فایل‌های موقت
- snapshotهای پروفایل/داده
- private message outbox
- عکس مخاطب

کلیدهای داده‌ها عمدتاً با `userId::resourceId` ساخته می‌شوند. عملیات خواندن/نوشتن generation حساب را ثبت می‌کنند و `clearUser(userId)` با افزایش generation، عملیات قدیمی را بی‌اعتبار و رکوردهای همان حساب را از همه storeها پاک می‌کند. پیام خصوصی تا ۵۰ و پیام فضا تا ۲۰۰ رکورد نگه‌داری می‌شود؛ فایل موقت TTL دارد و عکس مخاطب به JPEG/PNG/WebP و حداکثر ۲ مگابایت محدود شده است.

در `showGuest()` پاک‌سازی cache حساب قبلی به‌صورت async و best-effort آغاز می‌شود. در نتیجه logout عمداً داده‌های محلی همان حساب، از جمله draftها، outbox و cache پیام را هم پاک می‌کند. باید مشخص شود این سیاست برای outbox ارسال‌نشده و draftهای ارزشمند مطلوب است یا خیر؛ پاک‌سازی امنیتی و حفظ پیام‌های در صف باید با سیاست روشن تفکیک شوند.

در `showUser()` درخواست `navigator.storage.persist()` فقط یک‌بار در عمر همان page context انجام می‌شود. مقدار true/false ذخیره یا به کاربر گزارش نمی‌شود و وضعیت قبلی `persisted()` نیز بررسی نمی‌شود. رد شدن درخواست به معنی شکست قطعی ذخیره‌سازی نیست، اما داده‌های IndexedDB در حالت best-effort ممکن است تحت فشار فضای دستگاه حذف شوند. باید خطاهای `QuotaExceededError`، خرابی DB و رد شدن persistence به‌صورت قابل تشخیص مدیریت شوند.

### آزمون‌های فعلی

`tests/auth-storage.test.mjs` چهار تست دارد:
1. ذخیره cookie چندبخشی و بازیابی پس از پاک‌شدن localStorage.
2. مهاجرت localStorage موجود به cookie.
3. حذف cookieها و localStorage هنگام sign-out.
4. درخواست persistent storage با mock.

این تست‌ها مفیدند، اما شبیه‌سازی‌اند؛ محدودیت واقعی cookie، جدایی Safari از Home Screen، PKCE redirect واقعی، refresh token rotation و بازشدن دوباره PWA را آزمایش نمی‌کنند. در پوشه tests فعلی، فایل مستقل `local-store.test.mjs` مشاهده نشد.

## ۴.۳ یافته‌های امنیتی و معماری مهم

### یافته A ـ جدایی storage بین Safari و برنامه نصب‌شده

**اطمینان: بالا؛ مبتنی بر مستندات رسمی WebKit و Apple.**

کپی cookie فقط هنگام ایجاد Home Screen Web App انجام می‌شود؛ بعد از آن دو محیط جدا هستند. بنابراین مسیر تشخیص باید محیط دقیق ورود و اجرای مجدد را ثبت کند: Safari tab یا Home Screen standalone. از کاربر نباید خواسته شود cookie یا token را دستی کپی کند.

### یافته B ـ اشتراک origin در GitHub Pages

**اطمینان: بالا؛ نتیجه مستقیم مدل origin مرورگر و URL فعلی انتشار.**

آدرس فعلی HAN از الگوی `https://kalaghkocholo.github.io/HAN/` استفاده می‌کند. path بخشی از origin نیست؛ بنابراین همه project pageهای روی `kalaghkocholo.github.io` از نظر origin مرورگر یک origin محسوب می‌شوند. `localStorage` و IndexedDB بین مسیرهای همان origin جدا نیستند و cookie فعلی نیز با `Path=/` در تمام مسیرهای همان host قابل مشاهده است.

در صورت وجود هر صفحه/پروژه دیگر روی همین host، کد JavaScript آن صفحه می‌تواند به داده‌های origin-wide و cookieهای HAN دسترسی داشته باشد. این خطر به معنای مشاهده‌شدن token توسط شخص ثالث در حال حاضر نیست، اما مرز امنیتی مناسبی برای برنامه‌ای با نشست کاربر ایجاد نمی‌کند. راه‌حل قوی‌تر، انتقال HAN به origin مستقل (مثلاً دامنه یا زیردامنه اختصاصی) است. محدودکردن Path کوکی به `/HAN/` فقط دسترسی cookie را محدود می‌کند و مشکل اشتراک localStorage/IndexedDB را حل نمی‌کند.

این موضوع باید پیش از تثبیت نهایی معماری auth بررسی و با اولویت بالا به کاربر ارائه شود؛ تغییر دامنه یا انتشار بدون اجازه انجام نمی‌شود.

### یافته C ـ refresh token و eventهای چرخه عمر

**اطمینان: بالا درباره رفتار Supabase؛ متوسط درباره اثر آن در HAN.**

Supabase refresh token را چرخشی می‌کند؛ هر refresh token عموماً یک‌بار قابل استفاده است و reuse interval پیش‌فرض ۱۰ ثانیه برای برخی raceها در نظر گرفته شده است. auto refresh در مرورگر هنگام hidden شدن متوقف و پس از visible شدن از سر گرفته می‌شود. کد HAN از timeout طولانی و single-flight برای restore استفاده می‌کند که جهت درستی دارد.

بااین‌حال نبود listener برای `onAuthStateChange` در core باید بررسی شود تا پس از `TOKEN_REFRESHED`، `SIGNED_OUT`، ورود OAuth و recovery، state برنامه و cleanup حساب با وضعیت SDK هم‌راستا بماند. هر listener آینده باید synchronous و بدون await کردن عملیات طولانی در callback باشد؛ side effectها باید خارج از callback و با جلوگیری از re-entry مدیریت شوند.

### یافته D ـ اندازه و دامنه cookie نشست

**اطمینان: بالا درباره پیاده‌سازی؛ نیازمند اندازه‌گیری runtime درباره اثر.**

storage فعلی کل session object را در cookieهای script-readable ذخیره می‌کند و تا ۱۶ قطعه می‌پذیرد. چون cookie با `Path=/` تنظیم شده، برای درخواست‌های همان host ارسال می‌شود؛ این می‌تواند سربار header ایجاد کند و دامنه افشای cookie را از مسیر HAN فراتر ببرد. اندازه واقعی session و رفتار Safari باید اندازه‌گیری شود؛ هنوز شاهدی از overflow یا رد شدن cookie در دستگاه کاربر نداریم.

### یافته E ـ هشدارهای امنیتی Supabase

در بررسی read-only ابزار Security Advisor پروژه، موارد زیر گزارش شد:
- محافظت در برابر رمزهای افشاشده/لو رفته غیرفعال است.
- ۱۷ تابع `SECURITY DEFINER` در schema عمومی برای role احراز‌شده قابل اجرا گزارش شده‌اند.
- یک جدول در schema خصوصی با RLS فعال و بدون policy گزارش شده است.

این موارد به‌تنهایی اثبات آسیب‌پذیری نیستند؛ برخی RPCها ممکن است عمداً با `SECURITY DEFINER` طراحی شده باشند و جدول بدون policy نیز ممکن است فقط از مسیر تابع کنترل‌شده قابل دسترسی باشد. بااین‌حال باید owner، `search_path`، grantهای EXECUTE، اعتبارسنجی caller و کنترل دسترسی داخل هر تابع بررسی شود. هیچ تنظیمی در Supabase تغییر نکرده است.

بررسی تکمیلی read-only در catalog دیتابیس، این تصویر را دقیق‌تر کرد:
- در schema عمومی ۲۲ تابع `SECURITY DEFINER` وجود دارد؛ ۱۷ مورد برای `authenticated` قابل اجرا هستند و ۵ مورد به نقش‌های داخلی/سرویس یا trigger محدود شده‌اند.
- برای هیچ‌یک از این توابع، نقش `anon` مجوز EXECUTE ندارد.
- مالک هر ۲۲ تابع `postgres` است؛ تنظیم `search_path` در توابع بررسی‌شده خالی و در event trigger محدود به `pg_catalog` است.
- چند تابع نمونه مانند جست‌وجوی کاربر، وضعیت حضور، انتخاب مخاطب، تغییر نقش گروه و شروع تماس، کنترل `auth.uid()` و/یا `private.farnaz_has_active_auth_session()` را در بدنه دارند.
- بنابراین هشدار Advisor به معنی دسترسی عمومی ناشناس یا اثبات exploit نیست؛ بااین‌حال برای هر ۱۷ RPC قابل اجرای authenticated باید کنترل ورودی، authorization مورد انتظار، داده خروجی و محدودیت rate بررسی شود. بررسی نمونه‌ای هنوز جای audit کامل تمام ۱۷ بدنه را نمی‌گیرد.
- جدول `private.farnaz_user_search_limits` بدون policy با این الگو سازگار به نظر می‌رسد که فقط از مسیر تابع `SECURITY DEFINER` کنترل‌شده استفاده شود؛ باید دسترسی مستقیم نقش‌ها و تمام callerها تأیید شود.

این queryها فقط catalog و metadata را خوانده‌اند؛ هیچ تابع، grant، policy یا داده‌ای تغییر نکرده است.

## ۴.۴ گزینه‌های معماری برای بررسی

| گزینه | مزیت | محدودیت/ریسک | وضعیت |
|---|---|---|---|
| A ـ حفظ cookie-first فعلی و اصلاح جزئیات | سازگار با کپی cookie هنگام نصب iOS 17.2+؛ بدون تغییر بزرگ | cookie قابل دسترسی برای JS، cookie header حجیم، اشتراک origin فعلی | قابل بررسی؛ هنوز تصویب نشده |
| B ـ localStorage به‌عنوان storage اصلی در PWA | الگوی ساده و رایج supabase-js؛ بدون ارسال cookie نشست در درخواست‌های host | login موجود در Safari هنگام نصب به PWA منتقل نمی‌شود مگر cookie اولیه موجود باشد؛ origin فعلی همچنان مشترک است | قابل بررسی؛ هنوز تصویب نشده |
| C ـ origin مستقل برای HAN + storage مناسب PWA | جداسازی localStorage/IndexedDB/cookie از پروژه‌های دیگر؛ مرز امنیتی بهتر | نیازمند دامنه و تنظیم انتشار/redirect/OAuth و مهاجرت کنترل‌شده | **قوی‌ترین گزینه امنیتی؛ نیازمند بررسی امکان‌پذیری و تأیید کاربر** |
| D ـ BFF/server-only با cookie امن HttpOnly | امکان نگهداری credential در سمت سرور و کاهش دسترسی مستقیم JS | تغییر بزرگ از برنامه استاتیک GitHub Pages؛ نیاز به backend/session proxy و هزینه نگهداری | فعلاً برای معماری فعلی بیش از حد سنگین |

در این مرحله گزینه نهایی انتخاب نشده است. اصل پیشنهادی این است که ابتدا origin و رفتار واقعی PWA روشن شود؛ سپس درباره حفظ یا ساده‌سازی custom cookie storage تصمیم بگیریم. صرفاً برای رفع یک مشکل ورود، کل معماری auth بازنویسی نشود.

## ۴.۵ طرح آزمون و معیار پذیرش گام ۴

### آزمون نشست و ورود
1. ورود در Home Screen Web App، بستن کامل برنامه و اجرای مجدد؛ نشست باید بازیابی شود.
2. ورود در Safari پیش از نصب و سپس Add to Home Screen؛ رفتار کپی cookie روی iOS 17.2+ و نسخه‌های جدید ثبت شود.
3. ورود در Safari پس از نصب PWA؛ عدم انتقال خودکار session به‌عنوان رفتار مورد انتظار بررسی شود.
4. بازشدن PWA با شبکه قطع، سپس وصل‌شدن شبکه؛ UI نباید به‌اشتباه logout کند.
5. نشست با access token منقضی؛ refresh خودکار فقط یک‌بار و بدون race انجام شود.
6. قطع شبکه درست هنگام refresh و اجرای مجدد؛ stale refresh token باعث logout غیرضروری یا race نشود.
7. OAuth/PKCE: بازگشت از redirect، code verifier و نشست پس از restart بررسی شود.
8. logout محلی، logout از نشست‌های دیگر و حذف حساب؛ اثر هر کدام روی نشست فعلی و سایر دستگاه‌ها تفکیک شود.
9. تغییر حساب سریع بعد از logout؛ داده و پاسخ async حساب قبلی نباید به حساب جدید نشت کند.
10. دریافت eventهای INITIAL_SESSION، SIGNED_IN، TOKEN_REFRESHED، SIGNED_OUT و PASSWORD_RECOVERY و هم‌راستایی UI.

### آزمون ذخیره‌سازی محلی
1. بازکردن DB موجود نسخه ۴ و حفظ داده در مهاجرت نسخه بعدی.
2. persistence از قبل granted، درخواست جدید granted و درخواست denied.
3. quota exceeded، IndexedDB unavailable، blocked upgrade، versionchange و transaction abort.
4. قطع ناگهانی برنامه هنگام نوشتن draft/outbox و بازیابی سازگار.
5. logout در حضور outbox ارسال‌نشده؛ سیاست حفظ/پاک‌سازی صریح و قابل آزمون باشد.
6. پاک‌سازی حساب و ورود فوری دوباره؛ هیچ داده قدیمی پس از cleanup برنگردد.
7. کنترل اندازه، نوع و انقضای فایل‌های موقت و عکس مخاطب.
8. تأیید اینکه هیچ token، password یا session JSON در console، startup report یا test output ثبت نمی‌شود.

### گیت‌های پذیرش
- تست‌های واحد storage و auth با Node test runner توسعه یابند.
- تست‌های واقعی Safari و Home Screen روی iPhone جدا از CI انجام شوند.
- diagnostics فقط metadata غیرمحرمانه ثبت کند.
- وضعیت `persisted()`، `persist()` و `estimate()` قابل مشاهده باشد؛ شکست persistence به معنی از دست رفتن فوری داده تلقی نشود.
- سیاست logout درباره draft/outbox/cache پیش از پیاده‌سازی تصویب شود.
- هر تغییر کد یا Supabase فقط پس از اجازه صریح جداگانه انجام شود.

## ۴.۶ منابع رسمی تحقیق گام ۴

1. **Supabase — User Sessions**: چرخه access/refresh token، rotation، reuse detection، توقف/ادامه auto refresh در پس‌زمینه و تنظیمات lifetime.
   - https://supabase.com/docs/guides/auth/sessions
2. **Supabase — onAuthStateChange**: eventهای INITIAL_SESSION، SIGNED_IN، SIGNED_OUT، TOKEN_REFRESHED و PASSWORD_RECOVERY.
   - https://supabase.com/docs/reference/javascript/auth-onauthstatechange
3. **Supabase — getSession**: خواندن session از storage و تفاوت آن با اعتبارسنجی هویت.
   - https://supabase.com/docs/reference/javascript/auth-getsession
4. **Supabase — getUser**: دریافت user تأییدشده از Auth server.
   - https://supabase.com/docs/reference/javascript/auth-getuser
5. **Supabase — Advanced SSR Auth Guide**: محدودیت HttpOnly برای برنامه‌های client-side، refresh token rotation و مدیریت cookie.
   - https://supabase.com/docs/guides/auth/server-side/advanced-guide
6. **WebKit — Safari 17.2**: کپی‌شدن cookie هنگام Add to Home Screen و عدم کپی localStorage/سایر داده‌ها.
   - https://webkit.org/blog/14787/webkit-features-in-safari-17-2/
7. **Apple — WWDC23 What’s new in web apps**: جدایی cookie و storage برنامه Home Screen از مرورگر.
   - https://developer.apple.com/videos/play/wwdc2023/10120/
8. **WebKit — Updates to Storage Policy**: quota، estimate، persisted و persist و heuristicهای اعطای persistent storage.
   - https://webkit.org/blog/14403/updates-to-storage-policy/
9. **MDN — Storage quotas and eviction criteria**: best-effort در برابر persistent و معیارهای حذف داده.
   - https://developer.mozilla.org/en-US/docs/Web/API/Storage_API/Storage_quotas_and_eviction_criteria
10. **MDN — Same-origin policy**: جداسازی Web Storage/IndexedDB بر اساس origin، نه path.
    - https://developer.mozilla.org/en-US/docs/Web/Security/Defenses/Same-origin_policy
11. **GitHub Docs — What is GitHub Pages?**: الگوی URL برای user site و project site.
    - https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages

## ۴.۷ نقطه ادامه

1. تکمیل ممیزی مسیرهای sign-in/sign-up/OAuth/password recovery و بررسی تمام نقاطی که `showGuest`، `showUser` و `restoreSavedSession` فراخوانی می‌شوند.
2. بررسی دقیق version و رفتار داخلی Supabase SDK همراه با قرارداد storage سفارشی و PKCE.
3. بررسی بدنه و grantهای ۱۷ تابع SECURITY DEFINER و وضعیت RLS مرتبط، بدون تغییر.
4. تعیین تکلیف سیاست logout برای draft و outbox ارسال‌نشده.
5. ارائه طرح نهایی گام ۴ و درخواست تأیید کاربر پیش از هر تغییر اجرایی.



## ۴.۸ ممیزی تکمیلی مسیر ورود، RPCها و RLS ـ 2026-12-11

### یافتهٔ بحرانی A ـ تابع تشخیص callback بازیابی رمز تعریف نشده است

**وضعیت: نقص قطعی در کد بررسی‌شده؛ اثر runtime هنوز روی دستگاه کاربر مشاهده نشده است.**

- در `js/core.js` تابع `isAuthRecoveryCallback()` در مسیر بازیابی نشست فراخوانی می‌شود؛ دو محل فراخوانی در حوالی خطوط 3005 و 3019 نسخه فعلی هستند.
- جست‌وجوی سراسری در فایل‌های JavaScript برنامه، `auth-storage.js`، `index.html` و تمام feature moduleهای بارگذاری‌شده هیچ تعریف یا assignment برای این نام پیدا نکرد.
- این تابع در هر دو شاخهٔ مهم startup اجرا می‌شود: وقتی `getSession()` نشست ندارد و وقتی نشست معتبر دارد.
- در نتیجه، در نسخه فعلی فراخوانی ناموجود به `ReferenceError` می‌انجامد و به catch بازیابی می‌رود. در شاخه نشست معتبر، این اتفاق پیش از ثبت `currentUser` و ورود به برنامه رخ می‌دهد؛ سپس رابط کاربر به guest برمی‌گردد. این دقیقاً با الگوی «ورود در اجرای فعلی موفق است، اما بعد از بستن و اجرای دوباره ورود مجدد می‌خواهد» سازگار است.
- مسیر Password Recovery نیز پس از redirect به همین بررسی وابسته است؛ بنابراین احتمالاً صفحه انتخاب رمز جدید هم به‌درستی باز نمی‌شود.
- مسیر OAuth/PKCE پس از redirect نیز برای نمایش نشست از همین startup restore استفاده می‌کند و در معرض همین شکست است.
- این مورد از نظر اولویت، اولین اصلاح پیشنهادی گام ۴ است؛ اما هنوز هیچ کدی اصلاح نشده است.

### یافته B ـ همگام‌سازی lifecycle نشست ناقص است

- در `core.js`، `auth.onAuthStateChange()` ثبت نشده است.
- SDK نسخه `2.118.0` است و با `detectSessionInUrl:true`، `flowType:"pkce"` و storage سفارشی ساخته می‌شود.
- Supabase مستند کرده که برای دریافت رویدادهای startup و post-redirect باید به `onAuthStateChange` گوش داد؛ رویدادهای مهم شامل `INITIAL_SESSION`, `SIGNED_IN`, `SIGNED_OUT`, `PASSWORD_RECOVERY`, `TOKEN_REFRESHED` و `USER_UPDATED` هستند.
- نبود listener به‌تنهایی علت قطعی از دست رفتن نشست نیست، چون کد دستی `getSession()` و پاسخ sign-in را هم دارد؛ اما برای OAuth، recovery، refresh و logout از نشست‌های دیگر، state رابط ممکن است با وضعیت Auth SDK از هم جدا شود.
- طراحی اصلاحی باید یک listener زودهنگام و یکتا داشته باشد. callback باید synchronous بماند و فقط event را به هماهنگ‌کننده داخلی بسپارد؛ عملیات async طولانی نباید داخل callback await شوند.

### یافته C ـ بررسی کامل ۱۷ تابع SECURITY DEFINER

تمام ۱۷ تابعی که نقش `authenticated` می‌تواند اجرا کند، از نظر metadata و بدنه بررسی شدند:

- همه با `SET search_path TO ''` تعریف شده‌اند و ارجاع‌های مهم به جدول‌ها و توابع با schema صریح نوشته شده‌اند؛ این الگوی امن با توصیه Supabase سازگار است.
- هیچ‌یک از این ۱۷ تابع برای `anon` قابل اجرا نیستند. پنج تابع دیگر SECURITY DEFINER نیز به نقش‌های داخلی/سرویس یا trigger محدود هستند.
- هر ۱۷ تابع متعلق به `postgres` هستند؛ بنابراین باید کنترل مجوز و ورودی درون بدنه دقیق باشد، چون SECURITY DEFINER با اختیار مالک اجرا می‌شود و می‌تواند از RLS عبور کند.

خلاصهٔ بررسی بدنه‌ها:

| دسته | تعداد | کنترل‌های مشاهده‌شده |
|---|---:|---|
| انتخاب حساب مخاطب تلفن | ۱ | الزام نشست فعال، تطبیق حساب با مخاطب match‌شده و جلوگیری از انتخاب خود |
| جست‌وجوی ایمیل/شماره | ۲ | الزام نشست فعال، سقف ۲۰ جست‌وجو در پنجره ۱۰ دقیقه‌ای برای هر کاربر، عدم بازگرداندن شماره تلفن |
| مخاطبان مشترک و وضعیت حضور | ۲ | محدودیت به مخاطب دوطرفه، کنترل block و تنظیمات privacy |
| دریافت پروفایل فردی/گروهی | ۵ | نیاز به ارتباط قبلی، مخاطب یا فضای مشترک؛ پنهان‌سازی phone براساس show_phone؛ کنترل فهرست اعضای گروه |
| عضویت با کد دعوت | ۱ | الزام نشست فعال، حداقل طول کد و محدودیت نوع فضا؛ rate limit در خود تابع دیده نشد |
| ثبت وضعیت حضور | ۱ | فقط user_id خود caller را تغییر می‌دهد؛ شناسه session ورودی باید در طراحی بعدی با JWT session_id مقایسه شود |
| تغییر نقش و انتقال مالکیت | ۲ | الزام مالکیت گروه، اعتبارسنجی نقش و عضویت عضو مقصد |
| شروع تماس | ۱ | محدود به مخاطب ذخیره‌شده، جلوگیری از تماس با blocked user و قفل تراکنشی برای شروع تماس هم‌زمان |
| همگام‌سازی مخاطبان تلفن | ۱ | فقط حساب caller، حداکثر ۵۰۰۰ رکورد، اعتبارسنجی طول شماره و حذف شماره/حساب خود |

نکات تکمیلی:
- کد دعوت در `spaces.js` با ۱۶ رقم hexadecimal از `crypto.randomUUID()` ساخته می‌شود (تقریباً ۶۴ بیت فضای کد). تابع `join_space_by_invite` rate limit داخلی ندارد. با این entropy حدس‌زدن تصادفی آسان نیست، اما rate limit بر اساس کاربر/IP و ثبت تلاش‌های ناموفق، hardening مناسبی است.
- در `set_farnaz_presence_session`، ردیف فقط زیر `auth.uid()` ثبت می‌شود، اما `p_session_id` با claim نشست جاری مقایسه نمی‌شود. این امکان را به کاربر می‌دهد که شناسه‌های دلخواه را فقط برای حضور حساب خودش ثبت کند؛ برای جلوگیری از حضور جعلی چندنشستی بهتر است شناسه با `auth.jwt()->>'session_id'` تطبیق داده شود.
- هیچ شاهدی از اجرای ناشناس این RPCها به دست نیامد. هشدار Advisor برای ۱۷ تابع به معنی «قابل اجرا بودن برای کاربر واردشده» است، نه دسترسی بدون ورود. حذف کورکورانه EXECUTE از این توابع ممکن است قابلیت‌های برنامه را بشکند؛ باید براساس فراخوانی واقعی هر RPC تصمیم گرفت.

### یافته D ـ policyهای الزام نشست فعال واقعاً restrictive هستند

بررسی مستقیم `pg_policy.polpermissive` اصلاح/تکمیل مهمی بر برداشت اولیه از فهرست policyها ارائه کرد:

- policy با نام `Require active Supabase session` در ۱۹ جدول عمومی از نوع **RESTRICTIVE** است، نه permissive.
- شرط `private.farnaz_has_active_auth_session()` بنابراین با سایر policyهای دسترسی AND می‌شود و دور زده نمی‌شود.
- تابع guard، `auth.uid()` و `session_id` موجود در JWT را با ردیف `auth.sessions` تطبیق می‌دهد و `not_after` را نیز کنترل می‌کند.
- جدول `private.farnaz_presence_sessions` فاقد RLS است، اما مجوز مستقیم SELECT/INSERT/UPDATE/DELETE برای `anon` و `authenticated` ندارد؛ دسترسی آن از مسیر توابع کنترل‌شده انجام می‌شود.
- جدول `private.farnaz_user_search_limits` دارای RLS و بدون policy است و هیچ مجوز مستقیم جدول برای نقش‌های client ندارد؛ این وضعیت برای جدول داخلی rate-limit با دسترسی از طریق SECURITY DEFINER سازگار است.
- بنابراین در این دو جدول private، هشدار «RLS enabled, no policy» به‌تنهایی نشانه نشت داده نیست.

### یافته E ـ logout و پاک‌سازی داده محلی نیازمند تأیید موفقیت است

- `showGuest()` پاک‌سازی `FarnazLocalStore.clearUser(previousUserId)` را آغاز می‌کند، اما آن را await نمی‌کند.
- `logout()` پس از پاک‌کردن session، بلافاصله رابط را به guest می‌برد و موفقیت logout را اعلام می‌کند؛ نتیجه پاک‌سازی IndexedDB در UI بررسی نمی‌شود.
- `clearUser()` تمام storeهای پیام، draft، فایل موقت، snapshot، outbox و عکس مخاطب همان حساب را حذف می‌کند. عملیات تا ۵ ثانیه timeout دارد و در صورت شکست می‌تواند false/reject برگرداند.
- پس از شکست پاک‌سازی، کد logout مسیر retry پایدار یا گزارش قابل مشاهده‌ای ندارد. این موضوع از جهت privacy و امنیت دستگاه مهم است.
- سیاست فعلی عمداً draft و outbox ارسال‌نشده را نیز حذف می‌کند. پیش از تغییر باید مشخص شود logout باید تمام داده‌ها را حذف کند یا برخی داده‌های غیرحساس و ارسال‌نشده حفظ شوند. هر تصمیم باید مانع نمایش/ارسال داده حساب قبلی در حساب بعدی شود.

### یافته F ـ درخواست persistent storage دو بار انجام می‌شود

- `FarnazBoot()`، `FarnazAuthStorage.requestPersistence()` را اجرا می‌کند.
- سپس `showUser()`، `FarnazLocalStore.requestPersistentStorage()` را نیز اجرا می‌کند.
- این دو مسیر ممکن است هم‌زمان `navigator.storage.persist()` را درخواست کنند؛ نتیجه نیز به شکل مرکزی ثبت نمی‌شود.
- باید به یک درخواست‌کننده واحد تبدیل شود که ابتدا `persisted()` را بررسی کند، در صورت نیاز فقط یک بار `persist()` را فراخوانی کند و نتیجه را بدون اطلاعات محرمانه در diagnostics نشان دهد.

## ۴.۹ جمع‌بندی اولویت‌های اصلاح پس از اجازه

1. **P0 ـ اصلاح تابع تشخیص callback:** تعریف صحیح `isAuthRecoveryCallback()` یا جایگزینی آن با منطق معتبر مبتنی بر URL؛ آزمون نشست معتبر، guest و recovery.
2. **P0 ـ آزمون startup restore:** تستی که با session mock معتبر startup را اجرا کند و ثابت کند برنامه به guest برنمی‌گردد؛ سپس تست Safari Home Screen.
3. **P1 ـ یکپارچه‌سازی Auth lifecycle:** ثبت زودهنگام `onAuthStateChange` و مدیریت بدون race رویدادهای ورود، خروج، refresh و recovery.
4. **P1 ـ پاک‌سازی logout قابل تأیید:** await/نتیجه‌گیری cleanup، retry امن و نمایش هشدار در صورت عدم تأیید حذف داده.
5. **P1 ـ origin مستقل:** ارزیابی دامنه مستقل برای جداکردن cookie، localStorage و IndexedDB از سایر GitHub Pagesهای همان host.
6. **P2 ـ سخت‌سازی RPC:** rate limit برای دعوت، تطبیق session_id در presence و تست authorization برای تمام ۱۷ تابع.
7. **P2 ـ leaked password protection:** در صورت پشتیبانی پلن Supabase، فعال‌سازی بررسی رمزهای افشاشده و تست پیام خطای کاربر.
8. **P2 ـ یکپارچه‌سازی persistent storage:** یک مالک واحد برای `persisted/persist/estimate` و diagnostics قابل اعتماد.

## ۴.۱۰ منابع رسمی تکمیلی

- Supabase JavaScript `onAuthStateChange`: https://supabase.com/docs/reference/javascript/auth-onauthstatechange
- Supabase Auth initialization و post-redirect events: https://supabase.com/docs/reference/javascript/auth-initialize
- Supabase User Sessions و refresh token reuse detection: https://supabase.com/docs/guides/auth/sessions
- Supabase Database Functions و `SECURITY DEFINER`: https://supabase.com/docs/guides/database/functions
- Supabase RLS و restrictive policies: https://supabase.com/docs/guides/database/postgres/row-level-security
- PostgreSQL ترکیب permissive/restrictive policies: https://www.postgresql.org/docs/current/ddl-rowsecurity.html
- Supabase Password security و leaked password protection: https://supabase.com/docs/guides/auth/password-security
- WebKit Safari 17.2 و جدایی storage بین Safari و Home Screen: https://webkit.org/blog/14787/webkit-features-in-safari-17-2/



## ۴.۸ ممیزی تکمیلی کد، توابع و RLS ـ 2026-12-11

### یافتهٔ بحرانی در بازیابی نشست (کد کلاینت)

**شدت: بحرانی برای عملکرد ورود مجدد؛ اطمینان استاتیک: بسیار بالا؛ تأیید runtime روی iPhone: هنوز انجام نشده است.**

در `js/core.js`، تابع `restoreSavedSessionAttempt()` دو بار `isAuthRecoveryCallback()` را فراخوانی می‌کند:
1. وقتی `getSession()` هیچ sessionای برنمی‌گرداند.
2. وقتی session معتبر از storage بازیابی شده است، پیش از ورود به برنامه.

جست‌وجوی سراسری مخزن `main` برای `isAuthRecoveryCallback` هیچ تعریف/پیاده‌سازی‌ای پیدا نکرد؛ در `core.js` فقط همین دو فراخوانی وجود دارد. در `index.html`، `auth-storage.js`، `local-store.js` و SDK محلی نیز تعریف آن دیده نشد.

در نتیجه، با توجه به اینکه این فراخوانی داخل `try` بازیابی نشست است، هر دو مسیر به `ReferenceError` می‌رسند و وارد `catch` می‌شوند. در مسیر session معتبر، catch رابط را به حالت guest برمی‌گرداند و صفحه ورود/ثبت‌نام را باز می‌کند. نشست ذخیره‌شده لزوماً پاک نمی‌شود؛ پاک‌سازی محلی فقط برای خطاهایی انجام می‌شود که با الگوی refresh-token منطبق باشند. این رفتار می‌تواند دقیقاً توضیح دهد چرا کاربر پس از بستن و اجرای مجدد HAN دوباره صفحه ورود را می‌بیند، حتی اگر cookie/localStorage نشست هنوز موجود باشد.

همین فراخوانیِ تعریف‌نشده پیش از تشخیص حالت بازیابی رمز نیز قرار دارد؛ بنابراین مسیر recovery ممکن است پیش از نمایش فرم رمز جدید هم به catch برود.

این نقص هنوز با اجرای واقعی iPhone تأیید نشده، اما از نظر استاتیک یک خطای قطعی در مسیر کنترل است و باید پیش از هر تغییر معماری storage در اولویت اصلاح قرار گیرد. اصلاح محتمل: تعریف صریح helper بر پایه query marker مورد استفاده در `getAuthRecoveryRedirectUrl()` یا بررسی مستقیم و تست‌شدهٔ URL. پیاده‌سازی/تغییر کد هنوز انجام نشده و نیازمند اجازهٔ جداگانه است.

### پوشش تستی‌ای که این خطا را از دست داده است

- `tests/auth-storage.test.mjs` فقط چهار سناریوی storage را با mock آزمایش می‌کند؛ بازیابی نشست واقعی `restoreSavedSessionAttempt` را اجرا نمی‌کند.
- `scripts/validate.mjs` وجود فایل‌ها، assetها و چند قرارداد string-based را بررسی می‌کند، اما تحلیلگر referenceهای سراسری تعریف‌نشده نیست؛ بنابراین این فراخوانی حل‌نشده از validate عبور می‌کند.
- `package.json` تست‌ها را با Node test runner اجرا می‌کند و lint/type-check یا تست integration مرورگر در اسکریپت check تعریف نشده است.
- تست‌های لازم: no-session boot، valid-session boot، recovery callback، OAuth PKCE return، و اطمینان از اینکه ReferenceError در startup هرگز UI را به guest برنمی‌گرداند.

### چرخه eventهای Auth و redirect

- در `core.js`، subscription به `auth.onAuthStateChange()` پیدا نشد.
- SDK محلی خودش auto-initialize می‌شود و `detectSessionInUrl:true` برای تشخیص redirect فعال است؛ ولی مستندات فعلی Supabase توصیه می‌کنند برای دریافت eventهای sign-in و post-redirect از `onAuthStateChange` استفاده شود.
- نبود listener به‌تنهایی علت اثبات‌شدهٔ مشکل ورود مجدد نیست؛ ابتدا باید خطای helper رفع و سپس همگام‌سازی UI برای `INITIAL_SESSION`, `SIGNED_IN`, `SIGNED_OUT`, `TOKEN_REFRESHED`, `PASSWORD_RECOVERY` با guardهای ضد re-entry طراحی شود. callback نباید عملیات async طولانی را مستقیماً await کند.
- redirect URL به‌صورت پویا از origin/path جاری ساخته می‌شود؛ برای GitHub Pages مسیر `/HAN/` حفظ می‌شود و recovery marker به‌صورت query `auth=recovery` افزوده می‌شود. فهرست مجاز redirect در تنظیمات Auth از ابزار read-only موجود قابل مشاهده نبود و باید در Dashboard بررسی شود.

### نسخه SDK

- نسخهٔ vendored و pinned در `js/supabase-sdk-version.txt`: **2.118.0**.
- release فعلی مشاهده‌شده در مخزن رسمی Supabase JS: **2.120.0 (2026-11-30)**.
- اصلاح race بین tabها در refresh که در 2.117.1 اضافه شده، در نسخه 2.118.0 فعلی وجود دارد. releaseهای 2.119 و 2.120 در changelog بررسی‌شده تغییر مرتبط مستقیمی در Auth storage/session نشان نمی‌دهند.
- نتیجه: ارتقای SDK در حال حاضر علت اصلی محتمل نیست و نباید به‌جای رفع خطای helper، صرفاً برای امتحان نسخه را عوض کرد. ارتقا فقط با آزمون regression و تغییر نسخه/فایل SDK/lock و license در یک کار مستقل انجام شود.

### بازبینی ۱۷ تابع عمومی SECURITY DEFINER

تمام ۱۷ تابع public که برای `authenticated` قابل اجرا هستند، متن کامل‌شان از catalog خوانده شد:
- مالک همه `postgres` و `search_path` همه خالی است.
- هیچ‌کدام برای `anon` مجوز EXECUTE ندارند.
- هر ۱۷ تابع، هویت `auth.uid()` و کنترل `private.farnaz_has_active_auth_session()` را به‌کار می‌برند. این helper شناسهٔ session را از claim استاندارد `session_id` می‌خواند و وجود آن را در `auth.sessions` با user_id و `not_after` تطبیق می‌دهد.
- جست‌وجوی کاربر با ایمیل/شماره تلفن از یک شمارندهٔ مشترک برای هر کاربر استفاده می‌کند: حداکثر ۲۰ درخواست در پنجرهٔ ۱۰ دقیقه‌ای؛ شماره تلفن در پاسخ این RPCها عمداً null است. با وجود rate limit، امکان تشخیص وجود حساب از مسیر جست‌وجوی مخاطب همچنان باید در سیاست حریم خصوصی پذیرفته/محدود شود.
- توابع پروفایل، اطلاعات را فقط برای مخاطب/گفتگوی قبلی/عضویت مشترک برمی‌گردانند و شماره تلفن را فقط با `show_phone=true` و رابطهٔ مخاطب آشکار می‌کنند. در بدنهٔ این getterها شرط صریحی برای blocked pair مشاهده نشد؛ باید تصمیم محصول روشن کند که مسدودسازی باید دسترسی به نام/عکس/درباره را هم قطع کند یا فقط پیام/حضور را.
- `get_farnaz_presence_status` تنظیمات visibility و blocked pair را در محاسبهٔ وضعیت حضور رعایت می‌کند.
- `get_space_member_profiles` برای گروه‌ها `member_list_visibility` را بررسی می‌کند و در حالت managers فقط مدیر را مجاز می‌داند.
- `join_space_by_invite` session فعال، کد حداقل ۶ نویسه و نوع group/channel را بررسی می‌کند. کد در کلاینت از ۱۶ رقم hex مبتنی بر `crypto.randomUUID()` ساخته می‌شود (حدود ۶۴ بیت فضای کد) و unique index دارد؛ RPC rate limit اختصاصی ندارد. با این entropy، brute force آنلاین ساده نیست، اما rate limit همچنان hardening مفید است.
- `start_farnaz_call` تماس را به مخاطب ذخیره‌شده محدود می‌کند، blocked pair را رد می‌کند و برای ایجاد تماس هم‌زمان از advisory lock استفاده می‌کند.
- توابع انتخاب حساب مخاطب، sync دفترچه تلفن، تغییر نقش و انتقال مالکیت، user/session و رابطه/نقش مورد انتظار را بررسی می‌کنند.

### توابع کمکی schema خصوصی و مجوز پیش‌فرض

در schema `private`:
- `authenticated` مجوز USAGE دارد؛ `anon` ندارد.
- چند تابع کمکی شامل `can_manage_space`, `can_post_space`, `can_read_space`, `is_space_creator`, `is_space_member`, `is_space_owner` و تابع trigger `prepare_space_message` مجوز EXECUTE از `PUBLIC` دارند یا ACL خالی دارند که در PostgreSQL به مجوز پیش‌فرض PUBLIC منتهی می‌شود.
- این توابع `search_path` خالی دارند و helperهای Boolean عمدتاً فقط وضعیت عضویت/توانایی کاربر جاری را با `auth.uid()` می‌سنجند؛ `prepare_space_message` تابع trigger است.
- چون `anon` روی schema خصوصی USAGE ندارد، فراخوانی مستقیم ناشناس از این مسیر مجاز نیست. بااین‌حال چون `authenticated` روی schema USAGE دارد، باید تنظیم دقیق Supabase Data API → Exposed schemas بررسی شود. مقدار `pgrst.db_schemas` از SQL session قابل خواندن نبود؛ بنابراین در این ممیزی ثابت نشد که `private` در فهرست exposed هست یا نیست.
- اگر `private` exposed باشد، این مجوزهای PUBLIC باید محدود شوند: revoke از PUBLIC و grant صریح فقط به نقش/تابع لازم؛ تابع trigger باید trigger-only بماند. هیچ grant یا schema setting تغییر نکرده است.

### بازبینی RLS و مجوز جدول‌ها

- در catalog، **۱۹ جدول public** بررسی‌شده همگی RLS فعال دارند.
- هیچ‌یک از این جدول‌ها برای `anon` مجوز SELECT/INSERT/UPDATE/DELETE ندارند؛ مجوزهای `authenticated` تحت policyهای RLS هستند.
- `private.farnaz_user_search_limits`: RLS فعال، بدون policy و بدون مجوز مستقیم table برای anon/authenticated؛ این الگو با دسترسی از طریق تابع SECURITY DEFINER سازگار است.
- `private.farnaz_presence_sessions`: RLS خاموش است، اما هیچ مجوز مستقیم table برای anon/authenticated مشاهده نشد؛ دسترسی مورد انتظار از طریق helperهای SECURITY DEFINER است.
- `space_message_reactions` دارای policyهای RLS است، اما مجوز table برای authenticated در catalog false است؛ باید مشخص شود این قابلیت عمداً غیرفعال است یا policyهای بدون grant باقی مانده‌اند.
- این بررسی metadata و policy definitionهاست؛ آزمون نفوذ end-to-end با دو حساب واقعی اجرا نشده است.

### وضعیت دقیق داده‌های محلی و logout

- `showGuest()` برای حساب قبلی `FarnazLocalStore.clearUser(userId)` را async اجرا می‌کند.
- `clearUser` همه storeهای همان حساب را پاک می‌کند: پیام‌ها، draftها، فایل موقت، snapshot، پیام‌های فضا، outbox و عکس مخاطب.
- پس از logout، draftها و پیام‌های ارسال‌نشدهٔ outbox هم حذف می‌شوند؛ این رفتار فعلی کد است، نه الزام Supabase. باید تصمیم محصول درباره حفظ draftها در logout و حذف امن outbox ارسال‌نشده روشن شود.
- درخواست persistence دو مسیر دارد: `FarnazBoot` از `FarnazAuthStorage.requestPersistence()` و `showUser` از `FarnazLocalStore.requestPersistentStorage()`. هر دو ممکن است `navigator.storage.persist()` را فراخوانی کنند؛ نتیجه به شکل پایدار در diagnostics کاربر نمایش داده نمی‌شود.
- `auth-storage.js` session را cookie-first نگه می‌دارد، localStorage را mirror/fallback می‌کند، cookie را با `Path=/` و عمر یک‌ساله می‌نویسد و diagnostics آن فقط metadata است، نه token. به‌علت دسترسی JavaScript، این cookie HttpOnly نیست؛ برای یک SPA کاملاً client-side این به‌خودی‌خود نقص پیاده‌سازی نیست، ولی جداسازی origin را مهم‌تر می‌کند.

## ۴.۹ جمع‌بندی ریسک‌ها و کارهای باقی‌مانده

| موضوع | ارزیابی | اقدام پیشنهادی (فعلاً اجرا نشده) |
|---|---|---|
| helper تعریف‌نشده در restore | **نقص قطعی استاتیک و اولویت بحرانی** | تعریف/جایگزینی helper و تست startup/recovery |
| جدایی Safari و Home Screen storage | رفتار مستند iOS؛ اثر روی HAN وابسته به مسیر نصب/ورود | آزمون واقعی در Safari و standalone |
| GitHub Pages shared origin و cookie Path=/ | ریسک مرزبندی امنیتی بالا | بررسی origin اختصاصی HAN |
| onAuthStateChange غایب | خلأ هماهنگی lifecycle؛ علت قطعی restart نیست | طراحی subscription و تست eventها |
| private schema grants | ریسک مشروط به Exposed schemas | بررسی Dashboard و hardening grantها در صورت نیاز |
| ۱۷ public SECURITY DEFINER | هشدار Advisor؛ همه نیازمند auth/session و کنترل نقش/رابطه | حفظ موارد لازم، بازبینی privacy و grant |
| logout cache purge | رفتار قطعی؛ حذف draft/outbox | تصمیم محصول قبل از تغییر |
| leaked password protection خاموش | هشدار امنیتی Advisor | فعال‌سازی پس از بررسی اثر و تأیید کاربر |
| SDK 2.118.0 در برابر 2.120.0 | دو نسخه عقب‌تر؛ بدون fix مرتبط Auth در releaseهای میانی بررسی‌شده | ارتقا اولویت فوری ندارد |

## ۴.۱۰ ادامهٔ کار

1. **انجام شد:** تعریف helper تشخیص `auth=recovery` در `js/core.js` و افزودن آزمون مستقل؛ آزمون CI و مرورگر واقعی هنوز در انتظار اجراست.
2. از کاربر/داشبورد تأیید شود `private` در Exposed schemas وجود دارد یا خیر؛ ابزار فعلی این تنظیم را نشان نمی‌دهد.
3. redirect allowlist و وضعیت leaked password protection در Auth Dashboard بازبینی شود؛ تنظیمی تغییر نکند.
4. تصمیم درباره نگه‌داری یا حذف draft/outbox هنگام logout اخذ شود.
5. طرح origin اختصاصی HAN و اثر آن بر OAuth redirect، GitHub Pages و PWA آماده شود.
6. پس از تأیید طراحی و اجازهٔ جداگانه، patch حداقلی در `main`، تست Node/CI و سپس آزمون Safari PWA روی iPhone انجام شود.

### منابع تکمیلی گام ۴

- Supabase JS initialize و تشخیص redirect: https://supabase.com/docs/reference/javascript/auth-initialize
- Supabase JS onAuthStateChange: https://supabase.com/docs/reference/javascript/auth-onauthstatechange
- Supabase JS changelog: https://github.com/supabase/supabase-js/blob/master/packages/core/supabase-js/CHANGELOG.md
- Supabase JS release 2.120.0: https://github.com/supabase/supabase-js/releases/tag/v2.120.0
- Supabase leaked password protection: https://supabase.com/docs/guides/auth/password-security#password-strength-and-leaked-password-protection
- Supabase database linter 0029: https://supabase.com/docs/guides/database/database-linter?lint=0029_authenticated_security_definer_function_executable
- Supabase securing the Data API: https://supabase.com/docs/guides/api/securing-your-api
- Supabase sessions: https://supabase.com/docs/guides/auth/sessions


## ۴.۱۱ اصلاح محدود بازیابی رمز و آزمون regression ـ 2026-12-11

### تغییر اجرایی انجام‌شده

- در `js/core.js` تابع `isAuthRecoveryCallback()` تعریف شد.
- تابع فقط query marker دقیق `auth=recovery` را می‌پذیرد؛ مسیرهای عادی، OAuth با `code` و مقادیر دیگر recovery محسوب نمی‌شوند.
- اگر URL قابل parse نباشد، تابع با مقدار `false` fail-closed می‌شود.
- مسیر ورود عادی، OAuth، ذخیره‌سازی نشست، SDK و تنظیمات Supabase تغییر نکردند.
- هیچ توکن، cookie، localStorage یا دادهٔ کاربر در log جدید ثبت نمی‌شود.

### آزمون افزوده‌شده

فایل جدید `tests/auth-recovery.test.mjs` سه گروه سناریو را پوشش می‌دهد:
1. تشخیص query بازیابی با ترتیب‌های مختلف پارامترها.
2. رد URL عادی، login/signup و OAuth callback معمولی.
3. رد URL نامعتبر بدون پرتاب خطا.

این آزمون helper واقعی تعریف‌شده در `core.js` را از متن همان فایل استخراج و در VM اجرا می‌کند؛ بنابراین اگر تعریف helper حذف یا خراب شود، تست fail خواهد شد. این تست، integration کامل Supabase یا مرورگر نیست.

### Commitهای main

- `e79e0d32f95769a8d0ff0d28cb075e5638970137` — تعریف helper در core.
- `bf09494ee528e2e8564a42886e1d085058fa29ce` — ایجاد آزمون جدید.
- `d2387894ad05932e0175204622c2bee025ad29c3` — اصلاح اولیهٔ استخراج helper در تست.
- `1ace48057df4ca596c097dc042d20f4a5c04eb6d` — مقاوم‌سازی استخراج helper در تست.

همهٔ تغییرها مستقیماً روی `main` انجام شده‌اند؛ هیچ شاخه‌ای ساخته نشده است.

### وضعیت اعتبارسنجی

- تغییر فایل‌ها از GitHub تأیید شده است.
- workflow رسمی GitHub Actions برای commit `d80baf96fb61fee09f86057ea4f85e126cd78b5b` با نتیجهٔ **success** پایان یافت (run #486). این اجرا syntax check، ساختار، تست‌های انتخاب‌شده، type-check و build را گذراند؛ اما هنوز تست جدید auth-recovery در workflow فراخوانی نمی‌شد.
- برای رفع همین خلأ، workflow به‌روزرسانی شد تا `tests/auth-recovery.test.mjs` نیز در مرحلهٔ تست اجرا شود؛ commit تنظیم CI: `6fac14cd73eeb0b56d60ee21500cdf51073eac9d`.
- اجرای محلی `npm test` در این محیط ممکن نشد؛ اتصال شبکهٔ محیط اجرا به GitHub برقرار نبود. نتیجهٔ اجرای جدید CI پس از افزودن تست باید جداگانه بررسی شود.
- آزمون واقعی Safari و PWA نصب‌شده روی iPhone انجام نشده است.

### ادامهٔ کار

1. آزمون دستی Safari و PWA نصب‌شده روی iPhone؛ CI سبز، رفتار runtime دستگاه را جایگزین نمی‌کند.
2. بررسی startup با session معتبر، بدون session و recovery callback در مرورگر.
3. آزمایش روی Safari و نسخهٔ Add to Home Screen آیفون؛ بستن کامل برنامه و اجرای دوباره، refresh token و تکمیل تغییر رمز.
4. فقط پس از مشاهدهٔ نتیجهٔ دستگاه، علت باقی‌ماندهٔ ورود مجدد بررسی شود؛ این patch به‌تنهایی تضمین نمی‌کند تمام مشکلات ماندگاری نشست حل شده‌اند.


### تکمیل پوشش CI ـ 2026-12-11

- `.github/workflows/validate.yml` اکنون آزمون `tests/auth-recovery.test.mjs` را در کنار آزمون‌های storage و service worker اجرا می‌کند.
- این تغییر صرفاً پوشش آزمون است و رفتار برنامه یا تنظیمات انتشار را تغییر نمی‌دهد.
- Commit تنظیم CI: `6fac14cd73eeb0b56d60ee21500cdf51073eac9d`.
