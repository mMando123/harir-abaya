import { motion, AnimatePresence, useScroll, useSpring, useTransform, useMotionValue } from 'framer-motion';
import { Search, Heart, ShoppingBag, ArrowLeft, Star, Ruler, RefreshCcw, ShieldCheck, Plane, X, Plus, Minus, Menu, ChevronUp, MessageCircle } from 'lucide-react';
import React, { useState, useEffect, useCallback, useMemo, useRef } from 'react';

/* ─── Product Data ─── */
const products = [
  { id: 1, name: "عباءة مسائية مخملية", price: "550", oldPrice: "700", image: "/prod_1.png", imageHover: "/prod_2.png", badge: "جديد", colors: ["#000", "#333", "#7B3F52"], category: "مسائية" },
  { id: 2, name: "عباءة الحرير الكلاسيكية", price: "420", oldPrice: null, image: "/prod_2.png", imageHover: "/prod_1.png", badge: "الأكثر مبيعاً", colors: ["#E8D8C0", "#000"], category: "كلاسيكية" },
  { id: 3, name: "عباءة المناسبات المطرزة", price: "890", oldPrice: null, image: "/prod_3.png", imageHover: "/prod_1.png", badge: null, colors: ["#BFA07A", "#7B3F52"], category: "مناسبات" },
  { id: 4, name: "طقم قطعتين للدوام", price: "350", oldPrice: "450", image: "/prod_4.png", imageHover: "/prod_3.png", badge: "خصم ٢٢٪", colors: ["#9E9189", "#1A0F0F"], category: "يومية" },
  { id: 5, name: "عباءة سوداء ملكية", price: "780", oldPrice: "950", image: "/insta_1.png", imageHover: "/insta_2.png", badge: "حصري", colors: ["#000", "#1A0F0F", "#333"], category: "مسائية" },
  { id: 6, name: "عباءة خضراء زمردية", price: "680", oldPrice: null, image: "/insta_2.png", imageHover: "/insta_1.png", badge: null, colors: ["#2D5A3D", "#1A3A2A"], category: "فاخرة" },
  { id: 7, name: "عباءة ذهبية فاخرة", price: "1200", oldPrice: "1500", image: "/insta_3.png", imageHover: "/prod_3.png", badge: "VIP", colors: ["#BFA07A", "#8B6F47"], category: "فاخرة" },
  { id: 8, name: "عباءة يومية أنيقة", price: "290", oldPrice: null, image: "/prod_3.png", imageHover: "/prod_4.png", badge: null, colors: ["#E8D8C0", "#9E9189", "#000"], category: "يومية" },
];

/* ─── Page Contents ─── */
const pageContents = {
  track: { title: "تتبع الطلب", content: "أدخلي رقم الطلب لمعرفة حالة الشحنة الخاصة بك. يتم تحديث حالة الطلب فور تسليمه لشركة الشحن." },
  returns: { title: "سياسة الإرجاع", content: "يحق للعميلة الاسترجاع خلال ٣ أيام من تاريخ الاستلام، والاستبدال خلال ٧ أيام.\n\nيشترط أن يكون المنتج بحالته الأصلية ولم يتم استخدامه وبغلافه الأصلي.\n\nلا يتم استرجاع أو استبدال العباءات المعدلة أو التفصيل الخاص بناءً على طلب العميلة.\n\nيتم استرداد المبلغ خلال ٥-٧ أيام عمل بعد استلام المنتج المرتجع وفحصه." },
  privacy: { title: "سياسة الخصوصية", content: "نحن في حرير نحترم خصوصيتك تماماً.\n\nنقوم بجمع بياناتك الأساسية (الاسم، الجوال، العنوان) لغرض توصيل طلباتك بأسرع وقت ممكن فقط.\n\nلا نشاركها إطلاقاً مع أي طرف ثالث باستثناء شركات الشحن المعتمدة لدينا (مثل أرامكس أو سمسا).\n\nنستخدم تقنيات تشفير متقدمة (SSL) لحماية بياناتك المالية أثناء عمليات الدفع." },
  terms: { title: "الشروط والأحكام", content: "استخدامك لهذا المتجر يعني موافقتك على كافة الشروط والأحكام المدرجة.\n\nيحق للمتجر تغيير الأسعار أو العروض دون إشعار مسبق.\n\nالطلبات تخضع لتوفر المنتج في المخزون، وفي حال عدم توفره يتم إرجاع المبلغ كاملاً للعميلة خلال ٣ أيام عمل.\n\nالصور المعروضة قد تختلف قليلاً عن المنتج الفعلي بسبب إعدادات الشاشة، ولكننا نسعى لتوفير أدق تمثيل ممكن." },
  faq: { title: "الأسئلة الشائعة", content: "١. كم يستغرق التوصيل؟\nالتوصيل داخل الرياض خلال ٢٤ ساعة، وباقي مناطق ومُدن المملكة خلال ٣-٥ أيام عمل.\n\n٢. هل تفصلون حسب الطلب؟\nحالياً يتوفر لدينا المقاسات الدارجة (٥٠ إلى ٦٠) المذكورة في المتجر فقط لضمان سرعة التنفيذ.\n\n٣. ما هي طرق الدفع المتاحة؟\nالدفع الإلكتروني الآمن عبر (مدى، فيزا، ماستر كارد) و وسائل الدفع السريع عبر (آبل باي).\n\n٤. هل يمكنني تغيير عنوان التوصيل بعد الطلب؟\nنعم، يمكنك التواصل معنا عبر واتساب خلال ساعة من وقت الطلب لتعديل العنوان.\n\n٥. هل المنتجات أصلية؟\nجميع منتجاتنا أصلية ١٠٠٪ ومصنعة محلياً بأيدي حرفيين سعوديين." }
};

/* ─── Toast Component ─── */
function Toast({ message, show, onClose }) {
  useEffect(() => {
    if (show) {
      const timer = setTimeout(onClose, 2500);
      return () => clearTimeout(timer);
    }
  }, [show, onClose]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ y: 80, opacity: 0, scale: 0.9 }}
          animate={{ y: 0, opacity: 1, scale: 1 }}
          exit={{ y: 80, opacity: 0, scale: 0.9 }}
          transition={{ type: "spring", damping: 20, stiffness: 300 }}
          className="fixed bottom-8 left-1/2 -translate-x-1/2 z-[10000] bg-text-dark text-white px-8 py-4 rounded-2xl shadow-2xl flex items-center gap-3 text-base font-medium"
          role="alert"
          aria-live="polite"
        >
          <span className="text-xl">✓</span>
          <span>{message}</span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* ─── Main App ─── */
function App() {
  // UI State
  const [cartOpen, setCartOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [wishlistOpen, setWishlistOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [orderComplete, setOrderComplete] = useState(false);
  const [activePage, setActivePage] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [navScrolled, setNavScrolled] = useState(false);

  // Data State
  const [cartItems, setCartItems] = useState([]);
  const [wishlistItems, setWishlistItems] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [orderNumber, setOrderNumber] = useState('');

  // Toast State
  const [toastMsg, setToastMsg] = useState('');
  const [toastShow, setToastShow] = useState(false);

  // Newsletter State
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterDone, setNewsletterDone] = useState(false);

  // Paymob State
  const [paymobIframeUrl, setPaymobIframeUrl] = useState('');
  const [paymentLoading, setPaymentLoading] = useState(false);
  const [paymentError, setPaymentError] = useState('');

  // Checkout Form State
  const [checkoutForm, setCheckoutForm] = useState({
    firstName: '', lastName: '', phone: '', address: '', city: 'القاهرة',
    paymentMethod: 'card'
  });
  const [formErrors, setFormErrors] = useState({});

  // Refs
  const searchInputRef = useRef(null);

  // ── Show Toast ──
  const showToast = useCallback((msg) => {
    setToastMsg(msg);
    setToastShow(true);
  }, []);

  // ── Handle Payment Result from URL (Paymob redirect) ──
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const paymentStatus = params.get('payment');
    if (paymentStatus === 'success') {
      const txnOrderId = params.get('order_id');
      const txnId = params.get('transaction_id');
      setOrderNumber(`HR-${txnId || Math.floor(1000 + Math.random() * 9000)}`);
      setOrderComplete(true);
      setCheckoutOpen(true);
      setCartItems([]);
      window.history.replaceState({}, '', '/');
    } else if (paymentStatus === 'failed') {
      showToast('عذراً، فشلت عملية الدفع. حاولي مرة أخرى ❌');
      window.history.replaceState({}, '', '/');
    }
  }, [showToast]);

  // ── Body Scroll Lock ──
  useEffect(() => {
    const isAnyModalOpen = cartOpen || searchOpen || wishlistOpen || checkoutOpen || activePage || mobileMenuOpen;
    document.body.classList.toggle('modal-open', isAnyModalOpen);
    return () => document.body.classList.remove('modal-open');
  }, [cartOpen, searchOpen, wishlistOpen, checkoutOpen, activePage, mobileMenuOpen]);

  // ── Keyboard Navigation (Escape key) ──
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        if (activePage) setActivePage(null);
        else if (checkoutOpen) setCheckoutOpen(false);
        else if (cartOpen) setCartOpen(false);
        else if (wishlistOpen) setWishlistOpen(false);
        else if (searchOpen) setSearchOpen(false);
        else if (mobileMenuOpen) setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activePage, checkoutOpen, cartOpen, wishlistOpen, searchOpen, mobileMenuOpen]);

  // ── Scroll Tracking ──
  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 600);
      setNavScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // ── Auto-focus Search ──
  useEffect(() => {
    if (searchOpen && searchInputRef.current) {
      setTimeout(() => searchInputRef.current?.focus(), 100);
    }
  }, [searchOpen]);

  // ── Cart Logic ──
  const addToCart = useCallback((product) => {
    setCartItems(prev => {
      const exists = prev.find(item => item.id === product.id);
      if (exists) return prev.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      return [...prev, { ...product, quantity: 1 }];
    });
    showToast(`تمت إضافة "${product.name}" للسلة`);
  }, [showToast]);

  const updateQuantity = useCallback((id, delta) => {
    setCartItems(prev => prev.map(item => {
      if (item.id !== id) return item;
      const newQty = item.quantity + delta;
      return newQty <= 0 ? null : { ...item, quantity: newQty };
    }).filter(Boolean));
  }, []);

  const removeFromCart = useCallback((id) => {
    setCartItems(prev => prev.filter(item => item.id !== id));
  }, []);

  const cartTotal = useMemo(() => cartItems.reduce((acc, item) => acc + parseInt(item.price) * item.quantity, 0), [cartItems]);
  const cartCount = useMemo(() => cartItems.reduce((acc, item) => acc + item.quantity, 0), [cartItems]);

  // ── Wishlist Logic ──
  const toggleWishlist = useCallback((product) => {
    setWishlistItems(prev => {
      const exists = prev.find(item => item.id === product.id);
      if (exists) {
        showToast(`تمت إزالة "${product.name}" من المفضلة`);
        return prev.filter(item => item.id !== product.id);
      }
      showToast(`تمت إضافة "${product.name}" للمفضلة ♡`);
      return [...prev, product];
    });
  }, [showToast]);

  const isInWishlist = useCallback((id) => wishlistItems.some(item => item.id === id), [wishlistItems]);

  // ── Search Logic ──
  const filteredProducts = useMemo(() => {
    if (!searchQuery.trim()) return products;
    const q = searchQuery.trim().toLowerCase();
    return products.filter(p =>
      p.name.includes(q) || p.category.includes(q) || p.price.includes(q)
    );
  }, [searchQuery]);

  // ── Checkout Validation ──
  const validateCheckout = () => {
    const errors = {};
    if (!checkoutForm.firstName.trim()) errors.firstName = 'مطلوب';
    if (!checkoutForm.lastName.trim()) errors.lastName = 'مطلوب';
    if (!checkoutForm.phone.trim() || checkoutForm.phone.length < 10) errors.phone = 'رقم غير صحيح';
    if (!checkoutForm.address.trim()) errors.address = 'مطلوب';
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleCheckoutSubmit = async () => {
    if (!validateCheckout()) return;

    setPaymentLoading(true);
    setPaymentError('');

    try {
      const response = await fetch('/api/create-payment', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          amount_cents: cartTotal * 100,
          items: cartItems.map(item => ({
            name: item.name,
            amount_cents: parseInt(item.price) * 100,
            quantity: item.quantity,
          })),
          billing_data: {
            first_name: checkoutForm.firstName,
            last_name: checkoutForm.lastName,
            phone_number: checkoutForm.phone,
            street: checkoutForm.address,
            city: checkoutForm.city,
            country: 'EG',
            email: 'customer@harir.store',
            apartment: 'N/A',
            floor: 'N/A',
            building: 'N/A',
            postal_code: '00000',
            state: checkoutForm.city,
          },
        }),
      });

      const data = await response.json();

      if (data.success && data.iframe_url) {
        setPaymobIframeUrl(data.iframe_url);
        setCheckoutOpen(false);
      } else {
        setPaymentError(data.error || 'حدث خطأ في إنشاء عملية الدفع');
      }
    } catch (err) {
      console.error('Payment error:', err);
      setPaymentError('خطأ في الاتصال بخادم الدفع. تأكدي من اتصال الإنترنت.');
    } finally {
      setPaymentLoading(false);
    }
  };

  const handleOrderReset = () => {
    setOrderComplete(false);
    setCheckoutOpen(false);
    setPaymobIframeUrl('');
    setCartItems([]);
    setCheckoutForm({ firstName: '', lastName: '', phone: '', address: '', city: 'القاهرة', paymentMethod: 'card' });
    setFormErrors({});
    showToast('شكراً لتسوقك من حرير! 🎉');
  };

  // ── Newsletter ──
  const handleNewsletter = (e) => {
    e.preventDefault();
    if (newsletterEmail.includes('@')) {
      setNewsletterDone(true);
      setNewsletterEmail('');
      showToast('تم الاشتراك بنجاح! 💌');
    }
  };

  // ── Parallax Setup ──
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 });
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const translateX = useTransform(mouseX, [-0.5, 0.5], [-40, 40]);
  const translateY = useTransform(mouseY, [-0.5, 0.5], [-40, 40]);

  const handleMouseMove = useCallback((e) => {
    const { clientX, clientY } = e;
    const { innerWidth, innerHeight } = window;
    mouseX.set(clientX / innerWidth - 0.5);
    mouseY.set(clientY / innerHeight - 0.5);
  }, [mouseX, mouseY]);

  // ── Scroll Helpers ──
  const scrollToId = useCallback((id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    setMobileMenuOpen(false);
  }, []);

  const scrollToProducts = useCallback(() => scrollToId("products"), [scrollToId]);
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  // ── Checkout Form Handler ──
  const updateForm = (field, value) => {
    setCheckoutForm(prev => ({ ...prev, [field]: value }));
    if (formErrors[field]) setFormErrors(prev => ({ ...prev, [field]: undefined }));
  };

  return (
    <div className="font-body text-text-dark bg-background min-h-screen overflow-x-hidden relative" onMouseMove={handleMouseMove}>
      
      {/* ═══ 3D Floating Orbs (Background) ═══ */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden" aria-hidden="true">
        <motion.div 
           className="absolute w-[600px] h-[600px] rounded-full bg-primary-rose/10 blur-[120px]"
           animate={{ x: [0, 100, -50, 0], y: [0, -100, 50, 0] }}
           transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
           style={{ top: "10%", left: "-10%" }}
        />
        <motion.div 
           className="absolute w-[800px] h-[800px] rounded-full bg-[#E8D8C0]/30 blur-[150px]"
           animate={{ x: [0, -150, 100, 0], y: [0, 150, -100, 0] }}
           transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
           style={{ bottom: "20%", right: "-20%" }}
        />
      </div>

      {/* ═══ Progress Bar ═══ */}
      <motion.div className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary-rose via-blush to-deep-mauve origin-left z-[100]" style={{ scaleX }} />

      {/* ═══ Announcement Bar ═══ */}
      <div className="bg-primary-rose relative z-50 text-white text-center py-2.5 text-sm font-body font-medium shadow-md" role="banner">
        <span className="inline-flex items-center gap-2">🚚 توصيل مجاني للطلبات فوق ٢٠٠ ريال | 🎁 خصم ١٥٪ على أول طلب</span>
      </div>

      {/* ═══ Navbar ═══ */}
      <nav className={`sticky top-0 z-50 transition-all duration-300 ${navScrolled ? 'bg-white/95 backdrop-blur-xl shadow-lg border-b border-border/30' : 'bg-white/90 backdrop-blur-md border-b border-border/50'}`} role="navigation" aria-label="القائمة الرئيسية">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 sm:h-20 flex items-center justify-between">
          {/* Left: Actions */}
          <div className="flex items-center gap-3 sm:gap-5 text-text-medium">
            <button onClick={() => setSearchOpen(true)} aria-label="بحث" className="p-2 hover:bg-background rounded-full transition-colors">
              <Search className="w-5 h-5 hover:text-primary-rose transition-colors" />
            </button>
            <button className="relative p-2 hover:bg-background rounded-full transition-colors" onClick={() => setWishlistOpen(true)} aria-label={`المفضلة (${wishlistItems.length} منتج)`}>
              <Heart className={`w-5 h-5 transition-colors ${wishlistItems.length > 0 ? 'fill-primary-rose text-primary-rose' : 'hover:text-primary-rose'}`} />
              {wishlistItems.length > 0 && <span className="absolute -top-0.5 -right-0.5 bg-primary-rose text-white text-[9px] w-4 h-4 rounded-full flex items-center justify-center font-numbers font-bold">{wishlistItems.length}</span>}
            </button>
            <button className="relative p-2 hover:bg-background rounded-full transition-colors" onClick={() => setCartOpen(true)} aria-label={`سلة التسوق (${cartCount} منتج)`}>
              <ShoppingBag className="w-5 h-5 hover:text-primary-rose transition-colors" />
              {cartCount > 0 && <span className="absolute -top-0.5 -right-0.5 bg-primary-rose text-white text-[9px] w-4 h-4 rounded-full flex items-center justify-center font-numbers font-bold animate-pulse">{cartCount}</span>}
            </button>
          </div>

          {/* Center: Nav Links (Desktop) */}
          <div className="hidden md:flex items-center gap-8 text-base">
            <button onClick={() => scrollToId('collections')} className="hover:text-primary-rose transition-colors py-1 border-b-2 border-transparent hover:border-primary-rose">المجموعات</button>
            <button onClick={() => scrollToId('new-arrival')} className="hover:text-primary-rose transition-colors py-1 border-b-2 border-transparent hover:border-primary-rose">وصل حديثاً</button>
            <button onClick={() => scrollToId('products')} className="text-primary-rose hover:text-deep-mauve transition-colors py-1 border-b-2 border-primary-rose">تخفيضات</button>
            <button onClick={() => scrollToId('about')} className="hover:text-primary-rose transition-colors py-1 border-b-2 border-transparent hover:border-primary-rose">عن حرير</button>
          </div>

          {/* Right: Logo + Mobile Menu */}
          <div className="flex items-center gap-4">
            {/* Mobile Menu Button */}
            <button onClick={() => setMobileMenuOpen(true)} className="md:hidden p-2 hover:bg-background rounded-full transition-colors" aria-label="القائمة">
              <Menu className="w-5 h-5" />
            </button>
            {/* Logo */}
            <div className="text-2xl sm:text-3xl font-heading text-text-dark flex items-center gap-2 select-none cursor-pointer" onClick={scrollToTop}>
              حرير
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-gold-detail" aria-hidden="true"><path d="M22 12c-2.66 0-4.32-2.3-5.9-4.57C14.75 5.51 13.56 4 11.5 4S8.25 5.51 6.9 7.43C5.32 9.7 3.66 12 1 12"></path><path d="M22 12c-2.66 0-4.32 2.3-5.9 4.57C14.75 18.49 13.56 20 11.5 20S8.25 18.49 6.9 16.57C5.32 14.3 3.66 12 1 12"></path></svg>
            </div>
          </div>
        </div>
      </nav>

      {/* ═══ Mobile Menu Overlay ═══ */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[70] bg-black/50 backdrop-blur-sm md:hidden" onClick={() => setMobileMenuOpen(false)}>
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="absolute top-0 right-0 h-full w-[280px] bg-white shadow-2xl p-8 flex flex-col"
              onClick={e => e.stopPropagation()}
            >
              <div className="flex justify-between items-center mb-10">
                <span className="text-2xl font-heading">القائمة</span>
                <button onClick={() => setMobileMenuOpen(false)} className="p-2 hover:bg-background rounded-full" aria-label="إغلاق القائمة"><X className="w-5 h-5" /></button>
              </div>
              <nav className="flex flex-col gap-6 text-lg" aria-label="قائمة الجوال">
                <button onClick={() => scrollToId('collections')} className="text-right hover:text-primary-rose transition-colors border-b border-border/30 pb-4">المجموعات</button>
                <button onClick={() => scrollToId('new-arrival')} className="text-right hover:text-primary-rose transition-colors border-b border-border/30 pb-4">وصل حديثاً</button>
                <button onClick={() => scrollToId('products')} className="text-right text-primary-rose hover:text-deep-mauve transition-colors border-b border-border/30 pb-4">تخفيضات</button>
                <button onClick={() => scrollToId('about')} className="text-right hover:text-primary-rose transition-colors border-b border-border/30 pb-4">عن حرير</button>
                <button onClick={() => { setMobileMenuOpen(false); setActivePage('track'); }} className="text-right hover:text-primary-rose transition-colors border-b border-border/30 pb-4">تتبع الطلب</button>
                <button onClick={() => { setMobileMenuOpen(false); setActivePage('faq'); }} className="text-right hover:text-primary-rose transition-colors">الأسئلة الشائعة</button>
              </nav>
              <div className="mt-auto pt-8 border-t border-border/30">
                <a href="https://wa.me/966501234567" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-green-600 font-medium hover:text-green-700 transition-colors">
                  <MessageCircle className="w-5 h-5" /> تواصلي عبر واتساب
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ═══ Cart Drawer ═══ */}
      <AnimatePresence>
        {cartOpen && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[60] bg-black/40 backdrop-blur-sm" onClick={() => setCartOpen(false)}>
            <motion.div 
              initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="absolute top-0 right-0 h-full w-full sm:w-[420px] bg-white shadow-2xl flex flex-col"
              onClick={e => e.stopPropagation()}
              role="dialog" aria-label="سلة التسوق" aria-modal="true"
            >
              <div className="flex justify-between items-center p-6 border-b border-border/30">
                <h2 className="text-2xl font-heading">سلة التسوق <span className="text-sm font-numbers text-text-medium font-normal">({cartCount})</span></h2>
                <button onClick={() => setCartOpen(false)} aria-label="إغلاق السلة" className="p-2 hover:bg-background rounded-full transition-colors">
                  <X className="w-5 h-5 text-text-medium" />
                </button>
              </div>
              
              <div className="flex-1 overflow-y-auto p-6">
                {cartItems.length === 0 ? (
                  <div className="flex flex-col items-center justify-center h-full text-center gap-4">
                    <ShoppingBag className="w-16 h-16 text-border" />
                    <p className="text-text-medium text-lg">السلة فارغة حالياً</p>
                    <button onClick={() => { setCartOpen(false); scrollToProducts(); }} className="text-primary-rose underline font-medium hover:text-deep-mauve transition-colors">تسوقي الآن</button>
                  </div>
                ) : (
                  <div className="flex flex-col gap-5">
                    {cartItems.map(item => (
                      <div key={item.id} className="flex gap-4 items-center bg-background/50 p-3 rounded-2xl border border-border/30">
                        <img src={item.image} className="w-20 h-24 object-cover rounded-xl" alt={item.name} loading="lazy" />
                        <div className="flex-1 min-w-0">
                          <h4 className="font-heading text-base truncate">{item.name}</h4>
                          <p className="font-numbers text-deep-mauve font-bold mt-1">{item.price} ج.م</p>
                          {/* Quantity Controls */}
                          <div className="flex items-center gap-3 mt-2">
                            <button onClick={() => updateQuantity(item.id, -1)} className="w-7 h-7 rounded-full border border-border flex items-center justify-center hover:bg-primary-rose hover:text-white hover:border-primary-rose transition-all" aria-label="إنقاص الكمية">
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="font-numbers font-bold text-sm w-5 text-center">{item.quantity}</span>
                            <button onClick={() => updateQuantity(item.id, 1)} className="w-7 h-7 rounded-full border border-border flex items-center justify-center hover:bg-primary-rose hover:text-white hover:border-primary-rose transition-all" aria-label="زيادة الكمية">
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>
                        </div>
                        <button onClick={() => removeFromCart(item.id)} className="p-2 hover:bg-red-50 rounded-full transition-colors shrink-0" aria-label={`حذف ${item.name}`}>
                          <X className="w-4 h-4 text-red-400 hover:text-red-600" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
              
              {cartItems.length > 0 && (
                <div className="p-6 bg-white border-t border-border/30 space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="font-heading text-lg">المجموع</span>
                    <span className="font-numbers text-2xl text-deep-mauve font-bold">{cartTotal} ج.م</span>
                  </div>
                  <button 
                    onClick={() => { setCartOpen(false); setCheckoutOpen(true); }}
                    className="w-full bg-text-dark text-white py-4 rounded-xl font-bold hover:bg-black transition-all shadow-lg hover:shadow-xl hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-2"
                  >
                    <ShieldCheck className="w-4 h-4" />
                    إتمام الطلب بأمان
                  </button>
                  <p className="text-center text-text-medium text-xs flex items-center justify-center gap-1">
                    <ShieldCheck className="w-3 h-3" /> دفع مشفر وآمن ١٠٠٪
                  </p>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ═══ Checkout Modal ═══ */}
      <AnimatePresence>
        {checkoutOpen && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[100] bg-black/60 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto" onClick={() => setCheckoutOpen(false)}>
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="w-full max-w-5xl bg-white rounded-3xl overflow-hidden shadow-2xl flex flex-col md:flex-row my-8"
              onClick={e => e.stopPropagation()}
              style={{ maxHeight: '90vh' }}
              role="dialog" aria-label="إتمام الطلب" aria-modal="true"
            >
              {orderComplete ? (
                <div className="p-10 sm:p-16 flex flex-col items-center justify-center w-full text-center min-h-[450px]">
                  <motion.div 
                    initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", damping: 10 }}
                    className="w-28 h-28 bg-green-50 text-green-600 rounded-full flex items-center justify-center mb-8 shadow-inner"
                  >
                    <ShieldCheck className="w-14 h-14" />
                  </motion.div>
                  <h2 className="text-3xl sm:text-4xl font-heading text-text-dark mb-4">تم تأكيد طلبك بنجاح!</h2>
                  <p className="text-text-medium text-lg mb-2">شكراً لتسوقك من حرير</p>
                  <p className="font-numbers text-2xl text-deep-mauve font-bold mb-8">#{orderNumber}</p>
                  <p className="text-text-medium text-sm mb-8 max-w-md">سيصلك إشعار على جوالك {checkoutForm.phone} بتفاصيل الشحن خلال ساعات</p>
                  <button onClick={handleOrderReset} className="bg-primary-rose text-white px-10 py-4 rounded-full font-bold hover:bg-deep-mauve transition-all hover:scale-105 active:scale-95">
                    العودة للصفحة الرئيسية
                  </button>
                </div>
              ) : (
                <>
                  {/* Form Section */}
                  <div className="w-full md:w-3/5 p-6 sm:p-8 md:p-12 overflow-y-auto">
                    <div className="flex justify-between items-center mb-8">
                      <h2 className="text-2xl sm:text-3xl font-heading text-text-dark">إتمام الطلب</h2>
                      <button onClick={() => setCheckoutOpen(false)} className="text-text-medium hover:text-text-dark bg-background p-2 rounded-full transition-colors" aria-label="إغلاق">
                        <X className="w-5 h-5" />
                      </button>
                    </div>
                    
                    <div className="space-y-8">
                      {/* Shipping Info */}
                      <fieldset>
                        <legend className="font-bold text-lg mb-4 text-text-dark">معلومات التوصيل</legend>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div>
                            <input type="text" placeholder="الاسم الأول *" value={checkoutForm.firstName} onChange={e => updateForm('firstName', e.target.value)} className={`p-4 bg-background border ${formErrors.firstName ? 'border-red-400' : 'border-border'} rounded-xl w-full focus:outline-none focus:border-primary-rose transition-colors`} />
                            {formErrors.firstName && <span className="text-red-500 text-xs mt-1 block">{formErrors.firstName}</span>}
                          </div>
                          <div>
                            <input type="text" placeholder="اسم العائلة *" value={checkoutForm.lastName} onChange={e => updateForm('lastName', e.target.value)} className={`p-4 bg-background border ${formErrors.lastName ? 'border-red-400' : 'border-border'} rounded-xl w-full focus:outline-none focus:border-primary-rose transition-colors`} />
                            {formErrors.lastName && <span className="text-red-500 text-xs mt-1 block">{formErrors.lastName}</span>}
                          </div>
                          <div className="sm:col-span-2">
                            <input type="tel" placeholder="رقم الجوال * (مثال: 0501234567)" value={checkoutForm.phone} onChange={e => updateForm('phone', e.target.value)} className={`p-4 bg-background border ${formErrors.phone ? 'border-red-400' : 'border-border'} rounded-xl w-full focus:outline-none focus:border-primary-rose font-numbers text-right transition-colors`} dir="ltr" />
                            {formErrors.phone && <span className="text-red-500 text-xs mt-1 block">{formErrors.phone}</span>}
                          </div>
                          <div className="sm:col-span-2">
                            <input type="text" placeholder="العنوان بالتفصيل *" value={checkoutForm.address} onChange={e => updateForm('address', e.target.value)} className={`p-4 bg-background border ${formErrors.address ? 'border-red-400' : 'border-border'} rounded-xl w-full focus:outline-none focus:border-primary-rose transition-colors`} />
                            {formErrors.address && <span className="text-red-500 text-xs mt-1 block">{formErrors.address}</span>}
                          </div>
                          <select value={checkoutForm.city} onChange={e => updateForm('city', e.target.value)} className="p-4 bg-background border border-border rounded-xl w-full focus:outline-none focus:border-primary-rose sm:col-span-2 transition-colors">
                            <option value="الرياض">الرياض</option>
                            <option value="جدة">جدة</option>
                            <option value="الدمام">الدمام</option>
                            <option value="مكة المكرمة">مكة المكرمة</option>
                            <option value="المدينة المنورة">المدينة المنورة</option>
                            <option value="أخرى">مدينة أخرى</option>
                          </select>
                        </div>
                      </fieldset>

                      {/* Payment Method */}
                      <fieldset>
                        <legend className="font-bold text-lg mb-4 text-text-dark">طريقة الدفع</legend>
                        <div className="flex gap-3 mb-4 flex-wrap">
                          {[
                            { key: 'card', label: 'بطاقة ائتمانية', icon: '💳' },
                            { key: 'apple', label: 'Apple Pay', icon: '' },
                            { key: 'mada', label: 'مدى', icon: '🏦' },
                          ].map(method => (
                            <button key={method.key} type="button" onClick={() => updateForm('paymentMethod', method.key)}
                              className={`flex-1 min-w-[100px] p-4 rounded-xl cursor-pointer text-center font-bold transition-all ${checkoutForm.paymentMethod === method.key ? 'border-2 border-primary-rose bg-blush/20 text-deep-mauve shadow-sm' : 'border border-border hover:border-primary-rose text-text-medium'}`}
                            >
                              <span className="text-lg">{method.icon}</span> {method.label}
                            </button>
                          ))}
                        </div>
                        
                        {checkoutForm.paymentMethod === 'card' && (
                          <div className="grid grid-cols-2 gap-4">
                            <div className="col-span-2">
                              <input type="text" placeholder="رقم البطاقة" maxLength="19" value={checkoutForm.cardNumber} onChange={e => updateForm('cardNumber', e.target.value)} className={`p-4 bg-background border ${formErrors.cardNumber ? 'border-red-400' : 'border-border'} rounded-xl w-full focus:outline-none focus:border-primary-rose font-numbers tracking-widest text-left transition-colors`} dir="ltr" />
                              {formErrors.cardNumber && <span className="text-red-500 text-xs mt-1 block">{formErrors.cardNumber}</span>}
                            </div>
                            <div>
                              <input type="text" placeholder="MM/YY" maxLength="5" value={checkoutForm.cardExpiry} onChange={e => updateForm('cardExpiry', e.target.value)} className={`p-4 bg-background border ${formErrors.cardExpiry ? 'border-red-400' : 'border-border'} rounded-xl w-full focus:outline-none focus:border-primary-rose font-numbers text-left transition-colors`} dir="ltr" />
                              {formErrors.cardExpiry && <span className="text-red-500 text-xs mt-1 block">{formErrors.cardExpiry}</span>}
                            </div>
                            <div>
                              <input type="text" placeholder="CVC" maxLength="4" value={checkoutForm.cardCVC} onChange={e => updateForm('cardCVC', e.target.value)} className={`p-4 bg-background border ${formErrors.cardCVC ? 'border-red-400' : 'border-border'} rounded-xl w-full focus:outline-none focus:border-primary-rose font-numbers text-left transition-colors`} dir="ltr" />
                              {formErrors.cardCVC && <span className="text-red-500 text-xs mt-1 block">{formErrors.cardCVC}</span>}
                            </div>
                          </div>
                        )}

                        {checkoutForm.paymentMethod === 'apple' && (
                          <div className="bg-background rounded-2xl p-8 text-center border border-border">
                            <p className="text-2xl mb-2"></p>
                            <p className="text-text-medium">سيتم توجيهك لإتمام الدفع عبر Apple Pay</p>
                          </div>
                        )}

                        {checkoutForm.paymentMethod === 'mada' && (
                          <div className="bg-background rounded-2xl p-8 text-center border border-border">
                            <p className="text-2xl mb-2">🏦</p>
                            <p className="text-text-medium">سيتم توجيهك لإتمام الدفع عبر شبكة مدى</p>
                          </div>
                        )}
                      </fieldset>
                    </div>

                    <button onClick={handleCheckoutSubmit} className="w-full bg-text-dark text-white py-5 rounded-xl font-bold mt-8 hover:bg-black transition-all hover:scale-[1.02] active:scale-[0.98] shadow-xl flex justify-center items-center gap-3 text-lg">
                      <ShieldCheck className="w-5 h-5 opacity-80" />
                      <span>تأكيد الدفع</span>
                      <span className="font-numbers">{cartTotal} ج.م</span>
                    </button>
                  </div>
                  
                  {/* Summary Section */}
                  <div className="w-full md:w-2/5 bg-[#F9F7F5] p-6 sm:p-8 md:p-12 border-t md:border-t-0 md:border-r border-border overflow-y-auto">
                    <h3 className="font-heading text-2xl mb-8 border-b border-border pb-4">ملخص الطلب</h3>
                    <div className="flex flex-col gap-5 mb-8 max-h-[300px] overflow-y-auto pr-2">
                      {cartItems.map(item => (
                        <div key={item.id} className="flex gap-4">
                          <div className="relative shrink-0">
                             <img src={item.image} className="w-20 h-24 object-cover rounded-xl shadow-sm border border-border/50" alt={item.name} loading="lazy" />
                             <span className="absolute -top-2 -right-2 bg-text-dark text-white text-xs w-6 h-6 flex items-center justify-center rounded-full font-numbers">{item.quantity}</span>
                          </div>
                          <div className="flex-1 flex flex-col justify-center min-w-0">
                            <h4 className="font-bold text-sm truncate">{item.name}</h4>
                            <span className="font-numbers font-bold text-deep-mauve mt-1">{parseInt(item.price) * item.quantity} ج.م</span>
                          </div>
                        </div>
                      ))}
                    </div>
                    
                    <div className="space-y-3 font-numbers text-text-medium bg-white p-5 rounded-2xl border border-border">
                      <div className="flex justify-between items-center text-sm"><span>المجموع الفرعي</span><span className="font-bold text-text-dark">{cartTotal} ج.م</span></div>
                      <div className="flex justify-between items-center text-sm"><span>رسوم التوصيل</span><span className="text-green-600 font-bold bg-green-50 px-2 py-0.5 rounded text-xs">مجاناً</span></div>
                      <div className="flex justify-between items-end border-t border-border pt-3 mt-3">
                        <span className="font-bold text-base text-text-dark">الإجمالي</span>
                        <span className="font-numbers text-2xl font-bold text-deep-mauve">{cartTotal} ج.م</span>
                      </div>
                    </div>
                  </div>
                </>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ═══ Search Modal ═══ */}
      <AnimatePresence>
        {searchOpen && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[60] bg-black/60 backdrop-blur-md flex flex-col items-center pt-20 sm:pt-32 px-4" onClick={() => { setSearchOpen(false); setSearchQuery(''); }}>
            <motion.div 
              initial={{ opacity: 0, y: -30, scale: 0.95 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -30, scale: 0.95 }}
              className="w-full max-w-2xl bg-white rounded-3xl shadow-2xl overflow-hidden"
              onClick={e => e.stopPropagation()}
              role="dialog" aria-label="البحث" aria-modal="true"
            >
              <div className="p-5 flex items-center gap-4 border-b border-border/30">
                <Search className="w-5 h-5 text-text-medium shrink-0" />
                <input ref={searchInputRef} type="text" value={searchQuery} onChange={e => setSearchQuery(e.target.value)} placeholder="ابحثي عن عباءة، لون، مناسبة..." className="w-full text-lg font-body outline-none bg-transparent" />
                <button onClick={() => { setSearchOpen(false); setSearchQuery(''); }} className="text-sm font-bold text-text-medium hover:text-primary-rose shrink-0 p-2" aria-label="إغلاق البحث">
                  <X className="w-5 h-5" />
                </button>
              </div>
              {/* Search Results */}
              {searchQuery.trim() && (
                <div className="max-h-[50vh] overflow-y-auto p-4">
                  {filteredProducts.length === 0 ? (
                    <p className="text-text-medium text-center py-8">لم نجد نتائج لبحثك 😔</p>
                  ) : (
                    <div className="flex flex-col gap-3">
                      {filteredProducts.map(product => (
                        <button key={product.id} onClick={() => { setSearchOpen(false); setSearchQuery(''); scrollToProducts(); }}
                          className="flex items-center gap-4 p-3 rounded-xl hover:bg-background transition-colors text-right w-full"
                        >
                          <img src={product.image} className="w-14 h-16 object-cover rounded-lg" alt={product.name} />
                          <div className="flex-1 min-w-0">
                            <h4 className="font-heading text-sm truncate">{product.name}</h4>
                            <div className="flex items-center gap-2 mt-1">
                              <span className="font-numbers text-deep-mauve font-bold text-sm">{product.price} ج.م</span>
                              {product.oldPrice && <span className="font-numbers text-text-medium line-through text-xs">{product.oldPrice}</span>}
                            </div>
                          </div>
                          {product.badge && <span className="text-xs bg-blush text-deep-mauve px-2 py-1 rounded-full">{product.badge}</span>}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ═══ Wishlist Drawer ═══ */}
      <AnimatePresence>
        {wishlistOpen && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[60] bg-black/40 backdrop-blur-sm" onClick={() => setWishlistOpen(false)}>
            <motion.div 
              initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="absolute top-0 right-0 h-full w-full sm:w-[420px] bg-white shadow-2xl flex flex-col"
              onClick={e => e.stopPropagation()}
              role="dialog" aria-label="قائمة الأمنيات" aria-modal="true"
            >
              <div className="flex justify-between items-center p-6 border-b border-border/30">
                <h2 className="text-2xl font-heading">المفضلة <span className="text-sm font-numbers text-text-medium font-normal">({wishlistItems.length})</span></h2>
                <button onClick={() => setWishlistOpen(false)} aria-label="إغلاق المفضلة" className="p-2 hover:bg-background rounded-full transition-colors">
                  <X className="w-5 h-5 text-text-medium" />
                </button>
              </div>
              
              <div className="flex-1 overflow-y-auto p-6">
                {wishlistItems.length === 0 ? (
                  <div className="flex flex-col items-center justify-center h-full text-center gap-4">
                    <Heart className="w-16 h-16 text-border" />
                    <p className="text-text-medium text-lg">لم تقومي بإضافة منتجات للمفضلة بعد</p>
                    <button onClick={() => { setWishlistOpen(false); scrollToProducts(); }} className="text-primary-rose underline font-medium hover:text-deep-mauve transition-colors">تصفحي المنتجات</button>
                  </div>
                ) : (
                  <div className="flex flex-col gap-4">
                    {wishlistItems.map(item => (
                      <div key={item.id} className="flex gap-4 items-center bg-background/50 p-3 rounded-2xl border border-border/30 group">
                        <img src={item.image} className="w-20 h-24 object-cover rounded-xl" alt={item.name} loading="lazy" />
                        <div className="flex-1 min-w-0">
                          <h4 className="font-heading text-base truncate">{item.name}</h4>
                          <p className="font-numbers text-deep-mauve mt-1 font-bold">{item.price} ج.م</p>
                          <button onClick={() => { addToCart(item); toggleWishlist(item); }} className="text-xs text-primary-rose font-bold mt-2 hover:text-deep-mauve transition-colors underline">أضيفي للسلة</button>
                        </div>
                        <button onClick={() => toggleWishlist(item)} className="p-2 hover:bg-red-50 rounded-full transition-colors shrink-0" aria-label={`إزالة ${item.name}`}>
                           <Heart className="w-5 h-5 fill-primary-rose text-primary-rose" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ═══════════════════════════════════════════ */}
      {/* ═══ HERO SECTION ═══ */}
      {/* ═══════════════════════════════════════════ */}
      <section className="relative min-h-[85vh] sm:min-h-[90vh] flex flex-col md:flex-row items-stretch bg-transparent overflow-visible z-10" style={{ perspective: 2000 }}>
        <div className="absolute inset-0 w-full h-full pointer-events-none -z-10 bg-background/50" aria-hidden="true"></div>
        
        <motion.div 
          className="w-full md:w-1/2 flex flex-col justify-center px-6 sm:px-10 lg:px-20 py-12 md:py-0 relative z-20"
          initial={{ opacity: 0, x: 50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}
        >
          <motion.div style={{ transformStyle: "preserve-3d" }}>
            <span className="text-primary-rose font-labels text-base sm:text-lg tracking-widest uppercase mb-4 block">مجموعة خريف ٢٠٢٥</span>
            <h1 className="text-4xl sm:text-5xl md:text-7xl font-heading leading-[1.3] mb-6">
              أناقة تليق<br/>
              <span className="text-primary-rose">بك وحدك</span>
            </h1>
            <p className="text-text-medium text-base sm:text-lg leading-relaxed max-w-md mb-8">
              عبايات حرير الفاخرة — تصاميم تجمع بين الأصالة والعصرية، تُحاك بأيدي حرفيين سعوديين من أجود أنواع الأقمشة.
            </p>
            <div className="flex flex-wrap gap-4 mb-8">
              <button onClick={scrollToProducts} className="bg-text-dark text-white px-8 sm:px-10 py-4 rounded-full font-medium hover:bg-black transition-all hover:scale-105 active:scale-95 shadow-lg hover:shadow-xl text-sm sm:text-base">
                تسوقي الآن
              </button>
              <button onClick={() => scrollToId('collections')} className="border-2 border-text-dark/20 text-text-dark px-8 sm:px-10 py-4 rounded-full font-medium hover:bg-text-dark hover:text-white transition-all hover:scale-105 active:scale-95 text-sm sm:text-base">
                شاهدي المجموعات
              </button>
            </div>
            <div className="flex items-center gap-3 text-sm text-text-medium">
              <div className="flex text-gold-detail" aria-label="تقييم ٥ من ٥ نجوم">
                {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
              </div>
              <span>١٢,٠٠٠+ عميلة سعيدة</span>
            </div>
          </motion.div>
        </motion.div>

        <motion.div 
           className="w-full md:w-1/2 h-[50vh] sm:h-[60vh] md:h-auto min-h-[50vh] md:min-h-[90vh] relative z-10"
           style={{ x: translateX, y: translateY }}
        >
           <motion.img 
             src="/prod_4.png" 
             alt="عباءة حرير فاخرة - مجموعة خريف ٢٠٢٥" 
             className="absolute inset-0 w-full h-full object-cover object-top drop-shadow-2xl"
             animate={{ y: [0, -15, 0] }}
             transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
             loading="eager"
           />
           <div className="absolute inset-0 bg-gradient-to-r from-transparent to-background/50" aria-hidden="true"></div>
        </motion.div>
      </section>

      {/* ═══ Category Banners ═══ */}
      <section id="collections" className="py-16 sm:py-20 px-4 sm:px-6 max-w-7xl mx-auto relative z-10">
        <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-3xl sm:text-4xl font-heading text-center mb-10 sm:mb-14">
          مجموعاتنا المميزة
        </motion.h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6 h-auto sm:h-[500px]">
          {[
            { title: "عباءات كلاسيكية", image: "/prod_2.png", desc: "أناقة خالدة" },
            { title: "عباءات فاخرة", image: "/prod_3.png", desc: "للمناسبات الراقية" },
            { title: "ملابس مناسبات", image: "/prod_1.png", desc: "تألقي دائماً" },
          ].map((cat, i) => (
            <div key={i} style={{ perspective: 1000 }} className="h-[300px] sm:h-full cursor-pointer">
              <motion.div 
                onClick={scrollToProducts}
                className="relative rounded-[1.5rem] sm:rounded-[2rem] overflow-hidden group h-full shadow-xl border border-white/60 bg-white"
                whileHover={{ rotateY: -10, rotateX: 5, scale: 1.03, z: 50 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                style={{ transformStyle: "preserve-3d" }}
              >
                <motion.img style={{ translateZ: 20 }} src={cat.image} className="w-full h-full object-cover rounded-[1.5rem] sm:rounded-[2rem]" alt={cat.title} loading="lazy" />
                <motion.div style={{ translateZ: 40 }} className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent group-hover:from-primary-rose/60 transition-colors duration-500 rounded-[1.5rem] sm:rounded-[2rem]" aria-hidden="true"></motion.div>
                <motion.div style={{ translateZ: 80 }} className="absolute inset-0 flex flex-col items-center justify-end text-center p-6 sm:p-10">
                  <h3 className="text-2xl sm:text-4xl font-heading text-white mb-2 drop-shadow-md">{cat.title}</h3>
                  <p className="text-champagne/80 text-sm mb-2">{cat.desc}</p>
                  <span className="text-champagne border-b border-champagne pb-1 font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300 translate-y-4 group-hover:translate-y-0 text-base sm:text-lg">تسوّقي الآن</span>
                </motion.div>
              </motion.div>
            </div>
          ))}
        </div>
      </section>

      {/* ═══ Featured Products ═══ */}
      <section id="products" className="py-16 sm:py-24 px-4 sm:px-6 relative z-10">
        <div className="max-w-[1400px] mx-auto bg-white/60 backdrop-blur-3xl rounded-[2rem] sm:rounded-[4rem] shadow-[0_20px_60px_rgba(0,0,0,0.05)] border border-white p-6 sm:p-12">
          <div className="text-center mb-10 sm:mb-16">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              className="text-3xl sm:text-5xl font-heading inline-block relative text-text-dark"
            >
              الأكثر طلباً
              <div className="absolute -bottom-4 right-0 w-1/2 h-1 bg-gradient-to-r from-primary-rose to-transparent rounded-full"></div>
            </motion.h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-8">
            {products.map((product, index) => (
              <motion.div 
                key={product.id} 
                initial={{ opacity: 0, y: 30 }} 
                whileInView={{ opacity: 1, y: 0 }} 
                viewport={{ once: true }} 
                transition={{ delay: index * 0.05 }}
                style={{ perspective: 1200 }} 
                className="h-full"
              >
                <motion.div 
                  className="group flex flex-col relative bg-white rounded-2xl sm:rounded-3xl p-2 sm:p-4 shadow-md sm:shadow-xl border border-white/50 h-full"
                  style={{ transformStyle: "preserve-3d" }}
                  whileHover={{ rotateY: -5, rotateX: 3, scale: 1.03, z: 30 }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                >
                  {/* Image */}
                  <motion.div style={{ translateZ: 40 }} className="relative aspect-[3/4] rounded-xl sm:rounded-2xl overflow-hidden mb-3 sm:mb-6 bg-background shadow-inner">
                    {product.badge && (
                      <div className="absolute top-2 sm:top-4 right-2 sm:right-4 z-20 bg-blush/90 backdrop-blur-sm text-deep-mauve px-2 sm:px-4 py-1 sm:py-1.5 rounded-full text-[10px] sm:text-sm font-bold shadow-md">
                        {product.badge}
                      </div>
                    )}
                    <button 
                      onClick={() => toggleWishlist(product)}
                      className="absolute top-2 sm:top-4 left-2 sm:left-4 z-20 bg-white/90 backdrop-blur-sm p-1.5 sm:p-2.5 rounded-full opacity-60 sm:opacity-0 group-hover:opacity-100 transition-all hover:scale-110 shadow-lg"
                      aria-label={isInWishlist(product.id) ? `إزالة ${product.name} من المفضلة` : `إضافة ${product.name} للمفضلة`}
                    >
                       <Heart className={`w-4 h-4 sm:w-5 sm:h-5 ${isInWishlist(product.id) ? 'fill-primary-rose text-primary-rose' : 'text-text-medium hover:fill-primary-rose hover:text-primary-rose'}`} />
                    </button>
                    <img src={product.image} className="absolute inset-0 w-full h-full object-cover transition-opacity duration-700 group-hover:opacity-0" alt={product.name} loading="lazy" />
                    <img src={product.imageHover} className="absolute inset-0 w-full h-full object-cover opacity-0 transition-opacity duration-700 group-hover:opacity-100 scale-110 group-hover:scale-100 origin-center" alt={`${product.name} - عرض آخر`} loading="lazy" />
                    
                    {/* Add Button */}
                    <div className="absolute bottom-2 sm:bottom-4 left-2 sm:left-4 right-2 sm:right-4 translate-y-[150%] group-hover:translate-y-0 transition-transform duration-500 z-20">
                      <button 
                        onClick={() => addToCart(product)}
                        className="w-full bg-white/90 backdrop-blur-md text-text-dark border-2 border-primary-rose py-2 sm:py-3 rounded-xl font-bold hover:bg-primary-rose hover:text-white transition-all shadow-xl text-xs sm:text-base"
                        aria-label={`إضافة ${product.name} للسلة`}
                      >
                        أضيفي للسلة 🛒
                      </button>
                    </div>
                  </motion.div>
              
                  {/* Info */}
                  <div className="flex flex-col gap-1 sm:gap-2 px-1">
                    <div className="flex justify-between items-start gap-1">
                      <h3 className="font-heading text-xs sm:text-lg text-text-dark leading-tight truncate">{product.name}</h3>
                    </div>
                    <div className="flex items-center gap-1 sm:gap-2">
                       {product.oldPrice && <span className="font-numbers text-text-medium line-through text-[10px] sm:text-sm">{product.oldPrice}</span>}
                       <span className="font-numbers text-sm sm:text-xl text-deep-mauve font-semibold">{product.price} ج.م</span>
                    </div>
                    <div className="flex gap-1 mt-0.5 sm:mt-1">
                      {product.colors.map((color, i) => (
                        <div key={i} className="w-3 h-3 sm:w-4 sm:h-4 rounded-full border border-border cursor-pointer hover:scale-125 transition-transform shadow-inner" style={{ backgroundColor: color }} title="لون متوفر" aria-label={`لون ${i + 1}`}></div>
                      ))}
                    </div>
                    <div className="flex text-gold-detail mt-1 sm:mt-2" aria-label="التقييم">
                       {[...Array(5)].map((_, i) => <Star key={i} className="w-3 h-3 sm:w-4 sm:h-4 fill-current" />)}
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ New Arrivals Banner ═══ */}
      <section id="new-arrival" className="relative h-[50vh] sm:h-[60vh] my-16 sm:my-24 overflow-hidden group bg-[#E8D8C0]">
        <div className="absolute inset-0 w-full h-full opacity-30 mix-blend-multiply group-hover:scale-105 transition-transform duration-[20s] ease-out" aria-hidden="true" style={{backgroundImage: "url('data:image/svg+xml,%3Csvg width=\"40\" height=\"40\" viewBox=\"0 0 40 40\" xmlns=\"http://www.w3.org/2000/svg\"%3E%3Cg fill=\"%239C8B7A\" fill-opacity=\"0.1\"%3E%3Cpath d=\"M0 0h40v40H0z\"/%3E%3C/g%3E%3C/svg%3E')"}}></div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent flex flex-col items-center justify-center p-6 sm:p-8 text-center text-text-dark">
           <motion.h2 initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-3xl sm:text-5xl md:text-6xl font-heading mb-6 sm:mb-8 drop-shadow-sm">وصلت للتو — مجموعة الخريف ٢٠٢٥</motion.h2>
           <button onClick={scrollToProducts} className="bg-primary-rose text-white px-8 sm:px-10 py-3 sm:py-4 rounded-full font-medium hover:bg-deep-mauve transition-all duration-300 shadow-md hover:shadow-xl hover:scale-105 active:scale-95">
             اكتشفي الجديد
           </button>
        </div>
      </section>

      {/* ═══ Features Strip ═══ */}
      <section className="bg-white/40 backdrop-blur-lg py-12 sm:py-16 relative z-10 border-y border-white" aria-label="مميزاتنا">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8">
           {[
             { icon: Ruler, title: "دليل المقاسات", desc: "مضبوطة ومدروسة" },
             { icon: RefreshCcw, title: "إرجاع ٣٠ يوم", desc: "بكل سهولة ويسر" },
             { icon: ShieldCheck, title: "دفع آمن", desc: "تشفير تام وحماية" },
             { icon: Plane, title: "شحن سريع", desc: "لجميع دول الخليج" }
           ].map((feature, i) => (
             <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="flex flex-col items-center text-center gap-3 sm:gap-4 group">
                <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-full bg-white flex items-center justify-center text-gold-detail shadow-sm group-hover:scale-110 group-hover:shadow-md transition-all">
                  <feature.icon className="w-5 h-5 sm:w-7 sm:h-7" />
                </div>
                <div>
                  <h4 className="font-heading text-sm sm:text-lg text-text-dark">{feature.title}</h4>
                  <p className="text-text-medium text-xs sm:text-sm mt-1">{feature.desc}</p>
                </div>
             </motion.div>
           ))}
        </div>
      </section>

      {/* ═══ Reviews & Instagram ═══ */}
      <section className="py-16 sm:py-24 max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-2 gap-10 sm:gap-16 items-start">
        {/* Reviews */}
        <div className="flex flex-col gap-6 sm:gap-8">
           <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-3xl sm:text-4xl font-heading text-text-dark">ماذا يقولون عنا؟</motion.h2>
           
           {[
             { text: "أجمل عباءة لبستها في حياتي، القماش حرير ناعم ومريح جداً والتفاصيل الذهبية أضافت فخامة لا توصف. شكراً حرير!", name: "سارة أحمد", location: "الرياض، السعودية", initial: "س" },
             { text: "دقة في المواعيد وتغليف فاخر يليق بالمرأة العربية. سأكون عميلة دائمة لكم بالتأكيد.", name: "مريم سعيد", location: "دبي، الإمارات", initial: "م" },
           ].map((review, i) => (
             <motion.div key={i} initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.15 }}
               className="bg-white p-6 sm:p-8 rounded-2xl shadow-sm border border-border relative hover:shadow-md transition-shadow"
             >
               <div className="text-gold-detail flex gap-1 mb-4" aria-label="٥ نجوم">
                  {[...Array(5)].map((_,j) => <Star key={j} className="w-4 h-4 sm:w-5 sm:h-5 fill-current" />)}
               </div>
               <blockquote className="text-text-medium text-base sm:text-lg leading-relaxed italic border-r-4 border-blush pr-4">
                 "{review.text}"
               </blockquote>
               <div className="mt-5 sm:mt-6 flex items-center gap-4">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 bg-champagne rounded-full flex items-center justify-center font-heading text-lg sm:text-xl text-deep-mauve">{review.initial}</div>
                  <div>
                     <h5 className="font-bold text-text-dark text-sm sm:text-base">{review.name}</h5>
                     <span className="text-xs sm:text-sm text-text-medium">{review.location}</span>
                  </div>
               </div>
             </motion.div>
           ))}
        </div>

        {/* Instagram Grid */}
        <div>
           <div className="flex justify-between items-end mb-6 sm:mb-8">
              <h2 className="text-2xl sm:text-3xl font-heading text-text-dark">على إنستغرام</h2>
              <a href="https://instagram.com/harir.abayas" target="_blank" rel="noopener noreferrer" className="text-primary-rose hover:text-deep-mauve font-labels underline text-sm sm:text-base">@harir.abayas</a>
           </div>
           
           <div className="grid grid-cols-3 gap-2 sm:gap-4">
              {["/prod_1.png", "/prod_2.png", "/prod_3.png", "/insta_1.png", "/insta_2.png", "/insta_3.png"].map((img, i) => (
                <motion.div key={i} initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }}
                  className="aspect-square relative group overflow-hidden rounded-lg sm:rounded-xl cursor-pointer"
                >
                  <img src={img} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" alt={`حرير على إنستغرام ${i + 1}`} loading="lazy" />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-primary-rose/40 transition-colors duration-300 flex items-center justify-center" aria-hidden="true">
                    <Heart className="text-white opacity-0 group-hover:opacity-100 w-6 h-6 sm:w-8 sm:h-8 fill-current transition-opacity duration-300" />
                  </div>
                </motion.div>
              ))}
           </div>
        </div>
      </section>

      {/* ═══ Newsletter ═══ */}
      <section className="bg-gradient-to-r from-blush to-deep-mauve py-16 sm:py-20 px-4 sm:px-6 mt-12" aria-label="النشرة البريدية">
        <div className="max-w-3xl mx-auto text-center text-white">
          <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-3xl sm:text-4xl font-heading mb-4">اشتركي في النشرة — كوني أول من يعرف</motion.h2>
          <p className="text-champagne mb-8 sm:mb-10 text-base sm:text-lg">لا إزعاج، فقط أجمل العروض وأحدث المجموعات تصلك متى ما توفرت.</p>
          
          {newsletterDone ? (
            <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="bg-white/20 backdrop-blur-sm rounded-2xl p-8 text-white">
              <p className="text-2xl mb-2">✓</p>
              <p className="font-bold text-lg">تم الاشتراك بنجاح!</p>
              <p className="text-champagne text-sm mt-2">ترقبي أجمل العروض في بريدك 💌</p>
            </motion.div>
          ) : (
            <form onSubmit={handleNewsletter} className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center max-w-xl mx-auto relative">
               <input 
                 type="email" 
                 value={newsletterEmail}
                 onChange={e => setNewsletterEmail(e.target.value)}
                 placeholder="البريد الإلكتروني..." 
                 required
                 className="px-6 py-4 rounded-full flex-grow text-text-dark focus:outline-none focus:ring-4 focus:ring-primary-rose/50 transition-shadow bg-background text-sm sm:text-base"
                 aria-label="البريد الإلكتروني"
               />
               <button type="submit" className="bg-text-dark text-white px-8 py-4 rounded-full font-medium hover:bg-black transition-all shrink-0 hover:scale-105 active:scale-95 text-sm sm:text-base">
                 اشتراك
               </button>
            </form>
          )}
        </div>
      </section>

      {/* ═══ Footer ═══ */}
      <footer id="about" className="bg-deep-mauve text-champagne pt-16 sm:pt-20 pb-8 sm:pb-10 px-4 sm:px-6 relative z-10" role="contentinfo">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 sm:gap-12 mb-12 sm:mb-16">
          <div className="col-span-2 md:col-span-1">
            <h3 className="text-2xl sm:text-3xl font-heading text-white mb-4 sm:mb-6">حرير</h3>
            <p className="text-champagne/80 leading-relaxed text-xs sm:text-sm mb-6 max-w-xs">
              علامة تجارية سعودية تُعنى بتصميم وإخراج أحدث صيحات الموضة والأزياء العربية بروح العصر وبأعلى معايير الجودة والحياكة.
            </p>
          </div>
          <div>
            <h4 className="text-base sm:text-lg font-bold text-white mb-4 sm:mb-6">متجرنا</h4>
            <ul className="flex flex-col gap-2 sm:gap-3 text-champagne/80 text-xs sm:text-sm">
               <li><a onClick={scrollToProducts} className="hover:text-white transition-colors cursor-pointer block py-0.5">الكل</a></li>
               <li><a onClick={() => scrollToId('new-arrival')} className="hover:text-white transition-colors cursor-pointer block py-0.5">أحدث الإضافات</a></li>
               <li><a onClick={() => scrollToId('collections')} className="hover:text-white transition-colors cursor-pointer block py-0.5">المجموعات</a></li>
               <li><a onClick={scrollToProducts} className="hover:text-white transition-colors cursor-pointer block py-0.5">التخفيضات</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-base sm:text-lg font-bold text-white mb-4 sm:mb-6">خدمة العملاء</h4>
            <ul className="flex flex-col gap-2 sm:gap-3 text-champagne/80 text-xs sm:text-sm">
               <li><a onClick={() => setActivePage('track')} className="hover:text-white transition-colors cursor-pointer block py-0.5">تتبع الطلب</a></li>
               <li><a onClick={() => setActivePage('returns')} className="hover:text-white transition-colors cursor-pointer block py-0.5">سياسة الإرجاع</a></li>
               <li><a onClick={() => setActivePage('privacy')} className="hover:text-white transition-colors cursor-pointer block py-0.5">سياسة الخصوصية</a></li>
               <li><a onClick={() => setActivePage('terms')} className="hover:text-white transition-colors cursor-pointer block py-0.5">الشروط والأحكام</a></li>
               <li><a onClick={() => setActivePage('faq')} className="hover:text-white transition-colors cursor-pointer block py-0.5">الأسئلة الشائعة</a></li>
            </ul>
          </div>
          <div>
             <h4 className="text-base sm:text-lg font-bold text-white mb-4 sm:mb-6">تواصلي معنا</h4>
             <p className="text-champagne/80 text-xs sm:text-sm mb-3 sm:mb-4">الرياض - المملكة العربية السعودية</p>
             <div className="flex flex-col gap-2 mb-4 sm:mb-6">
                <a href="mailto:support@harir.sa" className="text-champagne/80 text-xs sm:text-sm font-numbers hover:text-white transition-colors w-fit tracking-wide" dir="ltr">support@harir.sa</a>
                <a href="tel:+966501234567" className="text-champagne/80 text-xs sm:text-sm font-numbers hover:text-white transition-colors w-fit tracking-wide" dir="ltr">+966 50 123 4567</a>
             </div>
             <div className="flex gap-3">
                  <a href="https://instagram.com/harir.abayas" target="_blank" rel="noopener noreferrer" className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary-rose hover:scale-110 text-champagne hover:text-white transition-all" aria-label="إنستغرام">
                     <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg>
                  </a>
                  <a href="https://twitter.com/harir_abayas" target="_blank" rel="noopener noreferrer" className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#1DA1F2] hover:scale-110 text-champagne hover:text-white transition-all" aria-label="تويتر">
                     <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/></svg>
                  </a>
                  <a href="https://wa.me/966501234567" target="_blank" rel="noopener noreferrer" className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#25D366] hover:scale-110 text-champagne hover:text-white transition-all" aria-label="واتساب">
                     <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                  </a>
             </div>
          </div>
        </div>
        
        <div className="max-w-7xl mx-auto pt-6 sm:pt-8 border-t border-white/10 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs sm:text-sm text-champagne/60">
           <p>حرير للأزياء © {new Date().getFullYear()} | كل الحقوق محفوظة</p>
           <div className="flex gap-2 sm:gap-3">
              <span className="px-3 py-1 bg-white/10 rounded text-[10px] sm:text-xs">Mada</span>
              <span className="px-3 py-1 bg-white/10 rounded text-[10px] sm:text-xs">Visa</span>
              <span className="px-3 py-1 bg-white/10 rounded text-[10px] sm:text-xs">Mastercard</span>
              <span className="px-3 py-1 bg-white/10 rounded text-[10px] sm:text-xs">Apple Pay</span>
           </div>
        </div>
      </footer>

      {/* ═══ Info Page Modal ═══ */}
      <AnimatePresence>
        {activePage && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[9999] bg-black/60 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto" onClick={() => setActivePage(null)}>
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="w-full max-w-3xl bg-white rounded-3xl overflow-hidden shadow-2xl p-6 sm:p-8 md:p-12 relative my-8"
              onClick={e => e.stopPropagation()}
              role="dialog" aria-label={pageContents[activePage]?.title} aria-modal="true"
            >
              <button onClick={() => setActivePage(null)} className="absolute top-4 sm:top-8 left-4 sm:left-8 text-text-medium hover:text-text-dark bg-background p-2 rounded-full transition-colors z-10" aria-label="إغلاق">
                <X className="w-5 h-5" />
              </button>
              <h2 className="text-2xl sm:text-4xl font-heading text-text-dark mb-6 sm:mb-8 border-b border-border pb-4 sm:pb-6">{pageContents[activePage]?.title || ''}</h2>
              
              {activePage === 'track' ? (
                 <div className="flex flex-col gap-5 sm:gap-6">
                    <p className="text-text-medium text-base sm:text-lg leading-relaxed">{pageContents[activePage]?.content}</p>
                    <div className="bg-background rounded-2xl p-4 sm:p-6 border border-border/50">
                      <label htmlFor="tracking-input" className="text-sm text-text-medium block mb-2">رقم الطلب</label>
                      <input id="tracking-input" type="text" placeholder="مثال: HR-1234" className="p-4 bg-white border border-border rounded-xl font-numbers focus:border-primary-rose focus:outline-none w-full text-left tracking-widest transition-colors" dir="ltr" />
                    </div>
                    <button className="bg-text-dark text-white py-4 rounded-xl font-bold hover:bg-black transition-all hover:scale-[1.02] active:scale-[0.98] shadow-lg flex items-center justify-center gap-2">
                      <Plane className="w-4 h-4" />
                      تتبع شحنتي الآن
                    </button>
                 </div>
              ) : (
                 <div className="text-text-medium text-base sm:text-lg leading-relaxed whitespace-pre-wrap max-h-[60vh] overflow-y-auto pr-2 sm:pr-4">
                    {pageContents[activePage]?.content || ''}
                 </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ═══ WhatsApp Float ═══ */}
      <a 
        href="https://wa.me/966501234567?text=مرحباً، أرغب بالاستفسار عن منتجاتكم" 
        target="_blank" 
        rel="noopener noreferrer"
        className="fixed bottom-6 left-6 z-[80] w-14 h-14 bg-[#25D366] text-white rounded-full flex items-center justify-center shadow-xl hover:scale-110 transition-all hover:shadow-2xl"
        style={{ animation: 'whatsapp-pulse 2s infinite' }}
        aria-label="تواصلي عبر واتساب"
      >
        <svg className="w-7 h-7 fill-current" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
      </a>

      {/* ═══ Back to Top ═══ */}
      <AnimatePresence>
        {showBackToTop && (
          <motion.button
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 20 }}
            onClick={scrollToTop}
            className="fixed bottom-6 right-6 z-[80] w-12 h-12 bg-white/90 backdrop-blur-md text-text-dark rounded-full flex items-center justify-center shadow-xl hover:scale-110 transition-all border border-border/50 hover:bg-primary-rose hover:text-white"
            aria-label="العودة للأعلى"
          >
            <ChevronUp className="w-5 h-5" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* ═══ Toast Notification ═══ */}
      <Toast message={toastMsg} show={toastShow} onClose={() => setToastShow(false)} />
    </div>
  );
}

export default App;
