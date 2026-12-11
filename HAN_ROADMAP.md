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
- وضعیت نقشه راه: **گام ۱ ـ شناخت معماری و ساختار، در حال انجام**
- هیچ اصلاح اجرایی بر اساس این سند هنوز مجاز/انجام‌شده تلقی نمی‌شود، مگر اینکه کاربر جداگانه اجازه دهد.

## نقشه راه اصلی

| گام | عنوان | خروجی مورد انتظار | وضعیت |
|---|---|---|---|
| ۱ | شناخت کامل معماری و ساختار مخزن | نقشه ماژول‌ها، ترتیب بارگذاری، مالکیت state و eventها، مسیرهای انتشار و فهرست ریسک‌ها | تکمیل‌شده ـ ممیزی ایستا |
| ۲ | نقشه اجرای برنامه و جریان‌های اصلی | نمودار startup، ورود، بازیابی نشست، گفتگو، گروه، فوروارد، تماس و خطا | در انتظار |
| ۳ | مالکیت قابلیت‌ها و وضعیت مشترک | تعیین مالک واحد برای state، فرم‌ها، event listenerها و ارتباط ماژول‌ها | در انتظار |
| ۴ | احراز هویت و ذخیره‌سازی | معماری نشست پایدار، چرخه refresh، ذخیره محلی و بازیابی امن | در انتظار |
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

## نقطه ادامه

در ادامه، گام ۱ را با خواندن کامل entry pointها، CSSهای مرتبط با composer/keyboard، ماژول‌های core و spaces و chat-menu، و مسیرهای auth و service worker تکمیل کن. سپس نمودار وابستگی و جدول «قابلیت ← مالک ← state ← eventها ← تست» بساز. قبل از هر تغییر اجرایی، پیشنهادها و اثرشان را برای تأیید کاربر ارائه کن.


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
