import React, { useState } from 'react';
import { 
  X, 
  Download, 
  Copy, 
  Check, 
  FileCode, 
  Archive, 
  Rocket, 
  CheckCircle2, 
  Globe, 
  Server,
  Zap
} from 'lucide-react';
import { exportToZip } from '../../utils/zipExporter';

export default function ExportModal({ isOpen, onClose, formData, generatedHtml }) {
  const [activeTab, setActiveTab] = useState('download'); // 'download' | 'code' | 'deploy'
  const [copied, setCopied] = useState(false);
  const [downloadingZip, setDownloadingZip] = useState(false);

  if (!isOpen) return null;

  const handleDownloadHtml = () => {
    const blob = new Blob([generatedHtml], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `product-landing-dz-${Date.now()}.html`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleDownloadZip = async () => {
    setDownloadingZip(true);
    try {
      const zipBlob = await exportToZip(formData);
      const url = URL.createObjectURL(zipBlob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `dz-ecommerce-landing-page.zip`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
    } catch (err) {
      console.error('Failed to generate zip:', err);
    } finally {
      setDownloadingZip(false);
    }
  };

  const handleCopyCode = async () => {
    try {
      await navigator.clipboard.writeText(generatedHtml);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-slate-900 border border-slate-700 rounded-2xl max-w-3xl w-full max-h-[90vh] flex flex-col shadow-2xl animate-in fade-in zoom-in duration-200">
        
        {/* Modal Header */}
        <div className="p-4 sm:p-5 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center">
              <Rocket className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-base sm:text-lg font-bold text-white">
                تصدير ونشر صفحة الهبوط (Export Landing Page)
              </h3>
              <p className="text-xs text-slate-400">
                صفحة مستقلة وجاهزة 100% للنشر والإعلانات الممولة
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="text-slate-400 hover:text-white p-1.5 rounded-lg hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Navigation */}
        <div className="px-5 pt-3 border-b border-slate-800 flex gap-2">
          <button
            type="button"
            onClick={() => setActiveTab('download')}
            className={`pb-3 px-3 text-xs font-bold border-b-2 transition-all flex items-center gap-1.5 ${
              activeTab === 'download'
                ? 'border-emerald-500 text-emerald-400'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <Download className="w-3.5 h-3.5" />
            <span>تحميل الملفات الجاهزة</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('code')}
            className={`pb-3 px-3 text-xs font-bold border-b-2 transition-all flex items-center gap-1.5 ${
              activeTab === 'code'
                ? 'border-emerald-500 text-emerald-400'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <FileCode className="w-3.5 h-3.5" />
            <span>معاينة ونسخ الكود</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('deploy')}
            className={`pb-3 px-3 text-xs font-bold border-b-2 transition-all flex items-center gap-1.5 ${
              activeTab === 'deploy'
                ? 'border-emerald-500 text-emerald-400'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <Globe className="w-3.5 h-3.5" />
            <span>دليل النشر السريع (Netlify / cPanel)</span>
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-5 overflow-y-auto flex-1 text-sm text-slate-200 space-y-4">
          
          {/* TAB 1: DOWNLOAD OPTIONS */}
          {activeTab === 'download' && (
            <div className="space-y-4">
              
              <div className="bg-emerald-500/10 border border-emerald-500/20 rounded-xl p-4 flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                <div className="text-xs space-y-1">
                  <h4 className="font-bold text-emerald-300">صفحة هبوط مستقلة وخفيفة جداً</h4>
                  <p className="text-slate-300 leading-relaxed">
                    تحتوي الصفحة المولدة على جميع الأكواد، الخطوط العربية، بيانات الـ 58 ولاية، وحساب أسعار الشحن وربط التلغرام دون الحاجة لأي مكتبات أو خوادم خلفية إضافية.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                
                {/* Option 1: Standalone HTML */}
                <div className="bg-slate-800/80 border border-slate-700 rounded-xl p-4 flex flex-col justify-between space-y-4 hover:border-emerald-500/50 transition-colors">
                  <div>
                    <div className="w-10 h-10 rounded-lg bg-blue-500/20 text-blue-400 flex items-center justify-center mb-3">
                      <FileCode className="w-5 h-5" />
                    </div>
                    <h4 className="font-bold text-white text-sm">ملف HTML مستقل (index.html)</h4>
                    <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                      ملف واحد يحتوي على الصفحة بالكامل جاهز للتشغيل في المتصفح أو رفعه على الاستضافة مباشرة.
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={handleDownloadHtml}
                    className="w-full py-2.5 px-4 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs flex items-center justify-center gap-2 transition-colors shadow-md"
                  >
                    <Download className="w-4 h-4" />
                    <span>تحميل index.html</span>
                  </button>
                </div>

                {/* Option 2: Full ZIP Package */}
                <div className="bg-slate-800/80 border border-slate-700 rounded-xl p-4 flex flex-col justify-between space-y-4 hover:border-emerald-500/50 transition-colors">
                  <div>
                    <div className="w-10 h-10 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center mb-3">
                      <Archive className="w-5 h-5" />
                    </div>
                    <h4 className="font-bold text-white text-sm">حزمة النشر الكاملة (ZIP Bundle)</h4>
                    <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                      يحتوي على <code className="text-emerald-400">index.html</code> + دليل مفصل لإطلاق الحملات الإعلانية في الجزائر.
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={handleDownloadZip}
                    disabled={downloadingZip}
                    className="w-full py-2.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center justify-center gap-2 transition-colors shadow-md disabled:opacity-50"
                  >
                    <Download className="w-4 h-4" />
                    <span>{downloadingZip ? 'جاري إنشاء الحزمة...' : 'تحميل حزمة ZIP'}</span>
                  </button>
                </div>

              </div>

            </div>
          )}

          {/* TAB 2: CODE PREVIEW & COPY */}
          {activeTab === 'code' && (
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs text-slate-400">
                  كود HTML5 و Tailwind JS الكامل ({generatedHtml.length.toLocaleString()} حرف):
                </span>

                <button
                  type="button"
                  onClick={handleCopyCode}
                  className="flex items-center gap-1.5 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold px-3 py-1.5 rounded-lg transition-colors shadow-sm"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 stroke-[3]" />
                      <span>تم نسخ الكود!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>نسخ الكود بالكامل</span>
                    </>
                  )}
                </button>
              </div>

              <div className="relative rounded-xl overflow-hidden border border-slate-700 bg-slate-950 font-mono text-xs text-slate-300 max-h-[380px] overflow-y-auto p-4" dir="ltr">
                <pre>
                  <code>{generatedHtml}</code>
                </pre>
              </div>
            </div>
          )}

          {/* TAB 3: DEPLOYMENT GUIDE */}
          {activeTab === 'deploy' && (
            <div className="space-y-3 text-xs">
              
              {/* Netlify */}
              <div className="bg-slate-800/80 border border-slate-700 rounded-xl p-3.5 space-y-1.5">
                <div className="flex items-center gap-2 text-emerald-400 font-bold text-sm">
                  <Zap className="w-4 h-4" />
                  <span>1. النشر المجاني الفوري على Netlify Drop (خلال 10 ثوانٍ)</span>
                </div>
                <p className="text-slate-300 leading-relaxed">
                  ادخل إلى <a href="https://app.netlify.com/drop" target="_blank" rel="noreferrer" className="text-blue-400 underline font-bold">Netlify Drop</a> ثم اسحب مجلد الصفحة وقم بإفلاته. ستحصل على رابط حي ومجاني فوراً مع شهادة HTTPS.
                </p>
              </div>

              {/* cPanel */}
              <div className="bg-slate-800/80 border border-slate-700 rounded-xl p-3.5 space-y-1.5">
                <div className="flex items-center gap-2 text-blue-400 font-bold text-sm">
                  <Server className="w-4 h-4" />
                  <span>2. النشر على استضافة cPanel (Hostinger, Namecheap...)</span>
                </div>
                <p className="text-slate-300 leading-relaxed">
                  افتح لوحة تحكم الاستضافة، ادخل إلى <strong>File Manager</strong> ثم مجلد <strong>public_html</strong>، وارفع ملف <code className="bg-slate-900 px-1 py-0.5 rounded text-emerald-400">index.html</code> مباشرة.
                </p>
              </div>

            </div>
          )}

        </div>

        {/* Modal Footer */}
        <div className="p-4 border-t border-slate-800 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl text-xs font-bold transition-colors"
          >
            إغلاق
          </button>
        </div>

      </div>
    </div>
  );
}
