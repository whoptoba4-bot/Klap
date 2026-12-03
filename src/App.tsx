import React, { useEffect, useState } from 'react';

type BundleType = 'single' | 'duo';

interface BundleOption {
  id: BundleType;
  title: string;
  subtitle: string;
  subtitleClass: string;
  summaryName: string;
  price: number;
  oldPriceLabel: string;
  badge?: string;
}

const BUNDLES: BundleOption[] = [
  {
    id: 'single',
    title: 'عبوة واحدة (5g)',
    subtitle: 'تكفي لفترة طويلة',
    subtitleClass: 'text-xs text-lavender-700 font-semibold',
    summaryName: 'عبوة واحدة (5g)',
    price: 200,
    oldPriceLabel: '320 ج.م',
  },
  {
    id: 'duo',
    title: 'عرض الصحاب (عبوتين)',
    subtitle: 'وفّري 40 جنيه فوراً!',
    subtitleClass: 'text-xs text-emerald-700 font-bold',
    summaryName: 'عرض الصحاب (عبوتين 5g × 2)',
    price: 360,
    oldPriceLabel: '400 ج.م',
    badge: 'الأكثر طلباً 🔥',
  },
];

const GOVERNORATES: { name: string; shipping: number }[] = [
  { name: 'القاهرة', shipping: 45 },
  { name: 'الجيزة', shipping: 45 },
  { name: 'الإسكندرية', shipping: 50 },
  { name: 'الدقهلية', shipping: 55 },
  { name: 'الشرقية', shipping: 55 },
  { name: 'الغربية', shipping: 55 },
  { name: 'المنوفية', shipping: 55 },
  { name: 'القليوبية', shipping: 50 },
  { name: 'البحيرة', shipping: 55 },
  { name: 'كفر الشيخ', shipping: 55 },
  { name: 'دمياط', shipping: 55 },
  { name: 'بورسعيد', shipping: 55 },
  { name: 'الإسماعيلية', shipping: 55 },
  { name: 'السويس', shipping: 55 },
  { name: 'الفيوم', shipping: 60 },
  { name: 'بني سويف', shipping: 60 },
  { name: 'المنيا', shipping: 65 },
  { name: 'أسيوط', shipping: 65 },
  { name: 'سوهاج', shipping: 65 },
  { name: 'قنا', shipping: 70 },
  { name: 'الأقصر', shipping: 70 },
  { name: 'أسوان', shipping: 70 },
  { name: 'البحر الأحمر', shipping: 75 },
  { name: 'مطروح', shipping: 75 },
];

interface BeforeAfterCase {
  id: string;
  tabLabel: string;
  customerLabel: string;
  timeframe: string;
  routineNote: string;
  summary: string;
  defaultSlider: number;
  stages: {
    time: string;
    title: string;
    detail: string;
  }[];
}

const BEFORE_AFTER_CASES: BeforeAfterCase[] = [
  {
    id: 'inflamed',
    tabLabel: 'حباية ملتهبة (48 ساعة)',
    customerLabel: 'ندى خ. · القاهرة · بشرة مختلطة',
    timeframe: 'النتيجة خلال 48 ساعة',
    routineNote: 'مرتين يومياً على مكان الحباية فقط',
    summary: 'هدأ الاحمرار والألم من أول ليلة، وجفت الحباية تماماً في اليوم الثاني بدون أي تقشير للجلد المحيط.',
    defaultSlider: 50,
    stages: [
      {
        time: 'قبل الاستخدام',
        title: 'التهاب واضح واحمرار بارز',
        detail: 'حباية مفاجئة ومؤلمة على الخد قبل مناسبة مهمة.',
      },
      {
        time: 'بعد 12 ساعة',
        title: 'تهدئة فورية بنسبة 70%',
        detail: 'زيت شجرة الشاي هدّأ الورم والاحمرار بشكل ملحوظ.',
      },
      {
        time: 'بعد 48 ساعة',
        title: 'بشرة صافية بدون أثر غامق',
        detail: 'الساليسيليك جفف الحبة والنياسيناميد منع التصبغ.',
      },
    ],
  },
  {
    id: 'oily',
    tabLabel: 'حبوب متكررة (24 ساعة)',
    customerLabel: 'سلمى ع. · الإسكندرية · بشرة دهنية',
    timeframe: 'النتيجة خلال 24 ساعة',
    routineNote: 'استخدام فوري فور ظهور رأس الحبة',
    summary: 'تمت السيطرة على الإفرازات الدهنية داخل المسام وتقليص حجم الحباية في أقل من يوم واحد بدون لمس باليد.',
    defaultSlider: 65,
    stages: [
      {
        time: 'أول ساعتين',
        title: 'عزل نظيف بدون بكتيريا',
        detail: 'تطبيق مباشر بالستيك بدون نقل أي تلوث من الأصابع.',
      },
      {
        time: 'بعد 12 ساعة',
        title: 'تجفيف الدهون الزائدة',
        detail: 'تغلغل حمض الساليسيليك لتنقية المسام المسدودة.',
      },
      {
        time: 'بعد 24 ساعة',
        title: 'انكماش واختفاء التورم',
        detail: 'ملمس أملس جاهز لتطبيق المكياج أو الصن بلوك بأمان.',
      },
    ],
  },
  {
    id: 'sensitive',
    tabLabel: 'منع الآثار (5 أيام)',
    customerLabel: 'ياسمين م. · المنصورة · بشرة حساسة',
    timeframe: 'صفاء كامل خلال 5 أيام',
    routineNote: 'مسحة خفيفة صباحاً ومساءً',
    summary: 'تعافت البشرة الحساسة بهدوء دون أي تهيج أو اسمرار مكان الحباية بفضل التوازن مع فيتامين B3.',
    defaultSlider: 80,
    stages: [
      {
        time: 'اليوم الأول',
        title: 'تهدئة لطيفة بدون لسعة',
        detail: 'تركيبة متوازنة تحترم حاجز البشرة الحساسة.',
      },
      {
        time: 'اليوم الثالث',
        title: 'توحيد لون الجلد المحيط',
        detail: 'النياسيناميد يقلل نشاط الميلانين ويمنع البقع البنية.',
      },
      {
        time: 'اليوم الخامس',
        title: 'استعادة الصفاء الطبيعي',
        detail: 'لون بشرة موحد ومشرق بدون علامات ما بعد الحبوب.',
      },
    ],
  },
];

interface VideoReviewItem {
  id: string;
  customerName: string;
  cityAndSkin: string;
  duration: string;
  durationSeconds: number;
  platformHint: string;
  headline: string;
  storyQuote: string;
  thumbnailSrc: string;
  captionLine: string;
  embedPlaceholderCode: string;
}

const VIDEO_REVIEWS: VideoReviewItem[] = [
  {
    id: 'vid-sara',
    customerName: 'سارة محمود',
    cityAndSkin: 'القاهرة · بشرة مختلطة',
    duration: '0:38',
    durationSeconds: 38,
    platformHint: 'Instagram Reel Embed',
    headline: 'اختفت الحباية قبل الخطوبة بيومين!',
    storyQuote:
      'كنت مرعوبة من حباية كبيرة طلعت فجأة، استخدمت ستيك Derma Daily قبل النوم، وتاني يوم الصبح الاحمرار اختفى تماماً ومن غير ما يقشر وشي.',
    thumbnailSrc: '/src/assets/images/video_review_sara_1796327882106.jpg',
    captionLine: '«أسهل حاجة إني بحطه على الحباية مباشرة من غير ما ألمس وشي بإيدي»',
    embedPlaceholderCode: 'https://www.instagram.com/reel/derma-daily-sara/',
  },
  {
    id: 'vid-nouran',
    customerName: 'نوران طارق',
    cityAndSkin: 'الإسكندرية · بشرة دهنية',
    duration: '0:44',
    durationSeconds: 44,
    platformHint: 'TikTok Video Embed',
    headline: 'أساسي في شنطة الجامعة كل يوم',
    storyQuote:
      'حجمه الصغير عملي جداً في الشنطة. أول ما بحس بحباية بدأت تطلع في الجامعة بحط لمسة منه، بتوقفها في ساعتها ومبتسيبش أثر غامق زي زمان.',
    thumbnailSrc: '/src/assets/images/video_review_nouran_1796327881928.jpg',
    captionLine: '«ثلاث ثواني بس في الشنطة وبيشتغل تحت الصن بلوك عادي جداً»',
    embedPlaceholderCode: 'https://www.tiktok.com/@dermadaily.eg/video/nouran',
  },
  {
    id: 'vid-mariam',
    customerName: 'مريم عادل',
    cityAndSkin: 'المنصورة · بشرة حساسة',
    duration: '0:52',
    durationSeconds: 52,
    platformHint: 'YouTube Shorts Embed',
    headline: 'لطيف على البشرة الحساسة وسعره تحفة',
    storyQuote:
      'جربت منتجات مستوردة غالية وكانت بتحرق وشي، لكن Derma Daily ريحته هادية ولطيف جداً بفضل شجرة الشاي وB3. طلبت عبوتين ليا ولأختي.',
    thumbnailSrc: '/src/assets/images/video_review_mariam_1796327882102.jpg',
    captionLine: '«نتيجة حقيقية في يومين من غير أي التهاب أو بقع بعد الحباية»',
    embedPlaceholderCode: 'https://youtube.com/shorts/derma-daily-mariam',
  },
];

const FAQ_ITEMS = [
  {
    question: 'هل ستيك Derma Daily يناسب البشرة الحساسة؟',
    answer: (
      <>
        نعم، تركيبة Derma Daily مصممة بتوازن دقيق يجمع بين المكونات المعالجة للحبوب والمكونات المهدئة مثل النياسيناميد وزيت شجرة الشاي، كما أنه يُوضع على الحباية فقط وليس كامل الوجه مما يجعله لطيفاً ومناسباً للبشرة الحساسة والمختلطة والدهنية.
      </>
    ),
  },
  {
    question: 'هل ينفع أستخدمه تحت الميك أب؟',
    answer: (
      <>
        أكيد! قوام الستيك خفيف وشفاف وبيمتصه الجلد بسرعة بدون ما يسيب طبقة دهنية أو تكتلات. تقدري تحطي لمسة خفيفة على الحباية، تستني دقيقتين لحد ما تنشف، وبعدها تحطي الميك أب أو الصن بلوك عادي جداً.
      </>
    ),
  },
  {
    question: 'النتيجة بتبان بعد قد إيه من الاستخدام؟',
    answer: (
      <>
        تهدئة الاحمرار والألم بتبدأ خلال ساعات قليلة من أول استخدام. ومع الاستمرار مرتين يومياً، بتلاحظي إن الحباية جفّت وحجمها صغر بشكل واضح خلال 24 إلى 48 ساعة.
      </>
    ),
  },
  {
    question: 'إزاي بيمنع الآثار والتصبغات الغامقة؟',
    answer: (
      <>
        الآثار الغامقة بتحصل بسبب التهاب الحباية لفترة طويلة أو لمسها. Derma Daily بيحتوي على{' '}
        <strong>النياسيناميد (فيتامين B3)</strong> اللي بيهدئ الالتهاب بدري ويقلل من نشاط صبغة الميلانين مكان الحباية، فبتختفي من غير ما تسيب بقعة داكنة.
      </>
    ),
  },
];

interface OrderModalData {
  customerFirstName: string;
  orderId: string;
  bundleName: string;
  gov: string;
  total: number;
}

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedBundleId, setSelectedBundleId] = useState<BundleType>('single');
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [customerGov, setCustomerGov] = useState('');
  const [customerAddress, setCustomerAddress] = useState('');
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [modalData, setModalData] = useState<OrderModalData | null>(null);

  // Before & After comparison state
  const [activeCaseId, setActiveCaseId] = useState<string>('inflamed');
  const [sliderPosition, setSliderPosition] = useState<number>(50);
  const [beforeImgFailed, setBeforeImgFailed] = useState(false);
  const [afterImgFailed, setAfterImgFailed] = useState(false);

  // Video Reviews embed modal state
  const [activeVideoIndex, setActiveVideoIndex] = useState<number | null>(null);
  const [isVideoPlaying, setIsVideoPlaying] = useState(true);
  const [isVideoMuted, setIsVideoMuted] = useState(false);
  const [videoProgress, setVideoProgress] = useState(18);
  const [failedThumbnails, setFailedThumbnails] = useState<Record<string, boolean>>({});

  const activeCase = BEFORE_AFTER_CASES.find((c) => c.id === activeCaseId) || BEFORE_AFTER_CASES[0];
  const activeVideo = activeVideoIndex !== null ? VIDEO_REVIEWS[activeVideoIndex] : null;

  useEffect(() => {
    if (activeVideoIndex === null || !isVideoPlaying) {
      return;
    }
    const timer = window.setInterval(() => {
      setVideoProgress((prev) => (prev >= 100 ? 0 : prev + 2));
    }, 300);
    return () => window.clearInterval(timer);
  }, [activeVideoIndex, isVideoPlaying]);

  const openVideoModal = (index: number) => {
    setActiveVideoIndex(index);
    setIsVideoPlaying(true);
    setVideoProgress(12);
  };

  const selectedBundle = BUNDLES.find((b) => b.id === selectedBundleId) || BUNDLES[0];
  const selectedGovObj = GOVERNORATES.find((g) => g.name === customerGov);
  const shippingCost = selectedGovObj ? selectedGovObj.shipping : null;
  const displayTotal = shippingCost !== null ? selectedBundle.price + shippingCost : selectedBundle.price;

  const showToast = (message: string) => {
    setToastMessage(message);
    window.setTimeout(() => {
      setToastMessage((prev) => (prev === message ? null : prev));
    }, 3500);
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const trimmedName = customerName.trim();
    const trimmedPhone = customerPhone.trim();
    const trimmedAddress = customerAddress.trim();

    const egyptPhoneRegex = /^01[0125][0-9]{8}$/;
    if (!egyptPhoneRegex.test(trimmedPhone)) {
      showToast('يرجى إدخال رقم موبايل مصري صحيح مكون من 11 رقم (يبدأ بـ 01)');
      const phoneInput = document.getElementById('customer-phone');
      phoneInput?.focus();
      return;
    }

    if (!trimmedName || !customerGov || !trimmedAddress) {
      showToast('يرجى ملء جميع بيانات التوصيل المطلوبة');
      return;
    }

    const finalShipping = shippingCost ?? 45;
    const finalTotal = selectedBundle.price + finalShipping;
    const randomOrderNum = Math.floor(1000 + Math.random() * 9000);

    setModalData({
      customerFirstName: trimmedName.split(' ')[0],
      orderId: `#DD-${randomOrderNum}`,
      bundleName: selectedBundle.summaryName,
      gov: customerGov,
      total: finalTotal,
    });

    setCustomerName('');
    setCustomerPhone('');
    setCustomerGov('');
    setCustomerAddress('');
  };

  return (
    <>
      {/* 1. Sticky Announcement Bar */}
      <div className="bg-lavender-900 text-white text-xs sm:text-sm py-2.5 px-4 text-center font-medium relative z-50">
        <div className="max-w-7xl mx-auto flex items-center justify-center gap-2 flex-wrap">
          <span className="inline-block w-2 h-2 rounded-full bg-pink-300 animate-ping"></span>
          <span>عرض لفترة محدودة! توصيل سريع لجميع محافظات مصر + الدفع عند الاستلام 🚚✨</span>
        </div>
      </div>

      {/* 2. Navbar */}
      <header className="sticky top-0 z-40 bg-white/85 backdrop-blur-md border-b border-lavender-200/70 transition-all">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 sm:h-20">
            {/* Brand Logo */}
            <a href="#" className="flex items-center gap-2.5 group">
              <div className="w-10 h-10 rounded-2xl bg-lavender-100 border border-lavender-300 flex items-center justify-center text-lavender-700 group-hover:bg-lavender-500 group-hover:text-white transition-colors">
                <svg
                  className="w-6 h-6"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M12 20c0-6-4-11-9-12 0 6 4 11 9 12z" />
                  <path d="M12 20c0-5 3.5-9 8-10 0 5-3.5 9-8 10z" />
                </svg>
              </div>
              <div className="flex flex-col text-right">
                <span
                  className="font-brand text-xl sm:text-2xl font-bold tracking-tight text-lavender-900 leading-none"
                  dir="ltr"
                >
                  Derma Daily
                </span>
                <span className="text-[11px] text-lavender-600 font-semibold mt-0.5">
                  عناية يومية نقية لبشرتك
                </span>
              </div>
            </a>

            {/* Desktop Navigation Links */}
            <nav className="hidden md:flex items-center gap-5 lg:gap-7 text-sm font-bold text-lavender-800">
              <a href="#problem-solution" className="hover:text-lavender-500 transition-colors whitespace-nowrap shrink-0">
                ليه Derma Daily؟
              </a>
              <a href="#benefits" className="hover:text-lavender-500 transition-colors whitespace-nowrap shrink-0">
                المميزات
              </a>
              <a href="#before-after" className="hover:text-lavender-500 transition-colors whitespace-nowrap shrink-0">
                قبل وبعد
              </a>
              <a href="#ingredients" className="hover:text-lavender-500 transition-colors whitespace-nowrap shrink-0">
                المكونات
              </a>
              <a href="#video-reviews" className="hover:text-lavender-500 transition-colors whitespace-nowrap shrink-0">
                تجارب الفيديو
              </a>
              <a href="#faq" className="hover:text-lavender-500 transition-colors whitespace-nowrap shrink-0">
                الأسئلة الشائعة
              </a>
            </nav>

            {/* Desktop CTA & Mobile Menu Button */}
            <div className="flex items-center gap-3">
              <a
                href="#order-section"
                className="hidden sm:inline-flex items-center gap-2 bg-lavender-900 hover:bg-lavender-700 text-white text-sm font-bold px-5 py-2.5 rounded-full shadow-md hover:shadow-glow transition-all transform hover:-translate-y-0.5"
              >
                <span>اطلبيه الآن</span>
                <span className="bg-lavender-500/40 text-white text-xs px-2 py-0.5 rounded-full">
                  200 ج.م
                </span>
              </a>

              {/* Mobile Hamburger Button */}
              <button
                id="mobile-menu-btn"
                type="button"
                aria-label="القائمة"
                onClick={() => setMobileMenuOpen((prev) => !prev)}
                className="md:hidden p-2.5 rounded-xl bg-lavender-100 text-lavender-900 hover:bg-lavender-200 transition-colors"
              >
                <i className="fa-solid fa-bars text-lg"></i>
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        <div
          id="mobile-menu"
          className={`${mobileMenuOpen ? 'block' : 'hidden'} md:hidden bg-white border-b border-lavender-200 px-4 pt-2 pb-5 space-y-2 shadow-lg`}
        >
          <a
            href="#problem-solution"
            onClick={() => setMobileMenuOpen(false)}
            className="mobile-nav-link block py-2.5 px-3 rounded-xl font-bold text-lavender-900 hover:bg-lavender-100"
          >
            ليه Derma Daily؟
          </a>
          <a
            href="#benefits"
            onClick={() => setMobileMenuOpen(false)}
            className="mobile-nav-link block py-2.5 px-3 rounded-xl font-bold text-lavender-900 hover:bg-lavender-100"
          >
            المميزات
          </a>
          <a
            href="#before-after"
            onClick={() => setMobileMenuOpen(false)}
            className="mobile-nav-link block py-2.5 px-3 rounded-xl font-bold text-lavender-900 hover:bg-lavender-100"
          >
            نتائج قبل وبعد
          </a>
          <a
            href="#ingredients"
            onClick={() => setMobileMenuOpen(false)}
            className="mobile-nav-link block py-2.5 px-3 rounded-xl font-bold text-lavender-900 hover:bg-lavender-100"
          >
            المكونات الفعالة
          </a>
          <a
            href="#how-to-use"
            onClick={() => setMobileMenuOpen(false)}
            className="mobile-nav-link block py-2.5 px-3 rounded-xl font-bold text-lavender-900 hover:bg-lavender-100"
          >
            طريقة الاستخدام
          </a>
          <a
            href="#reviews"
            onClick={() => setMobileMenuOpen(false)}
            className="mobile-nav-link block py-2.5 px-3 rounded-xl font-bold text-lavender-900 hover:bg-lavender-100"
          >
            آراء البنات
          </a>
          <a
            href="#video-reviews"
            onClick={() => setMobileMenuOpen(false)}
            className="mobile-nav-link block py-2.5 px-3 rounded-xl font-bold text-lavender-900 hover:bg-lavender-100"
          >
            فيديوهات التجارب
          </a>
          <a
            href="#faq"
            onClick={() => setMobileMenuOpen(false)}
            className="mobile-nav-link block py-2.5 px-3 rounded-xl font-bold text-lavender-900 hover:bg-lavender-100"
          >
            الأسئلة الشائعة
          </a>
          <div className="pt-2">
            <a
              href="#order-section"
              onClick={() => setMobileMenuOpen(false)}
              className="mobile-nav-link block w-full text-center bg-lavender-900 text-white font-bold py-3 rounded-xl shadow-md"
            >
              اطلبيه الآن بـ 200 جنيه مصري
            </a>
          </div>
        </div>
      </header>

      {/* 3. Hero Section */}
      <section className="relative pt-8 pb-16 sm:pt-14 sm:pb-24 overflow-hidden bg-gradient-to-b from-lavender-100/80 via-blush-50 to-lavender-50">
        {/* Soft Decorative Blobs */}
        <div className="absolute top-10 right-[-10%] w-72 h-72 bg-lavender-300/30 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute bottom-10 left-[-10%] w-80 h-80 bg-blush-200/40 rounded-full blur-3xl pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
            {/* Right Column: Persuasive Copy */}
            <div className="order-last lg:order-first lg:col-span-7 text-center lg:text-right space-y-6">
              {/* Slogan Pill */}
              <div className="inline-flex items-center gap-2 bg-white border border-lavender-200 px-4 py-1.5 rounded-full shadow-sm">
                <span className="text-xs sm:text-sm font-extrabold text-lavender-600 tracking-wide" dir="ltr">
                  Calm. Dry. Clear.
                </span>
                <span className="text-lavender-300">|</span>
                <span className="text-xs sm:text-sm font-bold text-lavender-900">تهدئة. تجفيف. صفاء.</span>
              </div>

              {/* Main Headline */}
              <h1 className="text-3xl sm:text-5xl lg:text-[3.25rem] font-black text-lavender-900 leading-[1.22]">
                ودّعي الحبوب المفاجئة في أسرع وقت..
                <span className="text-transparent bg-clip-text bg-gradient-to-l from-lavender-600 to-lavender-500 block sm:inline">
                  بدون التهاب ولا آثار!
                </span>
              </h1>

              {/* Subheadline */}
              <p className="text-base sm:text-lg text-lavender-800/90 leading-relaxed max-w-2xl mx-auto lg:mx-0 font-medium">
                ستيك <strong className="font-brand text-lavender-900">Derma Daily</strong> الموضعي بتركيبة{' '}
                <span className="underline decoration-lavender-400 decoration-2 font-bold">
                  حمض الساليسيليك + زيت شجرة الشاي + النياسيناميد B3
                </span>{' '}
                يستهدف الحباية مباشرة، يهدّي الاحمرار فوراً، ويجففها بنظافة تامة من غير ما تلمسي وشك بإيدك.
              </p>

              {/* Price & Offer Highlight Box */}
              <div className="bg-white/90 backdrop-blur-sm border border-lavender-200 rounded-3xl p-4 sm:p-5 max-w-xl mx-auto lg:mx-0 shadow-soft flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="bg-lavender-100 text-lavender-700 w-12 h-12 rounded-2xl flex items-center justify-center shrink-0">
                    <i className="fa-solid fa-tag text-xl"></i>
                  </div>
                  <div className="text-right">
                    <div className="flex items-baseline gap-2">
                      <span className="text-2xl sm:text-3xl font-black text-lavender-900">200 جنيه</span>
                      <span className="text-sm text-gray-400 line-through font-bold">320 جنيه</span>
                    </div>
                    <p className="text-xs font-bold text-emerald-700">
                      وفّري 120 جنيه لفترة محدودة + الدفع عند الاستلام
                    </p>
                  </div>
                </div>
                <span className="bg-blush-100 text-lavender-900 text-xs font-extrabold px-3 py-1.5 rounded-full border border-blush-200 shrink-0">
                  🔥 الأكثر مبيعاً للبنات
                </span>
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5 pt-1">
                <a
                  href="#order-section"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-3 bg-lavender-900 hover:bg-lavender-700 text-white font-extrabold text-base sm:text-lg px-8 py-4 rounded-2xl shadow-glow transition-all transform hover:-translate-y-1"
                >
                  <span>اطلبي ستيك Derma Daily الآن</span>
                  <i className="fa-solid fa-arrow-left text-sm"></i>
                </a>
                <a
                  href="#ingredients"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white hover:bg-lavender-100 text-lavender-900 border border-lavender-300 font-bold text-base px-6 py-4 rounded-2xl transition-colors"
                >
                  <span>اعرفي المكونات</span>
                </a>
              </div>

              {/* Trust Badges */}
              <div className="grid grid-cols-3 gap-2 sm:gap-4 pt-3 max-w-xl mx-auto lg:mx-0">
                <div className="flex items-center justify-center lg:justify-start gap-2 text-xs sm:text-sm font-bold text-lavender-800">
                  <i className="fa-solid fa-shield-heart text-lavender-500 text-base"></i>
                  <span>تركيبة طبية لطيفة</span>
                </div>
                <div className="flex items-center justify-center lg:justify-start gap-2 text-xs sm:text-sm font-bold text-lavender-800">
                  <i className="fa-solid fa-bag-shopping text-lavender-500 text-base"></i>
                  <span>حجم عملي للشنطة (5g)</span>
                </div>
                <div className="flex items-center justify-center lg:justify-start gap-2 text-xs sm:text-sm font-bold text-lavender-800">
                  <i className="fa-solid fa-sparkles text-lavender-500 text-base"></i>
                  <span>لكل أنواع البشرة</span>
                </div>
              </div>
            </div>

            {/* Left Column: Realistic Custom CSS/SVG Product Hero Visual */}
            <div className="order-first lg:order-last lg:col-span-5 flex items-center justify-center relative pt-6 pb-2 lg:py-6">
              {/* Main Soft Radial Backdrop Card */}
              <div className="relative w-full max-w-[380px] aspect-[4/4.4] rounded-[2.5rem] bg-gradient-to-br from-lavender-200/80 via-white to-blush-100 border-2 border-white shadow-soft flex items-center justify-center p-6">
                {/* Decorative Circle Ring */}
                <div className="absolute inset-6 rounded-[2rem] border border-dashed border-lavender-300/80 pointer-events-none"></div>

                {/* Floating Badge 1: Soothes Redness */}
                <div className="animate-float absolute -top-4 -right-3 sm:-right-6 bg-white/95 backdrop-blur-md border border-lavender-200 px-3.5 py-2.5 rounded-2xl shadow-lg flex items-center gap-2.5 z-20">
                  <div className="w-8 h-8 rounded-xl bg-blush-100 text-pink-600 flex items-center justify-center shrink-0">
                    <i className="fa-solid fa-droplet"></i>
                  </div>
                  <div className="text-right">
                    <p className="text-xs font-extrabold text-lavender-900">يهدّئ الاحمرار</p>
                    <p className="text-[10px] text-lavender-600 font-sansEn font-semibold" dir="ltr">
                      Soothes Redness
                    </p>
                  </div>
                </div>

                {/* Floating Badge 2: Dries Pimples */}
                <div className="animate-float-delayed absolute top-1/2 -translate-y-1/2 -left-3 sm:-left-7 bg-white/95 backdrop-blur-md border border-lavender-200 px-3.5 py-2.5 rounded-2xl shadow-lg flex items-center gap-2.5 z-20">
                  <div className="w-8 h-8 rounded-xl bg-lavender-100 text-lavender-700 flex items-center justify-center shrink-0">
                    <i className="fa-solid fa-bullseye"></i>
                  </div>
                  <div className="text-right">
                    <p className="text-xs font-extrabold text-lavender-900">يجفف الحبوب</p>
                    <p className="text-[10px] text-lavender-600 font-sansEn font-semibold" dir="ltr">
                      Targets Acne
                    </p>
                  </div>
                </div>

                {/* Floating Badge 3: Prevents Marks */}
                <div className="animate-float absolute -bottom-4 right-4 sm:right-6 bg-white/95 backdrop-blur-md border border-lavender-200 px-3.5 py-2.5 rounded-2xl shadow-lg flex items-center gap-2.5 z-20">
                  <div className="w-8 h-8 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
                    <i className="fa-solid fa-wand-magic-sparkles"></i>
                  </div>
                  <div className="text-right">
                    <p className="text-xs font-extrabold text-lavender-900">يمنع الآثار الغامقة</p>
                    <p className="text-[10px] text-lavender-600 font-sansEn font-semibold" dir="ltr">
                      Prevents Dark Marks
                    </p>
                  </div>
                </div>

                {/* Realistic Product Composition (Open Stick + Cap) */}
                <div className="relative flex items-end justify-center gap-4 mt-4 select-none" dir="ltr">
                  {/* Resting Lavender Cap on Left */}
                  <div className="w-20 h-14 rounded-t-xl rounded-b-lg stick-cap relative flex flex-col items-center justify-center border-t border-white/40 transform -rotate-3">
                    <svg
                      className="w-4 h-4 text-lavender-900/80 mb-0.5"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.2"
                    >
                      <path d="M12 20c0-6-4-11-9-12 0 6 4 11 9 12z" />
                      <path d="M12 20c0-5 3.5-9 8-10 0 5-3.5 9-8 10z" />
                    </svg>
                    <span className="font-brand text-[10px] font-bold text-lavender-900 leading-none">
                      Derma Daily
                    </span>
                  </div>

                  {/* Main Open Treatment Stick Tube */}
                  <div className="flex flex-col items-center drop-shadow-2xl">
                    {/* Exposed Cream/Balm Stick Tip */}
                    <div className="w-24 h-12 rounded-t-2xl stick-balm border-t border-white relative z-10"></div>
                    {/* Twist Collar */}
                    <div className="w-28 h-5 rounded-t-md stick-cylinder border-t border-white/40 z-10"></div>
                    {/* Main Tube Body */}
                    <div className="w-32 h-56 rounded-t-lg rounded-b-2xl stick-cylinder px-3 py-4 flex flex-col items-center justify-between text-center border-t border-white/30 relative">
                      {/* Logo & Name */}
                      <div className="flex flex-col items-center mt-1">
                        <svg
                          className="w-6 h-6 text-lavender-900 mb-1"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                        >
                          <path d="M12 20c0-6-4-11-9-12 0 6 4 11 9 12z" />
                          <path d="M12 20c0-5 3.5-9 8-10 0 5-3.5 9-8 10z" />
                        </svg>
                        <span className="font-brand text-xl font-bold text-lavender-900 leading-none tracking-tight">
                          Derma
                        </span>
                        <span className="font-brand text-xl font-bold text-lavender-900 leading-tight tracking-tight">
                          Daily
                        </span>
                      </div>

                      {/* Product Subtitle */}
                      <div className="my-1">
                        <p className="font-sansEn text-[9.5px] font-bold text-lavender-900 leading-tight">
                          Targeted Blemish
                          <br />
                          Treatment Stick
                        </p>
                      </div>

                      {/* Active Ingredients Label */}
                      <div className="border-t border-lavender-900/20 pt-1.5 w-full">
                        <p className="font-sansEn text-[7.5px] font-semibold text-lavender-900/90 leading-tight">
                          Salicylic Acid + Tea Tree Oil
                          <br />+ Niacinamide (B3)
                        </p>
                      </div>

                      {/* Slogan Pill & Weight */}
                      <div className="w-full flex flex-col items-center gap-1.5 mb-0.5">
                        <span className="bg-lavender-900 text-white font-sansEn text-[8px] font-semibold px-3 py-0.5 rounded-full tracking-wider">
                          Calm • Dry • Clear
                        </span>
                        <span className="font-sansEn text-[9px] font-bold text-lavender-900">5 g e</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Problem & Solution Section */}
      <section id="problem-solution" className="py-16 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="inline-block bg-lavender-100 text-lavender-700 text-xs sm:text-sm font-extrabold px-4 py-1.5 rounded-full mb-3">
              فاهمين معاناتك كويس! 💜
            </span>
            <h2 className="text-2xl sm:text-4xl font-black text-lavender-900 leading-snug">
              ليه الحبوب بتبوظ يومك؟ وإزاي <span className="font-brand text-lavender-600">Derma Daily</span> بيحلها؟
            </h2>
            <p className="text-lavender-800/80 mt-3 text-sm sm:text-base font-medium">
              كلنا بنمر بالموقف ده: صحيتي الصبح وعندك جامعة، شغل، أو مناسبة مهمة.. وفجأة ظهرت حباية حمراء ومؤلمة!
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
            {/* The Problem Card */}
            <div className="bg-blush-50 border border-blush-200 rounded-3xl p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <div className="inline-flex items-center gap-2 bg-white text-rose-600 font-extrabold text-sm px-4 py-1.5 rounded-full shadow-sm mb-6">
                  <i className="fa-solid fa-circle-xmark"></i>
                  <span>المشاكل التقليدية مع الحبوب</span>
                </div>
                <ul className="space-y-4">
                  <li className="flex items-start gap-3.5">
                    <span className="w-7 h-7 rounded-full bg-rose-100 text-rose-600 flex items-center justify-center shrink-0 mt-0.5 text-xs font-bold">
                      1
                    </span>
                    <div>
                      <h3 className="font-bold text-lavender-900 text-base">لمس الحبوب بالإيد ونقل البكتيريا</h3>
                      <p className="text-sm text-lavender-800/80 mt-1">
                        وضع الكريمات بالصوابع بينقل بكتيريا أكتر للحباية ويزود التهابها وحجمها.
                      </p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3.5">
                    <span className="w-7 h-7 rounded-full bg-rose-100 text-rose-600 flex items-center justify-center shrink-0 mt-0.5 text-xs font-bold">
                      2
                    </span>
                    <div>
                      <h3 className="font-bold text-lavender-900 text-base">جفاف وتقشير باقي الوش</h3>
                      <p className="text-sm text-lavender-800/80 mt-1">
                        المستحضرات القوية بتتوزع عشوائي وتسبب جفاف والتهاب للجلد السليم حوالين الحباية.
                      </p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3.5">
                    <span className="w-7 h-7 rounded-full bg-rose-100 text-rose-600 flex items-center justify-center shrink-0 mt-0.5 text-xs font-bold">
                      3
                    </span>
                    <div>
                      <h3 className="font-bold text-lavender-900 text-base">الآثار والبقع الغامقة بعد ما تروح</h3>
                      <p className="text-sm text-lavender-800/80 mt-1">
                        حتى بعد ما الحباية تختفي، بتسيب بقعة بنية غامقة تفضل شهور مضايقاكي.
                      </p>
                    </div>
                  </li>
                </ul>
              </div>
            </div>

            {/* The Solution Card */}
            <div className="bg-gradient-to-br from-lavender-900 to-lavender-700 text-white rounded-3xl p-6 sm:p-8 shadow-glow flex flex-col justify-between relative overflow-hidden">
              <div className="absolute -bottom-12 -left-12 w-48 h-48 bg-lavender-400/20 rounded-full blur-2xl pointer-events-none"></div>
              <div>
                <div className="inline-flex items-center gap-2 bg-white/15 backdrop-blur-sm text-white font-extrabold text-sm px-4 py-1.5 rounded-full mb-6">
                  <i className="fa-solid fa-circle-check text-emerald-300"></i>
                  <span>الحل الذكي من Derma Daily</span>
                </div>
                <ul className="space-y-4">
                  <li className="flex items-start gap-3.5">
                    <span className="w-7 h-7 rounded-full bg-emerald-400/20 text-emerald-300 flex items-center justify-center shrink-0 mt-0.5 text-xs font-bold">
                      ✓
                    </span>
                    <div>
                      <h3 className="font-bold text-white text-base">تطبيق مباشر ونظيف 100% بدون لمس</h3>
                      <p className="text-sm text-lavender-100/90 mt-1">
                        تصميم الستيك العملي بيخليكي تحطي العلاج على الحباية مباشرة في ثانية بدون أي تلوث.
                      </p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3.5">
                    <span className="w-7 h-7 rounded-full bg-emerald-400/20 text-emerald-300 flex items-center justify-center shrink-0 mt-0.5 text-xs font-bold">
                      ✓
                    </span>
                    <div>
                      <h3 className="font-bold text-white text-base">استهداف دقيق للحبة فقط</h3>
                      <p className="text-sm text-lavender-100/90 mt-1">
                        بيشتغل على مكان الحباية بس، فيجففها ويهدّي احمرارها من غير ما يأثر على نعومة باقي بشرتك.
                      </p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3.5">
                    <span className="w-7 h-7 rounded-full bg-emerald-400/20 text-emerald-300 flex items-center justify-center shrink-0 mt-0.5 text-xs font-bold">
                      ✓
                    </span>
                    <div>
                      <h3 className="font-bold text-white text-base">حماية مزدوجة من التصبغات</h3>
                      <p className="text-sm text-lavender-100/90 mt-1">
                        بفضل النياسيناميد B3، بيهدّي الالتهاب بدري ويمنع تكوّن أي آثار غامقة مكان الحباية.
                      </p>
                    </div>
                  </li>
                </ul>
              </div>

              <div className="mt-8 pt-4 border-t border-white/15 flex items-center justify-between">
                <span className="text-xs sm:text-sm text-lavender-200 font-semibold">
                  حجم صغير 5g يناسب شنطتك في أي مكان
                </span>
                <a
                  href="#order-section"
                  className="bg-white text-lavender-900 hover:bg-lavender-100 text-xs sm:text-sm font-extrabold px-4 py-2 rounded-xl transition-colors"
                >
                  جربيه دلوقتي
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Key Benefits Grid */}
      <section id="benefits" className="py-16 sm:py-24 bg-lavender-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="inline-block bg-white border border-lavender-200 text-lavender-700 text-xs sm:text-sm font-extrabold px-4 py-1.5 rounded-full mb-3">
              4 أسباب تخليه أساسي في شنطتك ✨
            </span>
            <h2 className="text-2xl sm:text-4xl font-black text-lavender-900">
              ليه البنات بتحب ستيك <span className="font-brand text-lavender-600">Derma Daily</span>؟
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Benefit 1 */}
            <div className="group bg-white rounded-3xl p-6 border border-lavender-200/80 shadow-soft hover:shadow-glow hover:-translate-y-1.5 transition-all duration-300">
              <div className="w-14 h-14 rounded-2xl bg-lavender-100 text-lavender-700 group-hover:bg-lavender-600 group-hover:text-white flex items-center justify-center text-2xl mb-5 transition-colors">
                <i className="fa-solid fa-crosshairs"></i>
              </div>
              <h3 className="text-lg font-extrabold text-lavender-900 mb-2">استهداف دقيق للحبوب</h3>
              <p className="text-sm text-lavender-800/80 leading-relaxed">
                يستهدف الحبوب النشطة ويقلل من حجمها وتورمها بسرعة ملحوظة دون أن يسبب جفاف لباقي الوجه.
              </p>
            </div>

            {/* Benefit 2 */}
            <div className="group bg-white rounded-3xl p-6 border border-lavender-200/80 shadow-soft hover:shadow-glow hover:-translate-y-1.5 transition-all duration-300">
              <div className="w-14 h-14 rounded-2xl bg-blush-100 text-pink-600 group-hover:bg-pink-500 group-hover:text-white flex items-center justify-center text-2xl mb-5 transition-colors">
                <i className="fa-solid fa-feather-pointed"></i>
              </div>
              <h3 className="text-lg font-extrabold text-lavender-900 mb-2">تهدئة فورية للاحمرار</h3>
              <p className="text-sm text-lavender-800/80 leading-relaxed">
                يخفف الشعور بالألم والالتهاب والاحمرار المزعج فور وضعه بفضل خلاصة شجرة الشاي المهدئة.
              </p>
            </div>

            {/* Benefit 3 */}
            <div className="group bg-white rounded-3xl p-6 border border-lavender-200/80 shadow-soft hover:shadow-glow hover:-translate-y-1.5 transition-all duration-300">
              <div className="w-14 h-14 rounded-2xl bg-emerald-50 text-emerald-600 group-hover:bg-emerald-600 group-hover:text-white flex items-center justify-center text-2xl mb-5 transition-colors">
                <i className="fa-solid fa-shield-halved"></i>
              </div>
              <h3 className="text-lg font-extrabold text-lavender-900 mb-2">حماية من الآثار الغامقة</h3>
              <p className="text-sm text-lavender-800/80 leading-relaxed">
                مدعم بفيتامين B3 لمنع تكوّن البقع الداكنة والتصبغات التي تتركها الحبوب بعد اختفائها.
              </p>
            </div>

            {/* Benefit 4 */}
            <div className="group bg-white rounded-3xl p-6 border border-lavender-200/80 shadow-soft hover:shadow-glow hover:-translate-y-1.5 transition-all duration-300">
              <div className="w-14 h-14 rounded-2xl bg-amber-50 text-amber-600 group-hover:bg-amber-500 group-hover:text-white flex items-center justify-center text-2xl mb-5 transition-colors">
                <i className="fa-solid fa-wand-sparkles"></i>
              </div>
              <h3 className="text-lg font-extrabold text-lavender-900 mb-2">عملي في أي مكان (5g)</h3>
              <p className="text-sm text-lavender-800/80 leading-relaxed">
                عبوة ستيك دوّارة أنيقة وخفيفة تتحط في أصغر شنطة، للاستخدام السريع في الجامعة أو الشغل بدون فوضى.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 5.5 Before & After Comparison Section */}
      <section id="before-after" className="py-16 sm:py-24 bg-gradient-to-b from-lavender-50 via-blush-50/50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="inline-block bg-white border border-lavender-200 text-lavender-700 text-xs sm:text-sm font-extrabold px-4 py-1.5 rounded-full mb-3">
              نتائج حقيقية موثقة ✨
            </span>
            <h2 className="text-2xl sm:text-4xl font-black text-lavender-900">
              الفرق قبل وبعد استخدام <span className="font-brand text-lavender-600">Derma Daily</span>
            </h2>
            <p className="text-lavender-800/80 mt-3 text-sm sm:text-base font-medium">
              حرّكي مؤشر المقارنة وشوفي بنفسك سرعة تهدئة الاحمرار وتجفيف الحبوب بدون ترك أي آثار داكنة.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Interactive Before & After Visual Comparison Slider */}
            <div className="lg:col-span-7 flex flex-col justify-between bg-white rounded-[2rem] border border-lavender-200 p-4 sm:p-6 shadow-soft">
              <div
                className="relative w-full aspect-[4/3] rounded-[1.5rem] overflow-hidden select-none bg-lavender-100 border border-lavender-200"
                dir="ltr"
              >
                {/* After Layer (Base Full Layer) */}
                {!afterImgFailed ? (
                  <img
                    src="/src/assets/images/after_clear_cheek_1796327880629.jpg"
                    alt="بشرة صافية بعد استخدام ستيك Derma Daily"
                    referrerPolicy="no-referrer"
                    onError={() => setAfterImgFailed(true)}
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                ) : (
                  <div className="absolute inset-0 bg-gradient-to-br from-lavender-100 to-emerald-50 flex flex-col items-center justify-center p-6 text-lavender-900">
                    <i className="fa-solid fa-sparkles text-3xl text-emerald-600 mb-2"></i>
                    <span className="font-bold text-base">بعد 48 ساعة · بشرة صافية</span>
                  </div>
                )}

                {/* Before Layer (Clipped Overlay) */}
                <div
                  className="absolute inset-0 overflow-hidden"
                  style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
                >
                  {!beforeImgFailed ? (
                    <img
                      src="/src/assets/images/before_acne_cheek_1796327881425.jpg"
                      alt="حباية ملتهبة قبل استخدام ستيك Derma Daily"
                      referrerPolicy="no-referrer"
                      onError={() => setBeforeImgFailed(true)}
                      className="absolute inset-0 w-full h-full object-cover"
                    />
                  ) : (
                    <div className="absolute inset-0 bg-gradient-to-br from-blush-100 to-lavender-200 flex flex-col items-center justify-center p-6 text-lavender-900">
                      <i className="fa-solid fa-droplet text-3xl text-rose-500 mb-2"></i>
                      <span className="font-bold text-base">قبل الاستخدام · التهاب واحمرار</span>
                    </div>
                  )}
                </div>

                {/* Comparison Corner Labels */}
                <div className="absolute top-3 left-3 sm:top-4 sm:left-4 bg-lavender-950/75 backdrop-blur-sm text-white text-xs sm:text-sm font-extrabold px-3.5 py-1.5 rounded-full pointer-events-none">
                  قبل الاستخدام
                </div>
                <div className="absolute top-3 right-3 sm:top-4 sm:right-4 bg-emerald-700/85 backdrop-blur-sm text-white text-xs sm:text-sm font-extrabold px-3.5 py-1.5 rounded-full pointer-events-none">
                  {activeCase.timeframe}
                </div>

                {/* Divider Line & Draggable Handle */}
                <div
                  className="absolute inset-y-0 w-0.5 bg-white shadow-[0_0_12px_rgba(59,40,76,0.45)] pointer-events-none"
                  style={{ left: `${sliderPosition}%` }}
                >
                  <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-white text-lavender-900 border-2 border-lavender-500 shadow-lg flex items-center justify-center text-xs">
                    <i className="fa-solid fa-arrows-left-right"></i>
                  </div>
                </div>

                {/* Accessible Range Control */}
                <input
                  type="range"
                  min={5}
                  max={95}
                  value={sliderPosition}
                  aria-label="مؤشر المقارنة قبل وبعد الاستخدام"
                  onChange={(e) => setSliderPosition(Number(e.target.value))}
                  className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-20"
                />
              </div>

              {/* Quick Slider Presets */}
              <div className="mt-4 flex flex-wrap items-center justify-between gap-3 pt-1">
                <div className="flex items-center gap-2 text-xs text-lavender-700 font-bold">
                  <i className="fa-solid fa-hand-pointer text-lavender-500"></i>
                  <span>اسحبي المؤشر يمين ويسار للمقارنة</span>
                </div>
                <div className="flex items-center gap-1.5 bg-lavender-50 p-1 rounded-xl border border-lavender-200">
                  <button
                    type="button"
                    onClick={() => setSliderPosition(90)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-extrabold transition-colors whitespace-nowrap ${
                      sliderPosition >= 75
                        ? 'bg-lavender-900 text-white shadow-sm'
                        : 'text-lavender-800 hover:bg-lavender-100'
                    }`}
                  >
                    عرض قبل
                  </button>
                  <button
                    type="button"
                    onClick={() => setSliderPosition(50)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-extrabold transition-colors whitespace-nowrap ${
                      sliderPosition > 25 && sliderPosition < 75
                        ? 'bg-lavender-900 text-white shadow-sm'
                        : 'text-lavender-800 hover:bg-lavender-100'
                    }`}
                  >
                    مقارنة 50%
                  </button>
                  <button
                    type="button"
                    onClick={() => setSliderPosition(10)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-extrabold transition-colors whitespace-nowrap ${
                      sliderPosition <= 25
                        ? 'bg-lavender-900 text-white shadow-sm'
                        : 'text-lavender-800 hover:bg-lavender-100'
                    }`}
                  >
                    عرض بعد
                  </button>
                </div>
              </div>
            </div>

            {/* Real-World Case Breakdown & Progression */}
            <div className="lg:col-span-5 bg-white rounded-[2rem] border border-lavender-200 p-6 sm:p-8 shadow-soft flex flex-col justify-between">
              <div>
                {/* Case Tabs */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {BEFORE_AFTER_CASES.map((item) => {
                    const isActive = item.id === activeCase.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => {
                          setActiveCaseId(item.id);
                          setSliderPosition(item.defaultSlider);
                        }}
                        className={`px-3.5 py-2 rounded-xl text-xs font-extrabold transition-colors whitespace-nowrap ${
                          isActive
                            ? 'bg-lavender-900 text-white shadow-sm'
                            : 'bg-lavender-50 text-lavender-800 border border-lavender-200 hover:bg-lavender-100'
                        }`}
                      >
                        {item.tabLabel}
                      </button>
                    );
                  })}
                </div>

                <div className="flex items-center justify-between gap-2 text-xs font-bold text-lavender-600 mb-2">
                  <span>{activeCase.customerLabel}</span>
                  <span className="text-emerald-700">{activeCase.routineNote}</span>
                </div>

                <h3 className="text-xl font-black text-lavender-900 mb-2">{activeCase.timeframe}</h3>
                <p className="text-sm text-lavender-800/85 leading-relaxed mb-6">{activeCase.summary}</p>

                {/* Timeline Stages */}
                <div className="divide-y divide-lavender-100 border-t border-lavender-100">
                  {activeCase.stages.map((stage, idx) => (
                    <div key={stage.time} className="py-3.5 flex items-start gap-3">
                      <span className="w-7 h-7 rounded-full bg-lavender-100 text-lavender-800 font-black text-xs flex items-center justify-center shrink-0 mt-0.5 tabular-nums">
                        {idx + 1}
                      </span>
                      <div>
                        <div className="flex items-center gap-2 text-xs font-extrabold text-lavender-600">
                          <span>{stage.time}</span>
                          <span aria-hidden="true">·</span>
                          <span className="text-lavender-900 text-sm">{stage.title}</span>
                        </div>
                        <p className="text-xs sm:text-sm text-lavender-800/80 mt-0.5">{stage.detail}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-5 mt-4 border-t border-lavender-100 flex items-center justify-between gap-3">
                <span className="text-xs font-bold text-lavender-700">نتائج موثقة لبنات استخدموا الستيك</span>
                <a
                  href="#order-section"
                  className="inline-flex items-center gap-2 bg-lavender-900 hover:bg-lavender-700 text-white text-xs sm:text-sm font-extrabold px-5 py-2.5 rounded-xl transition-colors whitespace-nowrap"
                >
                  <span>جرّبيه الآن</span>
                  <i className="fa-solid fa-arrow-left text-xs"></i>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Science-Backed Ingredients Section */}
      <section id="ingredients" className="py-16 sm:py-24 bg-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="inline-block bg-lavender-100 text-lavender-700 text-xs sm:text-sm font-extrabold px-4 py-1.5 rounded-full mb-3">
              علم العناية بالبشرة 🔬
            </span>
            <h2 className="text-2xl sm:text-4xl font-black text-lavender-900">
              تركيبة ثلاثية فعالة.. لطيفة على بشرتك
            </h2>
            <p className="text-lavender-800/80 mt-3 text-sm sm:text-base font-medium">
              جمعنا أقوى 3 مكونات يوصي بها أطباء الجلدية لعلاج الحبوب في ستيك واحد متوازن بدون قسوة على البشرة.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Ingredient 1: Salicylic Acid */}
            <div className="bg-gradient-to-b from-lavender-100/70 to-white border border-lavender-200 rounded-3xl p-7 text-center shadow-soft relative">
              <div className="w-16 h-16 mx-auto rounded-2xl bg-white border border-lavender-200 shadow-sm flex items-center justify-center text-lavender-600 text-2xl mb-5">
                <i className="fa-solid fa-atom"></i>
              </div>
              <span
                className="inline-block font-sansEn text-xs font-bold text-lavender-600 bg-lavender-100 px-3 py-1 rounded-full mb-2"
                dir="ltr"
              >
                Salicylic Acid (BHA)
              </span>
              <h3 className="text-xl font-black text-lavender-900 mb-3">حمض الساليسيليك</h3>
              <p className="text-sm text-lavender-800/85 leading-relaxed">
                يتغلغل داخل المسام المسدودة ليذيب الدهون الزائدة والشوائب، ويجفف الحباية من جذورها بسرعة وأمان.
              </p>
            </div>

            {/* Ingredient 2: Tea Tree Oil */}
            <div className="bg-gradient-to-b from-emerald-50/70 to-white border border-emerald-200/80 rounded-3xl p-7 text-center shadow-soft relative">
              <div className="w-16 h-16 mx-auto rounded-2xl bg-white border border-emerald-200 shadow-sm flex items-center justify-center text-emerald-600 text-2xl mb-5">
                <i className="fa-solid fa-leaf"></i>
              </div>
              <span
                className="inline-block font-sansEn text-xs font-bold text-emerald-700 bg-emerald-100/70 px-3 py-1 rounded-full mb-2"
                dir="ltr"
              >
                Pure Tea Tree Oil
              </span>
              <h3 className="text-xl font-black text-lavender-900 mb-3">زيت شجرة الشاي</h3>
              <p className="text-sm text-lavender-800/85 leading-relaxed">
                مضاد طبيعي قوي للبكتيريا المسببة لحب الشباب، يعمل على تهدئة الالتهاب والاحمرار وتبريد الحباية فوراً.
              </p>
            </div>

            {/* Ingredient 3: Niacinamide B3 */}
            <div className="bg-gradient-to-b from-blush-100/70 to-white border border-blush-200 rounded-3xl p-7 text-center shadow-soft relative">
              <div className="w-16 h-16 mx-auto rounded-2xl bg-white border border-blush-200 shadow-sm flex items-center justify-center text-pink-600 text-2xl mb-5">
                <i className="fa-solid fa-sun"></i>
              </div>
              <span
                className="inline-block font-sansEn text-xs font-bold text-pink-700 bg-blush-100 px-3 py-1 rounded-full mb-2"
                dir="ltr"
              >
                Niacinamide (Vitamin B3)
              </span>
              <h3 className="text-xl font-black text-lavender-900 mb-3">نياسيناميد B3</h3>
              <p className="text-sm text-lavender-800/85 leading-relaxed">
                يقوّي حاجز البشرة، ينظم إفراز الدهون، ويوحد لون الجلد لمنع ظهور أي بقع أو آثار داكنة بعد اختفاء الحباية.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 7. How to Use (3 Simple Steps) */}
      <section id="how-to-use" className="py-16 sm:py-24 bg-lavender-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="inline-block bg-white/15 text-lavender-100 text-xs sm:text-sm font-extrabold px-4 py-1.5 rounded-full mb-3">
              في 3 ثواني بس ⏱️
            </span>
            <h2 className="text-2xl sm:text-4xl font-black text-white">طريقة الاستخدام البسيطة</h2>
            <p className="text-lavender-200 mt-3 text-sm sm:text-base">
              روتين سريع وعملي يناسب يومك المزدحم بدون خطوات معقدة.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
            {/* Step 1 */}
            <div className="bg-white/10 backdrop-blur-md border border-white/15 rounded-3xl p-7 text-center relative">
              <div className="w-12 h-12 rounded-2xl bg-lavender-400 text-lavender-950 font-black text-xl flex items-center justify-center mx-auto mb-5 shadow-md">
                1
              </div>
              <h3 className="text-lg font-extrabold text-white mb-2">نظّفي بشرتك</h3>
              <p className="text-sm text-lavender-100/90 leading-relaxed">
                اغسلي وجهك بالغسول المناسب وجففيه بلطف بمنشفة نظيفة قبل الاستخدام.
              </p>
            </div>

            {/* Step 2 */}
            <div className="bg-white/10 backdrop-blur-md border border-white/15 rounded-3xl p-7 text-center relative">
              <div className="w-12 h-12 rounded-2xl bg-lavender-400 text-lavender-950 font-black text-xl flex items-center justify-center mx-auto mb-5 shadow-md">
                2
              </div>
              <h3 className="text-lg font-extrabold text-white mb-2">مرري الستيك على الحبة</h3>
              <p className="text-sm text-lavender-100/90 leading-relaxed">
                لفّي قاعدة الستيك برفق ومرريه مباشرة على مكان الحباية فقط بطبقة خفيفة.
              </p>
            </div>

            {/* Step 3 */}
            <div className="bg-white/10 backdrop-blur-md border border-white/15 rounded-3xl p-7 text-center relative">
              <div className="w-12 h-12 rounded-2xl bg-lavender-400 text-lavender-950 font-black text-xl flex items-center justify-center mx-auto mb-5 shadow-md">
                3
              </div>
              <h3 className="text-lg font-extrabold text-white mb-2">اتركيه يعمل سحره</h3>
              <p className="text-sm text-lavender-100/90 leading-relaxed">
                لا يحتاج للشطف. استخدميه من مرة إلى مرتين يومياً (صباحاً ومساءً) لأفضل نتيجة.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 8. Social Proof / Customer Reviews */}
      <section id="reviews" className="py-16 sm:py-24 bg-lavender-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <div className="inline-flex items-center gap-1 text-amber-400 text-base mb-2">
              <i className="fa-solid fa-star"></i>
              <i className="fa-solid fa-star"></i>
              <i className="fa-solid fa-star"></i>
              <i className="fa-solid fa-star"></i>
              <i className="fa-solid fa-star"></i>
              <span className="text-lavender-900 font-extrabold text-sm mr-2">4.9/5 تقييم البنات</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-black text-lavender-900">
              تجارب حقيقية لبنات جرّبوا <span className="font-brand text-lavender-600">Derma Daily</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Review 1 */}
            <div className="bg-white rounded-3xl p-6 border border-lavender-200/80 shadow-soft flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex text-amber-400 text-xs gap-0.5">
                    <i className="fa-solid fa-star"></i>
                    <i className="fa-solid fa-star"></i>
                    <i className="fa-solid fa-star"></i>
                    <i className="fa-solid fa-star"></i>
                    <i className="fa-solid fa-star"></i>
                  </div>
                  <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full">
                    <i className="fa-solid fa-circle-check"></i> مشترية مؤكدة
                  </span>
                </div>
                <p className="text-sm text-lavender-800 leading-relaxed font-medium mb-6">
                  "بجد منقذ! طلعتلي حباية كبيرة قبل خطوبة صاحبتي بيومين، حطيته بالليل والصبح الاحمرار كان اختفى تقريباً وحجمها قل النص، والأحلى إنه مبيقشرش الوش."
                </p>
              </div>
              <div className="flex items-center gap-3 pt-4 border-t border-lavender-100">
                <div className="w-10 h-10 rounded-full bg-lavender-200 text-lavender-900 font-extrabold flex items-center justify-center text-sm">
                  س
                </div>
                <div>
                  <h4 className="font-bold text-lavender-900 text-sm">سارة محمود</h4>
                  <p className="text-xs text-lavender-600">القاهرة - بشرة مختلطة</p>
                </div>
              </div>
            </div>

            {/* Review 2 */}
            <div className="bg-white rounded-3xl p-6 border border-lavender-200/80 shadow-soft flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex text-amber-400 text-xs gap-0.5">
                    <i className="fa-solid fa-star"></i>
                    <i className="fa-solid fa-star"></i>
                    <i className="fa-solid fa-star"></i>
                    <i className="fa-solid fa-star"></i>
                    <i className="fa-solid fa-star"></i>
                  </div>
                  <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full">
                    <i className="fa-solid fa-circle-check"></i> مشترية مؤكدة
                  </span>
                </div>
                <p className="text-sm text-lavender-800 leading-relaxed font-medium mb-6">
                  "أكتر حاجة عجبتني فكرة الستيك نفسه! في شنطتي طول اليوم في الجامعة، أول ما أحس بحباية بدأت تطلع بحط منه على طول ومبتكملش ولا بتسيب أثر غامق زي الأول."
                </p>
              </div>
              <div className="flex items-center gap-3 pt-4 border-t border-lavender-100">
                <div className="w-10 h-10 rounded-full bg-blush-200 text-lavender-900 font-extrabold flex items-center justify-center text-sm">
                  ن
                </div>
                <div>
                  <h4 className="font-bold text-lavender-900 text-sm">نوران طارق</h4>
                  <p className="text-xs text-lavender-600">الإسكندرية - بشرة دهنية</p>
                </div>
              </div>
            </div>

            {/* Review 3 */}
            <div className="bg-white rounded-3xl p-6 border border-lavender-200/80 shadow-soft flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex text-amber-400 text-xs gap-0.5">
                    <i className="fa-solid fa-star"></i>
                    <i className="fa-solid fa-star"></i>
                    <i className="fa-solid fa-star"></i>
                    <i className="fa-solid fa-star"></i>
                    <i className="fa-solid fa-star"></i>
                  </div>
                  <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full">
                    <i className="fa-solid fa-circle-check"></i> مشترية مؤكدة
                  </span>
                </div>
                <p className="text-sm text-lavender-800 leading-relaxed font-medium mb-6">
                  "سعره ممتاز جداً مقارنة بمنتجات مستوردة بـ 600 و 700 جنيه، وريحته هادية ولطيف على بشرتي الحساسة. طلبت عرض العبوتين ليا ولأختي ووصلنا تاني يوم."
                </p>
              </div>
              <div className="flex items-center gap-3 pt-4 border-t border-lavender-100">
                <div className="w-10 h-10 rounded-full bg-lavender-300 text-lavender-900 font-extrabold flex items-center justify-center text-sm">
                  م
                </div>
                <div>
                  <h4 className="font-bold text-lavender-900 text-sm">مريم عادل</h4>
                  <p className="text-xs text-lavender-600">المنصورة - بشرة حساسة</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8.5 Video Reviews Section (Short Success Story Embed Placeholders) */}
      <section id="video-reviews" className="py-16 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="inline-block bg-lavender-100 text-lavender-700 text-xs sm:text-sm font-extrabold px-4 py-1.5 rounded-full mb-3">
              تجارب بالصوت والصورة 🎥
            </span>
            <h2 className="text-2xl sm:text-4xl font-black text-lavender-900">
              شوفي قصص نجاح البنات مع <span className="font-brand text-lavender-600">Derma Daily</span>
            </h2>
            <p className="text-lavender-800/80 mt-3 text-sm sm:text-base font-medium">
              فيديوهات قصيرة من عميلاتنا بيشاركوا فيها تجربتهم الحقيقية ونتايج الستيك من أول استخدام.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {VIDEO_REVIEWS.map((video, index) => (
              <div
                key={video.id}
                className="group bg-lavender-50/50 rounded-3xl border border-lavender-200/80 p-3 shadow-soft hover:shadow-glow transition-all duration-300 flex flex-col"
              >
                {/* Video Embed Placeholder Frame (9:16 Vertical Short) */}
                <button
                  type="button"
                  onClick={() => openVideoModal(index)}
                  aria-label={`تشغيل فيديو تجربة ${video.customerName}`}
                  className="relative w-full aspect-[9/14] rounded-2xl overflow-hidden bg-lavender-900 text-right cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lavender-500"
                >
                  {!failedThumbnails[video.id] ? (
                    <img
                      src={video.thumbnailSrc}
                      alt={`فيديو تجربة ${video.customerName}`}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedThumbnails((prev) => ({
                          ...prev,
                          [video.id]: true,
                        }))
                      }
                      className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  ) : (
                    <div className="absolute inset-0 bg-gradient-to-br from-lavender-800 to-lavender-950 flex flex-col items-center justify-center p-6 text-lavender-100">
                      <i className="fa-solid fa-film text-3xl mb-2 text-lavender-300"></i>
                      <span className="font-bold text-sm">{video.platformHint}</span>
                    </div>
                  )}

                  {/* Top Video Embed Metadata Bar */}
                  <div className="absolute top-3 inset-x-3 flex items-center justify-between text-[11px] font-bold text-white/95 z-10">
                    <span className="bg-lavender-950/65 backdrop-blur-sm px-2.5 py-1 rounded-lg font-sansEn" dir="ltr">
                      {video.platformHint}
                    </span>
                    <span className="bg-lavender-950/65 backdrop-blur-sm px-2.5 py-1 rounded-lg tabular-nums" dir="ltr">
                      {video.duration}
                    </span>
                  </div>

                  {/* Center Play Affordance */}
                  <div className="absolute inset-0 flex items-center justify-center z-10">
                    <div className="w-16 h-16 rounded-full bg-white/95 text-lavender-900 shadow-glow flex items-center justify-center text-xl group-hover:scale-110 transition-transform">
                      <i className="fa-solid fa-play translate-x-[-1px]"></i>
                    </div>
                  </div>

                  {/* Bottom Contrast Scrim & Story Title */}
                  <div className="absolute inset-x-0 bottom-0 p-5 pt-16 bg-gradient-to-t from-lavender-950/95 via-lavender-950/60 to-transparent text-white z-10">
                    <p className="text-base font-black leading-snug mb-1">{video.headline}</p>
                    <p className="text-xs text-lavender-200 font-semibold">{video.customerName} · {video.cityAndSkin}</p>
                  </div>
                </button>

                {/* Short Story Summary & Embed Placeholder Trigger */}
                <div className="p-3 pt-4 flex flex-col justify-between flex-1">
                  <p className="text-xs sm:text-sm text-lavender-800/90 leading-relaxed mb-3">
                    {video.captionLine}
                  </p>
                  <div className="flex items-center justify-between pt-3 border-t border-lavender-200/70 text-xs font-extrabold">
                    <span className="text-emerald-700 inline-flex items-center gap-1">
                      <i className="fa-solid fa-circle-check"></i> تجربة حقيقية
                    </span>
                    <button
                      type="button"
                      onClick={() => openVideoModal(index)}
                      className="text-lavender-900 hover:text-lavender-600 inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                    >
                      <span>شاهدي القصة</span>
                      <i className="fa-solid fa-circle-play"></i>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. Interactive Order Form & Bundle Selector (High-Converting Checkout Section) */}
      <section id="order-section" className="py-16 sm:py-24 bg-gradient-to-b from-white to-lavender-100/70">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="inline-block bg-blush-100 text-lavender-900 border border-blush-200 text-xs sm:text-sm font-extrabold px-4 py-1.5 rounded-full mb-3">
              اطلبي الآن والدفع عند الاستلام 🛍️
            </span>
            <h2 className="text-2xl sm:text-4xl font-black text-lavender-900">
              احجزي ستيك <span className="font-brand text-lavender-600">Derma Daily</span> قبل نفاد الكمية
            </h2>
            <p className="text-lavender-800/80 mt-2 text-sm sm:text-base font-medium">
              اختاري العرض المناسب ليكي وسجّلي بياناتك وهنتواصل معاكي لتأكيد الأوردر فوراً.
            </p>
          </div>

          <div className="bg-white rounded-[2rem] border border-lavender-200 shadow-soft p-6 sm:p-10">
            <form id="checkout-form" onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              {/* Right Side: Bundle Selection & Form Inputs */}
              <div className="lg:col-span-7 space-y-6">
                {/* Step 1: Choose Bundle */}
                <div>
                  <label className="block text-base font-extrabold text-lavender-900 mb-3">
                    1. اختاري الباقة المناسبة ليكي:
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    {BUNDLES.map((bundle) => {
                      const isSelected = selectedBundleId === bundle.id;
                      return (
                        <label
                          key={bundle.id}
                          onClick={() => setSelectedBundleId(bundle.id)}
                          className={`bundle-card cursor-pointer relative rounded-2xl border-2 p-4 transition-all ${
                            isSelected
                              ? 'border-lavender-500 bg-lavender-50/70'
                              : 'border-lavender-200 bg-white hover:border-lavender-400'
                          }`}
                        >
                          <input
                            type="radio"
                            name="bundle"
                            value={bundle.id}
                            checked={isSelected}
                            onChange={() => setSelectedBundleId(bundle.id)}
                            className="sr-only"
                          />
                          {bundle.badge && (
                            <span className="absolute -top-3 left-3 bg-gradient-to-l from-lavender-700 to-pink-600 text-white text-[10px] font-extrabold px-2.5 py-0.5 rounded-full shadow-sm">
                              {bundle.badge}
                            </span>
                          )}
                          <div className="flex items-start justify-between">
                            <div>
                              <span className="block font-extrabold text-lavender-900 text-base">
                                {bundle.title}
                              </span>
                              <span className={bundle.subtitleClass}>{bundle.subtitle}</span>
                            </div>
                            <div
                              className={`check-indicator w-5 h-5 rounded-full border-2 flex items-center justify-center text-white text-[10px] ${
                                isSelected
                                  ? 'border-lavender-600 bg-lavender-600'
                                  : 'border-lavender-300 bg-white'
                              }`}
                            >
                              <i className="fa-solid fa-check"></i>
                            </div>
                          </div>
                          <div className="mt-3 flex items-baseline gap-2">
                            <span className="text-xl font-black text-lavender-900">{bundle.price} جنيه</span>
                            <span className="text-xs text-gray-400 line-through font-bold">
                              {bundle.oldPriceLabel}
                            </span>
                          </div>
                        </label>
                      );
                    })}
                  </div>
                </div>

                {/* Step 2: Customer Details */}
                <div className="space-y-4">
                  <label className="block text-base font-extrabold text-lavender-900">2. بيانات التوصيل:</label>

                  {/* Full Name */}
                  <div>
                    <label htmlFor="customer-name" className="block text-xs font-bold text-lavender-800 mb-1.5">
                      الاسم بالكامل *
                    </label>
                    <input
                      type="text"
                      id="customer-name"
                      required
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="مثال: سارة أحمد محمود"
                      className="w-full rounded-xl border border-lavender-200 bg-lavender-50/40 px-4 py-3 text-sm font-medium text-lavender-900 focus:border-lavender-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-lavender-200 transition-all"
                    />
                  </div>

                  {/* Phone & Governorate Row */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="customer-phone" className="block text-xs font-bold text-lavender-800 mb-1.5">
                        رقم الموبايل (واتساب) *
                      </label>
                      <input
                        type="tel"
                        id="customer-phone"
                        required
                        value={customerPhone}
                        onChange={(e) => setCustomerPhone(e.target.value)}
                        placeholder="01xxxxxxxxx"
                        dir="ltr"
                        className="w-full text-right rounded-xl border border-lavender-200 bg-lavender-50/40 px-4 py-3 text-sm font-medium text-lavender-900 focus:border-lavender-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-lavender-200 transition-all"
                      />
                    </div>

                    <div>
                      <label htmlFor="customer-gov" className="block text-xs font-bold text-lavender-800 mb-1.5">
                        المحافظة *
                      </label>
                      <select
                        id="customer-gov"
                        required
                        value={customerGov}
                        onChange={(e) => setCustomerGov(e.target.value)}
                        className="w-full rounded-xl border border-lavender-200 bg-lavender-50/40 px-4 py-3 text-sm font-medium text-lavender-900 focus:border-lavender-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-lavender-200 transition-all"
                      >
                        <option value="" disabled>
                          اختاري المحافظة...
                        </option>
                        {GOVERNORATES.map((gov) => (
                          <option key={gov.name} value={gov.name}>
                            {gov.name} (شحن {gov.shipping} ج.م)
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Detailed Address */}
                  <div>
                    <label htmlFor="customer-address" className="block text-xs font-bold text-lavender-800 mb-1.5">
                      العنوان بالتفصيل (المنطقة - الشارع - رقم العمارة) *
                    </label>
                    <textarea
                      id="customer-address"
                      rows={2}
                      required
                      value={customerAddress}
                      onChange={(e) => setCustomerAddress(e.target.value)}
                      placeholder="مثال: مدينة نصر، شارع عباس العقاد، عمارة 15، الدور الرابع"
                      className="w-full rounded-xl border border-lavender-200 bg-lavender-50/40 px-4 py-3 text-sm font-medium text-lavender-900 focus:border-lavender-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-lavender-200 transition-all"
                    ></textarea>
                  </div>
                </div>
              </div>

              {/* Left Side: Live Order Summary Box */}
              <div className="lg:col-span-5 flex flex-col justify-between bg-lavender-50 border border-lavender-200 rounded-3xl p-6">
                <div>
                  <h3 className="text-lg font-black text-lavender-900 pb-4 border-b border-lavender-200 flex items-center justify-between">
                    <span>ملخص طلبك</span>
                    <span className="font-brand text-sm text-lavender-600" dir="ltr">
                      Derma Daily
                    </span>
                  </h3>

                  <div className="py-5 space-y-3.5 text-sm">
                    <div className="flex items-center justify-between">
                      <span className="text-lavender-800 font-semibold">الباقة المختارة:</span>
                      <span id="summary-bundle-name" className="font-extrabold text-lavender-900">
                        {selectedBundle.summaryName}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-lavender-800 font-semibold">سعر المنتج:</span>
                      <span id="summary-subtotal" className="font-extrabold text-lavender-900">
                        {selectedBundle.price} جنيه
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-lavender-800 font-semibold">مصاريف الشحن:</span>
                      <span id="summary-shipping" className="font-bold text-lavender-700">
                        {shippingCost !== null ? `${shippingCost} جنيه` : 'تُحدد باختيار المحافظة'}
                      </span>
                    </div>
                    <div className="pt-3 border-t border-lavender-200 flex items-center justify-between">
                      <span className="text-base font-extrabold text-lavender-900">الإجمالي المطلوب:</span>
                      <span id="summary-total" className="text-2xl font-black text-lavender-900">
                        {displayTotal} جنيه
                      </span>
                    </div>
                  </div>

                  {/* Cash on Delivery Badge */}
                  <div className="bg-white border border-emerald-200 rounded-2xl p-3.5 flex items-center gap-3 mb-6">
                    <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0 text-lg">
                      <i className="fa-solid fa-hand-holding-dollar"></i>
                    </div>
                    <div>
                      <p className="text-xs font-extrabold text-lavender-900">الدفع نقداً عند الاستلام (COD)</p>
                      <p className="text-[11px] text-lavender-700">افحصي الأوردر عند الاستلام قبل الدفع للمندوب</p>
                    </div>
                  </div>
                </div>

                {/* Submit Button */}
                <div>
                  <button
                    type="submit"
                    className="w-full bg-lavender-900 hover:bg-lavender-700 text-white font-extrabold text-base sm:text-lg py-4 px-6 rounded-2xl shadow-glow transition-all transform hover:-translate-y-0.5 flex items-center justify-center gap-2.5"
                  >
                    <i className="fa-solid fa-bag-shopping"></i>
                    <span>تأكيد الطلب الآن</span>
                  </button>
                  <p className="text-center text-[11px] text-lavender-600 font-semibold mt-3">
                    🔒 بياناتك آمنة تماماً وتُستخدم لتوصيل الطلب فقط
                  </p>
                </div>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* 10. FAQ Accordion Section */}
      <section id="faq" className="py-16 sm:py-24 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="inline-block bg-lavender-100 text-lavender-700 text-xs sm:text-sm font-extrabold px-4 py-1.5 rounded-full mb-3">
              إجابات واضحة 💬
            </span>
            <h2 className="text-2xl sm:text-4xl font-black text-lavender-900">الأسئلة الشائعة</h2>
          </div>

          <div className="space-y-4" id="faq-container">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div
                  key={item.question}
                  className="faq-item border border-lavender-200 rounded-2xl bg-lavender-50/40 overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                    className="faq-trigger w-full flex items-center justify-between p-5 text-right font-extrabold text-lavender-900 text-base hover:bg-lavender-100/50 transition-colors"
                  >
                    <span>{item.question}</span>
                    <i
                      className={`fa-solid fa-chevron-down text-lavender-500 transition-transform duration-300 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    ></i>
                  </button>
                  <div
                    className={`faq-content ${
                      isOpen ? 'block' : 'hidden'
                    } px-5 pb-5 text-sm text-lavender-800/90 leading-relaxed border-t border-lavender-100 pt-3`}
                  >
                    {item.answer}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 11. Footer */}
      <footer className="bg-lavender-950 text-lavender-200 pt-14 pb-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 pb-10 border-b border-white/10">
            {/* Brand Col */}
            <div className="space-y-4">
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-2xl bg-white/10 flex items-center justify-center text-lavender-300">
                  <svg
                    className="w-6 h-6"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path d="M12 20c0-6-4-11-9-12 0 6 4 11 9 12z" />
                    <path d="M12 20c0-5 3.5-9 8-10 0 5-3.5 9-8 10z" />
                  </svg>
                </div>
                <span className="font-brand text-2xl font-bold text-white" dir="ltr">
                  Derma Daily
                </span>
              </div>
              <p className="text-sm text-lavender-300/90 leading-relaxed max-w-sm">
                حلول عناية يومية ذكية ولطيفة مصممة خصيصاً لبشرة البنات، علشان تكوني واثقة في بشرتك كل يوم.
              </p>
              <p className="font-sansEn text-xs font-semibold text-lavender-400" dir="ltr">
                Calm. Dry. Clear.
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="text-white font-extrabold text-base mb-4">روابط سريعة</h4>
              <ul className="space-y-2.5 text-sm">
                <li>
                  <a href="#benefits" className="hover:text-white transition-colors">
                    مميزات المنتج
                  </a>
                </li>
                <li>
                  <a href="#before-after" className="hover:text-white transition-colors">
                    نتائج قبل وبعد
                  </a>
                </li>
                <li>
                  <a href="#ingredients" className="hover:text-white transition-colors">
                    المكونات الفعالة
                  </a>
                </li>
                <li>
                  <a href="#how-to-use" className="hover:text-white transition-colors">
                    طريقة الاستخدام
                  </a>
                </li>
                <li>
                  <a href="#video-reviews" className="hover:text-white transition-colors">
                    فيديوهات التجارب
                  </a>
                </li>
                <li>
                  <a href="#order-section" className="hover:text-white transition-colors">
                    اطلبيه الآن
                  </a>
                </li>
              </ul>
            </div>

            {/* Support & WhatsApp */}
            <div>
              <h4 className="text-white font-extrabold text-base mb-4">خدمة العملاء والدعم</h4>
              <p className="text-sm text-lavender-300/90 mb-4 leading-relaxed">
                عندك استفسار عن المنتج أو حالة أوردرك؟ فريقنا جاهز يرد عليكي على واتساب.
              </p>
              <a
                href="#order-section"
                className="inline-flex items-center gap-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm px-5 py-3 rounded-2xl transition-colors shadow-md"
              >
                <i className="fa-brands fa-whatsapp text-lg"></i>
                <span>تواصلي معنا عبر واتساب</span>
              </a>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-lavender-400">
            <p>© 2026 Derma Daily Egypt. جميع الحقوق محفوظة.</p>
            <p>شحن سريع لجميع محافظات مصر • الدفع عند الاستلام</p>
          </div>
        </div>
      </footer>

      {/* Sticky Mobile Bottom CTA Bar */}
      <div className="fixed bottom-0 inset-x-0 z-40 md:hidden bg-white/95 backdrop-blur-md border-t border-lavender-200 px-4 py-3 shadow-[0_-8px_20px_rgba(59,40,76,0.08)]">
        <div className="flex items-center justify-between gap-3">
          <div>
            <div className="flex items-baseline gap-1.5">
              <span className="text-lg font-black text-lavender-900">200 جنيه</span>
              <span className="text-xs text-gray-400 line-through">320 ج.م</span>
            </div>
            <span className="block text-[11px] font-bold text-emerald-700">الدفع عند الاستلام</span>
          </div>
          <a
            href="#order-section"
            className="bg-lavender-900 active:bg-lavender-700 text-white font-extrabold text-sm px-6 py-3 rounded-xl shadow-md flex items-center gap-2"
          >
            <span>اطلبيه الآن</span>
            <i className="fa-solid fa-arrow-left text-xs"></i>
          </a>
        </div>
      </div>

      {/* Custom Order Confirmation Modal */}
      {modalData && (
        <div
          id="confirmation-modal"
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              setModalData(null);
            }
          }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-lavender-950/60 backdrop-blur-sm"
        >
          <div className="bg-white rounded-3xl max-w-md w-full p-6 sm:p-8 text-center shadow-2xl border border-lavender-200 relative transform transition-all">
            <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center text-3xl mx-auto mb-4">
              <i className="fa-solid fa-circle-check"></i>
            </div>
            <h3 className="text-2xl font-black text-lavender-900 mb-2">تم استلام طلبك بنجاح! 🎉</h3>
            <p className="text-sm text-lavender-800/85 mb-5 leading-relaxed">
              شكراً لثقتك في <strong className="font-brand text-lavender-900">Derma Daily</strong> يا{' '}
              <span id="modal-customer-name" className="font-bold text-lavender-900">
                {modalData.customerFirstName}
              </span>
              ! هنتواصل معاكي على واتساب/موبايل خلال ساعات لتأكيد الأوردر.
            </p>

            {/* Order Receipt Box */}
            <div className="bg-lavender-50 border border-lavender-200 rounded-2xl p-4 text-right space-y-2 text-xs sm:text-sm mb-6">
              <div className="flex justify-between">
                <span className="text-lavender-700">رقم الطلب:</span>
                <span id="modal-order-id" className="font-extrabold text-lavender-900" dir="ltr">
                  {modalData.orderId}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-lavender-700">الباقة:</span>
                <span id="modal-bundle" className="font-bold text-lavender-900">
                  {modalData.bundleName}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-lavender-700">المحافظة:</span>
                <span id="modal-gov" className="font-bold text-lavender-900">
                  {modalData.gov}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-lavender-700">موعد التوصيل المتوقع:</span>
                <span className="font-bold text-emerald-700">خلال 2 - 4 أيام عمل</span>
              </div>
              <div className="pt-2 border-t border-lavender-200 flex justify-between text-base">
                <span className="font-extrabold text-lavender-900">الإجمالي عند الاستلام:</span>
                <span id="modal-total" className="font-black text-lavender-900">
                  {modalData.total} جنيه مصري
                </span>
              </div>
            </div>

            <button
              id="close-modal-btn"
              type="button"
              onClick={() => setModalData(null)}
              className="w-full bg-lavender-900 hover:bg-lavender-700 text-white font-extrabold py-3.5 rounded-2xl transition-colors"
            >
              تم، شكراً ليكم 💜
            </button>
          </div>
        </div>
      )}

      {/* Video Story Embed Placeholder Modal */}
      {activeVideo && activeVideoIndex !== null && (
        <div
          id="video-embed-modal"
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              setActiveVideoIndex(null);
            }
          }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-lavender-950/75 backdrop-blur-sm"
        >
          <div className="bg-white rounded-3xl max-w-3xl w-full overflow-hidden shadow-2xl border border-lavender-200 grid grid-cols-1 md:grid-cols-12">
            {/* Video Embed Placeholder Player (Left/Right Column) */}
            <div className="md:col-span-6 relative bg-lavender-950 aspect-[9/12] md:aspect-auto md:min-h-[440px]">
              {!failedThumbnails[activeVideo.id] ? (
                <img
                  src={activeVideo.thumbnailSrc}
                  alt={activeVideo.headline}
                  referrerPolicy="no-referrer"
                  className="absolute inset-0 w-full h-full object-cover opacity-90"
                />
              ) : (
                <div className="absolute inset-0 bg-gradient-to-br from-lavender-800 to-lavender-950 flex items-center justify-center text-lavender-200">
                  <i className="fa-solid fa-video text-4xl"></i>
                </div>
              )}

              {/* Top Embed Info */}
              <div className="absolute top-3 inset-x-3 flex items-center justify-between text-xs text-white z-10">
                <span className="bg-black/55 backdrop-blur-sm px-2.5 py-1 rounded-lg font-sansEn" dir="ltr">
                  {activeVideo.platformHint}
                </span>
                <button
                  type="button"
                  aria-label={isVideoMuted ? 'تشغيل الصوت' : 'كتم الصوت'}
                  onClick={() => setIsVideoMuted((m) => !m)}
                  className="w-8 h-8 rounded-full bg-black/55 backdrop-blur-sm flex items-center justify-center hover:bg-black/75 transition-colors cursor-pointer"
                >
                  <i className={`fa-solid ${isVideoMuted ? 'fa-volume-xmark' : 'fa-volume-high'}`}></i>
                </button>
              </div>

              {/* Center Play / Pause Toggle */}
              <button
                type="button"
                aria-label={isVideoPlaying ? 'إيقاف مؤقت' : 'تشغيل'}
                onClick={() => setIsVideoPlaying((p) => !p)}
                className="absolute inset-0 flex items-center justify-center z-10 cursor-pointer"
              >
                <span
                  className={`w-16 h-16 rounded-full bg-white/90 text-lavender-900 flex items-center justify-center text-xl shadow-lg transition-opacity ${
                    isVideoPlaying ? 'opacity-0 hover:opacity-100' : 'opacity-100'
                  }`}
                >
                  <i className={`fa-solid ${isVideoPlaying ? 'fa-pause' : 'fa-play'}`}></i>
                </span>
              </button>

              {/* Bottom Player Bar & Subtitles */}
              <div className="absolute inset-x-0 bottom-0 p-4 pt-14 bg-gradient-to-t from-black/90 via-black/55 to-transparent text-white z-10 space-y-2.5">
                <p className="text-xs sm:text-sm font-bold text-center leading-relaxed bg-black/40 rounded-xl px-3 py-1.5">
                  {activeVideo.captionLine}
                </p>
                <div className="flex items-center gap-2.5" dir="ltr">
                  <button
                    type="button"
                    aria-label={isVideoPlaying ? 'Pause' : 'Play'}
                    onClick={() => setIsVideoPlaying((p) => !p)}
                    className="text-xs hover:text-lavender-300 cursor-pointer"
                  >
                    <i className={`fa-solid ${isVideoPlaying ? 'fa-pause' : 'fa-play'}`}></i>
                  </button>
                  <div className="flex-1 h-1.5 bg-white/25 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-lavender-400 transition-all duration-300"
                      style={{ width: `${videoProgress}%` }}
                    ></div>
                  </div>
                  <span className="text-[11px] font-sansEn tabular-nums">{activeVideo.duration}</span>
                </div>
              </div>
            </div>

            {/* Story Details & Embed Reference */}
            <div className="md:col-span-6 p-6 sm:p-7 flex flex-col justify-between text-right">
              <div>
                <div className="flex items-center justify-between gap-3 mb-4">
                  <span className="text-xs font-extrabold text-emerald-700 inline-flex items-center gap-1.5">
                    <i className="fa-solid fa-circle-check"></i> قصة نجاح موثقة
                  </span>
                  <button
                    type="button"
                    aria-label="إغلاق الفيديو"
                    onClick={() => setActiveVideoIndex(null)}
                    className="w-8 h-8 rounded-full bg-lavender-100 text-lavender-900 hover:bg-lavender-200 flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <i className="fa-solid fa-xmark"></i>
                  </button>
                </div>

                <h3 className="text-xl font-black text-lavender-900 mb-1">{activeVideo.headline}</h3>
                <p className="text-xs font-bold text-lavender-600 mb-4">
                  {activeVideo.customerName} · {activeVideo.cityAndSkin}
                </p>

                <p className="text-sm text-lavender-800 leading-relaxed bg-lavender-50 border border-lavender-200 rounded-2xl p-4 mb-4">
                  "{activeVideo.storyQuote}"
                </p>

                <div className="text-xs text-lavender-700 bg-blush-50 border border-blush-200 rounded-xl p-3 space-y-1">
                  <p className="font-extrabold text-lavender-900">مكان تضمين رابط الفيديو (Video Embed Placeholder)</p>
                  <p className="font-sansEn text-[11px] text-lavender-600 truncate" dir="ltr">
                    {activeVideo.embedPlaceholderCode}
                  </p>
                </div>
              </div>

              <div className="pt-5 mt-5 border-t border-lavender-100 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      openVideoModal((activeVideoIndex - 1 + VIDEO_REVIEWS.length) % VIDEO_REVIEWS.length)
                    }
                    className="px-3.5 py-2 rounded-xl border border-lavender-200 text-xs font-extrabold text-lavender-800 hover:bg-lavender-50 transition-colors cursor-pointer"
                  >
                    <i className="fa-solid fa-arrow-right ml-1"></i> القصة السابقة
                  </button>
                  <button
                    type="button"
                    onClick={() => openVideoModal((activeVideoIndex + 1) % VIDEO_REVIEWS.length)}
                    className="px-3.5 py-2 rounded-xl border border-lavender-200 text-xs font-extrabold text-lavender-800 hover:bg-lavender-50 transition-colors cursor-pointer"
                  >
                    القصة التالية <i className="fa-solid fa-arrow-left mr-1"></i>
                  </button>
                </div>
                <a
                  href="#order-section"
                  onClick={() => setActiveVideoIndex(null)}
                  className="w-full inline-flex items-center justify-center gap-2 bg-lavender-900 hover:bg-lavender-700 text-white font-extrabold text-sm py-3.5 px-5 rounded-2xl shadow-glow transition-colors"
                >
                  <span>اطلبي ستيك Derma Daily الآن (200 ج.م)</span>
                  <i className="fa-solid fa-bag-shopping"></i>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Custom Validation Message Toast */}
      {toastMessage && (
        <div
          id="validation-toast"
          className="fixed top-20 left-1/2 -translate-x-1/2 z-50 flex bg-rose-600 text-white text-sm font-bold px-5 py-3 rounded-2xl shadow-xl items-center gap-2.5"
        >
          <i className="fa-solid fa-circle-exclamation"></i>
          <span id="validation-toast-text">{toastMessage}</span>
        </div>
      )}
    </>
  );
}
