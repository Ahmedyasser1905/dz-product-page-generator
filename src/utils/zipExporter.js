import JSZip from 'jszip';
import { generateStandaloneHTML } from './htmlGenerator';

export async function exportToZip(data) {
  const zip = new JSZip();
  const htmlContent = generateStandaloneHTML(data);

  // Add index.html
  zip.file("index.html", htmlContent);

  // Add comprehensive Algerian E-commerce Launch Guide
  const readmeContent = `# دليل تشغيل ونشر صفحة الهبوط (DZ E-Commerce Guide) 🇩🇿

مبروك! تم توليد صفحة هبوط منتجك الاحترافية بنجاح.

## 📁 محتويات هذا الملف
- \`index.html\`: صفحة الهبوط الكاملة والمستقلة، جاهزة للرفع مباشرة على أي استضافة بدون الحاجة لأي خادم أو إعدادات برمجية.

---

## 🚀 طرق النشر السريع (خلال دقيقة واحدة فقط):

### 1. الرفع على Netlify (مجاناً 100%):
1. ادخل إلى موقع [Netlify Drop](https://app.netlify.com/drop).
2. اسحب المجلد الذي يحتوي على \`index.html\` وافلته في الموقع.
3. سيعطيك رابطاً فورياً ومجانياً مع شهادة أمان HTTPS ودعم الدومين الخاص.

### 2. الرفع على استضافة cPanel (Hostinger / Namecheap / O2Switch):
1. افتح لوحة التحكم \`cPanel\` ثم توجه إلى \`File Manager\`.
2. ادخل إلى مجلد \`public_html\`.
3. ارفع ملف \`index.html\` مباشرة.

### 3. الرفع على Vercel أو Cloudflare Pages أو GitHub Pages:
- يمكنك رفع الملف مباشرة لإنشاء موقع فائق السرعة.

---

## 🤖 إعدادات إشعارات التلغرام (Telegram Bot):
1. افتح تطبيق تلغرام وابحث عن البوت الرسمي \`@BotFather\`.
2. أرسل \`/newbot\` واتبع التعليمات لإنشاء بوتك الخاص وانسخ الـ **Bot Token**.
3. للحصول على الـ **Chat ID** الخاص بك، ابحث عن بوت \`@userinfobot\` واضغط \`/start\` وسيعطيك رقم الـ ID الخاص بك.
4. أدخل الـ Token والـ Chat ID في أداة المنشئ لإعادة توليد الصفحة أو عدلها مباشرة في الكود.

---

## 📈 نصائح لزيادة المبيعات في الجزائر (DZ COD Tips):
- **سرعة الاتصال**: اتصل بالزبون خلال أقل من 15 دقيقة من تسجيل الطلب لتصل نسبة التأكيد (Confirmation Rate) إلى أكثر من 85%.
- **تسعير التوصيل**: وفر عرض "توصيل مجاني" عند شراء قطعتين أو أكثر لرفع متوسط قيمة السلة (AOV).
- **التوصيل للمكتب (Stop Desk)**: اقترح على الزبون خيار استلام الطرد من مكتب التوصيل (Yalidine, ZR Express, Maystro) لتوفير مصاريف الشحن وتسريع الاستلام.

بالتوفيق في مبيعاتكم! 🛒🚀
`;

  zip.file("README_DZ_GUIDE.md", readmeContent);

  const content = await zip.generateAsync({ type: "blob" });
  return content;
}
