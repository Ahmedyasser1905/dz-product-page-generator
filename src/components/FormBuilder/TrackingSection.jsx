import React from 'react';
import { Target, BarChart2, Radio } from 'lucide-react';

export default function TrackingSection({ formData, onChange }) {
  return (
    <div className="space-y-4">
      
      {/* Header Info */}
      <div className="bg-gradient-to-br from-purple-900/30 to-indigo-900/20 border border-purple-800/40 rounded-xl p-3.5 flex items-start gap-2.5">
        <Target className="w-5 h-5 text-purple-400 shrink-0 mt-0.5" />
        <div className="text-xs">
          <h4 className="font-bold text-purple-300">أكواد التتبع وبيكسل الإعلانات (Ad Tracking Pixels)</h4>
          <p className="text-slate-400 mt-0.5 leading-relaxed">
            قم بإدخال معرفات البيكسل ليتم تتبع أحداث الشراء (Purchase / PlaceAnOrder) تلقائياً لتحسين استهداف حملاتك الإعلانية على فيسبوك وتيك توك.
          </p>
        </div>
      </div>

      {/* Facebook / Meta Pixel */}
      <div>
        <label className="block text-xs font-bold text-slate-300 mb-1.5 flex items-center gap-1.5">
          <BarChart2 className="w-3.5 h-3.5 text-blue-400" />
          <span>Meta / Facebook Pixel ID <span className="text-slate-400">(معرف بيكسل فيسبوك)</span></span>
        </label>
        <input
          type="text"
          dir="ltr"
          value={formData.facebookPixelId || ''}
          onChange={(e) => onChange('facebookPixelId', e.target.value)}
          placeholder="مثال: 123456789012345"
          className="w-full bg-slate-900/80 border border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-slate-100 font-mono placeholder:text-slate-600 focus:outline-none focus:ring-2 focus:ring-purple-500 text-left"
        />
        <p className="text-[10px] text-slate-400 mt-1">
          يتم تشغيل حدث <code className="text-emerald-400">fbq('track', 'Purchase', &#123; value, currency: 'DZD' &#125;)</code> فور تأكيد الطلب.
        </p>
      </div>

      {/* TikTok Pixel */}
      <div>
        <label className="block text-xs font-bold text-slate-300 mb-1.5 flex items-center gap-1.5">
          <Radio className="w-3.5 h-3.5 text-pink-400" />
          <span>TikTok Pixel ID <span className="text-slate-400">(معرف بيكسل تيك توك)</span></span>
        </label>
        <input
          type="text"
          dir="ltr"
          value={formData.tiktokPixelId || ''}
          onChange={(e) => onChange('tiktokPixelId', e.target.value)}
          placeholder="مثال: C6A1B2C3D4E5F6G7H8"
          className="w-full bg-slate-900/80 border border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-slate-100 font-mono placeholder:text-slate-600 focus:outline-none focus:ring-2 focus:ring-purple-500 text-left"
        />
        <p className="text-[10px] text-slate-400 mt-1">
          يتم تشغيل حدث <code className="text-pink-400">ttq.track('PlaceAnOrder')</code> عند إرسال استمارة الشراء.
        </p>
      </div>

    </div>
  );
}
