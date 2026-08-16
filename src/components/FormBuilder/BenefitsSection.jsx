import React from 'react';
import { CheckCircle, Plus, Trash2, HelpCircle } from 'lucide-react';

export default function BenefitsSection({ formData, onChange }) {
  const benefits = formData.benefits || [];

  const handleAddBenefit = () => {
    const newBenefit = {
      id: 'b_' + Date.now(),
      title: 'ميزة جديدة ومفيدة للمنتج',
      desc: 'شرح بسيط لكيفية استفادة الزبون الجزائري من هذه الخاصية.'
    };
    onChange('benefits', [...benefits, newBenefit]);
  };

  const handleUpdateBenefit = (index, field, value) => {
    const updated = benefits.map((b, i) => {
      if (i === index) {
        return { ...b, [field]: value };
      }
      return b;
    });
    onChange('benefits', updated);
  };

  const handleRemoveBenefit = (index) => {
    onChange('benefits', benefits.filter((_, i) => i !== index));
  };

  return (
    <div className="space-y-4">
      
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <label className="block text-xs font-bold text-slate-300 flex items-center gap-1.5">
            <CheckCircle className="w-3.5 h-3.5 text-emerald-400" />
            <span>مميزات وفوائد المنتج (Benefits Checklist)</span>
          </label>
          <p className="text-[11px] text-slate-400 mt-0.5">
            قائمة المميزات بالرموز الخضراء (✓) هي أكثر ما يقرأه الزبائن قبل اتخاذ قرار الشراء.
          </p>
        </div>
        <button
          type="button"
          onClick={handleAddBenefit}
          className="flex items-center gap-1 text-xs bg-emerald-600/20 hover:bg-emerald-600/30 text-emerald-400 px-3 py-1.5 rounded-lg border border-emerald-500/30 font-bold transition-colors shrink-0"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>إضافة ميزة</span>
        </button>
      </div>

      {/* Benefits List */}
      <div className="space-y-3">
        {benefits.length === 0 ? (
          <div className="text-center py-6 bg-slate-900/40 rounded-xl border border-slate-800 text-xs text-slate-500">
            لم تضف أي مميزات بعد. اضغط "إضافة ميزة" لإبراز نقاط قوة منتجك.
          </div>
        ) : (
          benefits.map((b, idx) => (
            <div key={b.id || idx} className="bg-slate-900/90 border border-slate-700/80 rounded-xl p-3 space-y-2 relative group">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-bold text-emerald-400 flex items-center gap-1">
                  <CheckCircle className="w-3.5 h-3.5" />
                  الميزة #{idx + 1}
                </span>
                <button
                  type="button"
                  onClick={() => handleRemoveBenefit(idx)}
                  className="text-slate-500 hover:text-red-400 p-1 transition-colors"
                  title="حذف هذه الميزة"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>

              <div>
                <input
                  type="text"
                  value={b.title}
                  onChange={(e) => handleUpdateBenefit(idx, 'title', e.target.value)}
                  placeholder="عنوان الميزة (مثال: محرك جبار 1000 واط)"
                  className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-1.5 text-xs font-bold text-white placeholder:text-slate-500 focus:outline-none focus:ring-1 focus:ring-emerald-500"
                />
              </div>

              <div>
                <textarea
                  rows={2}
                  value={b.desc || ''}
                  onChange={(e) => handleUpdateBenefit(idx, 'desc', e.target.value)}
                  placeholder="شرح تفصيلي ومبسط..."
                  className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-1.5 text-xs text-slate-200 placeholder:text-slate-500 focus:outline-none focus:ring-1 focus:ring-emerald-500"
                />
              </div>
            </div>
          ))
        )}
      </div>

    </div>
  );
}
