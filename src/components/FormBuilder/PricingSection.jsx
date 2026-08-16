import React from 'react';
import { DollarSign, Plus, Trash2, Gift, Percent, TrendingDown } from 'lucide-react';

export default function PricingSection({ formData, onChange }) {
  const originalPrice = Number(formData.originalPrice) || 0;
  const salePrice = Number(formData.salePrice) || 0;
  const currency = formData.currency || 'دج';
  const offers = formData.quantityOffers || [];

  const discountAmount = originalPrice > salePrice ? originalPrice - salePrice : 0;
  const discountPercent = originalPrice > salePrice ? Math.round((discountAmount / originalPrice) * 100) : 0;

  const handleAddOffer = () => {
    const nextQty = offers.length + 1;
    const newOffer = {
      qty: nextQty,
      label: `${nextQty} قطع (توفير ${nextQty * 400} دج)`,
      discount: (nextQty - 1) * 400,
      badge: nextQty === 2 ? 'الأكثر طلباً ⭐' : '',
      freeShipping: nextQty >= 3
    };
    onChange('quantityOffers', [...offers, newOffer]);
  };

  const handleUpdateOffer = (index, field, value) => {
    const updated = offers.map((offer, i) => {
      if (i === index) {
        return { ...offer, [field]: value };
      }
      return offer;
    });
    onChange('quantityOffers', updated);
  };

  const handleRemoveOffer = (index) => {
    onChange('quantityOffers', offers.filter((_, i) => i !== index));
  };

  return (
    <div className="space-y-5">
      
      {/* Price Inputs */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <label className="block text-xs font-bold text-slate-300 mb-1.5 flex items-center gap-1.5">
            <DollarSign className="w-3.5 h-3.5 text-emerald-400" />
            <span>سعر البيع المخفض (Sale Price) <span className="text-red-400">*</span></span>
          </label>
          <div className="relative">
            <input
              type="number"
              value={formData.salePrice || ''}
              onChange={(e) => onChange('salePrice', Number(e.target.value))}
              placeholder="3900"
              className="w-full bg-slate-900/80 border border-slate-700 rounded-xl px-3.5 py-2.5 pl-12 text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-500 font-bold"
            />
            <span className="absolute left-3.5 top-2.5 text-xs font-bold text-slate-400">
              {currency}
            </span>
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-300 mb-1.5 flex items-center gap-1.5">
            <TrendingDown className="w-3.5 h-3.5 text-slate-400" />
            <span>السعر القديم المشطوب (Original Price)</span>
          </label>
          <div className="relative">
            <input
              type="number"
              value={formData.originalPrice || ''}
              onChange={(e) => onChange('originalPrice', Number(e.target.value))}
              placeholder="5500"
              className="w-full bg-slate-900/80 border border-slate-700 rounded-xl px-3.5 py-2.5 pl-12 text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-500 line-through text-slate-300"
            />
            <span className="absolute left-3.5 top-2.5 text-xs font-bold text-slate-400">
              {currency}
            </span>
          </div>
        </div>
      </div>

      {/* Discount Stat Badge */}
      {discountPercent > 0 && (
        <div className="bg-emerald-500/10 border border-emerald-500/20 rounded-xl p-3 flex items-center justify-between text-xs">
          <div className="flex items-center gap-2 text-emerald-400 font-bold">
            <Percent className="w-4 h-4" />
            <span>الخصم المطبق: {discountPercent}%</span>
          </div>
          <div className="text-slate-300 font-semibold">
            توفير: <span className="text-emerald-400 font-bold">{discountAmount.toLocaleString()} {currency}</span>
          </div>
        </div>
      )}

      {/* Multi-Pack Offers & Quantity Discounts */}
      <div className="pt-2 border-t border-slate-800">
        <div className="flex items-center justify-between mb-3">
          <div>
            <h4 className="text-xs font-bold text-slate-200 flex items-center gap-1.5">
              <Gift className="w-3.5 h-3.5 text-amber-400" />
              <span>عروض الكمية وتخفيض الباقات (Multi-Pack Offers)</span>
            </h4>
            <p className="text-[11px] text-slate-400">
              تشجع الزبائن على شراء أكثر من قطعة لزيادة أرباحك في كل طلب.
            </p>
          </div>
          <button
            type="button"
            onClick={handleAddOffer}
            className="flex items-center gap-1 text-xs bg-emerald-600/20 hover:bg-emerald-600/30 text-emerald-400 px-2.5 py-1.5 rounded-lg border border-emerald-500/30 font-bold transition-colors"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>إضافة عرض</span>
          </button>
        </div>

        <div className="space-y-2.5">
          {offers.map((offer, idx) => {
            const calculatedTotal = (salePrice * offer.qty) - (Number(offer.discount) || 0);
            return (
              <div key={idx} className="bg-slate-900/90 border border-slate-700/80 rounded-xl p-3 space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-md">
                    الخيار #{idx + 1} ({offer.qty} قطعة)
                  </span>
                  
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-slate-200">
                      الإجمالي: <span className="text-emerald-400">{calculatedTotal.toLocaleString()} {currency}</span>
                    </span>
                    {offers.length > 1 && (
                      <button
                        type="button"
                        onClick={() => handleRemoveOffer(idx)}
                        className="text-slate-500 hover:text-red-400 transition-colors p-1"
                        title="حذف هذا العرض"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  <div>
                    <label className="block text-[11px] text-slate-400 mb-1">العدد (الكمية)</label>
                    <input
                      type="number"
                      min={1}
                      value={offer.qty}
                      onChange={(e) => handleUpdateOffer(idx, 'qty', Number(e.target.value))}
                      className="w-full bg-slate-800 border border-slate-700 rounded-lg px-2.5 py-1.5 text-xs text-white focus:outline-none focus:ring-1 focus:ring-emerald-500"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] text-slate-400 mb-1">اسم العرض</label>
                    <input
                      type="text"
                      value={offer.label}
                      onChange={(e) => handleUpdateOffer(idx, 'label', e.target.value)}
                      placeholder="2 قطع (توفير 800 دج)"
                      className="w-full bg-slate-800 border border-slate-700 rounded-lg px-2.5 py-1.5 text-xs text-white focus:outline-none focus:ring-1 focus:ring-emerald-500"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] text-slate-400 mb-1">قيمة الخصم ({currency})</label>
                    <input
                      type="number"
                      value={offer.discount || 0}
                      onChange={(e) => handleUpdateOffer(idx, 'discount', Number(e.target.value))}
                      placeholder="800"
                      className="w-full bg-slate-800 border border-slate-700 rounded-lg px-2.5 py-1.5 text-xs text-white focus:outline-none focus:ring-1 focus:ring-emerald-500"
                    />
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-1 text-xs">
                  <div className="flex-1 min-w-[140px]">
                    <input
                      type="text"
                      value={offer.badge || ''}
                      onChange={(e) => handleUpdateOffer(idx, 'badge', e.target.value)}
                      placeholder="شارة مميزة (مثال: الأكثر طلباً ⭐)"
                      className="w-full bg-slate-800 border border-slate-700 rounded-lg px-2.5 py-1 text-[11px] text-amber-300 placeholder:text-slate-500 focus:outline-none focus:ring-1 focus:ring-emerald-500"
                    />
                  </div>

                  <label className="flex items-center gap-1.5 cursor-pointer text-[11px] text-slate-300">
                    <input
                      type="checkbox"
                      checked={!!offer.freeShipping}
                      onChange={(e) => handleUpdateOffer(idx, 'freeShipping', e.target.checked)}
                      className="rounded border-slate-700 text-emerald-600 focus:ring-emerald-500"
                    />
                    <span>🚚 توصيل مجاني لهذا العرض</span>
                  </label>
                </div>
              </div>
            );
          })}
        </div>
      </div>

    </div>
  );
}
