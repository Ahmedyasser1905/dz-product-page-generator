import React from 'react';
import { Truck, ShieldCheck, MapPin, Building, Home, CheckSquare } from 'lucide-react';
import { ALGERIA_WILAYAS } from '../../data/algeriaWilayas';

export default function ShippingSection({ formData, onChange }) {
  const guarantees = formData.guarantees || [];

  return (
    <div className="space-y-4">
      
      {/* Shipping Rates Configuration */}
      <div className="bg-slate-900/80 border border-slate-700/80 rounded-xl p-3.5 space-y-3">
        <h4 className="text-xs font-bold text-slate-200 flex items-center gap-1.5">
          <Truck className="w-3.5 h-3.5 text-emerald-400" />
          <span>أسعار التوصيل الافتراضية للولايات (Shipping Pricing)</span>
        </h4>
        <p className="text-[11px] text-slate-400">
          يتم احتساب سعر التوصيل ديناميكياً لكل ولاية من الـ 58 ولاية تلقائياً عند اختيار الزبون لولايته.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
          <div>
            <label className="block text-[11px] font-bold text-slate-300 mb-1 flex items-center gap-1">
              <Home className="w-3 h-3 text-emerald-400" />
              <span>توصيل للمنزل الافتراضي (دج)</span>
            </label>
            <input
              type="number"
              value={formData.defaultHomeFee || 600}
              onChange={(e) => onChange('defaultHomeFee', Number(e.target.value))}
              placeholder="600"
              className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:ring-1 focus:ring-emerald-500 font-bold"
            />
          </div>

          <div>
            <label className="block text-[11px] font-bold text-slate-300 mb-1 flex items-center gap-1">
              <Building className="w-3 h-3 text-blue-400" />
              <span>توصيل للمكتب Stop Desk الافتراضي (دج)</span>
            </label>
            <input
              type="number"
              value={formData.defaultDeskFee || 350}
              onChange={(e) => onChange('defaultDeskFee', Number(e.target.value))}
              placeholder="350"
              className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:ring-1 focus:ring-emerald-500 font-bold"
            />
          </div>
        </div>
      </div>

      {/* 58 Wilayas Badge */}
      <div className="bg-emerald-500/10 border border-emerald-500/20 rounded-xl p-3 flex items-center justify-between text-xs">
        <div className="flex items-center gap-2 text-emerald-400 font-bold">
          <MapPin className="w-4 h-4" />
          <span>قاعدة بيانات الـ 58 ولاية مدمجة بالكامل 🇩🇿</span>
        </div>
        <span className="text-[11px] text-slate-400">
          من 01 أدرار إلى 58 المنيعة
        </span>
      </div>

      {/* Guarantees Section */}
      <div className="bg-slate-900/80 border border-slate-700/80 rounded-xl p-3.5 space-y-3">
        <h4 className="text-xs font-bold text-slate-200 flex items-center gap-1.5">
          <ShieldCheck className="w-3.5 h-3.5 text-amber-400" />
          <span>بطاقات الثقة والضمانات (Guarantees)</span>
        </h4>
        <p className="text-[11px] text-slate-400">
          تظهر أسفل استمارة الطلب لتطمين المشتري بشأن سياسة الاستبدال والدفع بعد المعاينة.
        </p>

        <div className="space-y-2">
          {guarantees.map((g, idx) => (
            <div key={idx} className="bg-slate-800/80 border border-slate-700 rounded-lg p-2.5 space-y-1">
              <input
                type="text"
                value={g.title}
                onChange={(e) => {
                  const updated = [...guarantees];
                  updated[idx] = { ...updated[idx], title: e.target.value };
                  onChange('guarantees', updated);
                }}
                className="w-full bg-slate-900 border border-slate-700 rounded px-2 py-1 text-xs font-bold text-white focus:outline-none focus:ring-1 focus:ring-emerald-500"
              />
              <input
                type="text"
                value={g.desc || ''}
                onChange={(e) => {
                  const updated = [...guarantees];
                  updated[idx] = { ...updated[idx], desc: e.target.value };
                  onChange('guarantees', updated);
                }}
                className="w-full bg-slate-900 border border-slate-700 rounded px-2 py-1 text-[11px] text-slate-300 focus:outline-none focus:ring-1 focus:ring-emerald-500"
              />
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
