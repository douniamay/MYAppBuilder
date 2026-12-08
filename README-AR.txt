حزمة مشروع Android لتطبيق AppBuilder

تحتوي هذه الحزمة على ملفات مشروع Android وملف GitHub Actions لبناء APK تجريبي وAAB إصدار.

اسم التطبيق: AppBuilder
اسم الحزمة: com.luneplay.appbuilder

طريقة الإضافة:
1. افتحي مستودع MYAppBuilder في GitHub.
2. اختاري Add file ثم Upload files.
3. ارفعي محتويات هذه الحزمة مع الحفاظ على المجلدات والمسارات.
4. لا تحذفي الملفات الحالية: index.html وpackage.json وserver.js وREADME.txt.
5. استبدلي ملف .github/workflows/android-build.yml بالنسخة الموجودة هنا.
6. احفظي التغييرات في main، ثم افتحي Actions.

تنبيه مهم:
- عنوان WebView بقي https://example.com كما طُلب سابقاً، ولم أغيّره إلى رابط AppBuilder.
- ملف AAB الناتج حالياً غير موقّع بمفتاح نشر خاص. لا ترفعيه إلى الإنتاج قبل إعداد توقيع Release آمن وإضافة بياناته إلى GitHub Secrets.
- هذه الحزمة لم تُشغّل داخل حساب GitHub الخاص بك؛ يجب تأكيد نجاح البناء من صفحة Actions بعد رفعها.
- ملف index.html الحالي يوضح أن زر "إنشاء تطبيق Android" في الموقع مجرد واجهة تجريبية، وليس محرك بناء فعلياً. هذه الحزمة تنشئ تطبيق WebView مستقلاً، ولا تحول أي موقع يكتبه المستخدم تلقائياً إلى APK.
