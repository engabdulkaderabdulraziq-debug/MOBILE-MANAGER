# دفتر المحل (Mobile Shop Manager)

موقع لإدارة محل موبايلات: شراء وبيع، صيانة، مخزون إكسسوارات، كاش وديون وتقرير شهري وتوزيع أرباح الشركاء.
أول ما حد يفتح اللينك بتظهر صفحة **تسجيل دخول / حساب جديد** (Google، Apple، رقم التليفون، أو إيميل). مفيش حد بيدخل لبيانات أي محل إلا بعد موافقة صاحب الموقع.

## إزاي بيشتغل
- أول مستخدم يوافق عليه المدير بياخد **محل 1**، التاني **محل 2**، وهكذا. المدير يقدر كمان يضم شريك لمحل موجود.
- بيانات كل محل معزولة تمامًا (حتى المدير مابيقراش بيانات محل مش بتاعه). العزل ده بتفرضه `firestore.rules` مش الصفحة.
- المدير هو الإيميل المكتوب في `firebase-config.js` (`adminEmail`) ولازم يكون إيميل Google متأكد منه.

## خطوات التشغيل (مرة واحدة)
1. ادخل https://console.firebase.google.com واعمل مشروع جديد.
2. **Build > Authentication > Sign-in method** فعّل: Google، وPhone، وEmail/Password. (Apple اختياري ومحتاج حساب Apple Developer مدفوع.)
3. **Build > Firestore Database > Create database** (اختار Production mode)، وبعدين تبويب **Rules** والصق محتوى `firestore.rules` واضغط Publish.
4. **Project settings > Your apps > Web (</>)** سجّل تطبيق ويب وانسخ `firebaseConfig` والصقه في `firebase-config.js`.
5. ارفع الملفات على GitHub وفعّل **Settings > Pages** (Branch: main، Folder: root).
6. في Firebase: **Authentication > Settings > Authorized domains** أضف `USERNAME.github.io`.
7. افتح الموقع وسجّل دخول بإيميل المدير (Google) أول واحد: هيتجهز **محل 1** تلقائيًا.

## ملاحظات
- Pages على الخطة المجانية بتحتاج مستودع Public. الكود نفسه مفيهوش أسرار (إعدادات Firebase مش سرّية)، والبيانات محمية بالقواعد. لو عايز المستودع Private استخدم Firebase Hosting بدل Pages.
- دخول التليفون بيبعت SMS وممكن يحتاج تفعيل الفوترة في Firebase حسب الخطة والحصة.
- الملفات: `index.html` (التطبيق)، `firebase-config.js` (الإعدادات)، `firestore.rules` (الحماية).
