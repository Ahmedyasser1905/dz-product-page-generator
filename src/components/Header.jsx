import React from 'react';
import { 
  Sparkles, 
  Smartphone, 
  Monitor, 
  Download, 
  ExternalLink, 
  Code, 
  Boxes,
  Zap
} from 'lucide-react';
import { PRODUCT_PRESETS } from '../data/defaultPresets';

export default function Header({ 
  selectedPresetId, 
  onSelectPreset, 
  viewMode, 
  setViewMode, 
  onOpenExportModal,
  onOpenLiveTab
}) {
  return (
    <header className="bg-slate-900 border-b border-slate-800 text-white sticky top-0 z-30 shadow-md">
      <div className="max-w-7xl mx-auto px-4 py-3 flex flex-wrap items-center justify-between gap-4">
        
        {/* Logo & Branding */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-emerald-600 to-green-400 flex items-center justify-center shadow-lg shadow-emerald-500/20 text-white font-black text-xl">
            🇩🇿
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="font-black text-base md:text-lg tracking-tight text-white flex items-center gap-1.5">
                <span>مولد صفحات الهبوط</span>
                <span className="text-xs bg-emerald-500/20 text-emerald-400 px-2 py-0.5 rounded-md border border-emerald-500/30">
                  DZ Style COD
                </span>
              </h1>
            </div>
            <p className="text-xs text-slate-400 hidden sm:block">
              أداة إنشاء صفحات منتجات احترافية ومحولة للتجارة الإلكترونية الجزائرية
            </p>
          </div>
        </div>

        {/* Presets & View Controls */}
        <div className="flex items-center flex-wrap gap-2.5">
          
          {/* Preset Selector */}
          <div className="flex items-center bg-slate-800/90 border border-slate-700 rounded-xl p-1 text-xs">
            <span className="text-slate-400 px-2 flex items-center gap-1 font-medium hidden sm:flex">
              <Boxes className="w-3.5 h-3.5 text-amber-400" />
              قوالب جاهزة:
            </span>
            <select 
              value={selectedPresetId} 
              onChange={(e) => onSelectPreset(e.target.value)}
              aria-label="اختر قالباً جاهزاً"
              className="bg-slate-900 text-slate-200 text-xs rounded-lg px-2.5 py-1.5 border border-slate-700 focus:outline-none focus:ring-1 focus:ring-emerald-500 cursor-pointer"
            >
              {PRODUCT_PRESETS.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name}
                </option>
              ))}
            </select>
          </div>

          {/* View Mode Toggle (Mobile / Desktop) */}
          <div className="flex bg-slate-800/90 border border-slate-700 rounded-xl p-1">
            <button
              type="button"
              onClick={() => setViewMode('mobile')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                viewMode === 'mobile' 
                  ? 'bg-emerald-600 text-white shadow-sm' 
                  : 'text-slate-400 hover:text-white'
              }`}
              title="معاينة الهاتف المحمول"
            >
              <Smartphone className="w-4 h-4" />
              <span className="hidden sm:inline">الهاتف</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode('desktop')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                viewMode === 'desktop' 
                  ? 'bg-emerald-600 text-white shadow-sm' 
                  : 'text-slate-400 hover:text-white'
              }`}
              title="معاينة شاشة الحاسوب"
            >
              <Monitor className="w-4 h-4" />
              <span className="hidden sm:inline">الحاسوب</span>
            </button>
          </div>

          {/* External Live Preview */}
          <button
            type="button"
            onClick={onOpenLiveTab}
            className="flex items-center gap-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 px-3 py-2 rounded-xl text-xs font-bold border border-slate-700 transition-colors"
            title="معاينة في تبويب جديد مستقل"
          >
            <ExternalLink className="w-3.5 h-3.5 text-blue-400" />
            <span className="hidden md:inline">تبويب جديد</span>
          </button>

          {/* Export Action Button */}
          <button
            type="button"
            onClick={onOpenExportModal}
            className="flex items-center gap-2 bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-600 hover:to-green-700 text-white px-4 py-2 rounded-xl text-xs md:text-sm font-black shadow-lg shadow-emerald-900/30 transition-all active:scale-95"
          >
            <Download className="w-4 h-4" />
            <span>تصدير الصفحة (HTML/ZIP)</span>
          </button>

        </div>

      </div>
    </header>
  );
}
