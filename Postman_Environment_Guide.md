# دليل Postman Environments

## 📥 استيراد Environments

### الطريقة الأولى: استيراد Environment واحد

1. افتح Postman
2. اضغط على **Environments** في الشريط الجانبي
3. اضغط على **Import** في الزاوية اليمنى العليا
4. اختر ملف Environment:
   - `TODO_App_Local.postman_environment.json` - للبيئة المحلية
   - `TODO_App_Production.postman_environment.json` - للإنتاج
5. اضغط **Import**

### الطريقة الثانية: استيراد Environment مع Collection

1. عند استيراد Collection، إذا كان Environment مرتبط بها، سيتم استيراده تلقائياً
2. أو يمكنك استيراد Environment منفصلاً كما في الطريقة الأولى

## 🔧 المتغيرات المتوفرة

### TODO App - Local Environment

| المتغير | القيمة الافتراضية | الوصف |
|---------|-------------------|-------|
| `base_url` | `http://localhost:3000` | عنوان السيرفر المحلي |
| `auth_token` | (فارغ) | JWT Token - يتم حفظه تلقائياً |
| `user_id` | (فارغ) | ID المستخدم - يتم حفظه تلقائياً |
| `todo_id` | (فارغ) | ID الـ Todo - يتم حفظه تلقائياً |
| `test_email` | `test@example.com` | Email للاختبار |
| `test_password` | `password123` | Password للاختبار |

### TODO App - Production Environment

| المتغير | القيمة الافتراضية | الوصف |
|---------|-------------------|-------|
| `base_url` | `https://your-production-domain.com` | عنوان السيرفر للإنتاج |
| `auth_token` | (فارغ) | JWT Token - يتم حفظه تلقائياً |
| `user_id` | (فارغ) | ID المستخدم - يتم حفظه تلقائياً |
| `todo_id` | (فارغ) | ID الـ Todo - يتم حفظه تلقائياً |
| `test_email` | `test@example.com` | Email للاختبار |
| `test_password` | `password123` | Password للاختبار |

## 🚀 الاستخدام

### 1. تفعيل Environment

1. في الزاوية اليمنى العليا من Postman، ستجد قائمة Environments
2. اختر Environment المطلوب:
   - **TODO App - Local** للاختبار المحلي
   - **TODO App - Production** للإنتاج

### 2. تحديث القيم

#### تحديث base_url:

1. اضغط على Environment المحدد
2. اضغط على **Edit** (أيقونة القلم)
3. عدّل قيمة `base_url` حسب الحاجة
4. اضغط **Save**

#### مثال:
- Local: `http://localhost:3000`
- Development: `http://localhost:3001`
- Staging: `https://staging.example.com`
- Production: `https://api.example.com`

### 3. استخدام المتغيرات في الطلبات

المتغيرات تُستخدم تلقائياً في Collection:
- `{{base_url}}` - يستخدم في جميع URLs
- `{{auth_token}}` - يستخدم في Authorization headers
- `{{todo_id}}` - يستخدم في URLs التي تحتاج todo ID

## 🔄 Automation

### حفظ Token تلقائياً:

Collection تحتوي على **Tests** scripts تحفظ المتغيرات تلقائياً:

```javascript
// بعد Register/Login الناجح
pm.environment.set('auth_token', response.data.token);
pm.environment.set('user_id', response.data.user.id);

// بعد Create Todo الناجح
pm.environment.set('todo_id', response.data.id);
```

### استخدام المتغيرات في Pre-request Scripts:

يمكنك استخدام المتغيرات في Pre-request Scripts:

```javascript
// مثال: استخدام test_email و test_password
const email = pm.environment.get('test_email');
const password = pm.environment.get('test_password');
```

## 📝 أمثلة على الاستخدام

### مثال 1: تغيير البيئة

```javascript
// Local Development
base_url = http://localhost:3000

// Production
base_url = https://api.example.com
```

### مثال 2: استخدام متغيرات ديناميكية

```javascript
// في Pre-request Script
const timestamp = new Date().getTime();
pm.environment.set('unique_email', `user_${timestamp}@example.com`);
```

### مثال 3: تنظيف Environment

```javascript
// في Tests Script بعد الاختبار
pm.environment.unset('auth_token');
pm.environment.unset('todo_id');
```

## ⚙️ إعدادات إضافية

### إنشاء Environment جديد:

1. اضغط **+** بجانب Environments
2. أدخل الاسم (مثلاً: "TODO App - Staging")
3. أضف المتغيرات المطلوبة
4. احفظ

### نسخ Environment:

1. اضغط على Environment المطلوب
2. اضغط على **...** (ثلاث نقاط)
3. اختر **Duplicate**
4. عدّل القيم حسب الحاجة

### تصدير Environment:

1. اضغط على Environment
2. اضغط على **...** (ثلاث نقاط)
3. اختر **Export**
4. احفظ الملف

## 🔒 الأمان

### متغيرات Secret:

- `auth_token` - نوعه `secret` (لا يظهر في الشاشة)
- `test_password` - نوعه `secret` (لا يظهر في الشاشة)

### نصائح الأمان:

1. **لا تشارك** Environment files التي تحتوي على tokens حقيقية
2. استخدم **Git Ignore** لملفات Environment المحلية
3. استخدم **Secrets** للمعلومات الحساسة
4. **احذف** tokens بعد الانتهاء من الاختبار

## 🎯 Best Practices

1. **استخدم Environment منفصل** لكل بيئة (Local, Dev, Staging, Production)
2. **احفظ Environment** بعد أي تغييرات
3. **استخدم متغيرات** بدلاً من القيم المباشرة
4. **اختبر Environment** قبل الاستخدام في الإنتاج
5. **وثّق القيم** في وصف المتغيرات

## 📚 روابط مفيدة

- [Postman Environments Documentation](https://learning.postman.com/docs/sending-requests/managing-environments/)
- [Using Variables in Postman](https://learning.postman.com/docs/sending-requests/variables/)

