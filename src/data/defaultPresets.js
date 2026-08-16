export const PRODUCT_PRESETS = [
  {
    id: "smart-watch",
    name: "ساعة ذكية رياضية Ultra 9 Pro",
    category: "إلكترونيات وساعات",
    data: {
      title: "ساعة Ultra 9 Pro الذكية الأصلية مع 3 أحزمة مجانية وشاشة AMOLED فائقة الوضوح",
      subtitle: "المساعد الرياضي والشخصي المثالي - تدعم المكالمات بالبلوتوث وتتبع الصحة ومقاومة للماء",
      badgeText: "🔥 الأكثر طلباً في الجزائر - عرض خاص",
      categoryName: "إلكترونيات فاخرة",
      originalPrice: 7900,
      salePrice: 4800,
      currency: "دج",
      stockQuantity: 9,
      stockMax: 50,
      stockBadgeText: "الكمية المتبقية قليلة جداً - سارع بالطلب قبل نفاد المخزون!",
      enableTimer: true,
      timerMinutes: 180,
      enableStockBar: true,
      enableLiveOrders: true,
      enableQuantityDiscounts: true,
      quantityOffers: [
        { qty: 1, label: "1 قطعة", discount: 0, badge: "سعر عادي" },
        { qty: 2, label: "2 قطع (توفير 800 دج)", discount: 800, badge: "الأكثر توفيراً ⭐" },
        { qty: 3, label: "3 قطع (توفير 1800 دج + توصيل مجاني)", discount: 1800, badge: "عرض العائلة 🔥", freeShipping: true },
      ],
      images: [
        "https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=800&auto=format&fit=crop&q=80",
        "https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?w=800&auto=format&fit=crop&q=80",
        "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&auto=format&fit=crop&q=80",
        "https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=800&auto=format&fit=crop&q=80"
      ],
      benefits: [
        { id: "b1", icon: "CheckCircle", title: "شاشة AMOLED عملاقة ومقاومة للخدش", desc: "ألوان زاهية ووضوح ممتاز تحت أشعة الشمس مع استجابة لمس فائقة السرعة." },
        { id: "b2", icon: "PhoneCall", title: "إجراء واستقبال المكالمات بصوت نقي", desc: "ميكروفون ومكبر صوت مدمجين لإجراء المكالمات مباشرة من معصمك عبر البلوتوث." },
        { id: "b3", icon: "HeartPulse", title: "تتبع شامل للصحة والنشاط الرياضي", desc: "قياس نبضات القلب، نسبة الأكسجين في الدم SpO2، مراقبة النوم، وأكثر من 50 وضعاً رياضياً." },
        { id: "b4", icon: "BatteryCharging", title: "بطارية تدوم حتى 7 أيام عمل متواصل", desc: "شاحن لاسلكي مغناطيسي سريع يدوم لأيام دون الحاجة للشحن اليومي." },
        { id: "b5", icon: "Gift", title: "هدية مجانية: 3 أحزمة بألوان وخامات مختلفة", desc: "حزام سيليكون رياضي + حزام قماشي + حزام معدني كلاسيكي فاخر." }
      ],
      guarantees: [
        { icon: "Truck", title: "توصيل سريع لـ 58 ولاية", desc: "استلم طلبك خلال 24 إلى 48 ساعة أينما كنت في الجزائر." },
        { icon: "HandCoins", title: "الدفع عند الاستلام بعد المعاينة", desc: "لا تدفع أي دينار حتى تفتح الطرد وتتأكد من سلامة وجودة السلعة بنفسك." },
        { icon: "RotateCcw", title: "ضمان الاستبدال والترجيع 7 أيام", desc: "إذا لم يعجبك المنتج أو به أي عيب نصنع لك البديل فوراً أو نعيد لك أموالك." },
        { icon: "Headphones", title: "خدمة عملاء ومتابعة 7/7", desc: "فريقنا في خدمتكم للإجابة عن كل استفساراتكم ومتابعة التوصيل." }
      ],
      reviews: [
        {
          id: "r1",
          author: "ياسين بن علي",
          wilaya: "الجزائر العاصمة (سيدي يحيى)",
          rating: 5,
          date: "منذ يومين",
          comment: "والله ساعة قمة في الروعة، الشاشة واضحة بزاف والمكالمات نقية، ووصلتني في 24 ساعة للدار. شكراً على المصداقية.",
          verified: true
        },
        {
          id: "r2",
          author: "كريم م.",
          wilaya: "وهران",
          rating: 5,
          date: "منذ 4 أيام",
          comment: "ساعة ممتازة بطارية تدوم مليح ومعاها 3 براسليات شابين، الدفع كان عند الاستلام بعد ما شفتها. انصح بها بقوة.",
          verified: true
        },
        {
          id: "r3",
          author: "حمزة قندوز",
          wilaya: "سطيف",
          rating: 5,
          date: "منذ أسبوع",
          comment: "خدمة احترافية وتوصيل سريع في يومين. الساعة أصلية وتطبيقها سهل الاستعمال.",
          verified: true
        }
      ],
      faqs: [
        { q: "كيف يتم تأكيد الطلب؟", a: "بمجرد إدخال معلوماتك والضغط على زر الطلب، سيتصل بك فريق خدمة العملاء خلال دقائق لتأكيد العنوان وموعد التوصيل المناسب لك." },
        { q: "هل يمكنني معاينة المنتج قبل الدفع؟", a: "نعم بالطبع! يمنحك عامل التوصيل حق فتح الطرد وفحص الساعة والملحقات والتأكد منها قبل دفع المبلغ." },
        { q: "كم مدة التوصيل؟", a: "التوصيل يتم خلال 24 ساعة للعاصمة والولايات المجاورة، وخلال 48 ساعة لباقي ولايات الوطن." }
      ],
      trustBannerText: "🚚 توصيل سريع لـ 58 ولاية | 💵 الدفع عند الاستلام بعد المعاينة | 🔄 ضمان 7 أيام",
      ctaButtonText: "اضغط هنا للطلب الآن والدفع عند الاستلام 🛒",
      storePhone: "0550123456",
      storeName: "متجر النخبة",
      storeBadgeText: "DZ",
      storeLogoUrl: "",
      storeVerifiedBadge: "متجر معتمد",
      showStoreHeader: true,
      telegramBotToken: "",
      telegramChatId: "",
      themeColor: "emerald", // emerald | blue | red | amber | slate
      fontFamily: "cairo",
      facebookPixelId: "",
      tiktokPixelId: "",
      defaultHomeFee: 600,
      defaultDeskFee: 350
    }
  },
  {
    id: "kitchen-chopper",
    name: "مفرمة ومطحنة كهربائية من الفولاذ المقاوم للصدأ 3L",
    category: "أدوات منزلية ومطبخ",
    data: {
      title: "مفرمة اللحم والخضار الكهربائية الألمانية العملاقة سعة 3 لتر بقوة 1000 واط",
      subtitle: "المساعد الأول لكل سيدة في المطبخ - فرم اللحوم، تقطيع الخضار، طحن المكسرات، وتحضير الصلصات في ثوانٍ معدودة",
      badgeText: "⭐ جودة ألمانية مضمونة - العرض الأكثر مبيعاً",
      categoryName: "مستلزمات المطبخ",
      originalPrice: 6500,
      salePrice: 4200,
      currency: "دج",
      stockQuantity: 12,
      stockMax: 60,
      stockBadgeText: "تخفيض استثنائي لفترة محدودة - المخزون يقترب من النفاد!",
      enableTimer: true,
      timerMinutes: 120,
      enableStockBar: true,
      enableLiveOrders: true,
      enableQuantityDiscounts: true,
      quantityOffers: [
        { qty: 1, label: "1 مفرمة كهربائية", discount: 0, badge: "سعر العرض" },
        { qty: 2, label: "2 مفرمات (توفير 700 دج)", discount: 700, badge: "الأكثر طلباً 🎁" },
        { qty: 3, label: "3 مفرمات (توفير 1500 دج + توصيل مجاني)", discount: 1500, badge: "عرض التوفير العائلي", freeShipping: true },
      ],
      images: [
        "https://images.unsplash.com/photo-1588854337236-6889d631faa8?w=800&auto=format&fit=crop&q=80",
        "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?w=800&auto=format&fit=crop&q=80",
        "https://images.unsplash.com/photo-1590794056226-79ef3a8147e1?w=800&auto=format&fit=crop&q=80"
      ],
      benefits: [
        { id: "b1", icon: "Zap", title: "محرك نحاسي جبار 1000 واط بـسرعتين", desc: "قوة فرم استثنائية لفرم أصعب قطع اللحم والمكسرات الصلبة في 6 ثوانٍ فقط." },
        { id: "b2", icon: "ShieldCheck", title: "وعاء غير قابل للكسر من الإينوكس 304 الغذائي", desc: "سعة 3 لتر تكفي لتحضير وجبات العائلة بالكامل، صحي ولا يمتص الروائح وسهل التنظيف." },
        { id: "b3", icon: "Sparkles", title: "4 شفرات حادة مزدوجة من التيتانيوم", desc: "توزيع هندسي للشفرات يضمن فرماً متجانساً من الأعلى إلى الأسفل بدون أي بقايا." },
        { id: "b4", icon: "Lock", title: "نظام أمان وحماية أوتوماتيكي ضد السخونة", desc: "يتوقف الجهاز تلقائياً لحماية المحرك ويدوم لسنوات طويلة." }
      ],
      guarantees: [
        { icon: "Truck", title: "توصيل سريع حتى باب دارك في 58 ولاية", desc: "مندوب التوصيل يصلك أينما كنت مع إمكانية المعاينة قبل الدفع." },
        { icon: "HandCoins", title: "الدفع عند الاستلام يد بيد", desc: "افتح العلبة وافحص المفرمة والشفرات ثم ادفع براحة تامة." },
        { icon: "RotateCcw", title: "ضمان الاستبدال لمدة سنة كاملة", desc: "ضمان حقيقي ضد أي عيب مصنعي واستبدال فوري." }
      ],
      reviews: [
        {
          id: "r1",
          author: "فاطمة الزهراء",
          wilaya: "البليدة",
          rating: 5,
          date: "أمس",
          comment: "ما شاء الله مفرمة قوية بزاف فرمت بيها اللحم في ثواني والإينوكس تاعها ثقيل وممتاز. فرحت بيها بزاف وريحتني في الكوزينة.",
          verified: true
        },
        {
          id: "r2",
          author: "مريم ب.",
          wilaya: "قسنطينة",
          rating: 5,
          date: "منذ 3 أيام",
          comment: "وصلتني في 48 ساعة للدار، سعة 3 لتر كبيرة وتكفي العائلة. أنصح كل امرأة بشراء هذا المنتج.",
          verified: true
        }
      ],
      faqs: [
        { q: "هل الوعاء زجاجي أم إينوكس؟", a: "الوعاء مصنوع من الإينوكس الأصلي 304 المقاوم للصدأ والكسر والصدمات تماماً." },
        { q: "كيف أغسل الجهاز؟", a: "يمكن فك الشفرات والوعاء وغسلهم بسهولة بالماء والصابون أو وضعهم في غسالة الأطباق." }
      ],
      trustBannerText: "🥩 مفرمة اللحوم والخضار الأصلية | 🇩🇿 توصيل لـ 58 ولاية | 💵 الدفع بعد المعاينة",
      ctaButtonText: "اطلبي مفرمتك الآن واستفيدي من التخفيض 🛒",
      storePhone: "0661234567",
      storeName: "متجر المطبخ العصري",
      storeBadgeText: "DZ",
      storeLogoUrl: "",
      storeVerifiedBadge: "متجر موثوق 🇩🇿",
      showStoreHeader: true,
      telegramBotToken: "",
      telegramChatId: "",
      themeColor: "amber",
      fontFamily: "cairo",
      facebookPixelId: "",
      tiktokPixelId: "",
      defaultHomeFee: 600,
      defaultDeskFee: 350
    }
  },
  {
    id: "orthopedic-pillow",
    name: "الوسادة الطبية المريحة لآلام الرقبة والظهر",
    category: "صحة وراحة",
    data: {
      title: "الوسادة الطبية المصنوعة من رغوة الذاكرة (Memory Foam) لتقويم العمود الفقري ونوم عميق بدون آلام",
      subtitle: "الحل الطبي المعتمد لعلاج آلام الرقبة والكتفين والتخلص من الشخير أثناء النوم",
      badgeText: "🩺 ينصح بها أطباء العظام والعلاج الطبيعي",
      categoryName: "صحة وراحة يومية",
      originalPrice: 5900,
      salePrice: 3600,
      currency: "دج",
      stockQuantity: 6,
      stockMax: 40,
      stockBadgeText: "قطع معدودة متبقية - سارع بحجز وسادتك الآن!",
      enableTimer: true,
      timerMinutes: 240,
      enableStockBar: true,
      enableLiveOrders: true,
      enableQuantityDiscounts: true,
      quantityOffers: [
        { qty: 1, label: "وسادة طبية واحدة", discount: 0, badge: "سعر العرض" },
        { qty: 2, label: "2 وسادات (توفير 800 دج)", discount: 800, badge: "العرض المفضل للأزواج 💑" },
        { qty: 4, label: "4 وسادات للعائلة (توفير 2000 دج + توصيل مجاني)", discount: 2000, badge: "العرض العائلي الكبير 🏆", freeShipping: true },
      ],
      images: [
        "https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?w=800&auto=format&fit=crop&q=80",
        "https://images.unsplash.com/photo-1631679706909-1844bbd07221?w=800&auto=format&fit=crop&q=80",
        "https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=800&auto=format&fit=crop&q=80"
      ],
      benefits: [
        { id: "b1", icon: "Moon", title: "تصميم مريح يتبع انحناءات الرقبة والعمود الفقري", desc: "يوفر دعماً مثالياً للرأس ويخفف الضغط على فقرات العنق لنوم هادئ وصحي." },
        { id: "b2", icon: "Feather", title: "رغوة الذاكرة الأصلية الممتازة عالية الكثافة", desc: "تستعيد شكلها الطبيعي بعد كل استعمال ولا تهبط أو تتغير مع مرور الوقت." },
        { id: "b3", icon: "Wind", title: "غطاء خارجي حريري قابل للغسل ومضاد للحساسية", desc: "قماش بارد ومنعش يمنع التعرق ويسمح بتدفق الهواء بسلاسة." }
      ],
      guarantees: [
        { icon: "Truck", title: "توصيل سريع لكافة الـ 58 ولاية", desc: "نوصل لك أينما كنت مع ضمان المعاينة قبل الدفع." },
        { icon: "ShieldCheck", title: "ضمان راحة ونوم عميق أو استرجاع الأموال", desc: "جرب الوسادة لمدة 7 أيام وإذا لم تكن راضياً تماماً يمكنك استبدالها." }
      ],
      reviews: [
        {
          id: "r1",
          author: "عبد القادر ب.",
          wilaya: "عنابة",
          rating: 5,
          date: "منذ 3 أيام",
          comment: "كنت نعاني من ألم الرقبة كل صباح، من أول ليلة استعملت هاد الوسادة حسيت بفرق كبير ونومي ولا مريح بزاف. شكراً.",
          verified: true
        }
      ],
      faqs: [
        { q: "هل تنفع لمن ينام على جنبه أو ظهره؟", a: "نعم، الوسادة مصممة بارتفاعين مختلفين لتناسب وضعيات النوم على الظهر والجانب والبطن." }
      ],
      trustBannerText: "😴 وداعاً لآلام الرقبة والأرق | 🇩🇿 توصيل لـ 58 ولاية | 💵 الدفع عند الاستلام",
      ctaButtonText: "احجز وسادتك الطبية الآن واستمتع بنوم عميق 🛒",
      storePhone: "0770987654",
      storeName: "متجر الراحة والصحة",
      storeBadgeText: "DZ",
      storeLogoUrl: "",
      storeVerifiedBadge: "منتجات طبية أصلية",
      showStoreHeader: true,
      telegramBotToken: "",
      telegramChatId: "",
      themeColor: "blue",
      fontFamily: "tajawal",
      facebookPixelId: "",
      tiktokPixelId: "",
      defaultHomeFee: 600,
      defaultDeskFee: 350
    }
  }
];
