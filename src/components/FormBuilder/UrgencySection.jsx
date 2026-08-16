import React from 'react';
import { Clock, Flame, Activity, Bell, AlertTriangle } from 'lucide-react';

export default function UrgencySection({ formData, onChange }) {
  return (
    <div className="space-y-4">
      
      {/* Section Overview */}
      <div className="bg-amber-500/10 border border-amber-500/20 rounded-xl p-3.5 flex items-start gap-2.5">
        <Flame className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
        <div className="text-xs">
          <h4 className="font-bold text-amber-300">عناصر التحفيز والندرة (Urgency & Scarcity)</h4>
          <p className="text-slate-400 mt-0.5 leading-relaxed">
            العناصر الاستعجالية تضاعف رغبة المشتري في اتخاذ قرار الشراء الفوري قبل نفاد المخزون أو انتهاء التخفيض.
          </p>
        </div>
      </div>

      {/* Countdown Timer Toggle & Duration */}
      <div className="bg-slate-900/80 border border-slate-700/80 rounded-xl p-3.5 space-y-3">
        <div className="flex items-center justify-between">
          <label className="flex items-center gap-2 cursor-pointer">
            <Clock className="w-4 h-4 text-emerald-400" />
            <span className="text-xs font-bold text-slate-200">تفعيل عداد التنازل لانتهاء العرض (Countdown Timer)</span>
          </label>
          <input
            type="checkbox"
            checked={!!formData.enableTimer}
            onChange={(e) => onChange('enableTimer', e.target.checked)}
            className="w-4 h-4 rounded border-slate-700 text-emerald-600 focus:ring-emerald-500"
          />
        </div>

        {formData.enableTimer && (
          <div className="pt-2 border-t border-slate-800">
            <label className="block text-[11px] text-slate-400 mb-1">
              مدة العداد بالدقائق (مثال: 180 دقيقة = 3 ساعات)
            </label>
            <input
              type="number"
              min={5}
              max={1440}
              value={formData.timerMinutes || 180}
              onChange={(e) => onChange('timerMinutes', Number(e.target.value))}
              className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:ring-1 focus:ring-emerald-500"
            />
          </div>
        )}
      </div>

      {/* Stock Scarcity Bar & Text */}
      <div className="bg-slate-900/80 border border-slate-700/80 rounded-xl p-3.5 space-y-3">
        <div className="flex items-center justify-between">
          <label className="flex items-center gap-2 cursor-pointer">
            <Activity className="w-4 h-4 text-red-400" />
            <span className="text-xs font-bold text-slate-200">تفعيل شريط ندرة المخزون (Stock Scarcity Bar)</span>
          </label>
          <input
            type="checkbox"
            checked={!!formData.enableStockBar}
            onChange={(e) => onChange('enableStockBar', e.target.checked)}
            className="w-4 h-4 rounded border-slate-700 text-emerald-600 focus:ring-emerald-500"
          />
        </div>

        {formData.enableStockBar && (
          <div className="pt-2 border-t border-slate-800 space-y-3">
            <div>
              <label className="block text-[11px] text-slate-400 mb-1">
                نص التنبيه بنفاد المخزون
              </label>
              <input
                type="text"
                value={formData.stockBadgeText || ''}
                onChange={(e) => onChange('stockBadgeText', e.target.value)}
                placeholder="الكمية المتبقية قليلة جداً - سارع بالطلب!"
                className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:ring-1 focus:ring-emerald-500"
              />
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="block text-[11px] text-slate-400 mb-1">القطع المتبقية المعروضة</label>
                <input
                  type="number"
                  min={1}
                  max={99}
                  value={formData.stockQuantity || 7}
                  onChange={(e) => onChange('stockQuantity', Number(e.target.value))}
                  className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:ring-1 focus:ring-emerald-500"
                />
              </div>
              <div>
                <label className="block text-[11px] text-slate-400 mb-1">الحد الأقصى للشريط (النسبة)</label>
                <input
                  type="number"
                  min={10}
                  max={200}
                  value={formData.stockMax || 50}
                  onChange={(e) => onChange('stockMax', Number(e.target.value))}
                  className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:ring-1 focus:ring-emerald-500"
                />
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Fake Live Order Notifications Toggle */}
      <div className="bg-slate-900/80 border border-slate-700/80 rounded-xl p-3.5 space-y-2">
        <div className="flex items-center justify-between">
          <label className="flex items-center gap-2 cursor-pointer">
            <Bell className="w-4 h-4 text-amber-400" />
            <span className="text-xs font-bold text-slate-200">إشعارات الطلبات الحية في الجزائر (Social Proof Toast)</span>
          </label>
          <input
            type="checkbox"
            checked={!!formData.enableLiveOrders}
            onChange={(e) => onChange('enableLiveOrders', e.target.checked)}
            className="w-4 h-4 rounded border-slate-700 text-emerald-600 focus:ring-emerald-500"
          />
        </div>
        <p className="text-[11px] text-slate-400">
          تنبيهات تلقائية منبثقة بأسماء ولايات جزائرية حقيقية (مثال: "قام زبون من وهران بطلب هذا المنتج للتو") لتعزيز الثقة.
        </p>
      </div>

    </div>
  );
}
