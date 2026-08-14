# ORIANA | أوريانا — نظام إدارة المطاعم والكافيهات

جاهز فعليًا الآن: **تسجيل الدخول → لوحة التحكم → المنتجات والفئات → الطاولات → نقطة البيع (POS) →
الطلبات → شاشة المطبخ (KDS)**، كلها مبنية على بيانات حقيقية من Firebase ومتزامنة لحظيًا
(مفيش بيانات وهمية بدل الوظائف الأساسية).

باقي الوحدات (المدفوعات، المخزون، التقارير، العملاء...) موجودة في القائمة الجانبية
بصفحة "قيد التطوير" مؤقتًا، والصلاحيات (RBAC) والتوجيه (Routing) لكل وحدة منها جاهزين
بالفعل — بناء كل وحدة لاحقًا هيكون استبدال الصفحة المؤقتة بصفحة حقيقية بدون تعديل أي حاجة تانية.

## دورة العمل الكاملة اللي بتشتغل دلوقتي

1. من **الطاولات** اضغط على طاولة فاضية → بتوديك على **POS** بالطاولة محددة تلقائيًا.
2. اختر منتجات (لو فيها أحجام/إضافات هيفتحلك نافذة اختيار) → هتتضاف لسلة الطلب يمين الشاشة.
3. اضغط **إتمام الطلب** → بيتسجل الطلب في Firestore برقم تسلسلي، والطاولة تتحول لـ"مشغولة".
4. من **شاشة المطبخ** الطلب بيظهر فورًا في عمود "طلبات جديدة" مع عداد وقت مباشر.
5. المطبخ يضغط قبول → بدء التحضير → جاهز، والحالة بتتحدث لحظيًا في كل الشاشات.
6. من **الطلبات** أو **شاشة المطبخ** ممكن تكمل الحالة لحد "مكتمل" فتترجع الطاولة "متاحة" تلقائيًا.

---

## 1. المتطلبات

- Node.js 18 أو أحدث
- حساب Firebase مجاني (https://console.firebase.google.com)

## 2. إعداد مشروع Firebase

1. من [Firebase Console](https://console.firebase.google.com) أنشئ مشروع جديد.
2. من القائمة الجانبية: **Build → Authentication → Get started** → فعّل طريقة
   **Email/Password**.
3. من القائمة الجانبية: **Build → Firestore Database → Create database** →
   اختر **Start in production mode** (سنطبّق قواعد الأمان بأنفسنا في الخطوة 5).
4. من **Project Settings → General → Your apps** → أضف **Web App** جديد،
   وانسخ بيانات `firebaseConfig` اللي هتظهر لك.

## 3. تثبيت المشروع

```bash
npm install
cp .env.example .env.local
```

افتح `.env.local` وحط فيه بيانات `firebaseConfig` اللي نسختها في الخطوة السابقة:

```
VITE_FIREBASE_API_KEY=...
VITE_FIREBASE_AUTH_DOMAIN=...
VITE_FIREBASE_PROJECT_ID=...
VITE_FIREBASE_STORAGE_BUCKET=...
VITE_FIREBASE_MESSAGING_SENDER_ID=...
VITE_FIREBASE_APP_ID=...
```

## 4. تشغيل المشروع محليًا

```bash
npm run dev
```

هيفتح على `http://localhost:5173` — لكن قبل ما تقدر تسجل دخول لازم تعمل الخطوة 5 و6 الأول.

## 5. رفع قواعد الأمان (Firestore Security Rules)

القواعد موجودة في `firestore.rules` وبتطبّق الصلاحيات فعليًا على مستوى السيرفر
(مش بس إخفاء أزرار في الواجهة). ارفعها بإحدى الطريقتين:

**الطريقة السريعة (يدوي):**
افتح Firestore Console → تبويب **Rules** → انسخ محتوى `firestore.rules` والصقه → Publish.

**الطريقة الاحترافية (Firebase CLI):**
```bash
npm install -g firebase-tools
firebase login
firebase init firestore   # اختر نفس المشروع، واقبل استخدام firestore.rules الموجود
firebase deploy --only firestore:rules
```

## 6. إنشاء أول حساب Owner وبيانات تجريبية (Seed)

1. من **Project Settings → Service Accounts → Generate new private key**،
   نزّل الملف وسمّيه `serviceAccountKey.json` وحطه في مجلد `scripts/`
   (الملف ده متجاهل من Git تلقائيًا لأنه سري جدًا).
2. ثبّت أداة seed:
   ```bash
   npm install firebase-admin --save-dev
   node scripts/seed.mjs
   ```
3. هتشوف في الطرفية بيانات دخول أول حساب Owner (بريد وكلمة مرور) — استخدمها
   لتسجيل الدخول، وغيّر كلمة المرور من أول ما تدخل.

بعد كده هتلاقي فرع تجريبي "أوريانا — غزة"، 6 فئات، و7 منتجات جاهزة تظهر
فعليًا في لوحة التحكم وصفحة المنتجات.

## 7. إنشاء موظفين إضافيين (Cashier, Waiter, Kitchen...)

من صفحة **الإعدادات → المستخدمين** (هتُبنى في مرحلة لاحقة)، أو مؤقتًا يدويًا:
1. أنشئ المستخدم من Firebase Console → Authentication → Add user.
2. أضف مستند بنفس الـ UID في مجموعة `users` في Firestore بالشكل:
   ```json
   {
     "name": "اسم الموظف",
     "email": "email@example.com",
     "role": "cashier",
     "branchId": "معرّف الفرع",
     "active": true,
     "createdAt": 1710000000000
   }
   ```
   الأدوار المتاحة: `owner`, `manager`, `cashier`, `waiter`, `kitchen`, `driver`, `customer`.

## 8. البناء للإنتاج (Production Build)

```bash
npm run build
```

الناتج هيبقى في مجلد `dist/` جاهز للنشر على أي استضافة استاتيك
(Firebase Hosting, Vercel, Netlify...). لنشره على Firebase Hosting نفسه:

```bash
firebase init hosting   # اختر dist كمجلد public، واختر Single Page App: Yes
firebase deploy --only hosting
```

---

## هيكلة المشروع

```
src/
  app/            إعداد Firebase
  modules/        كل وحدة عمل قائمة بذاتها (auth, dashboard, products, categories, ...)
  components/ui/  عناصر واجهة قابلة لإعادة الاستخدام (Button, Card, Modal, Toast...)
  components/layout/  Sidebar, Topbar, ComingSoon
  layouts/        هيكل صفحات لوحة التحكم
  services/       طبقة الاتصال بـ Firestore (قابلة للاستبدال ببكند تاني لاحقًا)
  store/          Zustand (auth, ui: theme/sidebar/branch)
  hooks/          useAuth, useBranches
  routes/         حراسة المسارات (RequireAuth, RequirePermission)
  types/          الأنواع + خريطة الأدوار والصلاحيات (RBAC)
```

## المرحلة القادمة (Phase 3)

بالترتيب المتفق عليه: **المدفوعات → المخزون → التقارير**،
ثم: **العملاء → التوصيل → WhatsApp Commerce → AI → تعدد الفروع**.

قل "كمّل" وهنبني الوحدة اللي بعدها.
