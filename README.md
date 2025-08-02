# Legacy Suite Landing Page

صفحة هبوط لحدث Legacy Suite - أكبر إجتماع للقادة في قلب الرياض

## المميزات

- تصميم عصري وفخم بألوان علم السعودية
- نموذج تسجيل شامل مع جميع البيانات المطلوبة
- ربط مباشر مع Google Sheets لحفظ البيانات
- تصميم متجاوب يعمل على جميع الأجهزة
- رسائل تأكيد للمستخدمين

## إعداد المشروع

### 1. تشغيل الموقع محلياً

```bash
# تثبيت المتطلبات
npm install

# تشغيل خادم التطوير
npm run dev
```

### 2. إعداد Google Sheets

#### الخطوة 1: إنشاء Google Sheet
1. اذهب إلى [Google Sheets](https://sheets.google.com)
2. أنشئ جدول جديد
3. اعطه اسم "Legacy Suite Registrations"
4. انسخ رقم الجدول من الرابط (الجزء بين `/d/` و `/edit`)

#### الخطوة 2: إعداد Google Apps Script
1. اذهب إلى [Google Apps Script](https://script.google.com)
2. أنشئ مشروع جديد
3. احذف الكود الافتراضي
4. انسخ محتوى ملف `google-apps-script.js` إلى المحرر
5. استبدل `YOUR_SPREADSHEET_ID_HERE` برقم الجدول الذي نسخته
6. احفظ المشروع (Ctrl+S)

#### الخطوة 3: نشر Web App
1. في Google Apps Script، اضغط على "Deploy" > "New deployment"
2. اختر نوع "Web app"
3. في "Execute as" اختر "Me"
4. في "Who has access" اختر "Anyone"
5. اضغط "Deploy"
6. انسخ رابط Web app

#### الخطوة 4: ربط الموقع بـ Google Sheets
1. افتح ملف `src/App.jsx`
2. ابحث عن `YOUR_SCRIPT_ID`
3. استبدله برابط Web app الذي نسختeh

### 3. النشر

#### النشر على GitHub Pages
1. ارفع المشروع إلى GitHub repository
2. في إعدادات Repository، فعل GitHub Pages
3. اختر المجلد `dist` كمصدر

#### النشر على Netlify
1. اربط repository مع Netlify
2. ضع Build command: `npm run build`
3. ضع Publish directory: `dist`

## البنية

```
legacy-suite-landing/
├── src/
│   ├── assets/          # الصور والأيقونات
│   ├── components/      # مكونات React
│   ├── App.jsx         # المكون الرئيسي
│   └── main.jsx        # نقطة الدخول
├── google-apps-script.js # سكريبت Google Sheets
├── README.md           # هذا الملف
└── package.json        # متطلبات المشروع
```

## البيانات المجمعة

النموذج يجمع البيانات التالية:
- الاسم الأول والأخير
- رقم الهوية
- البريد الإلكتروني
- الرتبة الحالية
- اسم مستخدم التيليجرام
- اسم مستخدم تيليجرام الكوتش
- عدد الغرف المطلوبة
- عدد ليالي الإقامة
- موافقة على دفع رسوم التسجيل

## الدعم الفني

في حالة وجود أي مشاكل:
1. تأكد من صحة رابط Google Apps Script
2. تأكد من أن Google Sheet قابل للكتابة
3. تحقق من console المتصفح للأخطاء

## الترخيص

هذا المشروع مخصص لحدث Legacy Suite.

