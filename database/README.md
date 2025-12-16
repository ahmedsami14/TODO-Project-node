# Database Migrations

هذا المجلد يحتوي على migrations قاعدة البيانات باستخدام Sequelize CLI.

## 📁 البنية

```
database/
├── config.js          # إعدادات الاتصال بقاعدة البيانات
├── migrations/         # ملفات الـ migrations
└── seeders/           # ملفات البيانات الأولية (اختياري)
```

## 🚀 الاستخدام

### تثبيت الحزم

```bash
npm install
```

### تشغيل Migrations

```bash
# تشغيل جميع الـ migrations المعلقة
npm run migrate

# أو مباشرة
npx sequelize-cli db:migrate
```

### التراجع عن Migration

```bash
# التراجع عن آخر migration
npm run migrate:undo

# التراجع عن جميع الـ migrations
npm run migrate:undo:all
```

### التحقق من حالة Migrations

```bash
# عرض حالة جميع الـ migrations
npm run migrate:status
```

### إنشاء Migration جديد

```bash
# إنشاء migration جديد
npm run migration:generate -- create-new-table

# أو مباشرة
npx sequelize-cli migration:generate --name create-new-table
```

## 📝 Migrations المتوفرة

1. **20241129000001-create-users-table.js**
   - ينشئ جدول `users`
   - يحتوي على: id, name, email, password, timestamps
   - فهرس فريد على email

2. **20241129000002-create-todos-table.js**
   - ينشئ جدول `todos`
   - يحتوي على: id, title, description, completed, user_id, timestamps
   - علاقة Foreign Key مع جدول users
   - فهارس على user_id و created_at

## 🔄 سير العمل

### في التطوير

1. قم بإنشاء migration جديد:
   ```bash
   npm run migration:generate -- add-new-column
   ```

2. عدّل ملف الـ migration في `database/migrations/`

3. شغّل الـ migration:
   ```bash
   npm run migrate
   ```

### في الإنتاج

1. تأكد من أن قاعدة البيانات موجودة
2. شغّل الـ migrations:
   ```bash
   npm run migrate
   ```

## ⚠️ ملاحظات مهمة

- **لا تعدّل migrations قديمة** - أنشئ migration جديد بدلاً من ذلك
- **احتفظ بنسخة احتياطية** قبل تشغيل migrations في الإنتاج
- **اختبر migrations** في بيئة التطوير أولاً
- استخدم `migrate:undo` بحذر في الإنتاج

## 🎯 Seeders (البيانات الأولية)

لإنشاء seeders (بيانات أولية):

```bash
# إنشاء seeder
npx sequelize-cli seed:generate --name demo-user

# تشغيل جميع seeders
npm run seed

# التراجع عن seeders
npm run seed:undo
```

