"use client";

import React, { createContext, useContext, useState, useEffect } from 'react';

const AppContext = createContext();

// Dictionaries for dynamic translation
export const translations = {
  ar: {
    logo: "ذاكرة الجيل",
    logoSub: "Memory of a Generation",
    navHome: "الرئيسية",
    navRestore: "ترميم صورة",
    navAlbums: "ألبوماتي",
    navDashboard: "لوحة التحكم",
    btnTheme: "تبديل المظهر",
    btnLogout: "خروج",
    btnGoogleLogin: "دخول عبر Google",
    
    // Landing Page
    heroTitle: "أعِد ذكرياتك القديمة",
    heroTitleHighlight: "إلى الحياة",
    heroTitleEnd: "بذكاء خارق",
    heroSubtitle: "ارفع صورك العائلية الباهتة أو الممزقة، وشاهد تقنيات الذكاء الاصطناعي وهي تعيد ترميم تفاصيلها وألوانها الأصلية في ثوانٍ معدودة.",
    heroCTA: "ابدأ الترميم الآن - مجاناً ✨",
    sliderTitle: "اسحب الشريط في صفحة النتائج لرؤية الفرق السحري حركياً!",
    sliderBefore: "قبل الترميم",
    sliderAfter: "بعد الترميم بالذكاء الاصطناعي",
    
    stepsTitle: "خطوات بسيطة لاستعادة الماضي",
    step1Title: "1. ارفع الصورة",
    step1Desc: "اسحب صورتك القديمة بصيغة JPG أو PNG أو TIFF من جهازك.",
    step2Title: "2. ترميم تلقائي",
    step2Desc: "يعالج الذكاء الاصطناعي الألوان، يزيل الخدوش، ويزيد من حدة الملامح بدقة.",
    step3Title: "3. تحميل وحفظ",
    step3Desc: "حمّل الصورة المرمّمة بجودة فائقة، أو احفظها مباشرة في ألبومك الرقمي.",
    
    pricingTitle: "باقات تناسب الجميع",
    planFree: "الباقة المجانية",
    planPro: "باقة المحترفين (Pro)",
    planFamily: "الباقة العائلية",
    planCurrent: "خطتك الحالية",
    planUpgrade: "اشترك الآن",
    planPopular: "الأكثر طلباً 🔥",
    planFreeFeatures: ["ترميم 3 صور شهرياً", "جودة معالجة قياسية", "ميزة المقارنة الأساسية"],
    planProFeatures: ["ترميم لا محدود للصور", "معالجة فائقة السرعة وجودة Ultra HD", "إزالة متقدمة للخدوش وتلوين تلقائي"],
    planFamilyFeatures: ["كل مميزات باقة Pro", "مشاركة الحساب مع 5 أفراد", "مساحة تخزين سحابية مشتركة للألبومات"],
    
    testimonialsTitle: "قالوا عنّا ✨",
    testimonial1: "أمر لا يصدق! رفعت صورة زفاف جدي وجدتي التي التقطت عام 1950، وعادت واضحة وملونة كأنها التقطت بالأمس. بكينا فرحاً.",
    testimonial1User: "سارة م.، الرياض",
    testimonial2: "سهولة الاستخدام مذهلة. السلايدر التفاعلي يوضح لك الفارق الهائل بين الصورة الأصلية المشوشة والنتيجة النهائية الحادة.",
    testimonial2User: "عبد الله خ.، القاهرة",
    testimonial3: "أنصح بالباقة الاحترافية بشدة. قمت بترميم أرشيف العائلة بالكامل وصنعنا ألبومات رقمية رائعة للذكرى.",
    testimonial3User: "مريم أ.، دبي",
    
    // Upload Page
    uploadTitle: "بوابة استعادة الذكريات",
    uploadSubtitle: "ارفع ملف الصورة القديمة لبدء المعالجة الفورية بالذكاء الاصطناعي",
    uploadDragDrop: "اسحب الصورة إلى هنا أو",
    uploadBrowse: "تصفح ملفاتك",
    uploadLimits: "الصيغ المدعومة: JPG, PNG, TIFF (الحد الأقصى للملف: 50 ميجابايت)",
    uploadSuccess: "✓ تم تحميل الصورة المبدئية بنجاح",
    uploadRemove: "حذف واختيار صورة أخرى",
    uploadStart: "ابدأ الترميم السحري الآن 🚀",
    uploadProcessing: "جاري المعالجة الرقمية...",
    uploadProgressText: "🤖 يقوم الذكاء الاصطناعي بإعادة بناء ملامح الصورة وتلوينها...",
    
    // Result Page
    resultSuccess: "🎉 اكتمل الترميم بنجاح!",
    resultTitle: "شاهد معجزة الترميم الرقمي",
    resultSubtitle: "اسحب المنزلق في منتصف الصورة لترى الفارق المذهل بين الماضي والحاضر",
    resultBefore: "الصورة الأصلية القديمة",
    resultAfter: "بعد المعالجة الذكية",
    resultSaveTitle: "تحميل وحفظ الصورة",
    resultDownloadJPG: "تحميل JPG عالي الجودة",
    resultDownloadPNG: "صيغة PNG الأصلية",
    resultAddAlbum: "📁 أضف هذه الصورة إلى ألبوم رقمي",
    resultShareTitle: "مشاركة الذكرى مع العائلة",
    resultShareWhatsapp: "واتساب 🟢",
    resultShareInstagram: "إنستغرام 📸",
    resultShareTiktok: "تيك توك 🎥",
    resultRestoreAnother: "🔄 ترميم صورة أخرى جديدة",
    
    // Albums Page
    albumsTitle: "خزانة الذكريات العائلية",
    albumsSubtitle: "تصفح صورك المرممة والمقسمة حسب حقب حياتك",
    albumsCreate: "➕ إنشاء ألبوم جديد",
    albumsPhotosCount: "صورة مرممة",
    albumsOpen: "فتح المعرض 👁️",
    albumsSlideshow: "🎞️ تحميل كفيديو",
    albumsSlideshowTitle: "عرض شرائح ألبوم",
    albumsSlideshowClose: "إغلاق العرض",
    albumsNewPrompt: "أدخل اسم الألبوم الجديد:",
    
    // Dashboard Page
    dashWelcome: "مرحباً بك في لوحة تحكم جيلك",
    dashSubtitle: "تابع استهلاك مساحتك التخزينية وحالة حسابك الحالي",
    statUploaded: "الصور المرفوعة والمؤرشفة",
    statRestored: "عمليات الترميم المنفذة",
    statStorage: "المساحة السحابية المستخدمة",
    statStorageOf: "من أصل",
    dashPlanLabel: "نوع حسابك الحالي:",
    dashPlanFreeDesc: "لديك 3 صور مجانية متبقية هذا الشهر. قم بالترقية للحصول على ترميم فوري وبلا حدود.",
    dashPlanProDesc: "حسابك نشط وجاهز لترميم عدد غير محدود من الصور بأعلى جودة معالجة.",
    dashUpgradeBtn: "🚀 ترقية الحساب إلى الباقة الاحترافية",
    
    // Footer
    footerRights: "© 2026 تطبيق ذاكرة الجيل. جميع الحقوق محفوظة لتوثيق تاريخنا العائلي.",
    footerPrivacy: "سياسة الخصوصية",
    footerTerms: "شروط الاستخدام",
    footerSupport: "الدعم الفني",
  },
  en: {
    logo: "Memory of a Generation",
    logoSub: "ذاكرة الجيل",
    navHome: "Home",
    navRestore: "Restore Photo",
    navAlbums: "My Albums",
    navDashboard: "Dashboard",
    btnTheme: "Toggle Theme",
    btnLogout: "Logout",
    btnGoogleLogin: "Sign in with Google",
    
    // Landing Page
    heroTitle: "Bring Your Old Memories",
    heroTitleHighlight: "Back to Life",
    heroTitleEnd: "with AI power",
    heroSubtitle: "Upload your old, faded, or damaged family photos and watch artificial intelligence restore their original details and colors in seconds.",
    heroCTA: "Start Restoring - It's Free ✨",
    sliderTitle: "Drag the slider on the results page to see the difference dynamically!",
    sliderBefore: "Before Restoration",
    sliderAfter: "After AI Restoration",
    
    stepsTitle: "Simple Steps to Retrieve the Past",
    step1Title: "1. Upload Photo",
    step1Desc: "Drag your old photo in JPG, PNG, or TIFF format from your device.",
    step2Title: "2. Auto Restoration",
    step2Desc: "The AI enhances colors, removes scratches, and sharpens facial features with precision.",
    step3Title: "3. Download & Save",
    step3Desc: "Download your restored photo in high quality or save it directly to your digital album.",
    
    pricingTitle: "Plans Designed for Everyone",
    planFree: "Free Plan",
    planPro: "Pro Plan (Pro)",
    planFamily: "Family Plan",
    planCurrent: "Your Current Plan",
    planUpgrade: "Subscribe Now",
    planPopular: "Most Popular 🔥",
    planFreeFeatures: ["Restore 3 photos / month", "Standard processing quality", "Basic before/after comparison"],
    planProFeatures: ["Unlimited photo restoration", "Ultra-fast processing & Ultra HD quality", "Advanced scratch removal & auto-colorization"],
    planFamilyFeatures: ["All Pro features included", "Share account with up to 5 family members", "Shared cloud storage for albums"],
    
    testimonialsTitle: "Testimonials ✨",
    testimonial1: "Unbelievable! I uploaded my grandparents' wedding photo taken in 1950, and it came back clear and colorized like it was shot yesterday. We cried tears of joy.",
    testimonial1User: "Sarah M., Riyadh",
    testimonial2: "Incredible ease of use. The interactive slider shows the dramatic difference between the blurry original and the sharp, final output.",
    testimonial2User: "Abdullah K., Cairo",
    testimonial3: "Highly recommend the Pro plan. I restored our entire family archive and created beautiful memory books.",
    testimonial3User: "Maryam A., Dubai",
    
    // Upload Page
    uploadTitle: "Memories Restoration Portal",
    uploadSubtitle: "Upload your old photo to start instant AI processing",
    uploadDragDrop: "Drag your photo here or",
    uploadBrowse: "browse files",
    uploadLimits: "Supported formats: JPG, PNG, TIFF (Max size: 50MB)",
    uploadSuccess: "✓ Initial photo uploaded successfully",
    uploadRemove: "Delete and choose another photo",
    uploadStart: "Start Magical Restoration 🚀",
    uploadProcessing: "Processing digitally...",
    uploadProgressText: "🤖 AI is rebuilding features and colorizing the photo...",
    
    // Result Page
    resultSuccess: "🎉 Restoration Completed Successfully!",
    resultTitle: "See the Miracle of Digital Restoration",
    resultSubtitle: "Drag the slider in the center to view the incredible difference between past and present",
    resultBefore: "Original Old Photo",
    resultAfter: "Smart Processed Result",
    resultSaveTitle: "Download & Save Photo",
    resultDownloadJPG: "Download HQ JPG",
    resultDownloadPNG: "Original PNG Format",
    resultAddAlbum: "📁 Add to Digital Album",
    resultShareTitle: "Share Memories with Family",
    resultShareWhatsapp: "WhatsApp 🟢",
    resultShareInstagram: "Instagram 📸",
    resultShareTiktok: "TikTok 🎥",
    resultRestoreAnother: "🔄 Restore Another Photo",
    
    // Albums Page
    albumsTitle: "Family Memory Vault",
    albumsSubtitle: "Browse your restored photos categorized by your life chapters",
    albumsCreate: "➕ Create New Album",
    albumsPhotosCount: "restored photos",
    albumsOpen: "Open Gallery 👁️",
    albumsSlideshow: "🎞️ Download Slideshow",
    albumsSlideshowTitle: "Album Slideshow",
    albumsSlideshowClose: "Close Slideshow",
    albumsNewPrompt: "Enter name for new album:",
    
    // Dashboard Page
    dashWelcome: "Welcome to Your Generation Dashboard",
    dashSubtitle: "Monitor your cloud storage usage and active subscription tier",
    statUploaded: "Uploaded & Archived Photos",
    statRestored: "Restoration Executions",
    statStorage: "Cloud Storage Used",
    statStorageOf: "out of",
    dashPlanLabel: "Your Current Tier:",
    dashPlanFreeDesc: "You have 3 free photo restorations left this month. Upgrade to get instant and unlimited restorations.",
    dashPlanProDesc: "Your account is active and ready to restore unlimited photos in maximum resolution.",
    dashUpgradeBtn: "🚀 Upgrade Account to Pro Tier",
    
    // Footer
    footerRights: "© 2026 Memory of a Generation. All rights reserved. Documenting family history.",
    footerPrivacy: "Privacy Policy",
    footerTerms: "Terms of Use",
    footerSupport: "Tech Support",
  }
};

// Initial Mock Albums
const INITIAL_ALBUMS = [
  { id: 1, title: "أيام الطفولة", titleEn: "My Childhood", count: 2, tag: "My Childhood", cover: "https://images.unsplash.com/photo-1502082553048-f009c37129b9?auto=format&fit=crop&q=80&w=400" },
  { id: 2, title: "أعراس العائلة", titleEn: "Family Weddings", count: 1, tag: "Family Weddings", cover: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=400" },
  { id: 3, title: "ذكريات السفر القديمة", titleEn: "Travel Memories", count: 0, tag: "Travel Memories", cover: "https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&q=80&w=400" }
];

// Initial Restored Photos
const INITIAL_PHOTOS = [
  {
    id: "demo-1",
    albumId: 1,
    oldUrl: "https://images.unsplash.com/photo-1580130379624-3a069adbffc5?auto=format&fit=crop&q=80&w=800",
    restoredUrl: "https://images.unsplash.com/photo-1580130379624-3a069adbffc5?auto=format&fit=crop&q=80&w=800",
    name: "childhood_memory_1985.jpg",
    restoredAt: "2026-05-20"
  },
  {
    id: "demo-2",
    albumId: 1,
    oldUrl: "https://images.unsplash.com/photo-1502082553048-f009c37129b9?auto=format&fit=crop&q=80&w=800",
    restoredUrl: "https://images.unsplash.com/photo-1502082553048-f009c37129b9?auto=format&fit=crop&q=80&w=800",
    name: "old_park_play.jpg",
    restoredAt: "2026-05-20"
  },
  {
    id: "demo-3",
    albumId: 2,
    oldUrl: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=800",
    restoredUrl: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=800",
    name: "parents_wedding.jpg",
    restoredAt: "2026-05-19"
  }
];

export function AppProvider({ children }) {
  const [currentPage, setCurrentPage] = useState('landing');
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [lang, setLang] = useState('ar');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userPlan, setUserPlan] = useState('Free');
  const [user, setUser] = useState(null);
  
  // Photo restoration states
  const [selectedFile, setSelectedFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [restoredPhoto, setRestoredPhoto] = useState(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [progress, setProgress] = useState(0);

  // User photo database
  const [photos, setPhotos] = useState([]);
  const [albums, setAlbums] = useState([]);

  // Load from localStorage on mount (Client-side only)
  useEffect(() => {
    const savedLang = localStorage.getItem('mgen_lang') || 'ar';
    const savedTheme = localStorage.getItem('mgen_theme') === 'dark';
    const savedUser = localStorage.getItem('mgen_user');
    const savedPlan = localStorage.getItem('mgen_plan') || 'Free';
    const savedPhotos = localStorage.getItem('mgen_photos');
    const savedAlbums = localStorage.getItem('mgen_albums');

    setLang(savedLang);
    setIsDarkMode(savedTheme);
    setUserPlan(savedPlan);

    if (savedUser) {
      setUser(JSON.parse(savedUser));
      setIsLoggedIn(true);
    }

    if (savedPhotos) {
      setPhotos(JSON.parse(savedPhotos));
    } else {
      setPhotos(INITIAL_PHOTOS);
      localStorage.setItem('mgen_photos', JSON.stringify(INITIAL_PHOTOS));
    }

    if (savedAlbums) {
      setAlbums(JSON.parse(savedAlbums));
    } else {
      setAlbums(INITIAL_ALBUMS);
      localStorage.setItem('mgen_albums', JSON.stringify(INITIAL_ALBUMS));
    }
  }, []);

  // Update dynamic document class and language direction
  useEffect(() => {
    const root = window.document.documentElement;
    if (isDarkMode) {
      root.classList.add('dark');
      localStorage.setItem('mgen_theme', 'dark');
    } else {
      root.classList.remove('dark');
      localStorage.setItem('mgen_theme', 'light');
    }
  }, [isDarkMode]);

  useEffect(() => {
    const root = window.document.documentElement;
    root.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');
    root.setAttribute('lang', lang);
    localStorage.setItem('mgen_lang', lang);
  }, [lang]);

  // Google sign in simulation
  const handleGoogleSignIn = () => {
    const mockUser = {
      name: lang === 'ar' ? 'جميل العتيبي' : 'Jameel Al-Otaibi',
      email: 'jameel.otaibi@gmail.com',
      photo: 'J'
    };
    setUser(mockUser);
    setIsLoggedIn(true);
    localStorage.setItem('mgen_user', JSON.stringify(mockUser));
    setCurrentPage('dashboard');
  };

  const handleLogout = () => {
    setUser(null);
    setIsLoggedIn(false);
    localStorage.removeItem('mgen_user');
    setCurrentPage('landing');
  };

  const changePlan = (planName) => {
    setUserPlan(planName);
    localStorage.setItem('mgen_plan', planName);
  };

  const createAlbum = (titleAr, titleEn = "") => {
    const newAlbum = {
      id: Date.now(),
      title: titleAr,
      titleEn: titleEn || titleAr,
      count: 0,
      tag: "Custom",
      cover: "https://images.unsplash.com/photo-1502082553048-f009c37129b9?auto=format&fit=crop&q=80&w=400"
    };
    const updatedAlbums = [...albums, newAlbum];
    setAlbums(updatedAlbums);
    localStorage.setItem('mgen_albums', JSON.stringify(updatedAlbums));
    return newAlbum;
  };

  const addPhotoToAlbum = (photoItem, albumId) => {
    // Update photo's albumId
    const updatedPhotos = photos.map(p => {
      if (p.id === photoItem.id) {
        return { ...p, albumId: parseInt(albumId) };
      }
      return p;
    });
    setPhotos(updatedPhotos);
    localStorage.setItem('mgen_photos', JSON.stringify(updatedPhotos));

    // Update album count & cover
    const updatedAlbums = albums.map(a => {
      const albumPhotos = updatedPhotos.filter(p => p.albumId === a.id);
      return {
        ...a,
        count: albumPhotos.length,
        cover: albumPhotos.length > 0 ? albumPhotos[albumPhotos.length - 1].restoredUrl : a.cover
      };
    });
    setAlbums(updatedAlbums);
    localStorage.setItem('mgen_albums', JSON.stringify(updatedAlbums));
  };

  // Simulated restoration processor
  const startRestoration = async () => {
    if (!previewUrl) return;
    setIsProcessing(true);
    setProgress(0);

    // Dynamic progress bar updates
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        // Speed up at the beginning, slow down near the end for realism
        const increment = prev < 50 ? 12 : prev < 80 ? 6 : 3;
        return Math.min(prev + increment, 100);
      });
    }, 180);

    // Perform API call or simulated response
    try {
      // Create a temporary FormData or base64 format
      // In real life we'd upload file to API, let's call our internal endpoint
      const response = await fetch('/api/restore', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          image: previewUrl, // sending previewUrl (which is dataUrl or base64 inside components)
          fileName: selectedFile?.name || 'restored_photo.jpg'
        })
      });

      const data = await response.json();
      clearInterval(interval);
      setProgress(100);

      // Save output
      const newPhoto = {
        id: `photo-${Date.now()}`,
        albumId: null, // Unassigned originally
        oldUrl: previewUrl,
        restoredUrl: data.restoredImage || previewUrl,
        name: selectedFile?.name || 'restored_photo.jpg',
        restoredAt: new Date().toISOString().split('T')[0]
      };

      // Add to context photos list
      const updatedPhotos = [newPhoto, ...photos];
      setPhotos(updatedPhotos);
      localStorage.setItem('mgen_photos', JSON.stringify(updatedPhotos));

      setRestoredPhoto(newPhoto);

      setTimeout(() => {
        setIsProcessing(false);
        setCurrentPage('result');
      }, 500);

    } catch (err) {
      console.error("Restoration API Error:", err);
      clearInterval(interval);
      setIsProcessing(false);
      alert("حدث خطأ أثناء معالجة الصورة. يرجى المحاولة مجدداً.");
    }
  };

  // Helper dictionary values getter
  const t = (key) => {
    return translations[lang]?.[key] || translations['ar']?.[key] || key;
  };

  return (
    <AppContext.Provider
      value={{
        currentPage,
        setCurrentPage,
        isDarkMode,
        setIsDarkMode,
        lang,
        setLang,
        isLoggedIn,
        handleGoogleSignIn,
        handleLogout,
        userPlan,
        changePlan,
        user,
        selectedFile,
        setSelectedFile,
        previewUrl,
        setPreviewUrl,
        restoredPhoto,
        setRestoredPhoto,
        isProcessing,
        progress,
        startRestoration,
        photos,
        albums,
        createAlbum,
        addPhotoToAlbum,
        t
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  return useContext(AppContext);
}
