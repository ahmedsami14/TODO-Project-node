# دليل إعداد Postman Collection

## 📥 استيراد Collection

1. افتح Postman
2. اضغط على **Import** في الزاوية اليسرى العليا
3. اختر ملف `TODO_App_Backend.postman_collection.json`
4. اضغط **Import**

## 🔧 إعداد Environment Variables

### إنشاء Environment جديد:

1. اضغط على **Environments** في الشريط الجانبي
2. اضغط **+** لإنشاء environment جديد
3. اسمه: `TODO App Local` أو `TODO App Production`

### إضافة المتغيرات:

| Variable | Initial Value | Current Value |
|----------|---------------|---------------|
| `base_url` | `http://localhost:3000` | `http://localhost:3000` |
| `auth_token` | (فارغ) | (سيتم ملؤه تلقائياً) |
| `todo_id` | (فارغ) | (سيتم ملؤه تلقائياً) |

### استخدام Environment:

1. اختر Environment من القائمة المنسدلة في الزاوية اليمنى العليا
2. تأكد من تفعيله (يظهر بجانبه علامة ✓)

## 🚀 استخدام Collection

### 1. اختبار الاتصال

ابدأ بـ **Health Check** للتأكد من أن السيرفر يعمل:
```
GET /health
```

### 2. التسجيل أو تسجيل الدخول

#### أ) التسجيل (Register):
```
POST /api/auth/register
```

**Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

**ملاحظة:** بعد التسجيل الناجح، سيتم حفظ `auth_token` تلقائياً في Environment.

#### ب) تسجيل الدخول (Login):
```
POST /api/auth/login
```

**Body:**
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

**ملاحظة:** بعد تسجيل الدخول الناجح، سيتم حفظ `auth_token` تلقائياً.

### 3. استخدام Todos APIs

جميع endpoints الـ Todos تتطلب authentication. الـ token يتم إرساله تلقائياً.

#### الحصول على جميع Todos (مع Pagination):
```
GET /api/todos?page=1&limit=10
```

**Query Parameters:**
- `page` - رقم الصفحة (افتراضي: 1)
- `limit` - عدد العناصر في الصفحة (افتراضي: 10، حد أقصى: 100)

**Response Example:**
```json
{
  "success": true,
  "data": [
    { "id": 1, "title": "Todo 1", ... },
    { "id": 2, "title": "Todo 2", ... }
  ],
  "pagination": {
    "currentPage": 1,
    "itemsPerPage": 10,
    "totalItems": 50,
    "totalPages": 5,
    "hasNextPage": true,
    "hasPrevPage": false,
    "nextPage": 2,
    "prevPage": null
  }
}
```

#### الحصول على Todos مكتملة (مع Pagination):
```
GET /api/todos?completed=true&page=1&limit=10
```

#### الحصول على Todos غير مكتملة (مع Pagination):
```
GET /api/todos?completed=false&page=1&limit=10
```

#### أمثلة Pagination:
- `GET /api/todos?page=1&limit=10` - الصفحة الأولى، 10 عناصر
- `GET /api/todos?page=2&limit=20` - الصفحة الثانية، 20 عنصر
- `GET /api/todos?page=1&limit=50` - الصفحة الأولى، 50 عنصر

#### إنشاء Todo جديد:
```
POST /api/todos
```

**Body:**
```json
{
  "title": "Complete project",
  "description": "Finish the TODO app backend",
  "completed": false
}
```

**ملاحظة:** بعد الإنشاء الناجح، سيتم حفظ `todo_id` تلقائياً.

#### الحصول على Todo واحد:
```
GET /api/todos/{{todo_id}}
```

#### تحديث Todo:
```
PUT /api/todos/{{todo_id}}
```

**Body:**
```json
{
  "title": "Updated title",
  "description": "Updated description",
  "completed": true
}
```

#### حذف Todo:
```
DELETE /api/todos/{{todo_id}}
```

## 🔄 Automation Features

### حفظ Token تلقائياً:
- عند التسجيل أو تسجيل الدخول بنجاح، يتم حفظ `auth_token` تلقائياً
- جميع طلبات Todos تستخدم هذا الـ token تلقائياً

### حفظ Todo ID:
- عند إنشاء todo جديد، يتم حفظ `todo_id` تلقائياً
- يمكن استخدامه في طلبات Get/Update/Delete

## 📝 أمثلة على الاستخدام

### سيناريو كامل:

1. **Health Check** - تأكد من أن السيرفر يعمل
2. **Register** - سجل مستخدم جديد (سيحفظ token تلقائياً)
3. **Create Todo** - أنشئ todo جديد (سيحفظ todo_id تلقائياً)
4. **Get All Todos** - احصل على جميع todos مع Pagination (الصفحة الأولى)
5. **Get All Todos - Page 2** - احصل على الصفحة الثانية
6. **Get Single Todo** - احصل على todo محدد
7. **Update Todo** - حدث todo
8. **Delete Todo** - احذف todo

### أمثلة Pagination:

- **الصفحة الأولى (10 عناصر):** `GET /api/todos?page=1&limit=10`
- **الصفحة الثانية (10 عناصر):** `GET /api/todos?page=2&limit=10`
- **صفحة كبيرة (50 عنصر):** `GET /api/todos?page=1&limit=50`
- **Todos مكتملة مع Pagination:** `GET /api/todos?completed=true&page=1&limit=10`
- **Todos غير مكتملة مع Pagination:** `GET /api/todos?completed=false&page=1&limit=10`

## 📄 Pagination

### كيف تعمل Pagination:

جميع endpoints التي تعيد قوائم (Get All Todos) تدعم Pagination تلقائياً.

**Query Parameters:**
- `page` - رقم الصفحة (افتراضي: 1)
- `limit` - عدد العناصر في الصفحة (افتراضي: 10، حد أقصى: 100)

**Response Structure:**
```json
{
  "success": true,
  "data": [...],  // البيانات
  "pagination": {
    "currentPage": 1,
    "itemsPerPage": 10,
    "totalItems": 50,
    "totalPages": 5,
    "hasNextPage": true,
    "hasPrevPage": false,
    "nextPage": 2,
    "prevPage": null
  }
}
```

**معلومات Pagination:**
- `currentPage` - الصفحة الحالية
- `itemsPerPage` - عدد العناصر في الصفحة
- `totalItems` - إجمالي عدد العناصر
- `totalPages` - إجمالي عدد الصفحات
- `hasNextPage` - هل يوجد صفحة تالية؟
- `hasPrevPage` - هل يوجد صفحة سابقة؟
- `nextPage` - رقم الصفحة التالية (null إذا لم توجد)
- `prevPage` - رقم الصفحة السابقة (null إذا لم توجد)

### Collection Endpoints المتوفرة:

1. **Get All Todos** - الصفحة الأولى (10 عناصر)
2. **Get All Todos - Page 2** - الصفحة الثانية (10 عناصر)
3. **Get All Todos - Large Page** - صفحة كبيرة (50 عنصر)
4. **Get All Todos (Completed)** - Todos مكتملة مع Pagination
5. **Get All Todos (Pending)** - Todos غير مكتملة مع Pagination

## ⚠️ ملاحظات مهمة

1. **تأكد من تشغيل السيرفر** قبل إرسال الطلبات
2. **استخدم Environment** لتغيير `base_url` بسهولة
3. **Token ينتهي** بعد 7 أيام (افتراضي) - سجل دخول مرة أخرى
4. **كل مستخدم** يرى فقط todos الخاصة به
5. **Pagination** - استخدم `page` و `limit` للتنقل بين الصفحات
6. **الحد الأقصى** - لا يمكن طلب أكثر من 100 عنصر في الصفحة الواحدة

## 🔍 استكشاف الأخطاء

### خطأ 401 Unauthorized:
- تأكد من تسجيل الدخول أولاً
- تحقق من أن `auth_token` موجود في Environment
- قد يكون الـ token منتهي - سجل دخول مرة أخرى

### خطأ 404 Not Found:
- تحقق من `base_url` في Environment
- تأكد من أن السيرفر يعمل على المنفذ الصحيح

### خطأ 400 Bad Request:
- تحقق من صحة البيانات المرسلة
- راجع قواعد Validation في الـ validators

## 🎯 Tips

1. استخدم **Collection Runner** لتشغيل عدة طلبات تلقائياً
2. استخدم **Tests** tab لكتابة اختبارات مخصصة
3. استخدم **Pre-request Scripts** لإعداد بيانات ديناميكية
4. احفظ أمثلة على Responses في **Examples**

