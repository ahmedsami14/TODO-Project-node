# دليل استخدام Pagination Helper

## 📍 الموقع
`app/core/helpers/pagination.helper.js`

## 🎯 الوظيفة
Helper functions للتعامل مع Pagination في جميع الـ Controllers

## 📦 الدوال المتوفرة

### 1. `parsePaginationParams(query, options)`
تحليل معاملات Pagination من query string

**المعاملات:**
- `query` - Request query object
- `options` - خيارات (اختياري):
  - `defaultPage` - رقم الصفحة الافتراضي (افتراضي: 1)
  - `defaultLimit` - عدد العناصر في الصفحة (افتراضي: 10)
  - `maxLimit` - الحد الأقصى للعناصر (افتراضي: 100)

**الإرجاع:**
```javascript
{
  page: 1,      // رقم الصفحة الحالية
  limit: 10,   // عدد العناصر في الصفحة
  offset: 0     // عدد العناصر المراد تخطيها
}
```

### 2. `formatPaginationResponse(data, page, limit, total)`
تنسيق Response مع معلومات Pagination

**المعاملات:**
- `data` - البيانات المراد إرجاعها
- `page` - رقم الصفحة الحالية
- `limit` - عدد العناصر في الصفحة
- `total` - إجمالي عدد العناصر

**الإرجاع:**
```javascript
{
  data: [...],  // البيانات
  pagination: {
    currentPage: 1,
    itemsPerPage: 10,
    totalItems: 50,
    totalPages: 5,
    hasNextPage: true,
    hasPrevPage: false,
    nextPage: 2,
    prevPage: null
  }
}
```

### 3. `getPaginationMeta(page, limit, total)`
الحصول على معلومات Pagination فقط (بدون البيانات)

**الإرجاع:**
```javascript
{
  currentPage: 1,
  itemsPerPage: 10,
  totalItems: 50,
  totalPages: 5,
  hasNextPage: true,
  hasPrevPage: false,
  nextPage: 2,
  prevPage: null
}
```

## 💻 أمثلة الاستخدام

### مثال 1: استخدام في Controller

```javascript
const { parsePaginationParams, formatPaginationResponse } = require('../../../core/helpers/pagination.helper');

const getItems = async (req, res, next) => {
  try {
    // Parse pagination parameters
    const { page, limit, offset } = parsePaginationParams(req.query, {
      defaultPage: 1,
      defaultLimit: 10,
      maxLimit: 100
    });

    // Get data with pagination from service
    const { items, total } = await itemService.getItems({
      limit,
      offset
    });

    // Format response
    const response = formatPaginationResponse(items, page, limit, total);

    res.status(200).json({
      success: true,
      ...response
    });
  } catch (error) {
    next(error);
  }
};
```

### مثال 2: استخدام في Service (Sequelize)

```javascript
const getItems = async (filters = {}, pagination = {}) => {
  const where = {};

  // Apply filters
  if (filters.status) {
    where.status = filters.status;
  }

  const { limit, offset } = pagination;

  // Get total count
  const total = await Item.count({ where });

  // Get paginated items
  const items = await Item.findAll({
    where,
    order: [['createdAt', 'DESC']],
    limit: limit ? parseInt(limit) : undefined,
    offset: offset ? parseInt(offset) : undefined
  });

  return {
    items,
    total
  };
};
```

### مثال 3: استخدام مع Query Parameters

**Request:**
```
GET /api/items?page=2&limit=20
```

**في Controller:**
```javascript
const { page, limit, offset } = parsePaginationParams(req.query);
// page = 2, limit = 20, offset = 20
```

### مثال 4: Response Format

**Request:**
```
GET /api/todos?page=1&limit=10
```

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "title": "Todo 1",
      "completed": false
    },
    ...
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

## 🔧 التخصيص

### تغيير القيم الافتراضية:

```javascript
const { page, limit, offset } = parsePaginationParams(req.query, {
  defaultPage: 1,      // الصفحة الأولى
  defaultLimit: 20,    // 20 عنصر في الصفحة
  maxLimit: 50         // حد أقصى 50 عنصر
});
```

### استخدام بدون Pagination (اختياري):

```javascript
// إذا لم يتم تمرير page أو limit، لن يتم تطبيق pagination
const { page, limit, offset } = parsePaginationParams(req.query);

if (page && limit) {
  // Apply pagination
  const { items, total } = await service.getItems({ limit, offset });
  const response = formatPaginationResponse(items, page, limit, total);
} else {
  // Get all items without pagination
  const items = await service.getAllItems();
  res.json({ success: true, data: items });
}
```

## 📝 Query Parameters المدعومة

| Parameter | Type | Default | Description |
|-----------|------|---------|-------------|
| `page` | Number | 1 | رقم الصفحة |
| `limit` | Number | 10 | عدد العناصر في الصفحة |

**أمثلة:**
- `?page=1&limit=10` - الصفحة الأولى، 10 عناصر
- `?page=2&limit=20` - الصفحة الثانية، 20 عنصر
- `?page=1` - الصفحة الأولى، القيمة الافتراضية (10 عناصر)
- `?limit=50` - 50 عنصر، الصفحة الأولى

## ⚠️ ملاحظات مهمة

1. **الحد الأقصى:** `maxLimit` يمنع طلب عدد كبير جداً من العناصر
2. **Validation:** يتم التحقق من القيم تلقائياً (لا يمكن page < 1)
3. **Offset Calculation:** يتم حساب offset تلقائياً: `(page - 1) * limit`
4. **Total Count:** يجب حساب `total` في Service للحصول على معلومات Pagination الصحيحة

## 🎯 Best Practices

1. استخدم Pagination دائماً للقوائم الكبيرة
2. حدد `maxLimit` مناسب (مثلاً 100)
3. احسب `total` في Service للحصول على معلومات دقيقة
4. استخدم `formatPaginationResponse` لتنسيق موحد للـ Responses

