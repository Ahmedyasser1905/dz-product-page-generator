import React, { useState } from 'react';
import { Image as ImageIcon, Plus, Trash2, Upload, Star, Link as LinkIcon } from 'lucide-react';

export default function MediaSection({ formData, onChange }) {
  const images = formData.images || [];
  const [newImageUrl, setNewImageUrl] = useState('');

  const handleAddUrl = (e) => {
    e.preventDefault();
    if (!newImageUrl.trim()) return;
    onChange('images', [...images, newImageUrl.trim()]);
    setNewImageUrl('');
  };

  const handleFileUpload = (e) => {
    const files = Array.from(e.target.files || []);
    if (!files.length) return;

    files.forEach((file) => {
      const reader = new FileReader();
      reader.onloadend = () => {
        if (reader.result) {
          onChange('images', [...(formData.images || []), reader.result]);
        }
      };
      reader.readAsDataURL(file);
    });
  };

  const handleRemoveImage = (index) => {
    onChange('images', images.filter((_, i) => i !== index));
  };

  const handleSetPrimary = (index) => {
    if (index === 0) return;
    const selected = images[index];
    const rest = images.filter((_, i) => i !== index);
    onChange('images', [selected, ...rest]);
  };

  return (
    <div className="space-y-4">
      
      {/* Upload & Add URL Header */}
      <div>
        <label className="block text-xs font-bold text-slate-300 mb-1.5 flex items-center gap-1.5">
          <ImageIcon className="w-3.5 h-3.5 text-emerald-400" />
          <span>إدارة صور المنتج ومعرض الصور (Product Gallery)</span>
        </label>
        <p className="text-[11px] text-slate-400 mb-3">
          الصور عالية الدقة تزيد ثقة المشتري الجزائري بشكل ملحوظ. يمكنك إضافة روابط أو رفع صور مباشرة من جهازك.
        </p>

        {/* Upload Button + URL input */}
        <div className="space-y-2.5">
          
          {/* File Upload Zone */}
          <label className="border-2 border-dashed border-slate-700 hover:border-emerald-500 bg-slate-900/60 rounded-xl p-4 flex flex-col items-center justify-center cursor-pointer transition-colors text-center group">
            <Upload className="w-6 h-6 text-slate-400 group-hover:text-emerald-400 transition-colors mb-1.5" />
            <span className="text-xs font-bold text-slate-300 group-hover:text-white">
              اضغط لرفع صور من هاتفك أو حاسوبك
            </span>
            <span className="text-[10px] text-slate-500 mt-0.5">
              JPG, PNG, WEBP مدعومة تلقائياً
            </span>
            <input
              type="file"
              multiple
              accept="image/*"
              onChange={handleFileUpload}
              className="hidden"
            />
          </label>

          {/* Or Add Via URL */}
          <form onSubmit={handleAddUrl} className="flex gap-2">
            <div className="relative flex-1">
              <input
                type="url"
                value={newImageUrl}
                onChange={(e) => setNewImageUrl(e.target.value)}
                placeholder="أو الصق رابط صورة مباشرة (https://...)"
                className="w-full bg-slate-900/80 border border-slate-700 rounded-xl px-3.5 py-2.5 pr-9 text-xs text-slate-100 placeholder:text-slate-500 focus:outline-none focus:ring-1 focus:ring-emerald-500"
              />
              <LinkIcon className="w-3.5 h-3.5 text-slate-500 absolute right-3 top-3" />
            </div>
            <button
              type="submit"
              disabled={!newImageUrl.trim()}
              className="bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-white text-xs font-bold px-4 py-2.5 rounded-xl transition-colors flex items-center gap-1 shrink-0"
            >
              <Plus className="w-4 h-4" />
              <span>إضافة رابط</span>
            </button>
          </form>

        </div>
      </div>

      {/* Images List */}
      <div className="pt-2">
        <h4 className="text-xs font-bold text-slate-300 mb-2">
          الصور المضافة ({images.length})
        </h4>

        {images.length === 0 ? (
          <div className="text-center py-6 bg-slate-900/40 rounded-xl border border-slate-800 text-xs text-slate-500">
            لم تقم بإضافة أي صورة بعد. أضف صورة واحدة على الأقل لعرضها في المتجر.
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {images.map((img, idx) => (
              <div
                key={idx}
                className="group relative bg-slate-900 rounded-xl overflow-hidden border border-slate-700 aspect-square flex items-center justify-center shadow-sm"
              >
                <img
                  src={img}
                  alt={`صورة ${idx + 1}`}
                  className="w-full h-full object-cover"
                />

                {/* Primary Tag */}
                {idx === 0 && (
                  <span className="absolute top-1.5 right-1.5 bg-emerald-600 text-white text-[10px] font-black px-2 py-0.5 rounded-md shadow-md flex items-center gap-1">
                    <Star className="w-2.5 h-2.5 fill-white" />
                    الرئيسية
                  </span>
                )}

                {/* Action Overlay */}
                <div className="absolute inset-0 bg-slate-950/70 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2 p-2">
                  {idx !== 0 && (
                    <button
                      type="button"
                      onClick={() => handleSetPrimary(idx)}
                      className="bg-slate-800 hover:bg-emerald-600 text-white p-1.5 rounded-lg text-[10px] font-bold transition-colors"
                      title="تعيين كصورة رئيسية"
                    >
                      رئيسية
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => handleRemoveImage(idx)}
                    className="bg-red-600/80 hover:bg-red-600 text-white p-1.5 rounded-lg transition-colors"
                    title="حذف الصورة"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

    </div>
  );
}
