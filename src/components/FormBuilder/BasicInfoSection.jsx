import React from 'react';
import { Type, Sparkles, Phone, Tag, ShoppingBag, ShieldCheck, Store, Image as ImageIcon, Eye } from 'lucide-react';

export default function BasicInfoSection({ formData, onChange }) {
  return (
    <div className="space-y-4">
      
      {/* Store Branding Box (DZ / متجرنا) */}
      <div className="bg-slate-900/90 border border-slate-700/80 rounded-xl p-3.5 space-y-3">
        <div className="flex items-center justify-between">
          <h4 className="text-xs font-bold text-slate-200 flex items-center gap-1.5">
            <Store className="w-3.5 h-3.5 text-emerald-400" />
            <span>هوية المتجر والشعار (Store Branding)</span>
          </h4>
          <label className="flex items-center gap-1.5 text-[11px] text-slate-300 cursor-pointer">
            <input
              type="checkbox"
              checked={formData.showStoreHeader !== false}
              onChange={(e) => onChange('showStoreHeader', e.target.checked)}
              className="rounded border-slate-700 text-emerald-600 focus:ring-emerald-500"
            />
            <span>إظهار شريط المتجر العلوي</span>
          </label>
        </div>

        {formData.showStoreHeader !== false && (
          <div className="space-y-3 pt-1">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              {/* Store Badge (DZ / 🇩🇿) */}
              <div>
                <label className="block text-[11px] font-bold text-slate-300 mb-1">
                  رمز الشعار (Badge)
                </label>
                <input
                  type="text"
                  value={formData.storeBadgeText ?? 'DZ'}
                  onChange={(e) => onChange('storeBadgeText', e.target.value)}
                  placeholder="DZ أو 🇩🇿"
                  className="w-full bg-slate-800 border border-slate-700 rounded-lg px-2.5 py-1.5 text-xs text-white focus:outline-none focus:ring-1 focus:ring-emerald-500 font-black text-center"
                />
              </div>

              {/* Store Name (متجرنا) */}
              <div className="sm:col-span-2">
                <label className="block text-[11px] font-bold text-slate-300 mb-1">
                  اسم المتجر (Store Name)
                </label>
                <input
                  type="text"
                  value={formData.storeName ?? 'متجرنا'}
                  onChange={(e) => onChange('storeName', e.target.value)}
                  placeholder="مثال: متجر النخبة أو متجرنا"
                  className="w-full bg-slate-800 border border-slate-700 rounded-lg px-2.5 py-1.5 text-xs text-white focus:outline-none focus:ring-1 focus:ring-emerald-500 font-bold"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {/* Store Logo Image URL (Optional) */}
              <div>
                <label className="block text-[11px] text-slate-300 mb-1 flex items-center gap-1">
                  <ImageIcon className="w-3 h-3 text-slate-400" />
                  <span>رابط صورة الشعار (Logo Image - اختياري)</span>
                </label>
                <input
                  type="url"
                  value={formData.storeLogoUrl || ''}
                  onChange={(e) => onChange('storeLogoUrl', e.target.value)}
                  placeholder="https://... (اختياري)"
                  className="w-full bg-slate-800 border border-slate-700 rounded-lg px-2.5 py-1.5 text-xs text-slate-200 focus:outline-none focus:ring-1 focus:ring-emerald-500 text-left"
                  dir="ltr"
                />
              </div>

              {/* Verified Badge Text */}
              <div>
                <label className="block text-[11px] text-slate-300 mb-1 flex items-center gap-1">
                  <ShieldCheck className="w-3 h-3 text-emerald-400" />
                  <span>نص شارة التوثيق</span>
                </label>
                <input
                  type="text"
                  value={formData.storeVerifiedBadge ?? 'متجر معتمد'}
                  onChange={(e) => onChange('storeVerifiedBadge', e.target.value)}
                  placeholder="متجر معتمد"
                  className="w-full bg-slate-800 border border-slate-700 rounded-lg px-2.5 py-1.5 text-xs text-slate-200 focus:outline-none focus:ring-1 focus:ring-emerald-500"
                />
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Product Title */}
      <div>
        <label className="block text-xs font-bold text-slate-300 mb-1.5 flex items-center gap-1.5">
          <Type className="w-3.5 h-3.5 text-emerald-400" />
          <span>عنوان المنتج الرئيسي (Headline) <span className="text-red-400">*</span></span>
        </label>
        <textarea
          rows={2}
          value={formData.title || ''}
          onChange={(e) => onChange('title', e.target.value)}
          placeholder="مثال: ساعة Ultra 9 Pro الذكية الأصلية مع 3 أحزمة مجانية..."
          className="w-full bg-slate-900/80 border border-slate-700 rounded-xl px-3.5 py-2.5 text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-500"
        />
        <p className="text-[11px] text-slate-400 mt-1">
          العنوان الواضح والجذاب يزيد نسبة المبيعات بأكثر من 40%.
        </p>
      </div>

      {/* Subtitle / Catchphrase */}
      <div>
        <label className="block text-xs font-bold text-slate-300 mb-1.5 flex items-center gap-1.5">
          <Sparkles className="w-3.5 h-3.5 text-amber-400" />
          <span>الوصف المختصر أو الجملة التسويقية (Subtitle)</span>
        </label>
        <input
          type="text"
          value={formData.subtitle || ''}
          onChange={(e) => onChange('subtitle', e.target.value)}
          placeholder="مثال: المساعد الرياضي والشخصي المثالي - تدعم المكالمات ومقاومة للماء"
          className="w-full bg-slate-900/80 border border-slate-700 rounded-xl px-3.5 py-2.5 text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-500"
        />
      </div>

      {/* Category & Badge Text */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <label className="block text-xs font-bold text-slate-300 mb-1.5 flex items-center gap-1.5">
            <Tag className="w-3.5 h-3.5 text-blue-400" />
            <span>تصنيف المنتج</span>
          </label>
          <input
            type="text"
            value={formData.categoryName || ''}
            onChange={(e) => onChange('categoryName', e.target.value)}
            placeholder="مثال: إلكترونيات وساعات"
            className="w-full bg-slate-900/80 border border-slate-700 rounded-xl px-3.5 py-2.5 text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-500"
          />
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-300 mb-1.5 flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-red-400" />
            <span>نص الشارة الترويجية (Badge)</span>
          </label>
          <input
            type="text"
            value={formData.badgeText || ''}
            onChange={(e) => onChange('badgeText', e.target.value)}
            placeholder="مثال: 🔥 الأكثر طلباً في الجزائر"
            className="w-full bg-slate-900/80 border border-slate-700 rounded-xl px-3.5 py-2.5 text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-500"
          />
        </div>
      </div>

      {/* Store Phone / WhatsApp */}
      <div>
        <label className="block text-xs font-bold text-slate-300 mb-1.5 flex items-center gap-1.5">
          <Phone className="w-3.5 h-3.5 text-emerald-400" />
          <span>رقم هاتف المتجر / خدمة العملاء</span>
        </label>
        <input
          type="tel"
          dir="ltr"
          value={formData.storePhone || ''}
          onChange={(e) => onChange('storePhone', e.target.value)}
          placeholder="0550123456"
          className="w-full bg-slate-900/80 border border-slate-700 rounded-xl px-3.5 py-2.5 text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-500 text-right"
        />
        <p className="text-[11px] text-slate-400 mt-1">
          يظهر في أعلى الصفحة وداخل نافذة تأكيد الطلب للمحادثة الفورية عبر واتساب.
        </p>
      </div>

      {/* Top Trust Banner Text */}
      <div>
        <label className="block text-xs font-bold text-slate-300 mb-1.5 flex items-center gap-1.5">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
          <span>نص الشريط العلوي للثقة (Trust Bar)</span>
        </label>
        <input
          type="text"
          value={formData.trustBannerText || ''}
          onChange={(e) => onChange('trustBannerText', e.target.value)}
          placeholder="🚚 توصيل سريع لـ 58 ولاية | 💵 الدفع عند الاستلام بعد المعاينة"
          className="w-full bg-slate-900/80 border border-slate-700 rounded-xl px-3.5 py-2.5 text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-500"
        />
      </div>

      {/* CTA Button Text */}
      <div>
        <label className="block text-xs font-bold text-slate-300 mb-1.5 flex items-center gap-1.5">
          <ShoppingBag className="w-3.5 h-3.5 text-emerald-400" />
          <span>نص زر الطلب الرئيسي (CTA Button)</span>
        </label>
        <input
          type="text"
          value={formData.ctaButtonText || ''}
          onChange={(e) => onChange('ctaButtonText', e.target.value)}
          placeholder="اضغط هنا للطلب الآن والدفع عند الاستلام 🛒"
          className="w-full bg-slate-900/80 border border-slate-700 rounded-xl px-3.5 py-2.5 text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-500"
        />
      </div>

    </div>
  );
}
