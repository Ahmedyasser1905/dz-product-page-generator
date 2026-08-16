import { ALGERIA_WILAYAS } from "../data/algeriaWilayas";

export function generateStandaloneHTML(data) {
  const {
    title = "منتج عالي الجودة",
    subtitle = "",
    badgeText = "🔥 الأكثر طلباً في الجزائر",
    categoryName = "منتجات حصرية",
    originalPrice = 5500,
    salePrice = 3900,
    currency = "دج",
    stockQuantity = 7,
    stockMax = 50,
    stockBadgeText = "الكمية المتبقية قليلة جداً - سارع بالطلب!",
    enableTimer = true,
    timerMinutes = 180,
    enableStockBar = true,
    enableLiveOrders = true,
    enableQuantityDiscounts = true,
    quantityOffers = [
      { qty: 1, label: "1 قطعة", discount: 0, badge: "سعر العرض" },
      { qty: 2, label: "2 قطع (توفير 800 دج)", discount: 800, badge: "الأكثر طلباً ⭐" },
      { qty: 3, label: "3 قطع (توفير 1800 دج + توصيل مجاني)", discount: 1800, badge: "عرض العائلة 🔥", freeShipping: true },
    ],
    images = [],
    benefits = [],
    guarantees = [],
    reviews = [],
    faqs = [],
    trustBannerText = "🚚 توصيل سريع لـ 58 ولاية | 💵 الدفع عند الاستلام بعد المعاينة | 🔄 ضمان 7 أيام",
    ctaButtonText = "اضغط هنا للطلب الآن والدفع عند الاستلام 🛒",
    storePhone = "0550000000",
    storeName = "متجرنا",
    storeBadgeText = "DZ",
    storeLogoUrl = "",
    storeVerifiedBadge = "متجر معتمد",
    showStoreHeader = true,
    telegramBotToken = "",
    telegramChatId = "",
    themeColor = "emerald",
    fontFamily = "cairo",
    facebookPixelId = "",
    tiktokPixelId = "",
    defaultHomeFee = 600,
    defaultDeskFee = 350
  } = data;

  const discountPercentage = originalPrice > salePrice 
    ? Math.round(((originalPrice - salePrice) / originalPrice) * 100) 
    : 0;

  // Theme color maps
  const colorMap = {
    emerald: {
      primary: '#008751',
      primaryHover: '#007043',
      primaryLight: '#ecfdf5',
      primaryBorder: '#a7f3d0',
      accent: '#059669',
      badgeBg: '#10b981',
      ring: 'rgba(0, 135, 81, 0.3)',
      textGradient: 'from-emerald-600 to-green-700'
    },
    blue: {
      primary: '#1d4ed8',
      primaryHover: '#1e40af',
      primaryLight: '#eff6ff',
      primaryBorder: '#bfdbfe',
      accent: '#2563eb',
      badgeBg: '#3b82f6',
      ring: 'rgba(29, 78, 216, 0.3)',
      textGradient: 'from-blue-600 to-indigo-700'
    },
    red: {
      primary: '#D21034',
      primaryHover: '#b90e2d',
      primaryLight: '#fef2f2',
      primaryBorder: '#fecaca',
      accent: '#dc2626',
      badgeBg: '#ef4444',
      ring: 'rgba(210, 16, 52, 0.3)',
      textGradient: 'from-red-600 to-rose-700'
    },
    amber: {
      primary: '#d97706',
      primaryHover: '#b45309',
      primaryLight: '#fffbeb',
      primaryBorder: '#fde68a',
      accent: '#f59e0b',
      badgeBg: '#f59e0b',
      ring: 'rgba(217, 119, 6, 0.3)',
      textGradient: 'from-amber-600 to-orange-700'
    },
    slate: {
      primary: '#0f172a',
      primaryHover: '#1e293b',
      primaryLight: '#f8fafc',
      primaryBorder: '#cbd5e1',
      accent: '#334155',
      badgeBg: '#475569',
      ring: 'rgba(15, 23, 42, 0.3)',
      textGradient: 'from-slate-800 to-slate-950'
    }
  };

  const theme = colorMap[themeColor] || colorMap.emerald;

  // JSON safe objects for embedding
  const wilayasJson = JSON.stringify(ALGERIA_WILAYAS);
  const offersJson = JSON.stringify(quantityOffers);
  const mainImage = images.length > 0 ? images[0] : "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&auto=format&fit=crop&q=80";

  return `<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${escapeHtml(title)}</title>
  <meta name="description" content="${escapeHtml(subtitle || title)}">
  
  <!-- Tailwind CSS CDN -->
  <script src="https://cdn.tailwindcss.com"></script>
  <script>
    tailwind.config = {
      darkMode: 'class',
      theme: {
        extend: {
          fontFamily: {
            cairo: ['Cairo', 'sans-serif'],
            tajawal: ['Tajawal', 'sans-serif'],
            readex: ['"Readex Pro"', 'sans-serif'],
          },
          colors: {
            brand: {
              DEFAULT: '${theme.primary}',
              hover: '${theme.primaryHover}',
              light: '${theme.primaryLight}',
              border: '${theme.primaryBorder}',
              accent: '${theme.accent}'
            }
          }
        }
      }
    }
  </script>

  <!-- Google Fonts -->
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;500;600;700;800;900&family=Readex+Pro:wght@400;500;600;700&family=Tajawal:wght@400;500;700;800;900&display=swap" rel="stylesheet">

  <!-- Lucide Icons CDN -->
  <script src="https://unpkg.com/lucide@latest"></script>

  ${facebookPixelId ? `
  <!-- Meta Pixel Code -->
  <script>
  !function(f,b,e,v,n,t,s)
  {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
  n.callMethod.apply(n,arguments):n.queue.push(arguments)};
  if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
  n.queue=[];t=b.createElement(e);t.async=!0;
  t.src=v;s=b.getElementsByTagName(e)[0];
  s.parentNode.insertBefore(t,s)}(window, document,'script',
  'https://connect.facebook.net/en_US/fbevents.js');
  fbq('init', '${facebookPixelId.trim()}');
  fbq('track', 'PageView');
  </script>
  <noscript><img height="1" width="1" style="display:none"
  src="https://www.facebook.com/tr?id=${facebookPixelId.trim()}&ev=PageView&noscript=1"
  /></noscript>
  <!-- End Meta Pixel Code -->
  ` : ''}

  ${tiktokPixelId ? `
  <!-- TikTok Pixel Code -->
  <script>
  !function (w, d, t) {
    w.TiktokAnalyticsObject=t;var ttq=w[t]=w[t]||[];ttq.methods=["page","track","identify","instances","debug","on","off","once","ready","alias","group","enableCookie","disableCookie"],ttq.setAndDefer=function(t,e){t[e]=function(){t.push([e].concat(Array.prototype.slice.call(arguments,0)))}};for(var i=0;i<ttq.methods.length;i++)ttq.setAndDefer(ttq,ttq.methods[i]);ttq.instance=function(t){for(var e=ttq._i[t]||[],n=0;n<ttq.methods.length;n++)ttq.setAndDefer(e,ttq.methods[n]);return e},ttq.load=function(e,n){var i="https://analytics.tiktok.com/i18n/pixel/events.js";ttq._i=ttq._i||{},ttq._i[e]=[],ttq._i[e]._u=i,ttq._t=ttq._t||{},ttq._t[e]=+new Date,ttq._o=ttq._o||{},ttq._o[e]=n||{};var o=document.createElement("script");o.type="text/javascript",o.async=!0,o.src=i+"?sdkid="+e+"&lib="+t;var a=document.getElementsByTagName("script")[0];a.parentNode.insertBefore(o,a)};
    ttq.load('${tiktokPixelId.trim()}');
    ttq.page();
  }(window, document, 'ttq');
  </script>
  <!-- End TikTok Pixel Code -->
  ` : ''}

  <style>
    body {
      font-family: '${fontFamily}', sans-serif;
      background-color: #f8fafc;
      color: #0f172a;
      -webkit-tap-highlight-color: transparent;
    }
    
    @keyframes pulseGlow {
      0%, 100% {
        box-shadow: 0 0 0 0 ${theme.ring};
      }
      50% {
        box-shadow: 0 0 0 14px transparent;
      }
    }
    
    .pulse-cta {
      animation: pulseGlow 2s infinite;
    }

    .shimmer-bar {
      background: linear-gradient(90deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.4) 50%, rgba(255,255,255,0) 100%);
      background-size: 200% 100%;
      animation: shimmer 2s infinite;
    }

    @keyframes shimmer {
      0% { background-position: -200% 0; }
      100% { background-position: 200% 0; }
    }
  </style>
</head>
<body class="min-h-screen pb-28 md:pb-12 text-slate-800">

  <!-- TOP TRUST BANNER -->
  <div class="bg-slate-900 text-white text-xs md:text-sm font-medium py-2.5 px-4 text-center sticky top-0 z-40 shadow-sm border-b border-slate-800">
    <div class="max-w-4xl mx-auto flex items-center justify-center gap-2">
      <span class="inline-block animate-pulse text-emerald-400">●</span>
      <span>${escapeHtml(trustBannerText)}</span>
    </div>
  </div>

  ${showStoreHeader ? `
  <!-- STORE HEADER -->
  <header class="bg-white border-b border-slate-200 py-3.5 px-4 shadow-sm">
    <div class="max-w-4xl mx-auto flex items-center justify-between">
      <div class="flex items-center gap-2.5">
        <span class="text-xl md:text-2xl font-black tracking-tight text-slate-900 flex items-center gap-2">
          ${storeLogoUrl ? `
            <img src="${escapeHtml(storeLogoUrl)}" alt="${escapeHtml(storeName)}" class="h-8 w-auto max-w-[120px] object-contain rounded-lg">
          ` : `
            <span class="min-w-[32px] h-8 px-2 rounded-lg flex items-center justify-center text-white text-sm md:text-base font-black shadow-sm" style="background-color: ${theme.primary};">
              ${escapeHtml(storeBadgeText || 'DZ')}
            </span>
          `}
          <span>${escapeHtml(storeName || 'متجرنا')}</span>
        </span>
        ${storeVerifiedBadge ? `
        <span class="text-xs bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full font-bold flex items-center gap-1">
          <i data-lucide="shield-check" class="w-3 h-3"></i> ${escapeHtml(storeVerifiedBadge)}
        </span>
        ` : ''}
      </div>

      ${storePhone ? `
      <a href="tel:${escapeHtml(storePhone)}" class="flex items-center gap-1.5 text-xs md:text-sm font-bold bg-slate-100 hover:bg-slate-200 text-slate-700 py-1.5 px-3 rounded-full transition-colors">
        <i data-lucide="phone" class="w-3.5 h-3.5 text-emerald-600"></i>
        <span dir="ltr">${escapeHtml(storePhone)}</span>
      </a>
      ` : ''}
    </div>
  </header>
  ` : ''}

  <!-- MAIN PRODUCT CONTAINER -->
  <main class="max-w-4xl mx-auto px-4 pt-4 md:pt-8 space-y-6">

    <!-- PRODUCT HERO CARD -->
    <div class="bg-white rounded-2xl p-4 md:p-6 shadow-sm border border-slate-200">
      
      <!-- Category & Badge -->
      <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
        <span class="text-xs font-semibold text-slate-500 bg-slate-100 px-2.5 py-1 rounded-md">
          ${escapeHtml(categoryName)}
        </span>
        <span class="text-xs font-bold text-white px-3 py-1 rounded-full shadow-sm flex items-center gap-1" style="background-color: ${theme.primary};">
          ${escapeHtml(badgeText)}
        </span>
      </div>

      <!-- Main Title & Subtitle -->
      <h1 class="text-xl md:text-3xl font-black text-slate-900 leading-snug mb-2">
        ${escapeHtml(title)}
      </h1>
      ${subtitle ? `
      <p class="text-slate-600 text-sm md:text-base leading-relaxed mb-4">
        ${escapeHtml(subtitle)}
      </p>
      ` : ''}

      <!-- Star Rating -->
      <div class="flex items-center gap-2 mb-5 pb-4 border-b border-slate-100">
        <div class="flex text-amber-400">
          <i data-lucide="star" class="w-4 h-4 fill-amber-400"></i>
          <i data-lucide="star" class="w-4 h-4 fill-amber-400"></i>
          <i data-lucide="star" class="w-4 h-4 fill-amber-400"></i>
          <i data-lucide="star" class="w-4 h-4 fill-amber-400"></i>
          <i data-lucide="star" class="w-4 h-4 fill-amber-400"></i>
        </div>
        <span class="text-xs font-bold text-slate-700">4.9 / 5</span>
        <span class="text-xs text-slate-400">(${reviews.length > 0 ? reviews.length * 48 + 84 : 194} تقييم حقيقي في الجزائر)</span>
      </div>

      <!-- GALLERY SECTION -->
      <div class="mb-6">
        <!-- Hero Image -->
        <div class="relative rounded-xl overflow-hidden bg-slate-100 aspect-square max-h-[480px] w-full border border-slate-200 shadow-inner flex items-center justify-center">
          <img id="mainGalleryImage" src="${escapeHtml(mainImage)}" alt="${escapeHtml(title)}" class="w-full h-full object-contain md:object-cover transition-all duration-300">
          
          ${discountPercentage > 0 ? `
          <div class="absolute top-3 left-3 bg-red-600 text-white font-black text-xs md:text-sm px-3 py-1.5 rounded-lg shadow-md animate-bounce-subtle">
            خصم ${discountPercentage}% 🔥
          </div>
          ` : ''}

          <div class="absolute bottom-3 right-3 bg-slate-900/80 backdrop-blur-sm text-white text-[11px] font-bold px-2.5 py-1 rounded-md flex items-center gap-1">
            <i data-lucide="zoom-in" class="w-3.5 h-3.5"></i> صور حقيقية للمنتج
          </div>
        </div>

        <!-- Thumbnails -->
        ${images.length > 1 ? `
        <div class="grid grid-cols-4 gap-2.5 mt-3">
          ${images.map((img, idx) => `
            <button onclick="changeMainImage('${escapeHtml(img)}', this)" class="gallery-thumb relative rounded-lg overflow-hidden border-2 aspect-square bg-slate-50 transition-all ${idx === 0 ? 'border-brand ring-2 ring-brand/30' : 'border-slate-200 opacity-70 hover:opacity-100'}">
              <img src="${escapeHtml(img)}" alt="صورة ${idx + 1}" class="w-full h-full object-cover">
            </button>
          `).join('')}
        </div>
        ` : ''}
      </div>

      <!-- PRICE HIGHLIGHT BOX -->
      <div class="bg-gradient-to-br from-slate-50 to-slate-100 border-2 border-slate-200 rounded-xl p-4 mb-5 flex items-center justify-between">
        <div>
          <span class="text-xs text-slate-500 block font-medium">السعر الحالي للقطعة</span>
          <div class="flex items-baseline gap-2">
            <span class="text-3xl md:text-4xl font-black text-slate-900" style="color: ${theme.primary};">${salePrice.toLocaleString()}</span>
            <span class="text-base md:text-lg font-bold text-slate-700">${currency}</span>
          </div>
        </div>

        ${originalPrice > salePrice ? `
        <div class="text-left">
          <span class="text-xs text-slate-400 block line-through">السعر القديم: ${originalPrice.toLocaleString()} ${currency}</span>
          <span class="inline-block bg-red-100 text-red-700 text-xs font-black px-2 py-0.5 rounded-md mt-1">
            وفّر ${(originalPrice - salePrice).toLocaleString()} ${currency} 💰
          </span>
        </div>
        ` : ''}
      </div>

      <!-- URGENCY TIMER & STOCK SCARCITY -->
      ${(enableTimer || enableStockBar) ? `
      <div class="bg-amber-50 border border-amber-200 rounded-xl p-4 mb-5 space-y-3">
        ${enableTimer ? `
        <div class="flex flex-col sm:flex-row items-center justify-between gap-2 text-center sm:text-right">
          <div class="flex items-center gap-2 text-amber-900 font-bold text-sm">
            <i data-lucide="clock" class="w-4 h-4 text-amber-600 animate-spin"></i>
            <span>ينتهي هذا العرض الترويجي خلال:</span>
          </div>
          <div class="flex items-center gap-1.5 font-mono text-sm font-black text-white" id="countdownTimer">
            <div class="bg-slate-900 px-2.5 py-1 rounded shadow" id="timerHours">02</div>
            <span class="text-slate-900 font-black">:</span>
            <div class="bg-slate-900 px-2.5 py-1 rounded shadow" id="timerMinutes">45</div>
            <span class="text-slate-900 font-black">:</span>
            <div class="bg-red-600 px-2.5 py-1 rounded shadow" id="timerSeconds">30</div>
          </div>
        </div>
        ` : ''}

        ${enableStockBar ? `
        <div>
          <div class="flex justify-between text-xs font-bold text-amber-950 mb-1.5">
            <span>${escapeHtml(stockBadgeText)}</span>
            <span class="text-red-600">بقي <span id="currentStockCount">${stockQuantity}</span> قطع فقط!</span>
          </div>
          <div class="w-full h-3 bg-amber-200 rounded-full overflow-hidden relative">
            <div id="stockProgressBar" class="h-full bg-gradient-to-r from-red-500 to-amber-500 rounded-full transition-all duration-500 shimmer-bar" style="width: ${Math.min(100, Math.max(15, (stockQuantity / stockMax) * 100))}%;"></div>
          </div>
        </div>
        ` : ''}
      </div>
      ` : ''}

      <!-- DIRECT CTA QUICK JUMP -->
      <button onclick="scrollToOrderForm()" class="w-full py-4 px-6 rounded-xl font-black text-base md:text-lg text-white shadow-lg pulse-cta transition-transform active:scale-95 flex items-center justify-center gap-2" style="background-color: ${theme.primary};">
        <i data-lucide="shopping-cart" class="w-5 h-5"></i>
        <span>${escapeHtml(ctaButtonText)}</span>
      </button>

    </div>

    <!-- BENEFITS CHECKLIST SECTION -->
    ${benefits.length > 0 ? `
    <div class="bg-white rounded-2xl p-5 md:p-6 shadow-sm border border-slate-200">
      <h2 class="text-lg md:text-xl font-black text-slate-900 mb-4 flex items-center gap-2">
        <span class="w-2.5 h-6 rounded-full" style="background-color: ${theme.primary};"></span>
        لماذا يفضل زبائننا هذا المنتج؟
      </h2>

      <div class="space-y-3.5">
        ${benefits.map(b => `
          <div class="flex items-start gap-3 p-3 rounded-xl bg-slate-50 border border-slate-100 hover:border-slate-200 transition-colors">
            <div class="w-8 h-8 rounded-lg flex items-center justify-center shrink-0 text-white shadow-sm mt-0.5" style="background-color: ${theme.primary};">
              <i data-lucide="check" class="w-4 h-4"></i>
            </div>
            <div>
              <h3 class="font-bold text-slate-900 text-sm md:text-base">${escapeHtml(b.title)}</h3>
              ${b.desc ? `<p class="text-slate-600 text-xs md:text-sm mt-0.5 leading-relaxed">${escapeHtml(b.desc)}</p>` : ''}
            </div>
          </div>
        `).join('')}
      </div>
    </div>
    ` : ''}

    <!-- ORDER FORM SECTION (حجز الطلب المباشر) -->
    <div id="orderFormSection" class="bg-white rounded-2xl p-5 md:p-8 shadow-xl border-2 border-emerald-500 relative overflow-hidden">
      
      <!-- Top banner on form -->
      <div class="absolute top-0 right-0 left-0 bg-emerald-600 text-white text-center py-2 px-4 text-xs md:text-sm font-black flex items-center justify-center gap-1.5 shadow-sm">
        <i data-lucide="truck" class="w-4 h-4"></i>
        <span>املأ الاستمارة أدناه لتأكيد طلبك - الدفع بعد الاستلام</span>
      </div>

      <div class="pt-6">
        <h2 class="text-xl md:text-2xl font-black text-slate-900 text-center mb-1">
          استمارة الطلب المباشر 📦
        </h2>
        <p class="text-xs md:text-sm text-slate-500 text-center mb-6">
          أدخل معلوماتك وسنتصل بك هاتفياً لتأكيد الإرسال في أقرب وقت
        </p>

        <form id="codOrderForm" onsubmit="handleFormSubmit(event)" class="space-y-4">

          <!-- QUANTITY OFFERS / MULTI-PACK SELECTOR -->
          ${(enableQuantityDiscounts && quantityOffers.length > 0) ? `
          <div>
            <label class="block text-xs font-bold text-slate-700 mb-2">
              اختر العرض المناسب لك:
            </label>
            <div class="grid grid-cols-1 sm:grid-cols-3 gap-2.5" id="offersContainer">
              ${quantityOffers.map((offer, idx) => {
                const itemTotal = (salePrice * offer.qty) - (offer.discount || 0);
                return `
                <label class="cursor-pointer relative border-2 rounded-xl p-3.5 transition-all text-center flex flex-col justify-between ${idx === 0 ? 'border-brand bg-brand/5 ring-2 ring-brand/20' : 'border-slate-200 bg-white hover:border-slate-300'}" onclick="selectOffer(${idx})">
                  <input type="radio" name="selectedOffer" value="${idx}" class="sr-only" ${idx === 0 ? 'checked' : ''}>
                  ${offer.badge ? `
                  <span class="absolute -top-2.5 right-1/2 translate-x-1/2 bg-amber-500 text-white text-[10px] font-black px-2 py-0.5 rounded-full shadow-sm whitespace-nowrap">
                    ${escapeHtml(offer.badge)}
                  </span>
                  ` : ''}
                  <div class="mt-1 font-bold text-slate-900 text-sm md:text-base">${escapeHtml(offer.label)}</div>
                  <div class="mt-1">
                    <span class="text-base md:text-lg font-black text-brand">${itemTotal.toLocaleString()} ${currency}</span>
                    ${offer.freeShipping ? `<div class="text-[11px] font-bold text-emerald-600 mt-0.5">🚚 توصيل مجاني</div>` : ''}
                  </div>
                </label>
                `;
              }).join('')}
            </div>
          </div>
          ` : ''}

          <!-- CUSTOMER NAME -->
          <div>
            <label for="customerName" class="block text-xs font-bold text-slate-700 mb-1.5">
              الاسم الكامل (الاسم واللقب) <span class="text-red-500">*</span>
            </label>
            <div class="relative">
              <input type="text" id="customerName" required placeholder="مثال: محمد بلقاسم" class="w-full px-3.5 py-3 pr-10 rounded-xl border border-slate-300 text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 text-sm">
              <i data-lucide="user" class="w-4 h-4 text-slate-400 absolute right-3.5 top-3.5"></i>
            </div>
          </div>

          <!-- PHONE NUMBER -->
          <div>
            <label for="customerPhone" class="block text-xs font-bold text-slate-700 mb-1.5">
              رقم الهاتف <span class="text-red-500">*</span> (يرجى إدخال رقم شغال لتأكيد الطلب)
            </label>
            <div class="relative">
              <input type="tel" id="customerPhone" required placeholder="مثال: 0550123456 أو 0661..." dir="ltr" class="w-full px-3.5 py-3 pl-10 rounded-xl border border-slate-300 text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 text-sm text-right">
              <i data-lucide="phone" class="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5"></i>
            </div>
          </div>

          <!-- WILAYA SELECT -->
          <div>
            <label for="customerWilaya" class="block text-xs font-bold text-slate-700 mb-1.5">
              الولاية (58 ولاية) <span class="text-red-500">*</span>
            </label>
            <div class="relative">
              <select id="customerWilaya" required onchange="onWilayaChange()" class="w-full px-3.5 py-3 pr-10 rounded-xl border border-slate-300 text-slate-900 bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500 text-sm appearance-none cursor-pointer">
                <option value="" disabled selected>-- اختر ولايتك من القائمة --</option>
                ${ALGERIA_WILAYAS.map(w => `
                  <option value="${w.code}" data-home="${w.homeFee}" data-desk="${w.deskFee}" data-name="${w.nameAr}">
                    ${w.code} - ${w.nameAr} (${w.nameFr})
                  </option>
                `).join('')}
              </select>
              <i data-lucide="map-pin" class="w-4 h-4 text-slate-400 absolute right-3.5 top-3.5 pointer-events-none"></i>
            </div>
          </div>

          <!-- COMMUNE / ADDRESS -->
          <div>
            <label for="customerCommune" class="block text-xs font-bold text-slate-700 mb-1.5">
              البلدية أو العنوان بالتفصيل <span class="text-red-500">*</span>
            </label>
            <div class="relative">
              <input type="text" id="customerCommune" required placeholder="مثال: وسط المدينة، حي السلام، قرب المسجد..." class="w-full px-3.5 py-3 pr-10 rounded-xl border border-slate-300 text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 text-sm">
              <i data-lucide="home" class="w-4 h-4 text-slate-400 absolute right-3.5 top-3.5"></i>
            </div>
          </div>

          <!-- DELIVERY TYPE (HOME VS STOP DESK) -->
          <div>
            <label class="block text-xs font-bold text-slate-700 mb-2">
              مكان استلام الطلب:
            </label>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <label class="cursor-pointer border-2 rounded-xl p-3 flex items-center justify-between transition-all bg-slate-50 border-emerald-500 ring-2 ring-emerald-200" id="deliveryHomeOption" onclick="selectDeliveryType('home')">
                <div class="flex items-center gap-2.5">
                  <input type="radio" name="deliveryType" value="home" checked class="text-emerald-600 focus:ring-emerald-500">
                  <div>
                    <span class="block text-xs font-bold text-slate-900">توصيل لباب المنزل</span>
                    <span class="block text-[11px] text-slate-500">A Domicile</span>
                  </div>
                </div>
                <span class="text-xs font-bold text-slate-700" id="homeFeeDisplay">${defaultHomeFee} دج</span>
              </label>

              <label class="cursor-pointer border-2 rounded-xl p-3 flex items-center justify-between transition-all bg-white border-slate-200 hover:border-slate-300" id="deliveryDeskOption" onclick="selectDeliveryType('desk')">
                <div class="flex items-center gap-2.5">
                  <input type="radio" name="deliveryType" value="desk" class="text-emerald-600 focus:ring-emerald-500">
                  <div>
                    <span class="block text-xs font-bold text-slate-900">استلام من المكتب</span>
                    <span class="block text-[11px] text-slate-500">Stop Desk / Bureau</span>
                  </div>
                </div>
                <span class="text-xs font-bold text-slate-700" id="deskFeeDisplay">${defaultDeskFee} دج</span>
              </label>
            </div>
          </div>

          <!-- ORDER SUMMARY INVOICE BOX -->
          <div class="bg-slate-50 rounded-xl p-4 border border-slate-200 space-y-2 mt-4">
            <div class="flex justify-between text-xs text-slate-600">
              <span>سعر المنتجات:</span>
              <span class="font-bold text-slate-900" id="summaryProductsPrice">${salePrice.toLocaleString()} ${currency}</span>
            </div>
            <div class="flex justify-between text-xs text-slate-600">
              <span>مصاريف التوصيل (<span id="summaryWilayaName">الجزائر العاصمة</span>):</span>
              <span class="font-bold text-slate-900" id="summaryDeliveryFee">${defaultHomeFee} ${currency}</span>
            </div>
            <div class="pt-2 border-t border-slate-200 flex justify-between items-center text-sm md:text-base font-black text-slate-900">
              <span>المجموع الإجمالي للدفع:</span>
              <span class="text-xl md:text-2xl text-emerald-600 font-black" id="summaryGrandTotal">${(salePrice + defaultHomeFee).toLocaleString()} ${currency}</span>
            </div>
          </div>

          <!-- SUBMIT CTA BUTTON -->
          <button type="submit" id="submitOrderBtn" class="w-full py-4 px-6 rounded-xl font-black text-base md:text-lg text-white shadow-xl pulse-cta transition-transform active:scale-95 flex items-center justify-center gap-2 mt-4" style="background-color: ${theme.primary};">
            <i data-lucide="check-circle-2" class="w-5 h-5"></i>
            <span>تأكيد الطلب الآن 🛒 (الدفع عند الاستلام)</span>
          </button>

          <p class="text-center text-[11px] text-slate-500 flex items-center justify-center gap-1.5 pt-1">
            <i data-lucide="shield" class="w-3.5 h-3.5 text-emerald-600"></i>
            <span>معلوماتك آمنة 100% ولن نشاركها مع أي طرف آخر</span>
          </p>

        </form>
      </div>
    </div>

    <!-- GUARANTEES & TRUST BADGES -->
    ${guarantees.length > 0 ? `
    <div class="grid grid-cols-2 sm:grid-cols-4 gap-3">
      ${guarantees.map(g => `
        <div class="bg-white rounded-xl p-3.5 text-center border border-slate-200 shadow-sm flex flex-col items-center justify-center">
          <div class="w-10 h-10 rounded-full flex items-center justify-center text-white mb-2 shadow-sm" style="background-color: ${theme.primary};">
            <i data-lucide="award" class="w-5 h-5"></i>
          </div>
          <h4 class="font-bold text-slate-900 text-xs md:text-sm leading-snug">${escapeHtml(g.title)}</h4>
          ${g.desc ? `<p class="text-[11px] text-slate-500 mt-1 line-clamp-2">${escapeHtml(g.desc)}</p>` : ''}
        </div>
      `).join('')}
    </div>
    ` : ''}

    <!-- CUSTOMER REVIEWS SECTION -->
    ${reviews.length > 0 ? `
    <div class="bg-white rounded-2xl p-5 md:p-6 shadow-sm border border-slate-200">
      <div class="flex items-center justify-between mb-4">
        <h2 class="text-lg md:text-xl font-black text-slate-900 flex items-center gap-2">
          <span class="w-2.5 h-6 rounded-full" style="background-color: ${theme.primary};"></span>
          آراء وتقييمات زبائننا في الجزائر 🇩🇿
        </h2>
        <span class="text-xs bg-emerald-100 text-emerald-800 font-bold px-2.5 py-1 rounded-full">
          100% مشترين حقيقيين
        </span>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-3 gap-3.5">
        ${reviews.map(r => `
          <div class="p-4 rounded-xl bg-slate-50 border border-slate-200/80 flex flex-col justify-between">
            <div>
              <div class="flex items-center justify-between mb-2">
                <span class="font-bold text-slate-900 text-sm">${escapeHtml(r.author)}</span>
                <span class="text-[11px] text-slate-400">${escapeHtml(r.date || 'مؤخراً')}</span>
              </div>
              <div class="flex items-center gap-1 text-amber-400 mb-2">
                ${Array(r.rating || 5).fill(0).map(() => `<i data-lucide="star" class="w-3.5 h-3.5 fill-amber-400"></i>`).join('')}
              </div>
              <p class="text-xs md:text-sm text-slate-700 leading-relaxed">${escapeHtml(r.comment)}</p>
            </div>
            <div class="mt-3 pt-2 border-t border-slate-200/60 flex items-center justify-between text-[11px] text-slate-500">
              <span class="flex items-center gap-1"><i data-lucide="map-pin" class="w-3 h-3 text-emerald-600"></i> ${escapeHtml(r.wilaya)}</span>
              ${r.verified ? `<span class="text-emerald-700 font-bold flex items-center gap-0.5"><i data-lucide="check" class="w-3 h-3"></i> طلب مؤكد</span>` : ''}
            </div>
          </div>
        `).join('')}
      </div>
    </div>
    ` : ''}

    <!-- FAQS ACCORDION -->
    ${faqs.length > 0 ? `
    <div class="bg-white rounded-2xl p-5 md:p-6 shadow-sm border border-slate-200">
      <h2 class="text-lg md:text-xl font-black text-slate-900 mb-4 flex items-center gap-2">
        <span class="w-2.5 h-6 rounded-full" style="background-color: ${theme.primary};"></span>
        الأسئلة الشائعة حول الطلب والتوصيل
      </h2>

      <div class="space-y-2.5">
        ${faqs.map(faq => `
          <details class="group bg-slate-50 rounded-xl p-3.5 border border-slate-200 cursor-pointer">
            <summary class="font-bold text-slate-900 text-sm flex items-center justify-between list-none">
              <span>${escapeHtml(faq.q)}</span>
              <span class="transition group-open:rotate-180">
                <i data-lucide="chevron-down" class="w-4 h-4 text-slate-500"></i>
              </span>
            </summary>
            <p class="text-xs md:text-sm text-slate-600 mt-2.5 leading-relaxed pt-2 border-t border-slate-200/60">
              ${escapeHtml(faq.a)}
            </p>
          </details>
        `).join('')}
      </div>
    </div>
    ` : ''}

  </main>

  <!-- FOOTER -->
  <footer class="mt-12 border-t border-slate-200 bg-white py-6 px-4 text-center text-xs text-slate-500">
    <div class="max-w-4xl mx-auto space-y-2">
      <p class="font-bold text-slate-700">جميع الحقوق محفوظة © ${new Date().getFullYear()} - التوصيل متوفر لجميع ولايات الوطن</p>
      <p class="text-[11px] text-slate-400">خدمة عملاء جاهزة للرد على استفساراتكم عبر الهاتف</p>
    </div>
  </footer>

  <!-- STICKY MOBILE BOTTOM CTA -->
  <div id="stickyMobileBar" class="md:hidden fixed bottom-0 right-0 left-0 bg-white/95 backdrop-blur-md border-t border-slate-200 p-3 z-50 shadow-2xl transition-transform duration-300">
    <div class="flex items-center gap-3">
      <div class="w-12 h-12 rounded-lg bg-slate-100 border border-slate-200 overflow-hidden shrink-0">
        <img src="${escapeHtml(mainImage)}" alt="صورة مصغرة" class="w-full h-full object-cover">
      </div>
      <div class="flex-1">
        <span class="text-[11px] text-slate-500 block leading-tight font-medium">السعر المخفض:</span>
        <span class="text-base font-black" style="color: ${theme.primary};">${salePrice.toLocaleString()} ${currency}</span>
      </div>
      <button onclick="scrollToOrderForm()" class="py-3 px-5 rounded-xl font-black text-sm text-white shadow-md pulse-cta flex items-center gap-1.5 shrink-0" style="background-color: ${theme.primary};">
        <i data-lucide="shopping-cart" class="w-4 h-4"></i>
        <span>اطلب الآن</span>
      </button>
    </div>
  </div>

  <!-- LIVE FAKE ORDER TOAST -->
  ${enableLiveOrders ? `
  <div id="liveOrderToast" class="fixed bottom-20 left-4 bg-slate-900/90 backdrop-blur-sm text-white p-3 rounded-xl shadow-2xl border border-slate-700 text-xs z-40 max-w-[280px] hidden transition-all duration-500 transform translate-y-4">
    <div class="flex items-center gap-2.5">
      <div class="w-8 h-8 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0">
        <i data-lucide="shopping-bag" class="w-4 h-4"></i>
      </div>
      <div>
        <p class="font-bold text-slate-100 leading-tight" id="liveOrderText">قام زبون من الجزائر بطلب المنتج للتو</p>
        <span class="text-[10px] text-emerald-400">منذ دقائق قليلة - كمية محدودة</span>
      </div>
    </div>
  </div>
  ` : ''}

  <!-- THANK YOU CONFIRMATION MODAL -->
  <div id="thankYouModal" class="fixed inset-0 bg-slate-900/70 backdrop-blur-sm flex items-center justify-center p-4 z-50 hidden">
    <div class="bg-white rounded-2xl max-w-md w-full p-6 text-center shadow-2xl border border-slate-100 animate-in fade-in zoom-in duration-300">
      
      <div class="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 mx-auto flex items-center justify-center mb-3">
        <i data-lucide="check" class="w-8 h-8 stroke-[3]"></i>
      </div>

      <h3 class="text-2xl font-black text-slate-900 mb-1">
        تم استلام طلبك بنجاح! 🎉
      </h3>
      <p class="text-xs text-slate-500 mb-4 font-medium">
        رقم الطلب: <span class="font-mono font-bold text-slate-800" id="modalOrderId">#DZ-9821</span>
      </p>

      <div class="bg-slate-50 rounded-xl p-4 text-right text-xs space-y-2 mb-5 border border-slate-200">
        <div class="flex justify-between">
          <span class="text-slate-500">الاسم:</span>
          <span class="font-bold text-slate-800" id="modalCustomerName">-</span>
        </div>
        <div class="flex justify-between">
          <span class="text-slate-500">الهاتف:</span>
          <span class="font-bold text-slate-800 font-mono" id="modalCustomerPhone" dir="ltr">-</span>
        </div>
        <div class="flex justify-between">
          <span class="text-slate-500">الولاية:</span>
          <span class="font-bold text-slate-800" id="modalCustomerWilaya">-</span>
        </div>
        <div class="flex justify-between pt-1.5 border-t border-slate-200 font-bold text-sm">
          <span>المبلغ الإجمالي عند الاستلام:</span>
          <span class="text-emerald-600 font-black" id="modalTotalAmount">-</span>
        </div>
      </div>

      <div class="bg-emerald-50 text-emerald-800 text-xs p-3 rounded-xl mb-5 font-semibold leading-relaxed">
        📞 سيتصل بك فريق خدمة العملاء خلال وقت قصير لتأكيد الطلب وبدء عملية الشحن.
      </div>

      <div class="space-y-2">
        ${storePhone ? `
        <a id="whatsappConfirmBtn" href="https://wa.me/213${storePhone.replace(/^0/, '')}?text=مرحباً%20قمت%20بطلب%20المنتج%20الآن" target="_blank" class="w-full py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm flex items-center justify-center gap-2 transition-colors">
          <i data-lucide="message-circle" class="w-4 h-4"></i>
          <span>تأكيد فوري عبر واتساب (WhatsApp)</span>
        </a>
        ` : ''}

        <button onclick="closeThankYouModal()" class="w-full py-2.5 px-4 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs transition-colors">
          إغلاق النافذة
        </button>
      </div>

    </div>
  </div>

  <!-- JAVASCRIPT ENGINE -->
  <script>
    // Embedded Data
    const WILAYAS_DATA = ${wilayasJson};
    const OFFERS_DATA = ${offersJson};
    const BASE_SALE_PRICE = ${salePrice};
    const CURRENCY = "${currency}";
    const TELEGRAM_BOT_TOKEN = "${telegramBotToken}";
    const TELEGRAM_CHAT_ID = "${telegramChatId}";
    const PRODUCT_TITLE = "${escapeHtml(title)}";

    let selectedOfferIndex = 0;
    let selectedDeliveryType = 'home';
    let currentHomeFee = ${defaultHomeFee};
    let currentDeskFee = ${defaultDeskFee};
    let currentWilayaName = "الجزائر العاصمة";

    // Initialize Lucide Icons
    document.addEventListener('DOMContentLoaded', () => {
      if (window.lucide) {
        lucide.createIcons();
      }
      initTimer();
      initLiveOrderToasts();
      updateInvoiceSummary();
    });

    // Gallery Switcher
    function changeMainImage(url, thumbElement) {
      const mainImg = document.getElementById('mainGalleryImage');
      if (mainImg) mainImg.src = url;
      document.querySelectorAll('.gallery-thumb').forEach(el => {
        el.classList.remove('border-brand', 'ring-2', 'ring-brand/30');
        el.classList.add('border-slate-200', 'opacity-70');
      });
      if (thumbElement) {
        thumbElement.classList.add('border-brand', 'ring-2', 'ring-brand/30');
        thumbElement.classList.remove('border-slate-200', 'opacity-70');
      }
    }

    // Scroll to Order Form
    function scrollToOrderForm() {
      const el = document.getElementById('orderFormSection');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
        setTimeout(() => {
          const nameInput = document.getElementById('customerName');
          if (nameInput) nameInput.focus();
        }, 500);
      }
    }

    // Offer Selection
    function selectOffer(index) {
      selectedOfferIndex = index;
      const container = document.getElementById('offersContainer');
      if (container) {
        const labels = container.querySelectorAll('label');
        labels.forEach((lbl, idx) => {
          const radio = lbl.querySelector('input[type="radio"]');
          if (idx === index) {
            lbl.classList.add('border-brand', 'bg-brand/5', 'ring-2', 'ring-brand/20');
            lbl.classList.remove('border-slate-200', 'bg-white');
            if (radio) radio.checked = true;
          } else {
            lbl.classList.remove('border-brand', 'bg-brand/5', 'ring-2', 'ring-brand/20');
            lbl.classList.add('border-slate-200', 'bg-white');
            if (radio) radio.checked = false;
          }
        });
      }
      updateInvoiceSummary();
    }

    // Delivery Type Toggle
    function selectDeliveryType(type) {
      selectedDeliveryType = type;
      const homeOption = document.getElementById('deliveryHomeOption');
      const deskOption = document.getElementById('deliveryDeskOption');
      const homeRadio = homeOption.querySelector('input[type="radio"]');
      const deskRadio = deskOption.querySelector('input[type="radio"]');

      if (type === 'home') {
        homeOption.classList.add('border-emerald-500', 'ring-2', 'ring-emerald-200', 'bg-slate-50');
        homeOption.classList.remove('border-slate-200', 'bg-white');
        deskOption.classList.remove('border-emerald-500', 'ring-2', 'ring-emerald-200', 'bg-slate-50');
        deskOption.classList.add('border-slate-200', 'bg-white');
        homeRadio.checked = true;
      } else {
        deskOption.classList.add('border-emerald-500', 'ring-2', 'ring-emerald-200', 'bg-slate-50');
        deskOption.classList.remove('border-slate-200', 'bg-white');
        homeOption.classList.remove('border-emerald-500', 'ring-2', 'ring-emerald-200', 'bg-slate-50');
        homeOption.classList.add('border-slate-200', 'bg-white');
        deskRadio.checked = true;
      }
      updateInvoiceSummary();
    }

    // Wilaya Change Listener
    function onWilayaChange() {
      const select = document.getElementById('customerWilaya');
      const selectedOption = select.options[select.selectedIndex];
      if (selectedOption && selectedOption.dataset.home) {
        currentHomeFee = parseInt(selectedOption.dataset.home, 10);
        currentDeskFee = parseInt(selectedOption.dataset.desk, 10);
        currentWilayaName = selectedOption.dataset.name || selectedOption.text;

        document.getElementById('homeFeeDisplay').textContent = currentHomeFee + ' ' + CURRENCY;
        document.getElementById('deskFeeDisplay').textContent = currentDeskFee + ' ' + CURRENCY;
      }
      updateInvoiceSummary();
    }

    // Calculate Summary Totals
    function calculateTotals() {
      const activeOffer = OFFERS_DATA[selectedOfferIndex] || { qty: 1, discount: 0, freeShipping: false };
      const productSubtotal = (BASE_SALE_PRICE * activeOffer.qty) - (activeOffer.discount || 0);
      
      let deliveryFee = selectedDeliveryType === 'home' ? currentHomeFee : currentDeskFee;
      if (activeOffer.freeShipping) {
        deliveryFee = 0;
      }

      const grandTotal = productSubtotal + deliveryFee;

      return {
        productSubtotal,
        deliveryFee,
        grandTotal,
        qty: activeOffer.qty,
        offerLabel: activeOffer.label,
        isFreeShipping: activeOffer.freeShipping
      };
    }

    function updateInvoiceSummary() {
      const totals = calculateTotals();
      
      const prodPriceEl = document.getElementById('summaryProductsPrice');
      const delivFeeEl = document.getElementById('summaryDeliveryFee');
      const wilayaNameEl = document.getElementById('summaryWilayaName');
      const grandTotalEl = document.getElementById('summaryGrandTotal');

      if (prodPriceEl) prodPriceEl.textContent = totals.productSubtotal.toLocaleString() + ' ' + CURRENCY;
      if (wilayaNameEl) wilayaNameEl.textContent = currentWilayaName;
      if (delivFeeEl) {
        delivFeeEl.textContent = totals.isFreeShipping ? 'مجاني 0 ' + CURRENCY : totals.deliveryFee.toLocaleString() + ' ' + CURRENCY;
      }
      if (grandTotalEl) grandTotalEl.textContent = totals.grandTotal.toLocaleString() + ' ' + CURRENCY;
    }

    // Form Submission & Telegram Bot Integration
    async function handleFormSubmit(event) {
      event.preventDefault();

      const name = document.getElementById('customerName').value.trim();
      const phone = document.getElementById('customerPhone').value.trim();
      const wilayaSelect = document.getElementById('customerWilaya');
      const wilayaText = wilayaSelect.options[wilayaSelect.selectedIndex]?.text || '';
      const commune = document.getElementById('customerCommune').value.trim();
      const submitBtn = document.getElementById('submitOrderBtn');
      const totals = calculateTotals();

      if (!name || !phone || !wilayaSelect.value || !commune) {
        alert('يرجى ملء جميع الحقول المطلوبة لتأكيد طلبك.');
        return;
      }

      // Basic Algerian Phone validation
      const cleanPhone = phone.replace(/\\s+/g, '');
      if (cleanPhone.length < 9) {
        alert('يرجى إدخال رقم هاتف جزائري صالح (05 / 06 / 07 / 0X).');
        return;
      }

      const orderId = '#DZ-' + Math.floor(1000 + Math.random() * 9000);
      const deliveryLabel = selectedDeliveryType === 'home' ? 'توصيل للمنزل (A Domicile)' : 'توصيل للمكتب (Stop Desk)';

      // Disable button & show spinner
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<span class="inline-block animate-spin mr-2">⏳</span> جاري تسجيل وتأكيد طلبك...';
      }

      // Send to Telegram Bot if configured
      if (TELEGRAM_BOT_TOKEN && TELEGRAM_CHAT_ID) {
        const msg = "📦 *طلب جديد من متجر الجزائر!*\\n" +
          "━━━━━━━━━━━━━━━━━━\\n" +
          "🆔 *رقم الطلب:* \`" + orderId + "\`\\n" +
          "👤 *الاسم واللقب:* " + name + "\\n" +
          "📞 *رقم الهاتف:* \`" + phone + "\`\\n" +
          "📍 *الولاية:* " + wilayaText + "\\n" +
          "🏢 *البلدية والعنوان:* " + commune + "\\n" +
          "🚚 *نوع التوصيل:* " + deliveryLabel + "\\n" +
          "🛍️ *المنتج:* " + PRODUCT_TITLE + "\\n" +
          "📦 *الكمية والعرض:* " + totals.offerLabel + "\\n" +
          "💰 *المبلغ الإجمالي:* *" + totals.grandTotal.toLocaleString() + " " + CURRENCY + "*\\n" +
          "━━━━━━━━━━━━━━━━━━\\n" +
          "⏰ *التوقيت:* " + new Date().toLocaleString('ar-DZ');

        try {
          await fetch('https://api.telegram.org/bot' + TELEGRAM_BOT_TOKEN + '/sendMessage', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              chat_id: TELEGRAM_CHAT_ID,
              text: msg,
              parse_mode: 'Markdown'
            })
          });
        } catch (err) {
          console.warn('Telegram send notice:', err);
        }
      }

      // Trigger Meta Pixel Purchase Event
      if (typeof fbq === 'function') {
        try {
          fbq('track', 'Purchase', {
            content_name: PRODUCT_TITLE,
            value: totals.grandTotal,
            currency: 'DZD'
          });
        } catch (e) {}
      }

      // Trigger TikTok Pixel Event
      if (typeof ttq === 'object') {
        try {
          ttq.track('PlaceAnOrder', {
            content_name: PRODUCT_TITLE,
            value: totals.grandTotal,
            currency: 'DZD'
          });
        } catch (e) {}
      }

      // Populate & Show Modal
      document.getElementById('modalOrderId').textContent = orderId;
      document.getElementById('modalCustomerName').textContent = name;
      document.getElementById('modalCustomerPhone').textContent = phone;
      document.getElementById('modalCustomerWilaya').textContent = wilayaText;
      document.getElementById('modalTotalAmount').textContent = totals.grandTotal.toLocaleString() + ' ' + CURRENCY;

      document.getElementById('thankYouModal').classList.remove('hidden');

      // Re-enable button
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.innerHTML = '<i data-lucide="check-circle-2" class="w-5 h-5"></i><span>تأكيد الطلب الآن 🛒 (الدفع عند الاستلام)</span>';
        if (window.lucide) lucide.createIcons();
      }
    }

    function closeThankYouModal() {
      document.getElementById('thankYouModal').classList.add('hidden');
      document.getElementById('codOrderForm').reset();
      selectOffer(0);
      selectDeliveryType('home');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    // Countdown Timer Loop
    function initTimer() {
      let duration = ${timerMinutes} * 60;
      const hoursEl = document.getElementById('timerHours');
      const minsEl = document.getElementById('timerMinutes');
      const secsEl = document.getElementById('timerSeconds');

      if (!hoursEl) return;

      setInterval(() => {
        if (duration <= 0) duration = 180 * 60;
        duration--;

        const h = Math.floor(duration / 3600);
        const m = Math.floor((duration % 3600) / 60);
        const s = duration % 60;

        hoursEl.textContent = String(h).padStart(2, '0');
        minsEl.textContent = String(m).padStart(2, '0');
        secsEl.textContent = String(s).padStart(2, '0');
      }, 1000);
    }

    // Fake Live Orders Toast in Algeria
    function initLiveOrderToasts() {
      const toast = document.getElementById('liveOrderToast');
      const textEl = document.getElementById('liveOrderText');
      if (!toast || !textEl) return;

      const algerianNames = [
        "أمين من الجزائر العاصمة", "كريم من وهران", "حمزة من سطيف",
        "ياسين من البليدة", "مراد من قسنطينة", "فاطمة من تيزي وزو",
        "عبد القادر من عنابة", "صلاح من باتنة", "نبيل من تلمسان"
      ];

      function showToast() {
        const randomName = algerianNames[Math.floor(Math.random() * algerianNames.length)];
        textEl.textContent = "قام " + randomName + " بطلب هذا المنتج للتو 📦";
        toast.classList.remove('hidden', 'translate-y-4');
        
        setTimeout(() => {
          toast.classList.add('translate-y-4');
          setTimeout(() => toast.classList.add('hidden'), 500);
        }, 5000);
      }

      setTimeout(showToast, 4000);
      setInterval(showToast, 18000);
    }
  </script>
</body>
</html>`;
}

function escapeHtml(str) {
  if (typeof str !== 'string') return str || '';
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}
