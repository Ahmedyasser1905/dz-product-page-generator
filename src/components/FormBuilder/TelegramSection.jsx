import React, { useState } from 'react';
import { Send, Key, MessageSquare, CheckCircle, AlertCircle, HelpCircle, ExternalLink, RefreshCw } from 'lucide-react';
import { testTelegramConnection } from '../../utils/telegramTester';

export default function TelegramSection({ formData, onChange }) {
  const [testing, setTesting] = useState(false);
  const [testResult, setTestResult] = useState(null);
  const [showHelp, setShowHelp] = useState(false);

  const handleTest = async () => {
    setTesting(true);
    setTestResult(null);

    const result = await testTelegramConnection(
      formData.telegramBotToken,
      formData.telegramChatId
    );

    setTestResult(result);
    setTesting(false);
  };

  return (
    <div className="space-y-4">
      
      {/* Header Info */}
      <div className="bg-gradient-to-br from-blue-900/30 to-indigo-900/20 border border-blue-800/40 rounded-xl p-3.5">
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-center gap-2 text-blue-400 font-bold text-xs">
            <Send className="w-4 h-4" />
            <span>ربط إشعارات الطلبات الفورية عبر تليغرام (Telegram Bot)</span>
          </div>
          <button
            type="button"
            onClick={() => setShowHelp(!showHelp)}
            className="text-[11px] text-blue-300 hover:text-white flex items-center gap-1 underline"
          >
            <HelpCircle className="w-3.5 h-3.5" />
            {showHelp ? 'إخفاء الشرح' : 'كيف أحصل على التوكن؟'}
          </button>
        </div>
        <p className="text-[11px] text-slate-300 mt-1 leading-relaxed">
          بمجرد أن يقوم الزبون الجزائري بإدخال اسمه وولايته ورقمه، ستصلك رسالة فورية ومنسقة على هاتفك بدون الحاجة إلى خادم معقد.
        </p>
      </div>

      {/* Step by Step Help Guide */}
      {showHelp && (
        <div className="bg-slate-900 border border-slate-700 rounded-xl p-3.5 space-y-2.5 text-xs text-slate-300 animate-in fade-in">
          <h5 className="font-bold text-emerald-400 flex items-center gap-1">
            <CheckCircle className="w-3.5 h-3.5" />
            خطوات إعداد البوت في دقيقة واحدة:
          </h5>
          <ol className="list-decimal list-inside space-y-1.5 text-[11px] leading-relaxed text-slate-300">
            <li>
              افتح تطبيق Telegram وابحث عن البوت الرسمي{' '}
              <a href="https://t.me/BotFather" target="_blank" rel="noreferrer" className="text-emerald-400 font-bold underline inline-flex items-center gap-0.5">
                @BotFather <ExternalLink className="w-2.5 h-2.5" />
              </a>
            </li>
            <li>أرسل له الأمر <code className="bg-slate-800 px-1 py-0.5 rounded text-amber-300">/newbot</code> واتبع الخطوات لتسمية البوت الخاص بك.</li>
            <li>انسخ الـ <strong>API Token</strong> الذي يعطيه لك والصقه في خانة <em>Bot Token</em> أدناه.</li>
            <li>
              للحصول على <strong>Chat ID</strong> الخاص بك، افتح بوت{' '}
              <a href="https://t.me/userinfobot" target="_blank" rel="noreferrer" className="text-emerald-400 font-bold underline inline-flex items-center gap-0.5">
                @userinfobot <ExternalLink className="w-2.5 h-2.5" />
              </a>{' '}
              واضغط <code className="bg-slate-800 px-1 py-0.5 rounded text-amber-300">/start</code> وانسخ الرقم (Id).
            </li>
            <li>اضغط <strong>/start</strong> في البوت الجديد الذي أنشأته لتبدأ باستقبال الرسائل منه.</li>
          </ol>
        </div>
      )}

      {/* Bot Token Input */}
      <div>
        <label className="block text-xs font-bold text-slate-300 mb-1.5 flex items-center gap-1.5">
          <Key className="w-3.5 h-3.5 text-amber-400" />
          <span>Telegram Bot Token <span className="text-slate-400">(رمز توكن البوت)</span></span>
        </label>
        <input
          type="text"
          dir="ltr"
          value={formData.telegramBotToken || ''}
          onChange={(e) => onChange('telegramBotToken', e.target.value)}
          placeholder="مثال: 123456789:ABCdefGhIJKlmNoPQRsTUVwxyZ"
          className="w-full bg-slate-900/80 border border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-slate-100 font-mono placeholder:text-slate-600 focus:outline-none focus:ring-2 focus:ring-blue-500 text-left"
        />
      </div>

      {/* Chat ID Input */}
      <div>
        <label className="block text-xs font-bold text-slate-300 mb-1.5 flex items-center gap-1.5">
          <MessageSquare className="w-3.5 h-3.5 text-blue-400" />
          <span>Telegram Chat ID / Channel ID <span className="text-slate-400">(معرف المحادثة أو القناة)</span></span>
        </label>
        <input
          type="text"
          dir="ltr"
          value={formData.telegramChatId || ''}
          onChange={(e) => onChange('telegramChatId', e.target.value)}
          placeholder="مثال: 987654321 أو -100123456789"
          className="w-full bg-slate-900/80 border border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-slate-100 font-mono placeholder:text-slate-600 focus:outline-none focus:ring-2 focus:ring-blue-500 text-left"
        />
      </div>

      {/* Test Connection Button */}
      <div className="pt-2">
        <button
          type="button"
          onClick={handleTest}
          disabled={testing || !formData.telegramBotToken || !formData.telegramChatId}
          className="w-full bg-blue-600/20 hover:bg-blue-600/30 text-blue-300 border border-blue-500/30 font-bold text-xs py-2.5 px-4 rounded-xl transition-all disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center gap-2"
        >
          {testing ? (
            <>
              <RefreshCw className="w-3.5 h-3.5 animate-spin" />
              <span>جاري تجربة الاتصال وإرسال رسالة الاختبار...</span>
            </>
          ) : (
            <>
              <Send className="w-3.5 h-3.5" />
              <span>🧪 تجربة اتصال البوت (إرسال رسالة تجريبية الآن)</span>
            </>
          )}
        </button>

        {/* Test Result Message */}
        {testResult && (
          <div
            className={`mt-2.5 p-3 rounded-xl text-xs flex items-start gap-2 ${
              testResult.success
                ? 'bg-emerald-500/20 border border-emerald-500/40 text-emerald-300'
                : 'bg-red-500/20 border border-red-500/40 text-red-300'
            }`}
          >
            {testResult.success ? (
              <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
            ) : (
              <AlertCircle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
            )}
            <div>
              <p className="font-bold">{testResult.message}</p>
            </div>
          </div>
        )}
      </div>

    </div>
  );
}
