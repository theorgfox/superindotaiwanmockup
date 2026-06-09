import React from 'react';
import { SI_I18N, SI_PRODUCTS, SI_USER } from '../data/appData.js';
import { IOSDevice } from './IOSFrame.jsx';
import { AndroidDevice } from './AndroidFrame.jsx';
import { TweaksPanel } from './TweaksPanel.jsx';
import { SI_ICONS, TabBar, Toast } from './UIComponents.jsx';
import { ScrSplash, ScrIntro, ScrLanguage, ScrLogin, ScrOTP, ScrLocation, ScrPreferences, ScrPermissions } from './OnboardingScreens.jsx';
import { ScrHome, ScrSearch, ScrCategories, ScrCatList, ScrProduct, ScrCart, ScrCheckout, ScrSuccess } from './ShoppingScreens.jsx';
import { ScrOrders, ScrOrderDetail, ScrAccount, ScrEditProfile, ScrSettings, ScrAddresses, ScrWishlist, ScrPoints, ScrVouchers } from './AccountScreens.jsx';

/* ════════════════════════════════════════════════════
   Superindo Taiwan — Root App
   ════════════════════════════════════════════════════ */

const {
  useState,
  useEffect,
  useRef
} = React;

// Scenes that show the bottom tab bar
const TAB_SCENES = {
  home: true,
  products: true,
  orders: true,
  account: true
};
// Scenes that are full-bleed (no top status-bar spacer)
const BLEED_SCENES = {
  splash: true,
  product: true,
  success: true
};
// Scenes where status bar should be light (dark backgrounds at top)
const DARK_TOP_SCENES = {
  splash: true,
  account: true
};
// Scenes in the onboarding flow (no tab bar, light navigation)
const ONBOARDING_SCENES = {
  splash: true,
  intro: true,
  language: true,
  login: true,
  otp: true,
  location: true,
  preferences: true,
  permissions: true
};

// Tab → main scene mapping
const TAB_TO_SCENE = {
  home: 'home',
  products: 'categories',
  orders: 'orders',
  account: 'account'
};
const SCENE_TO_TAB = {
  home: 'home',
  categories: 'products',
  catlist: 'products',
  orders: 'orders',
  account: 'account'
};
const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "lang": "id",
  "theme": "light",
  "platform": "both"
} /*EDITMODE-END*/;

// ───────── Outer-page translations (host wrapper, separate from in-app i18n) ─────────
const OUTER_I18N = {
  id: {
    mockup_by: "Mockup oleh",
    nav_links: [{
      label: "Beranda",
      href: "https://theorgfox.site"
    }, {
      label: "Services",
      href: "https://theorgfox.site/services"
    }, {
      label: "Process",
      href: "https://theorgfox.site/process"
    }, {
      label: "About",
      href: "https://theorgfox.site/about"
    }, {
      label: "Kontak",
      href: "https://theorgfox.site/contact"
    }],
    eyebrow_tags: ["Web", "App", "Digital System"],
    title_line1: "Superindo Taiwan",
    title_line2: "Mockup Aplikasi Native",
    tagline: "Built Smart · Built Sharp · Built to Last",
    hero_desc: "Prototype interaktif live — onboarding, belanja, checkout, pesanan, akun, semua dalam satu file. Klik chip di atas untuk loncat antar screen; kedua frame iOS & Android selalu ter-sync.",
    now_showing: "Sedang ditampilkan:",
    quick_nav: "Navigasi Cepat",
    frame_ios: "iOS · iPhone",
    frame_android: "Android · Pixel",
    howto_eyebrow: "Cara Pakai",
    howto_title_a: "Jalankan ",
    howto_title_em: "prototype-nya",
    howto_desc: "Enam cara untuk menjelajah. Setiap screen jalan, setiap interaksi responsif. Blueprint hidup sebelum versi production dibangun.",
    cards: [{
      num: "01 / Navigasi",
      title: "Loncat ke Mana Saja",
      body: "Pakai chip bar mengambang di atas untuk loncat ke screen mana pun — Splash, Login, Cart, Account, Orders. Kedua frame tetap sinkron."
    }, {
      num: "02 / Interaksi",
      title: "Tap, Ketik, Scroll",
      body: "iPhone & Pixel di tengah adalah <strong>live prototype</strong>. Ketik di form, scroll list, tambah ke cart, swipe onboarding — semua merespon."
    }, {
      num: "03 / Tweaks",
      title: "Atur Saat Jalan",
      body: "Panel kanan-bawah untuk ganti <strong>bahasa</strong> (ID / 中文 / EN), aktifkan <strong>dark mode</strong>, atau fokus satu platform saja."
    }, {
      num: "04 / Alur",
      title: "Ikuti Perjalanan",
      body: "Splash → Onboarding → Login → Home → Belanja → Checkout → Tracking → Account. Cerita user lengkap, ujung ke ujung."
    }, {
      num: "05 / Reset",
      title: "Demo Helper",
      body: "Di dalam Tweaks panel: restart onboarding, jump ke Home, atau kosongkan cart — handy ketika demo live ke client."
    }, {
      num: "06 / Feedback",
      title: "Catat Masukan",
      body: "Lihat sesuatu yang perlu di-refine — copy, layout, warna, alur? Catat saja. Kita review dan iterasi bersama saat sesi berikutnya."
    }],
    cta_eyebrow: "Punya project dalam pikiran?",
    cta_title_a: "Dari mockup ke ",
    cta_title_em: "app fully functional",
    cta_body: "File ini adalah <strong>blueprint visual & interaktif</strong>. Backend asli, payment gateway, autentikasi, sistem points, push notification, dan admin dashboard belum diimplementasikan di sini — <strong>tapi bisa</strong>. Kami bangun semua dari nol — tanpa template, tanpa jalan pintas. Fungsionalitas bukan opsi — itu fondasi.",
    cta_primary: "Diskusi Project →",
    cta_secondary: "Kunjungi Studio",
    disclaimer_label: "Catatan.",
    disclaimer_body: "Mockup ini dibuat sebagai <strong>gambaran visual & alur</strong> aplikasi Superindo Taiwan. Semua data masih dummy dan fungsionalitas asli belum diimplementasikan — pengembangan production fully-functional dapat dilanjutkan setelah project disetujui.",
    footer_left: "© 2026 The Orange Fox · Independent Digital Architect",
    footer_center: "Built Smart · Built Sharp · Built to Last",
    footer_right: "Mockup v1.0 · Blueprint untuk Production"
  },
  zh: {
    mockup_by: "原型製作",
    nav_links: [{
      label: "首頁",
      href: "https://theorgfox.site"
    }, {
      label: "服務",
      href: "https://theorgfox.site/services"
    }, {
      label: "流程",
      href: "https://theorgfox.site/process"
    }, {
      label: "關於",
      href: "https://theorgfox.site/about"
    }, {
      label: "聯絡",
      href: "https://theorgfox.site/contact"
    }],
    eyebrow_tags: ["網站", "應用程式", "數位系統"],
    title_line1: "Superindo Taiwan",
    title_line2: "原生 App 互動原型",
    tagline: "Built Smart · Built Sharp · Built to Last",
    hero_desc: "即時互動原型 — 引導、購物、結帳、訂單、帳戶,全部集中一處。點擊頂部標籤跳轉至任一畫面;iOS 與 Android 雙框架始終同步。",
    now_showing: "目前顯示:",
    quick_nav: "快速導航",
    frame_ios: "iOS · iPhone",
    frame_android: "Android · Pixel",
    howto_eyebrow: "操作方式",
    howto_title_a: "啟動 ",
    howto_title_em: "原型體驗",
    howto_desc: "六種探索方式。每個畫面都能操作,每次互動皆即時回應。上線前的完整原型體驗。",
    cards: [{
      num: "01 / 導航",
      title: "跳到任何畫面",
      body: "使用頂部浮動標籤跳至任何畫面 — Splash、登入、購物車、帳戶、訂單。雙框架完美同步。"
    }, {
      num: "02 / 互動",
      title: "點按、輸入、滑動",
      body: "中央的 iPhone 與 Pixel 是 <strong>即時原型</strong>。可在表單輸入、滾動清單、加入購物車、滑動引導頁 — 全部即時回應。"
    }, {
      num: "03 / 調整",
      title: "即時調整面板",
      body: "右下角面板可切換 <strong>語言</strong> (ID / 中文 / EN)、開啟 <strong>深色模式</strong>,或聚焦單一平台。"
    }, {
      num: "04 / 流程",
      title: "跟著旅程走",
      body: "Splash → 引導 → 登入 → 首頁 → 購物 → 結帳 → 追蹤 → 帳戶。完整的使用者故事,端到端。"
    }, {
      num: "05 / 重設",
      title: "示範輔助",
      body: "Tweaks 面板內:重新開始引導、跳至首頁、清空購物車 — 客戶現場示範時很實用。"
    }, {
      num: "06 / 回饋",
      title: "記下意見",
      body: "看到需要修改的地方 — 文案、版面、配色、流程?寫下來。我們在下次會議一起 review 並迭代。"
    }],
    cta_eyebrow: "有專案想法嗎?",
    cta_title_a: "從原型到 ",
    cta_title_em: "完整功能 App",
    cta_body: "此檔案是 <strong>視覺與互動藍圖</strong>。真實後端、金流、身份驗證、點數系統、推播通知、後台儀表板尚未實作於此 — <strong>但都可以建置</strong>。我們從零打造一切 — 不用模板、不抄捷徑。功能不是選項 — 是根基。",
    cta_primary: "討論專案 →",
    cta_secondary: "造訪工作室",
    disclaimer_label: "備註。",
    disclaimer_body: "本原型作為 Superindo Taiwan 應用程式的 <strong>視覺與流程藍圖</strong>。所有資料皆為假資料,實際功能尚未實作 — 完整功能版本的開發可於專案核准後繼續進行。",
    footer_left: "© 2026 The Orange Fox · 獨立數位架構師",
    footer_center: "Built Smart · Built Sharp · Built to Last",
    footer_right: "Mockup v1.0 · Production Blueprint"
  },
  en: {
    mockup_by: "Mockup by",
    nav_links: [{
      label: "Home",
      href: "https://theorgfox.site"
    }, {
      label: "Services",
      href: "https://theorgfox.site/services"
    }, {
      label: "Process",
      href: "https://theorgfox.site/process"
    }, {
      label: "About",
      href: "https://theorgfox.site/about"
    }, {
      label: "Contact",
      href: "https://theorgfox.site/contact"
    }],
    eyebrow_tags: ["Web", "App", "Digital System"],
    title_line1: "Superindo Taiwan",
    title_line2: "Native App Prototype",
    tagline: "Built Smart · Built Sharp · Built to Last",
    hero_desc: "Live interactive prototype — onboarding, shopping, checkout, orders, account, all in one. Tap the chips above to jump between screens; both iOS & Android frames stay in sync.",
    now_showing: "Now showing:",
    quick_nav: "Quick Navigation",
    frame_ios: "iOS · iPhone",
    frame_android: "Android · Pixel",
    howto_eyebrow: "How To Use",
    howto_title_a: "Drive the ",
    howto_title_em: "prototype",
    howto_desc: "Six entry points. Every screen works, every tap responds. A complete blueprint of how production will feel.",
    cards: [{
      num: "01 / Navigate",
      title: "Jump Anywhere",
      body: "Use the floating chip bar at the top to leap to any screen — Splash, Login, Cart, Account, Orders. Both frames stay perfectly synced."
    }, {
      num: "02 / Interact",
      title: "Tap, Type, Scroll",
      body: "The iPhone & Pixel are <strong>live prototypes</strong>. Type into forms, scroll lists, add to cart, swipe through onboarding — everything responds."
    }, {
      num: "03 / Tweak",
      title: "Adjust on the Fly",
      body: "Bottom-right panel lets you switch <strong>language</strong> (ID / 中文 / EN), toggle <strong>dark mode</strong>, or focus a single platform frame."
    }, {
      num: "04 / Flow",
      title: "Follow the Journey",
      body: "Splash → Onboarding → Login → Home → Shopping → Checkout → Tracking → Account. The complete user story, end-to-end."
    }, {
      num: "05 / Reset",
      title: "Demo Helpers",
      body: "Inside the Tweaks panel: restart onboarding, jump to Home, or empty the cart — handy when running the prototype in a live demo."
    }, {
      num: "06 / Feedback",
      title: "Capture Notes",
      body: "Spot something to refine — copy, layout, color, flow? Jot it down. We'll review and iterate together during the next session."
    }],
    cta_eyebrow: "Have a project in mind?",
    cta_title_a: "From mockup to ",
    cta_title_em: "fully functional app",
    cta_body: "This file is a <strong>visual & interactive blueprint</strong>. The real backend, payment gateway, authentication, points engine, push notifications, and admin dashboard are not implemented here — <strong>but they can be</strong>. We build everything from scratch — no templates, no shortcuts. Functionality is not optional — it's the foundation.",
    cta_primary: "Start a Conversation →",
    cta_secondary: "Visit Studio",
    disclaimer_label: "Note.",
    disclaimer_body: "This mockup is a <strong>visual & flow blueprint</strong> for the Superindo Taiwan app. All data is dummy and the real functionality is not implemented — production fully-functional development can continue once the project is approved.",
    footer_left: "© 2026 The Orange Fox · Independent Digital Architect",
    footer_center: "Built Smart · Built Sharp · Built to Last",
    footer_right: "Mockup v1.0 · Production Blueprint"
  }
};

// ───────── QuickNavSlider — ultra-premium horizontal slider ─────────
function QuickNavSlider({
  groups,
  activeScene,
  onGo,
  labelEyebrow
}) {
  // Find which group contains the active scene
  const groupOf = sceneId => {
    for (let i = 0; i < groups.length; i++) {
      if (groups[i].scenes.some(s => s.id === sceneId)) return i;
    }
    return 0;
  };
  const [index, setIndex] = React.useState(groupOf(activeScene));

  // Auto-snap to the group containing the current scene when scene changes
  React.useEffect(() => {
    setIndex(groupOf(activeScene));
  }, [activeScene]);
  const prev = () => setIndex(i => (i - 1 + groups.length) % groups.length);
  const next = () => setIndex(i => (i + 1) % groups.length);
  return /*#__PURE__*/React.createElement("div", {
    className: "qns hero-enter"
  }, /*#__PURE__*/React.createElement("div", {
    className: "qns-header"
  }, /*#__PURE__*/React.createElement("span", {
    className: "qns-eyebrow"
  }, labelEyebrow), /*#__PURE__*/React.createElement("span", {
    className: "qns-count"
  }, /*#__PURE__*/React.createElement("span", {
    className: "qns-current"
  }, String(index + 1).padStart(2, '0')), /*#__PURE__*/React.createElement("span", {
    className: "qns-divider"
  }, "/"), /*#__PURE__*/React.createElement("span", {
    className: "qns-total"
  }, String(groups.length).padStart(2, '0')))), /*#__PURE__*/React.createElement("div", {
    className: "qns-stage"
  }, /*#__PURE__*/React.createElement("button", {
    className: "qns-arrow qns-prev",
    onClick: prev,
    "aria-label": "Previous"
  }, /*#__PURE__*/React.createElement("svg", {
    width: "18",
    height: "18",
    viewBox: "0 0 24 24",
    fill: "none"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M15 18l-6-6 6-6",
    stroke: "currentColor",
    strokeWidth: "2.2",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }))), /*#__PURE__*/React.createElement("div", {
    className: "qns-viewport"
  }, /*#__PURE__*/React.createElement("div", {
    className: "qns-track",
    style: {
      transform: `translateX(-${index * 100}%)`
    }
  }, groups.map((g, gi) => /*#__PURE__*/React.createElement("div", {
    className: 'qns-slide' + (gi === index ? ' is-active' : ''),
    key: g.label
  }, /*#__PURE__*/React.createElement("div", {
    className: "qns-slide-head"
  }, /*#__PURE__*/React.createElement("span", {
    className: "qns-num"
  }, String(gi + 1).padStart(2, '0')), /*#__PURE__*/React.createElement("span", {
    className: "qns-slash"
  }, "/"), /*#__PURE__*/React.createElement("span", {
    className: "qns-name"
  }, g.label), /*#__PURE__*/React.createElement("span", {
    className: "qns-rule"
  }), /*#__PURE__*/React.createElement("span", {
    className: "qns-screens"
  }, g.scenes.length, " screens")), /*#__PURE__*/React.createElement("div", {
    className: "qns-chips"
  }, g.scenes.map((s, idx) => /*#__PURE__*/React.createElement("button", {
    key: s.id,
    className: 'qns-chip ' + (activeScene === s.id ? 'active' : ''),
    onClick: () => onGo(s.id),
    style: {
      animationDelay: gi === index ? 60 + idx * 32 + 'ms' : undefined
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "qns-chip-idx"
  }, String(idx + 1).padStart(2, '0')), /*#__PURE__*/React.createElement("span", {
    className: "qns-chip-label"
  }, s.l)))))))), /*#__PURE__*/React.createElement("button", {
    className: "qns-arrow qns-next",
    onClick: next,
    "aria-label": "Next"
  }, /*#__PURE__*/React.createElement("svg", {
    width: "18",
    height: "18",
    viewBox: "0 0 24 24",
    fill: "none"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M9 6l6 6-6 6",
    stroke: "currentColor",
    strokeWidth: "2.2",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  })))), /*#__PURE__*/React.createElement("div", {
    className: "qns-dots"
  }, groups.map((g, gi) => /*#__PURE__*/React.createElement("button", {
    key: g.label,
    className: 'qns-dot' + (gi === index ? ' active' : ''),
    onClick: () => setIndex(gi),
    "aria-label": g.label
  }, /*#__PURE__*/React.createElement("span", {
    className: "qns-dot-fill"
  })))));
}
function App() {
  const [tw, setTweak] = useTweaks(TWEAK_DEFAULTS);
  const [scene, setScene] = useState('splash');
  const [params, setParams] = useState({});
  const [history, setHistory] = useState([]);
  const [cart, setCart] = useState([]);
  const [orders, setOrders] = useState(SI_ORDERS);
  const [user] = useState(SI_USER);
  const [location, setLocation] = useState(null);

  /* ── responsive frame sizing ── */
  const [frameSize, setFrameSize] = useState(() => {
    const w = window.innerWidth;
    if (w >= 1600) return { w: 380, h: 760 };
    if (w >= 1200) return { w: 360, h: 720 };
    if (w >= 880)  return { w: 320, h: 640 };
    if (w >= 640)  return { w: 280, h: 560 };
    if (w >= 420)  return { w: 260, h: 520 };
    return { w: Math.min(w - 40, 240), h: Math.min((w - 40) * 2, 480) };
  });
  useEffect(() => {
    const onResize = () => {
      const w = window.innerWidth;
      if (w >= 1600) setFrameSize({ w: 380, h: 760 });
      else if (w >= 1200) setFrameSize({ w: 360, h: 720 });
      else if (w >= 880) setFrameSize({ w: 320, h: 640 });
      else if (w >= 640) setFrameSize({ w: 280, h: 560 });
      else if (w >= 420) setFrameSize({ w: 260, h: 520 });
      else setFrameSize({ w: Math.min(w - 40, 240), h: Math.min((w - 40) * 2, 480) });
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);
  const lang = tw.lang;
  const theme = tw.theme;
  const platform = tw.platform;
  const t = SI_I18N[lang];
  const ol = OUTER_I18N[lang] || OUTER_I18N.id;
  const go = (name, p = {}) => {
    setHistory(h => [...h, {
      scene,
      params
    }]);
    setParams(p);
    setScene(name);
  };
  const back = () => {
    setHistory(h => {
      if (h.length === 0) return h;
      const last = h[h.length - 1];
      setScene(last.scene);
      setParams(last.params);
      return h.slice(0, -1);
    });
  };
  const nav = {
    go,
    back,
    jump: name => {
      setScene(name);
      setParams({});
      setHistory([]);
    }
  };
  const addToCart = (p, qty = 1) => {
    setCart(c => {
      const ex = c.find(i => i.id === p.id);
      if (ex) return c.map(i => i.id === p.id ? {
        ...i,
        qty: i.qty + qty
      } : i);
      return [...c, {
        ...p,
        qty
      }];
    });
  };
  const completeOrder = ({
    code,
    total,
    ship,
    pay,
    addr
  }) => {
    setOrders(o => [{
      id: code,
      date: 'Hari ini',
      status: 'paid',
      items: cart.map(i => ({
        name: i.name,
        emoji: i.emoji,
        qty: i.qty,
        price: i.price
      })),
      total: cart.reduce((s, i) => s + i.price * i.qty, 0),
      shipping: ship.free ? 0 : ship.price,
      paid: pay.name
    }, ...o]);
    setCart([]);
  };
  const logout = () => {
    setHistory([]);
    setScene('login');
    setParams({});
  };
  const onTabNav = tabId => {
    setHistory([]);
    setScene(TAB_TO_SCENE[tabId]);
    setParams({});
  };

  // Apply theme class on body
  useEffect(() => {
    document.body.classList.toggle('si-theme-dark', theme === 'dark');
    return () => document.body.classList.remove('si-theme-dark');
  }, [theme]);

  // ───── Render current screen ─────
  const renderScreen = () => {
    const shared = {
      nav,
      t,
      lang,
      theme,
      user,
      cart,
      addToCart,
      setCart,
      orders,
      params,
      setLang: v => setTweak('lang', v),
      setTheme: v => setTweak('theme', v),
      setLocation,
      completeOrder,
      logout
    };
    switch (scene) {
      case 'splash':
        return /*#__PURE__*/React.createElement(ScrSplash, shared);
      case 'intro':
        return /*#__PURE__*/React.createElement(ScrIntro, shared);
      case 'language':
        return /*#__PURE__*/React.createElement(ScrLanguage, shared);
      case 'login':
        return /*#__PURE__*/React.createElement(ScrLogin, shared);
      case 'otp':
        return /*#__PURE__*/React.createElement(ScrOTP, shared);
      case 'location':
        return /*#__PURE__*/React.createElement(ScrLocation, shared);
      case 'preferences':
        return /*#__PURE__*/React.createElement(ScrPreferences, shared);
      case 'permissions':
        return /*#__PURE__*/React.createElement(ScrPermissions, shared);
      case 'home':
        return /*#__PURE__*/React.createElement(ScrHome, shared);
      case 'search':
        return /*#__PURE__*/React.createElement(ScrSearch, shared);
      case 'categories':
        return /*#__PURE__*/React.createElement(ScrCategories, shared);
      case 'catlist':
        return /*#__PURE__*/React.createElement(ScrCatList, shared);
      case 'product':
        return /*#__PURE__*/React.createElement(ScrProduct, shared);
      case 'cart':
        return /*#__PURE__*/React.createElement(ScrCart, shared);
      case 'checkout':
        return /*#__PURE__*/React.createElement(ScrCheckout, shared);
      case 'success':
        return /*#__PURE__*/React.createElement(ScrSuccess, shared);
      case 'orders':
        return /*#__PURE__*/React.createElement(ScrOrders, shared);
      case 'order-detail':
        return /*#__PURE__*/React.createElement(ScrOrderDetail, shared);
      case 'account':
        return /*#__PURE__*/React.createElement(ScrAccount, shared);
      case 'edit-profile':
        return /*#__PURE__*/React.createElement(ScrEditProfile, shared);
      case 'settings':
        return /*#__PURE__*/React.createElement(ScrSettings, shared);
      case 'addresses':
        return /*#__PURE__*/React.createElement(ScrAddresses, shared);
      case 'wishlist':
        return /*#__PURE__*/React.createElement(ScrWishlist, shared);
      case 'points':
        return /*#__PURE__*/React.createElement(ScrPoints, shared);
      case 'vouchers':
        return /*#__PURE__*/React.createElement(ScrVouchers, shared);
      default:
        return /*#__PURE__*/React.createElement(ScrHome, shared);
    }
  };
  const showTabBar = !!TAB_SCENES[SCENE_TO_TAB[scene]];
  const activeTab = SCENE_TO_TAB[scene] || null;
  const fullBleed = !!BLEED_SCENES[scene];
  const darkTop = !!DARK_TOP_SCENES[scene] || theme === 'dark';

  // ───── Frame contents (shared between iOS & Android) ─────
  const FrameContent = ({
    platformKind
  }) => {
    // For iOS we need top safe-area spacer (44px) unless full-bleed
    const topPad = platformKind === 'ios' && !fullBleed ? 48 : 0;
    return /*#__PURE__*/React.createElement("div", {
      style: {
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        background: 'var(--si-bg)',
        position: 'relative'
      },
      key: scene + '-' + platformKind
    }, topPad > 0 && /*#__PURE__*/React.createElement("div", {
      style: {
        height: topPad,
        flexShrink: 0,
        background: 'var(--si-bg)'
      }
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        flex: 1,
        minHeight: 0,
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column'
      }
    }, renderScreen()), showTabBar && /*#__PURE__*/React.createElement(TabBar, {
      active: activeTab,
      onNavigate: onTabNav,
      cartCount: cart.length,
      t: t
    }));
  };

  // Flow shortcuts for the top floating nav
  const FLOW_GROUPS = [{
    label: 'Onboarding',
    scenes: [{
      id: 'splash',
      l: 'Splash'
    }, {
      id: 'intro',
      l: 'Intro'
    }, {
      id: 'language',
      l: 'Language'
    }, {
      id: 'login',
      l: 'Login'
    }, {
      id: 'otp',
      l: 'OTP'
    }, {
      id: 'location',
      l: 'Location'
    }, {
      id: 'preferences',
      l: 'Categories'
    }, {
      id: 'permissions',
      l: 'Permissions'
    }]
  }, {
    label: 'Main',
    scenes: [{
      id: 'home',
      l: 'Home'
    }, {
      id: 'search',
      l: 'Search'
    }, {
      id: 'categories',
      l: 'All Cats'
    }, {
      id: 'catlist',
      l: 'Category'
    }, {
      id: 'product',
      l: 'Product'
    }]
  }, {
    label: 'Buy',
    scenes: [{
      id: 'cart',
      l: 'Cart'
    }, {
      id: 'checkout',
      l: 'Checkout'
    }, {
      id: 'success',
      l: 'Success'
    }]
  }, {
    label: 'Orders',
    scenes: [{
      id: 'orders',
      l: 'Orders'
    }, {
      id: 'order-detail',
      l: 'Tracking'
    }]
  }, {
    label: 'Account',
    scenes: [{
      id: 'account',
      l: 'Account'
    }, {
      id: 'edit-profile',
      l: 'Edit'
    }, {
      id: 'settings',
      l: 'Settings'
    }, {
      id: 'addresses',
      l: 'Addresses'
    }, {
      id: 'wishlist',
      l: 'Wishlist'
    }, {
      id: 'points',
      l: 'Points'
    }, {
      id: 'vouchers',
      l: 'Vouchers'
    }]
  }];
  const sceneTitle = (() => {
    const found = FLOW_GROUPS.flatMap(g => g.scenes).find(s => s.id === scene);
    return found ? found.l : scene;
  })();
  const goJump = s => {
    // For product, supply default; for catlist, default
    if (s === 'product') nav.jump('product');else if (s === 'order-detail') nav.jump('order-detail');else nav.jump(s);
    if (s === 'product') setParams({
      product: SI_PRODUCTS[0]
    });
    if (s === 'order-detail') setParams({
      order: SI_ORDERS[0]
    });
    if (s === 'cart' && cart.length === 0) {
      // populate cart for demo
      setCart([{
        ...SI_PRODUCTS[0],
        qty: 2
      }, {
        ...SI_PRODUCTS[1],
        qty: 1
      }, {
        ...SI_PRODUCTS[5],
        qty: 1
      }]);
    }
  };

  // Reveal animations: hero entrance on load + scroll-triggered for below-fold sections
  React.useEffect(() => {
    // Hero entrance on initial load
    const t = setTimeout(() => {
      document.querySelectorAll('.hero-enter').forEach(el => el.classList.add('in'));
    }, 40);

    // Scroll-triggered reveals
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add('in');
          io.unobserve(e.target);
        }
      });
    }, {
      threshold: 0.12,
      rootMargin: '0px 0px -60px 0px'
    });
    document.querySelectorAll('.reveal, .reveal-stagger').forEach(el => io.observe(el));
    return () => {
      clearTimeout(t);
      io.disconnect();
    };
  }, []);
  return /*#__PURE__*/React.createElement("div", {
    className: "stage-root"
  }, /*#__PURE__*/React.createElement("nav", {
    className: "page-navbar"
  }, /*#__PURE__*/React.createElement("a", {
    className: "studio-badge",
    href: "https://theorgfox.site",
    target: "_blank",
    rel: "noopener noreferrer"
  }, /*#__PURE__*/React.createElement("div", {
    className: "logo"
  }, /*#__PURE__*/React.createElement("img", {
    src: window.OF_LOGO_URL,
    alt: "The Orange Fox"
  })), /*#__PURE__*/React.createElement("div", {
    className: "txt"
  }, /*#__PURE__*/React.createElement("div", {
    className: "made"
  }, ol.mockup_by), /*#__PURE__*/React.createElement("div", {
    className: "name"
  }, "The Orange Fox"))), /*#__PURE__*/React.createElement("div", {
    className: "nav-eyebrow"
  }, ol.eyebrow_tags.map((tag, i) => /*#__PURE__*/React.createElement(React.Fragment, {
    key: i
  }, i > 0 && /*#__PURE__*/React.createElement("span", {
    className: "sep"
  }), /*#__PURE__*/React.createElement("span", null, tag)))), /*#__PURE__*/React.createElement("div", {
    className: "page-lang-switch"
  }, [{
    c: 'id',
    flag: '🇮🇩',
    l: 'ID'
  }, {
    c: 'zh',
    flag: '🇹🇼',
    l: '中'
  }, {
    c: 'en',
    flag: '🇬🇧',
    l: 'EN'
  }].map(o => /*#__PURE__*/React.createElement("button", {
    key: o.c,
    className: lang === o.c ? 'active' : '',
    onClick: () => setTweak('lang', o.c)
  }, /*#__PURE__*/React.createElement("span", {
    className: "flag"
  }, o.flag), /*#__PURE__*/React.createElement("span", {
    className: "label"
  }, o.l))))), /*#__PURE__*/React.createElement("div", {
    className: "stage-header hero-enter"
  }, /*#__PURE__*/React.createElement("div", {
    className: "hero-product-logo"
  }, /*#__PURE__*/React.createElement("img", {
    src: window.SI_LOGO_URL,
    alt: "Super Indo"
  })), /*#__PURE__*/React.createElement("h1", null, ol.title_line1, /*#__PURE__*/React.createElement("br", null), /*#__PURE__*/React.createElement("span", null, ol.title_line2)), /*#__PURE__*/React.createElement("p", null, ol.hero_desc), /*#__PURE__*/React.createElement("div", {
    className: "stage-screen-badge"
  }, /*#__PURE__*/React.createElement("span", {
    className: "dot"
  }), ol.now_showing, " ", sceneTitle)), /*#__PURE__*/React.createElement(QuickNavSlider, {
    groups: FLOW_GROUPS,
    activeScene: scene,
    onGo: goJump,
    labelEyebrow: ol.quick_nav
  }), /*#__PURE__*/React.createElement("div", {
    className: "frames-row hero-enter"
  }, (platform === 'both' || platform === 'ios') && /*#__PURE__*/React.createElement("div", {
    className: "frame-col"
  }, /*#__PURE__*/React.createElement("div", {
    className: "frame-label"
  }, ol.frame_ios), /*#__PURE__*/React.createElement(IOSDevice, {
    width: frameSize.w,
    height: frameSize.h,
    dark: darkTop
  }, /*#__PURE__*/React.createElement(FrameContent, {
    platformKind: "ios"
  }))), (platform === 'both' || platform === 'android') && /*#__PURE__*/React.createElement("div", {
    className: "frame-col"
  }, /*#__PURE__*/React.createElement("div", {
    className: "frame-label"
  }, ol.frame_android), /*#__PURE__*/React.createElement(AndroidDevice, {
    width: frameSize.w,
    height: frameSize.h,
    dark: theme === 'dark'
  }, /*#__PURE__*/React.createElement(FrameContent, {
    platformKind: "android"
  })))), /*#__PURE__*/React.createElement("div", {
    className: "section-light"
  }, /*#__PURE__*/React.createElement("div", {
    className: "section-light-inner"
  }, /*#__PURE__*/React.createElement("div", {
    className: "info-section-title reveal"
  }, /*#__PURE__*/React.createElement("div", {
    className: "eyebrow"
  }, ol.howto_eyebrow), /*#__PURE__*/React.createElement("h2", null, ol.howto_title_a, /*#__PURE__*/React.createElement("em", null, ol.howto_title_em)), /*#__PURE__*/React.createElement("p", null, ol.howto_desc)), /*#__PURE__*/React.createElement("div", {
    className: "info-section reveal-stagger"
  }, ol.cards.map((c, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    className: "info-card"
  }, /*#__PURE__*/React.createElement("div", {
    className: "step-num"
  }, c.num), /*#__PURE__*/React.createElement("h4", null, c.title), /*#__PURE__*/React.createElement("p", {
    dangerouslySetInnerHTML: {
      __html: c.body
    }
  })))), /*#__PURE__*/React.createElement("div", {
    className: "studio-banner reveal"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "eyebrow"
  }, ol.cta_eyebrow), /*#__PURE__*/React.createElement("h3", null, ol.cta_title_a, /*#__PURE__*/React.createElement("em", null, ol.cta_title_em)), /*#__PURE__*/React.createElement("p", {
    dangerouslySetInnerHTML: {
      __html: ol.cta_body
    }
  })), /*#__PURE__*/React.createElement("div", {
    className: "cta-group"
  }, /*#__PURE__*/React.createElement("a", {
    className: "studio-cta",
    href: "mailto:theorgfox@gmail.com?subject=Project%20Inquiry%20%E2%80%94%20Superindo%20Taiwan%20App&body=Hi%20The%20Orange%20Fox%2C%0A%0ASaya%20tertarik%20mendiskusikan%20pengembangan%20app%20Superindo%20Taiwan%20lebih%20lanjut.%0A%0ABerikut%20detail%20yang%20ingin%20saya%20bahas%3A%0A-%20%0A-%20%0A-%20%0A%0ATerima%20kasih."
  }, ol.cta_primary), /*#__PURE__*/React.createElement("a", {
    className: "studio-cta-ghost",
    href: "https://theorgfox.site",
    target: "_blank",
    rel: "noopener noreferrer"
  }, ol.cta_secondary))))), /*#__PURE__*/React.createElement("div", {
    className: "disclaimer-bar reveal"
  }, /*#__PURE__*/React.createElement("div", {
    className: "ic"
  }, "!"), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("strong", null, ol.disclaimer_label), ' ', /*#__PURE__*/React.createElement("span", {
    dangerouslySetInnerHTML: {
      __html: ol.disclaimer_body
    }
  }))), /*#__PURE__*/React.createElement("div", {
    className: "page-footer reveal"
  }, /*#__PURE__*/React.createElement("div", {
    className: "col-left"
  }, ol.footer_left), /*#__PURE__*/React.createElement("div", {
    className: "col-center"
  }, ol.footer_center), /*#__PURE__*/React.createElement("div", {
    className: "col-right"
  }, /*#__PURE__*/React.createElement("span", {
    className: "dot"
  }), ol.footer_right)), /*#__PURE__*/React.createElement(TweaksPanel, {
    title: "Tweaks"
  }, /*#__PURE__*/React.createElement(TweakSection, {
    label: "Language"
  }), /*#__PURE__*/React.createElement(TweakRadio, {
    label: "Language",
    value: lang,
    options: [{
      label: 'ID',
      value: 'id'
    }, {
      label: '中文',
      value: 'zh'
    }, {
      label: 'EN',
      value: 'en'
    }],
    onChange: v => setTweak('lang', v)
  }), /*#__PURE__*/React.createElement(TweakSection, {
    label: "Theme"
  }), /*#__PURE__*/React.createElement(TweakToggle, {
    label: "Dark mode",
    value: theme === 'dark',
    onChange: v => setTweak('theme', v ? 'dark' : 'light')
  }), /*#__PURE__*/React.createElement(TweakSection, {
    label: "Platform"
  }), /*#__PURE__*/React.createElement(TweakRadio, {
    label: "Show frames",
    value: platform,
    options: [{
      label: 'Both',
      value: 'both'
    }, {
      label: 'iOS',
      value: 'ios'
    }, {
      label: 'Android',
      value: 'android'
    }],
    onChange: v => setTweak('platform', v)
  }), /*#__PURE__*/React.createElement(TweakSection, {
    label: "Demo Actions"
  }), /*#__PURE__*/React.createElement(TweakButton, {
    label: "Reset to Home",
    onClick: () => {
      goJump('home');
    }
  }), /*#__PURE__*/React.createElement(TweakButton, {
    label: "Restart Onboarding",
    onClick: () => {
      goJump('splash');
    }
  }), /*#__PURE__*/React.createElement(TweakButton, {
    label: "Empty Cart",
    onClick: () => {
      setCart([]);
    }
  })));
}


export { QuickNavSlider, App };
export default App;
