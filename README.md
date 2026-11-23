# vCard_StarWood 📱

بطاقة أعمال رقمية ثنائية اللغة (عربي / إنجليزي) تفاعلية مع توليد كود QR تلقائي، ودعم كامل للواتساب، البريد الإلكتروني، الاتصال المباشر، الموقع الجغرافي، والسجل التجاري المعتمد.

Bilingual (Arabic / English) Digital Business Card (vCard) with dynamic QR code generation, WhatsApp, Email, Phone call, Google Maps location, and Commercial Registration verification.

---

## 🌟 المميزات (Features)

* **ثنائي اللغة (Bilingual)**: دعم فوري للغتين العربية (RTL) والإنجليزية (LTR) بضغطة زر واحدة.
* **إدارة سهلة عبر `data.json`**: تعديل كافة بياناتك (الاسم، الوظيفة، الجوال، الإيميل، السجل، الموقع) من ملف واحد بدون المساس بكود البرمجة.
* **رمز QR ديناميكي تفاعلي (`qrcode.min.js`)**: يولد رمز QR تلقائياً عند فتح الصفحة لمسحه بالهاتف وحفظ جهة الاتصال مباشرة.
* **زر واتساب تفاعلي**: يفتح محادثة فورية مع رسالة ترحيب مسبقة الإعداد (`https://wa.me/...`).
* **زر بريد إلكتروني تفاعلي**: مراسلة فورية عبر تطبيق البريد.
* **حفظ جهة الاتصال (vCard / .vcf)**: يقوم بتنزيل ملف جهة اتصال متوافق 100% مع أجهزة iPhone و Android مع دعم اللغة العربية.
* **الموقع الجغرافي (Location)**: ربط مباشر مع خرائط Google Maps.
* **السجل التجاري (Commercial Registration)**: نافذة منبثقة موثقة لعرض رقم واعتماد السجل التجاري.
* **جاهز للنشر على GitHub Pages**: يتضمن ملف النشر التلقائي `.github/workflows/static.yml`.

---

## 📁 هيكلية المشروع (Project Structure)

```text
vCard_StarWood/
├── .github/
│   └── workflows/
│       └── static.yml                # إعداد النشر التلقائي على GitHub Pages
├── .gitignore                        # استثناء الملفات غير المرغوبة
├── README.md                         # دليل المشروع
├── commercial-registration.png       # صورة وثيقة السجل التجاري
├── data.json                         # ملف البيانات والمعلومات القابل للتعديل
├── index.html                        # واجهة الصفحة الرئيسية
├── logo.png                          # شعار الشركة أو الأيقونة
├── package.json                      # إعدادات الحزمة
├── qrcode.min.js                     # مكتبة توليد كود QR
├── script.js                         # منطق التحكم وتبديل اللغة وتوليد الـ vCard
└── styles.css                        # تصميم الواجهة والتجاوب مع الجوال (CSS)
```

---

## ⚙️ طريقة تعديل البيانات (Customization)

افتح ملف `data.json` وعدل القيم بما يناسبك:

```json
{
  "personal": {
    "name_ar": "اسمك بالعربي",
    "name_en": "Your Name in English",
    "title_ar": "مسمّاك الوظيفي",
    "title_en": "Your Job Title",
    "company_ar": "اسم الشركة",
    "company_en": "Company Name"
  },
  "contact": {
    "phone": "+966501234567",
    "whatsapp": "966501234567",
    "email": "info@example.com"
  }
}
```

---

## 🚀 النشر على GitHub Pages

1. ارفع هذا المجلد إلى مستودعك على GitHub باسم `vCard_StarWood`.
2. ادخل على **Settings** > **Pages**.
3. في قسم **Build and deployment**، اختر **GitHub Actions** (سيتم استخدام ملف `static.yml` تلقائياً) أو اختر **Deploy from a branch** على فرع `main`.
4. سيظهر رابط موقعك المباشر:
   `https://YOUR_USERNAME.github.io/vCard_StarWood/`
