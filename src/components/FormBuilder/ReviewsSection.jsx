import React from 'react';
import { Star, Plus, Trash2, MapPin, UserCheck, MessageSquare } from 'lucide-react';

export default function ReviewsSection({ formData, onChange }) {
  const reviews = formData.reviews || [];

  const handleAddReview = () => {
    const newReview = {
      id: 'r_' + Date.now(),
      author: 'زبون من الجزائر',
      wilaya: 'وهران',
      rating: 5,
      date: 'منذ يومين',
      comment: 'منتج ممتاز وتوصيل سريع لباب المنزل. شكراً لكم.',
      verified: true
    };
    onChange('reviews', [...reviews, newReview]);
  };

  const handleUpdateReview = (index, field, value) => {
    const updated = reviews.map((r, i) => {
      if (i === index) {
        return { ...r, [field]: value };
      }
      return r;
    });
    onChange('reviews', updated);
  };

  const handleRemoveReview = (index) => {
    onChange('reviews', reviews.filter((_, i) => i !== index));
  };

  return (
    <div className="space-y-4">
      
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <label className="block text-xs font-bold text-slate-300 flex items-center gap-1.5">
            <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
            <span>آراء وتقييمات الزبائن (Social Proof & Reviews)</span>
          </label>
          <p className="text-[11px] text-slate-400 mt-0.5">
            شهادات الزبائن الجزائريين الحقيقيين تكسر حاجز الخوف وتزيد الثقة قبل الشراء.
          </p>
        </div>
        <button
          type="button"
          onClick={handleAddReview}
          className="flex items-center gap-1 text-xs bg-emerald-600/20 hover:bg-emerald-600/30 text-emerald-400 px-3 py-1.5 rounded-lg border border-emerald-500/30 font-bold transition-colors shrink-0"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>إضافة تقييم</span>
        </button>
      </div>

      {/* Reviews List */}
      <div className="space-y-3">
        {reviews.length === 0 ? (
          <div className="text-center py-6 bg-slate-900/40 rounded-xl border border-slate-800 text-xs text-slate-500">
            لم تضف أي تقييمات بعد. أضف تقييمات إيجابية لزيادة نسبة التحويل.
          </div>
        ) : (
          reviews.map((r, idx) => (
            <div key={r.id || idx} className="bg-slate-900/90 border border-slate-700/80 rounded-xl p-3 space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold text-slate-300 flex items-center gap-1">
                  <UserCheck className="w-3.5 h-3.5 text-emerald-400" />
                  تقييم #{idx + 1}
                </span>
                <button
                  type="button"
                  onClick={() => handleRemoveReview(idx)}
                  className="text-slate-500 hover:text-red-400 p-1 transition-colors"
                  title="حذف هذا التقييم"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <div>
                  <label className="block text-[10px] text-slate-400 mb-1">اسم المشتري</label>
                  <input
                    type="text"
                    value={r.author}
                    onChange={(e) => handleUpdateReview(idx, 'author', e.target.value)}
                    placeholder="مثال: أمين بلقاسم"
                    className="w-full bg-slate-800 border border-slate-700 rounded-lg px-2.5 py-1.5 text-xs text-white focus:outline-none focus:ring-1 focus:ring-emerald-500"
                  />
                </div>

                <div>
                  <label className="block text-[10px] text-slate-400 mb-1">الولاية أو المدينة</label>
                  <input
                    type="text"
                    value={r.wilaya}
                    onChange={(e) => handleUpdateReview(idx, 'wilaya', e.target.value)}
                    placeholder="مثال: الجزائر العاصمة"
                    className="w-full bg-slate-800 border border-slate-700 rounded-lg px-2.5 py-1.5 text-xs text-white focus:outline-none focus:ring-1 focus:ring-emerald-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] text-slate-400 mb-1">نص التقييم والتجربة</label>
                <textarea
                  rows={2}
                  value={r.comment}
                  onChange={(e) => handleUpdateReview(idx, 'comment', e.target.value)}
                  placeholder="رأي الزبون في السلعة وسرعة التوصيل..."
                  className="w-full bg-slate-800 border border-slate-700 rounded-lg px-2.5 py-1.5 text-xs text-slate-200 focus:outline-none focus:ring-1 focus:ring-emerald-500"
                />
              </div>

              <div className="flex items-center justify-between pt-1">
                <div className="flex items-center gap-1">
                  <span className="text-[11px] text-slate-400 ml-1">النجوم:</span>
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => handleUpdateReview(idx, 'rating', star)}
                      className="text-amber-400 hover:scale-110 transition-transform"
                    >
                      <Star className={`w-3.5 h-3.5 ${star <= (r.rating || 5) ? 'fill-amber-400' : 'text-slate-600'}`} />
                    </button>
                  ))}
                </div>

                <label className="flex items-center gap-1.5 text-[11px] text-emerald-400 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={!!r.verified}
                    onChange={(e) => handleUpdateReview(idx, 'verified', e.target.checked)}
                    className="rounded border-slate-700 text-emerald-600 focus:ring-emerald-500"
                  />
                  <span>طلب مؤكد وموثق</span>
                </label>
              </div>
            </div>
          ))
        )}
      </div>

    </div>
  );
}
