import React, { useRef } from 'react';
import { Smartphone, Monitor, RefreshCw, Wifi, Battery, Shield, ExternalLink } from 'lucide-react';

export default function DeviceFrame({ 
  viewMode, 
  generatedHtml, 
  onRefresh,
  onOpenLiveTab 
}) {
  const iframeRef = useRef(null);

  const handleManualRefresh = () => {
    if (iframeRef.current) {
      iframeRef.current.srcdoc = generatedHtml;
    }
    if (onRefresh) onRefresh();
  };

  return (
    <div className="h-full flex flex-col items-center justify-center p-2 sm:p-4 bg-slate-950/60 rounded-2xl border border-slate-800">
      
      {/* Top Device Bar Controls */}
      <div className="w-full flex items-center justify-between pb-3 text-xs text-slate-400">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
          <span className="font-bold text-slate-300">
            {viewMode === 'mobile' ? 'معاينة شاشة الهاتف الذكي (Mobile 390px)' : 'معاينة شاشة الحاسوب (Desktop 100%)'}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleManualRefresh}
            className="flex items-center gap-1 bg-slate-800 hover:bg-slate-700 text-slate-300 px-2.5 py-1 rounded-lg text-[11px] font-medium transition-colors"
            title="إعادة تحميل المعاينة"
          >
            <RefreshCw className="w-3 h-3" />
            <span>تحديث</span>
          </button>
          <button
            type="button"
            onClick={onOpenLiveTab}
            className="flex items-center gap-1 bg-slate-800 hover:bg-slate-700 text-slate-300 px-2.5 py-1 rounded-lg text-[11px] font-medium transition-colors"
            title="فتح في تبويب خارجي"
          >
            <ExternalLink className="w-3 h-3 text-blue-400" />
            <span>نافذة كاملة</span>
          </button>
        </div>
      </div>

      {/* Frame Container */}
      <div className="w-full flex-1 flex items-center justify-center overflow-hidden min-h-[560px]">
        {viewMode === 'mobile' ? (
          /* Mobile Phone Mockup */
          <div className="relative w-full max-w-[400px] h-[720px] bg-slate-900 rounded-[44px] p-3 shadow-2xl border-4 border-slate-700 flex flex-col ring-1 ring-slate-800">
            
            {/* Top Speaker Notch & Camera */}
            <div className="absolute top-4 left-1/2 -translate-x-1/2 w-28 h-5 bg-slate-950 rounded-full flex items-center justify-center gap-2 z-20 shadow-inner">
              <div className="w-10 h-1 bg-slate-800 rounded-full"></div>
              <div className="w-2.5 h-2.5 bg-slate-800 rounded-full border border-slate-700"></div>
            </div>

            {/* Mobile Status Bar */}
            <div className="pt-2 px-6 pb-1 flex items-center justify-between text-[10px] text-slate-400 font-mono z-10 select-none">
              <span>21:30</span>
              <div className="flex items-center gap-1.5">
                <span className="text-[9px] font-bold text-emerald-400">4G DZ</span>
                <Wifi className="w-3 h-3" />
                <Battery className="w-3.5 h-3.5 text-emerald-400" />
              </div>
            </div>

            {/* Iframe Viewport */}
            <div className="flex-1 w-full bg-white rounded-[32px] overflow-hidden shadow-inner relative">
              <iframe
                ref={iframeRef}
                title="Mobile Live Preview"
                srcDoc={generatedHtml}
                className="w-full h-full border-0 bg-white"
                sandbox="allow-scripts allow-same-origin allow-modals allow-forms"
              />
            </div>

            {/* Bottom Home Indicator Bar */}
            <div className="pt-2 pb-1 flex justify-center">
              <div className="w-28 h-1 bg-slate-600 rounded-full"></div>
            </div>

          </div>
        ) : (
          /* Desktop Browser Mockup */
          <div className="w-full h-full max-h-[740px] bg-slate-900 rounded-2xl border border-slate-700 shadow-2xl flex flex-col overflow-hidden">
            
            {/* Browser Top Navigation Bar */}
            <div className="bg-slate-800/90 border-b border-slate-700 px-4 py-2.5 flex items-center justify-between">
              <div className="flex items-center gap-1.5">
                <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
                <div className="w-3 h-3 rounded-full bg-amber-500/80"></div>
                <div className="w-3 h-3 rounded-full bg-emerald-500/80"></div>
              </div>

              <div className="bg-slate-950/80 border border-slate-700 text-slate-400 text-xs px-6 py-1 rounded-lg flex items-center gap-2 max-w-sm w-full justify-center font-mono">
                <Shield className="w-3 h-3 text-emerald-400" />
                <span className="truncate">https://store-dz.com/product</span>
              </div>

              <div className="w-12"></div>
            </div>

            {/* Iframe Viewport */}
            <div className="flex-1 w-full bg-white overflow-hidden">
              <iframe
                ref={iframeRef}
                title="Desktop Live Preview"
                srcDoc={generatedHtml}
                className="w-full h-full border-0 bg-white"
                sandbox="allow-scripts allow-same-origin allow-modals allow-forms"
              />
            </div>

          </div>
        )}
      </div>

    </div>
  );
}
