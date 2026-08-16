import React from 'react';
import { Palette, Type, Check } from 'lucide-react';

export default function ThemeSection({ formData, onChange }) {
  const colors = [
    { id: 'emerald', name: 'أخضر جزائري (DZ Green)', bg: 'bg-[#008751]', border: 'border-[#008751]' },
    { id: 'blue', name: 'أزرق ملكي (Royal Blue)', bg: 'bg-blue-600', border: 'border-blue-600' },
    { id: 'red', name: 'أحمر جذاب (Ruby Red)', bg: 'bg-[#D21034]', border: 'border-[#D21034]' },
    { id: 'amber', name: 'ذهبي / برتقالي (Amber)', bg: 'bg-amber-600', border: 'border-amber-600' },
    { id: 'slate', name: 'أسود فاخر (Onyx Slate)', bg: 'bg-slate-900', border: 'border-slate-800' },
  ];

  const fonts = [
    { id: 'cairo', name: 'خط كايرو (Cairo)', desc: 'الخط الأكثر انتشاراً واستعمالاً في صفحات الهبوط' },
    { id: 'tajawal', name: 'خط تجوال (Tajawal)', desc: 'خط أنيق وعصري ومقروء جداً على شاشات الهواتف' },
    { id: 'readex', name: 'خط ريديكس (Readex Pro)', desc: 'خط حديث ومميز للمنتجات التقنية والفاخرة' },
  ];

  return (
    <div className="space-y-5">
      
      {/* Color Preset Picker */}
      <div>
        <label className="block text-xs font-bold text-slate-300 mb-2 flex items-center gap-1.5">
          <Palette className="w-3.5 h-3.5 text-emerald-400" />
          <span>اللون الرئيسي للصفحة (Primary Accent Color)</span>
        </label>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {colors.map((c) => {
            const isSelected = (formData.themeColor || 'emerald') === c.id;
            return (
              <button
                key={c.id}
                type="button"
                onClick={() => onChange('themeColor', c.id)}
                className={`flex items-center gap-3 p-3 rounded-xl border text-right transition-all ${
                  isSelected
                    ? 'border-emerald-500 bg-slate-850 ring-2 ring-emerald-500/30'
                    : 'border-slate-700 bg-slate-900/80 hover:border-slate-600'
                }`}
              >
                <div className={`w-6 h-6 rounded-full ${c.bg} flex items-center justify-center text-white shrink-0 shadow`}>
                  {isSelected && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                </div>
                <span className="text-xs font-bold text-slate-200">{c.name}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Font Family Selector */}
      <div className="pt-2 border-t border-slate-800">
        <label className="block text-xs font-bold text-slate-300 mb-2 flex items-center gap-1.5">
          <Type className="w-3.5 h-3.5 text-blue-400" />
          <span>الخط العربي المعتمد (Typography)</span>
        </label>

        <div className="space-y-2">
          {fonts.map((f) => {
            const isSelected = (formData.fontFamily || 'cairo') === f.id;
            return (
              <button
                key={f.id}
                type="button"
                onClick={() => onChange('fontFamily', f.id)}
                className={`w-full flex items-center justify-between p-3 rounded-xl border text-right transition-all ${
                  isSelected
                    ? 'border-emerald-500 bg-slate-850 ring-2 ring-emerald-500/30'
                    : 'border-slate-700 bg-slate-900/80 hover:border-slate-600'
                }`}
              >
                <div>
                  <div className="text-xs font-bold text-slate-100">{f.name}</div>
                  <div className="text-[11px] text-slate-400 mt-0.5">{f.desc}</div>
                </div>
                {isSelected && (
                  <div className="w-5 h-5 rounded-full bg-emerald-500 text-white flex items-center justify-center">
                    <Check className="w-3 h-3 stroke-[3]" />
                  </div>
                )}
              </button>
            );
          })}
        </div>
      </div>

    </div>
  );
}
