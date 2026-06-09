import React from 'react';
import { SI_I18N, SI_CATEGORIES, SI_PRODUCTS, SI_QUICK_ACTIONS, SI_VIDEOS, SI_NEWS, SI_SHIPPING, SI_PAYMENTS, SI_ADDRESSES, SI_CITIES } from '../data/appData.js';
import { SI_ICONS, PhStripe, TabBar, AppBar, BottomBar, Dots, ProductCard, Toast } from './UIComponents.jsx';

/* ════════════════════════════════════════════════════
   Main app screens: home, search, categories,
   product detail, cart, checkout, success
   ════════════════════════════════════════════════════ */

// ─── HOME ──────────────────────────────────────────
function ScrHome({
  nav,
  t,
  lang,
  user,
  cart,
  addToCart
}) {
  return /*#__PURE__*/React.createElement("div", {
    className: "scr scr-transition",
    style: {
      background: 'var(--si-bg)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'sticky',
      top: 0,
      zIndex: 5,
      background: 'var(--si-bg)',
      padding: '10px 14px 6px',
      display: 'flex',
      alignItems: 'center',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "home-search tap",
    style: {
      flex: 1
    },
    onClick: () => nav.go('search')
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 16,
      height: 16,
      display: 'flex',
      color: 'var(--si-mute)'
    }
  }, SI_ICONS.search), /*#__PURE__*/React.createElement("span", {
    style: {
      flex: 1
    }
  }, t.home_search_placeholder)), /*#__PURE__*/React.createElement("button", {
    className: "ic-btn tap",
    style: {
      width: 40,
      height: 40,
      borderRadius: '50%',
      background: 'var(--si-card)',
      border: '1px solid var(--si-line)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: 'var(--si-text)',
      position: 'relative'
    },
    onClick: () => nav.go('cart')
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 20,
      height: 20,
      display: 'flex'
    }
  }, SI_ICONS.cart), cart.length > 0 && /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      top: -4,
      right: -4,
      background: 'var(--si-red)',
      color: '#fff',
      fontSize: 9,
      fontWeight: 700,
      minWidth: 16,
      height: 16,
      borderRadius: 8,
      padding: '0 3px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      border: '2px solid var(--si-bg)'
    }
  }, cart.length)), /*#__PURE__*/React.createElement("button", {
    className: "ic-btn tap",
    style: {
      width: 40,
      height: 40,
      borderRadius: '50%',
      background: 'var(--si-card)',
      border: '1px solid var(--si-line)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: 'var(--si-text)'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 20,
      height: 20,
      display: 'flex'
    }
  }, SI_ICONS.bell))), /*#__PURE__*/React.createElement("div", {
    className: "scr-body",
    style: {
      paddingBottom: 16
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "home-hero tap",
    onClick: () => nav.go('search')
  }, /*#__PURE__*/React.createElement("div", {
    className: "hh-content"
  }, /*#__PURE__*/React.createElement("div", {
    className: "hh-eyebrow"
  }, t.home_hero_eyebrow), /*#__PURE__*/React.createElement("div", {
    className: "hh-title",
    style: {
      whiteSpace: 'pre-line'
    }
  }, t.home_hero_title), /*#__PURE__*/React.createElement("div", {
    className: "hh-sub"
  }, t.home_hero_sub), /*#__PURE__*/React.createElement("div", {
    className: "hh-cta"
  }, t.home_hero_cta)), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 72,
      position: 'relative',
      zIndex: 1,
      filter: 'drop-shadow(0 8px 16px rgba(0,0,0,0.25))'
    }
  }, "\uD83C\uDF5C")), /*#__PURE__*/React.createElement("div", {
    className: "qa-row",
    style: {
      marginTop: 6
    }
  }, SI_QUICK_ACTIONS.map(qa => /*#__PURE__*/React.createElement("div", {
    key: qa.id,
    className: "qa-item tap"
  }, /*#__PURE__*/React.createElement("div", {
    className: "qa-icon",
    style: {
      fontSize: 22
    }
  }, qa.icon), /*#__PURE__*/React.createElement("div", {
    className: "qa-name"
  }, qa.name[lang])))), /*#__PURE__*/React.createElement("div", {
    className: "pv-bar"
  }, /*#__PURE__*/React.createElement("div", {
    className: "pv-card points tap",
    onClick: () => nav.go('points')
  }, /*#__PURE__*/React.createElement("div", {
    className: "pv-ic"
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 20,
      height: 20,
      display: 'flex'
    }
  }, SI_ICONS.coin)), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "pv-num"
  }, user.points), /*#__PURE__*/React.createElement("div", {
    className: "pv-lbl"
  }, t.points_label))), /*#__PURE__*/React.createElement("div", {
    className: "pv-card voucher tap",
    onClick: () => nav.go('vouchers')
  }, /*#__PURE__*/React.createElement("div", {
    className: "pv-ic"
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 20,
      height: 20,
      display: 'flex'
    }
  }, SI_ICONS.voucher)), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "pv-num"
  }, user.vouchers), /*#__PURE__*/React.createElement("div", {
    className: "pv-lbl"
  }, t.voucher_label)))), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '6px 14px 4px',
      display: 'flex',
      alignItems: 'baseline',
      justifyContent: 'space-between'
    }
  }, /*#__PURE__*/React.createElement("h3", {
    className: "sec-title",
    style: {
      margin: 0
    }
  }, t.cat_for_you, " ", /*#__PURE__*/React.createElement("em", null, t.cat_for_you_em)), /*#__PURE__*/React.createElement("span", {
    className: "more tap",
    onClick: () => nav.go('categories')
  }, t.see_all, " \u2192")), /*#__PURE__*/React.createElement("div", {
    className: "cat-grid-h",
    style: {
      marginTop: 6
    }
  }, SI_CATEGORIES.slice(0, 10).map(c => /*#__PURE__*/React.createElement("div", {
    key: c.id,
    className: "cat-tile tap",
    onClick: () => nav.go('catlist', {
      cat: c.id
    })
  }, /*#__PURE__*/React.createElement("div", {
    className: "ct-ic"
  }, c.icon), /*#__PURE__*/React.createElement("div", {
    className: "ct-name"
  }, c.name[lang])))), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '20px 14px 8px',
      display: 'flex',
      alignItems: 'baseline',
      justifyContent: 'space-between'
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h3", {
    className: "sec-title",
    style: {
      margin: 0
    }
  }, t.superindo_videos, " ", /*#__PURE__*/React.createElement("em", null, t.superindo_videos_em)), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      color: 'var(--si-text-2)',
      marginTop: 2
    }
  }, t.superindo_videos_sub)), /*#__PURE__*/React.createElement("span", {
    className: "more tap"
  }, t.see_all, " \u2192")), /*#__PURE__*/React.createElement("div", {
    className: "h-scroll",
    style: {
      paddingBottom: 4
    }
  }, SI_VIDEOS.map(v => /*#__PURE__*/React.createElement("div", {
    key: v.id,
    className: "video-card tap"
  }, /*#__PURE__*/React.createElement("div", {
    className: "video-thumb",
    style: {
      background: 'linear-gradient(135deg, ' + (v.id === 'v1' ? '#D81A1D, #E9A514' : v.id === 'v2' ? '#1a0033, #4a0080' : v.id === 'v3' ? '#E9A514, #F5C800' : '#7a0d0e, #b88003') + ')',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: 36,
      color: '#fff'
    }
  }, v.emoji, /*#__PURE__*/React.createElement("div", {
    className: "video-play"
  }, /*#__PURE__*/React.createElement("div", {
    className: "vp-btn"
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 14,
      height: 14,
      display: 'flex'
    }
  }, SI_ICONS.play))), /*#__PURE__*/React.createElement("div", {
    className: "video-duration"
  }, v.duration)), /*#__PURE__*/React.createElement("div", {
    className: "video-info"
  }, /*#__PURE__*/React.createElement("div", {
    className: "video-title"
  }, v.title[lang]), /*#__PURE__*/React.createElement("div", {
    className: "video-meta"
  }, v.views, " views \xB7 2 hari lalu"))))), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '20px 14px 8px',
      display: 'flex',
      alignItems: 'baseline',
      justifyContent: 'space-between'
    }
  }, /*#__PURE__*/React.createElement("h3", {
    className: "sec-title",
    style: {
      margin: 0
    }
  }, t.product_rec, " ", /*#__PURE__*/React.createElement("em", null, t.product_rec_em)), /*#__PURE__*/React.createElement("span", {
    className: "more tap",
    onClick: () => nav.go('catlist')
  }, t.see_all, " \u2192")), /*#__PURE__*/React.createElement("div", {
    className: "prod-grid"
  }, SI_PRODUCTS.slice(0, 6).map(p => /*#__PURE__*/React.createElement(ProductCard, {
    key: p.id,
    product: p,
    t: t,
    lang: lang,
    onClick: () => nav.go('product', {
      product: p
    })
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '20px 14px 8px',
      display: 'flex',
      alignItems: 'baseline',
      justifyContent: 'space-between'
    }
  }, /*#__PURE__*/React.createElement("h3", {
    className: "sec-title",
    style: {
      margin: 0
    }
  }, t.news_title, " ", /*#__PURE__*/React.createElement("em", null, t.news_title_em)), /*#__PURE__*/React.createElement("span", {
    className: "more tap"
  }, t.see_all, " \u2192")), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '0 14px',
      display: 'flex',
      flexDirection: 'column',
      gap: 8
    }
  }, SI_NEWS.map(n => /*#__PURE__*/React.createElement("div", {
    key: n.id,
    className: "card tap",
    style: {
      display: 'flex',
      gap: 12,
      padding: 12
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "ph-stripe",
    style: {
      width: 64,
      height: 64,
      borderRadius: 10,
      fontSize: 8,
      background: n.color
    }
  }, n.id.toUpperCase()), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "news-tag"
  }, n.tag), /*#__PURE__*/React.createElement("div", {
    className: "news-title",
    style: {
      minHeight: 0
    }
  }, n.title[lang]), /*#__PURE__*/React.createElement("div", {
    className: "news-date"
  }, n.date)))))));
}

// ─── SEARCH ────────────────────────────────────────
function ScrSearch({
  nav,
  t,
  lang
}) {
  const [q, setQ] = React.useState('');
  const ref = React.useRef();
  React.useEffect(() => {
    var _ref$current;
    (_ref$current = ref.current) === null || _ref$current === void 0 || _ref$current.focus();
  }, []);
  const filtered = q ? SI_PRODUCTS.filter(p => p.name.toLowerCase().includes(q.toLowerCase())) : [];
  const trending = ['Indomie Goreng', 'Sambal ABC', 'Kopi Kapal Api', 'Teh Botol', 'SilverQueen'];
  const recent = ['Indomie Ayam Bawang', 'Royco', 'Santan'];
  return /*#__PURE__*/React.createElement("div", {
    className: "scr scr-transition"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 8,
      padding: '10px 12px',
      background: 'var(--si-card)',
      borderBottom: '1px solid var(--si-line)'
    }
  }, /*#__PURE__*/React.createElement("button", {
    className: "ic-btn tap",
    onClick: () => nav.back(),
    style: {
      width: 36,
      height: 36,
      borderRadius: '50%',
      background: 'transparent',
      border: 0,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: 'var(--si-text)'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 22,
      height: 22,
      display: 'flex'
    }
  }, SI_ICONS.arrowL)), /*#__PURE__*/React.createElement("div", {
    className: "input-group",
    style: {
      flex: 1
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "prefix",
    style: {
      paddingLeft: 14
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 18,
      height: 18,
      display: 'flex',
      color: 'var(--si-mute)'
    }
  }, SI_ICONS.search)), /*#__PURE__*/React.createElement("input", {
    ref: ref,
    className: "input",
    placeholder: t.home_search_placeholder,
    value: q,
    onChange: e => setQ(e.target.value)
  }), q && /*#__PURE__*/React.createElement("span", {
    className: "suffix tap",
    onClick: () => setQ('')
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 16,
      height: 16,
      display: 'flex'
    }
  }, SI_ICONS.close)))), /*#__PURE__*/React.createElement("div", {
    className: "scr-body",
    style: {
      padding: '14px 14px 16px'
    }
  }, q === '' ? /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    className: "eyebrow",
    style: {
      color: 'var(--si-text-2)',
      marginBottom: 10
    }
  }, lang === 'zh' ? '熱搜' : lang === 'en' ? 'Trending' : 'Pencarian Tren'), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexWrap: 'wrap',
      gap: 6,
      marginBottom: 22
    }
  }, trending.map((tr, i) => /*#__PURE__*/React.createElement("div", {
    key: tr,
    className: "chip tap",
    style: {
      background: i === 0 ? 'var(--si-red)' : 'var(--si-card)',
      color: i === 0 ? '#fff' : 'var(--si-text)',
      border: i === 0 ? 0 : '1px solid var(--si-line)'
    },
    onClick: () => setQ(tr)
  }, i === 0 && /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 11
    }
  }, "\uD83D\uDD25"), " ", tr))), /*#__PURE__*/React.createElement("div", {
    className: "eyebrow",
    style: {
      color: 'var(--si-text-2)',
      marginBottom: 10
    }
  }, lang === 'zh' ? '最近搜尋' : lang === 'en' ? 'Recent' : 'Pencarian Terakhir'), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column'
    }
  }, recent.map(r => /*#__PURE__*/React.createElement("div", {
    key: r,
    className: "tap",
    onClick: () => setQ(r),
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 10,
      padding: '10px 4px',
      borderBottom: '1px solid var(--si-line)'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 16,
      height: 16,
      display: 'flex',
      color: 'var(--si-mute)'
    }
  }, SI_ICONS.search), /*#__PURE__*/React.createElement("span", {
    style: {
      flex: 1,
      fontSize: 13,
      color: 'var(--si-text)'
    }
  }, r), /*#__PURE__*/React.createElement("span", {
    style: {
      width: 14,
      height: 14,
      display: 'flex',
      color: 'var(--si-mute)'
    }
  }, SI_ICONS.close))))) : /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      color: 'var(--si-text-2)',
      marginBottom: 10
    }
  }, filtered.length, " ", lang === 'zh' ? '個結果' : lang === 'en' ? 'results' : 'hasil', " \"", q, "\""), /*#__PURE__*/React.createElement("div", {
    className: "prod-grid",
    style: {
      padding: 0
    }
  }, filtered.map(p => /*#__PURE__*/React.createElement(ProductCard, {
    key: p.id,
    product: p,
    t: t,
    lang: lang,
    onClick: () => nav.go('product', {
      product: p
    })
  }))), filtered.length === 0 && /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: 'center',
      padding: 40,
      color: 'var(--si-mute)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 48,
      marginBottom: 12
    }
  }, "\uD83D\uDD0D"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 14,
      fontWeight: 600
    }
  }, lang === 'zh' ? '找不到相關商品' : lang === 'en' ? 'No products found' : 'Tidak ada hasil')))));
}

// ─── CATEGORIES LIST (full) ────────────────────────
function ScrCategories({
  nav,
  t,
  lang
}) {
  return /*#__PURE__*/React.createElement("div", {
    className: "scr scr-transition"
  }, /*#__PURE__*/React.createElement(AppBar, {
    title: lang === 'zh' ? '全部分類' : lang === 'en' ? 'All Categories' : 'Semua Kategori',
    onBack: () => nav.back()
  }), /*#__PURE__*/React.createElement("div", {
    className: "scr-body",
    style: {
      padding: '14px 14px 32px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: 10
    }
  }, SI_CATEGORIES.map(c => /*#__PURE__*/React.createElement("div", {
    key: c.id,
    className: "card tap",
    onClick: () => nav.go('catlist', {
      cat: c.id
    }),
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 12,
      padding: 12
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 44,
      height: 44,
      borderRadius: 12,
      background: 'var(--si-red-tint)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: 22
    }
  }, c.icon), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      fontWeight: 700,
      color: 'var(--si-text)',
      lineHeight: 1.2
    }
  }, c.name[lang]), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 10,
      color: 'var(--si-text-2)',
      marginTop: 2
    }
  }, "40+ products")))))));
}

// ─── CATEGORY LIST (products in category) ──────────
function ScrCatList({
  nav,
  t,
  lang,
  params
}) {
  const cat = params !== null && params !== void 0 && params.cat ? SI_CATEGORIES.find(c => c.id === params.cat) : null;
  const title = cat ? cat.name[lang] : lang === 'zh' ? '熱賣商品' : lang === 'en' ? 'Best Sellers' : 'Produk Terlaris';
  const [sort, setSort] = React.useState('popular');
  return /*#__PURE__*/React.createElement("div", {
    className: "scr scr-transition"
  }, /*#__PURE__*/React.createElement(AppBar, {
    title: title,
    onBack: () => nav.back(),
    small: true,
    right: /*#__PURE__*/React.createElement("button", {
      className: "ic-btn tap",
      style: {
        width: 36,
        height: 36,
        background: 'transparent',
        border: 0,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: 'var(--si-text)'
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        width: 20,
        height: 20,
        display: 'flex'
      }
    }, SI_ICONS.filter))
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 6,
      padding: '8px 14px',
      background: 'var(--si-card)',
      borderBottom: '1px solid var(--si-line)',
      overflowX: 'auto'
    }
  }, [{
    id: 'popular',
    l: lang === 'zh' ? '熱門' : lang === 'en' ? 'Popular' : 'Populer'
  }, {
    id: 'newest',
    l: lang === 'zh' ? '最新' : lang === 'en' ? 'Newest' : 'Terbaru'
  }, {
    id: 'price-asc',
    l: lang === 'zh' ? '價格↑' : lang === 'en' ? 'Price ↑' : 'Harga ↑'
  }, {
    id: 'price-desc',
    l: lang === 'zh' ? '價格↓' : lang === 'en' ? 'Price ↓' : 'Harga ↓'
  }, {
    id: 'rating',
    l: lang === 'zh' ? '評分' : lang === 'en' ? 'Rating' : 'Rating'
  }].map(s => /*#__PURE__*/React.createElement("div", {
    key: s.id,
    className: 'chip tap ' + (sort === s.id ? 'red' : 'outline'),
    style: {
      flexShrink: 0
    },
    onClick: () => setSort(s.id)
  }, s.l))), /*#__PURE__*/React.createElement("div", {
    className: "scr-body",
    style: {
      padding: '14px 0 32px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "prod-grid"
  }, SI_PRODUCTS.map(p => /*#__PURE__*/React.createElement(ProductCard, {
    key: p.id,
    product: p,
    t: t,
    lang: lang,
    onClick: () => nav.go('product', {
      product: p
    })
  })))));
}

// ─── PRODUCT DETAIL ────────────────────────────────
function ScrProduct({
  nav,
  t,
  lang,
  params,
  addToCart,
  cart
}) {
  const p = (params === null || params === void 0 ? void 0 : params.product) || SI_PRODUCTS[0];
  const [qty, setQty] = React.useState(1);
  const [fav, setFav] = React.useState(false);
  const [toast, setToast] = React.useState(null);
  const onAdd = () => {
    addToCart(p, qty);
    setToast(lang === 'zh' ? '已加入購物車' : lang === 'en' ? 'Added to cart' : 'Ditambah ke keranjang');
  };
  const onBuy = () => {
    addToCart(p, qty);
    nav.go('cart');
  };
  return /*#__PURE__*/React.createElement("div", {
    className: "scr scr-transition"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      zIndex: 10,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: 12
    }
  }, /*#__PURE__*/React.createElement("button", {
    className: "ic-btn tap",
    onClick: () => nav.back(),
    style: {
      width: 36,
      height: 36,
      borderRadius: '50%',
      background: 'rgba(255,255,255,0.92)',
      border: 0,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: 'var(--si-text)',
      boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 22,
      height: 22,
      display: 'flex'
    }
  }, SI_ICONS.arrowL)), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement("button", {
    className: "ic-btn tap",
    style: {
      width: 36,
      height: 36,
      borderRadius: '50%',
      background: 'rgba(255,255,255,0.92)',
      border: 0,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: fav ? 'var(--si-red)' : 'var(--si-text)',
      boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
    },
    onClick: () => setFav(!fav)
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 18,
      height: 18,
      display: 'flex'
    }
  }, fav ? SI_ICONS.heartF : SI_ICONS.heart)), /*#__PURE__*/React.createElement("button", {
    className: "ic-btn tap",
    style: {
      width: 36,
      height: 36,
      borderRadius: '50%',
      background: 'rgba(255,255,255,0.92)',
      border: 0,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: 'var(--si-text)',
      boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
      position: 'relative'
    },
    onClick: () => nav.go('cart')
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 18,
      height: 18,
      display: 'flex'
    }
  }, SI_ICONS.cart), cart.length > 0 && /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      top: -2,
      right: -2,
      background: 'var(--si-red)',
      color: '#fff',
      fontSize: 9,
      fontWeight: 700,
      minWidth: 14,
      height: 14,
      borderRadius: 7,
      padding: '0 3px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }
  }, cart.length)))), /*#__PURE__*/React.createElement("div", {
    className: "scr-body"
  }, /*#__PURE__*/React.createElement("div", {
    className: "pd-hero"
  }, p.emoji), /*#__PURE__*/React.createElement("div", {
    className: "pd-info"
  }, /*#__PURE__*/React.createElement("div", {
    className: "pd-brand"
  }, p.brand), /*#__PURE__*/React.createElement("div", {
    className: "pd-name"
  }, p.name), /*#__PURE__*/React.createElement("div", {
    className: "pd-price-row"
  }, /*#__PURE__*/React.createElement("span", {
    className: "pd-price"
  }, "NT$", p.price * qty), p.orig && /*#__PURE__*/React.createElement("span", {
    className: "pd-price-orig"
  }, "NT$", p.orig * qty), p.badge && /*#__PURE__*/React.createElement("span", {
    className: "chip red",
    style: {
      marginLeft: 4
    }
  }, p.badge)), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 8,
      fontSize: 12,
      color: 'var(--si-text-2)'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 3
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 12,
      height: 12,
      display: 'flex',
      color: 'var(--si-yellow)'
    }
  }, SI_ICONS.star), /*#__PURE__*/React.createElement("strong", {
    style: {
      color: 'var(--si-text)'
    }
  }, p.rating)), /*#__PURE__*/React.createElement("span", null, "\xB7"), /*#__PURE__*/React.createElement("span", null, p.sold, " sold"), /*#__PURE__*/React.createElement("span", null, "\xB7"), /*#__PURE__*/React.createElement("span", null, lang === 'zh' ? '免運' : lang === 'en' ? 'Free ship' : 'Gratis ongkir')), /*#__PURE__*/React.createElement("hr", {
    style: {
      border: 0,
      borderTop: '1px solid var(--si-line)',
      margin: '16px 0'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 13,
      fontWeight: 700,
      color: 'var(--si-text)'
    }
  }, lang === 'zh' ? '數量' : lang === 'en' ? 'Quantity' : 'Jumlah'), /*#__PURE__*/React.createElement("div", {
    className: "pd-qty"
  }, /*#__PURE__*/React.createElement("button", {
    onClick: () => setQty(Math.max(1, qty - 1))
  }, "\u2212"), /*#__PURE__*/React.createElement("span", {
    className: "v"
  }, qty), /*#__PURE__*/React.createElement("button", {
    onClick: () => setQty(qty + 1)
  }, "+"))), /*#__PURE__*/React.createElement("hr", {
    style: {
      border: 0,
      borderTop: '1px solid var(--si-line)',
      margin: '16px 0'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      fontWeight: 700,
      color: 'var(--si-text)',
      marginBottom: 8
    }
  }, lang === 'zh' ? '商品描述' : lang === 'en' ? 'Description' : 'Deskripsi Produk'), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 13,
      color: 'var(--si-text-2)',
      lineHeight: 1.55,
      margin: 0
    }
  }, lang === 'zh' ? '正宗印尼進口，新鮮直送至台灣。原料天然，風味道地。' : lang === 'en' ? 'Authentic Indonesian import, freshly shipped to Taiwan. Natural ingredients, original taste.' : 'Produk asli impor langsung dari Indonesia, dikirim segar ke Taiwan. Bahan alami, rasa otentik.'), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 16,
      background: 'var(--si-bg)',
      borderRadius: 12,
      padding: 12
    }
  }, [{
    k: lang === 'zh' ? '品牌' : lang === 'en' ? 'Brand' : 'Merek',
    v: p.brand
  }, {
    k: lang === 'zh' ? '產地' : lang === 'en' ? 'Origin' : 'Asal',
    v: 'Indonesia 🇮🇩'
  }, {
    k: lang === 'zh' ? '保存期限' : lang === 'en' ? 'Shelf life' : 'Masa simpan',
    v: '12 ' + (lang === 'zh' ? '月' : lang === 'en' ? 'months' : 'bulan')
  }].map(s => /*#__PURE__*/React.createElement("div", {
    key: s.k,
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      padding: '6px 0',
      fontSize: 12
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--si-text-2)'
    }
  }, s.k), /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--si-text)',
      fontWeight: 600
    }
  }, s.v)))))), /*#__PURE__*/React.createElement("div", {
    className: "pd-buy-bar"
  }, /*#__PURE__*/React.createElement("button", {
    className: "btn btn-ghost",
    onClick: onAdd,
    style: {
      flex: 1,
      padding: '13px 16px'
    }
  }, lang === 'zh' ? '加入購物車' : lang === 'en' ? 'Add to Cart' : '+ Keranjang'), /*#__PURE__*/React.createElement("button", {
    className: "btn btn-red",
    onClick: onBuy,
    style: {
      flex: 1,
      padding: '13px 16px'
    }
  }, lang === 'zh' ? '立即購買' : lang === 'en' ? 'Buy Now' : 'Beli Sekarang')), toast && /*#__PURE__*/React.createElement(Toast, {
    message: toast,
    onDone: () => setToast(null)
  }));
}

// ─── CART ──────────────────────────────────────────
function ScrCart({
  nav,
  t,
  lang,
  cart,
  setCart
}) {
  const subtotal = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const discount = subtotal > 500 ? 50 : 0;
  const shipping = subtotal === 0 ? 0 : subtotal > 500 ? 0 : 60;
  const total = subtotal + shipping - discount;
  const updateQty = (id, d) => {
    setCart(cart.map(i => i.id === id ? {
      ...i,
      qty: Math.max(1, i.qty + d)
    } : i));
  };
  const remove = id => setCart(cart.filter(i => i.id !== id));
  return /*#__PURE__*/React.createElement("div", {
    className: "scr scr-transition"
  }, /*#__PURE__*/React.createElement(AppBar, {
    title: t.cart_title + (cart.length ? ` (${cart.length})` : ''),
    onBack: () => nav.back()
  }), cart.length === 0 ? /*#__PURE__*/React.createElement("div", {
    className: "scr-body",
    style: {
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      padding: 40
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 72,
      marginBottom: 16
    }
  }, "\uD83D\uDED2"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 16,
      fontWeight: 700,
      marginBottom: 6
    }
  }, t.cart_empty), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      color: 'var(--si-text-2)',
      marginBottom: 24,
      textAlign: 'center'
    }
  }, t.cart_empty_sub), /*#__PURE__*/React.createElement("button", {
    className: "btn btn-red btn-lg",
    onClick: () => nav.go('home')
  }, t.cart_browse)) : /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    className: "scr-body",
    style: {
      paddingBottom: 14
    }
  }, cart.map(item => /*#__PURE__*/React.createElement("div", {
    key: item.id,
    className: "cart-item"
  }, /*#__PURE__*/React.createElement("div", {
    className: "cart-item-img",
    style: {
      background: 'var(--si-bg)'
    }
  }, item.emoji), /*#__PURE__*/React.createElement("div", {
    className: "cart-item-info"
  }, /*#__PURE__*/React.createElement("div", {
    className: "cart-item-brand"
  }, item.brand), /*#__PURE__*/React.createElement("div", {
    className: "cart-item-name"
  }, item.name), /*#__PURE__*/React.createElement("div", {
    className: "cart-item-bottom"
  }, /*#__PURE__*/React.createElement("div", {
    className: "cart-item-price"
  }, "NT$", item.price * item.qty), /*#__PURE__*/React.createElement("div", {
    className: "qty-pill"
  }, /*#__PURE__*/React.createElement("button", {
    onClick: () => updateQty(item.id, -1)
  }, "\u2212"), /*#__PURE__*/React.createElement("span", {
    className: "v"
  }, item.qty), /*#__PURE__*/React.createElement("button", {
    onClick: () => updateQty(item.id, +1)
  }, "+")))), /*#__PURE__*/React.createElement("button", {
    className: "ic-btn tap",
    onClick: () => remove(item.id),
    style: {
      width: 24,
      height: 24,
      background: 'transparent',
      border: 0,
      color: 'var(--si-mute)',
      alignSelf: 'flex-start'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 16,
      height: 16,
      display: 'flex'
    }
  }, SI_ICONS.close)))), /*#__PURE__*/React.createElement("div", {
    className: "card-flat tap",
    style: {
      margin: '14px 12px',
      display: 'flex',
      alignItems: 'center',
      gap: 10,
      background: 'var(--si-yellow-tint)',
      border: '1.5px dashed var(--si-yellow)'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 22,
      height: 22,
      display: 'flex',
      color: '#8a5e00'
    }
  }, SI_ICONS.voucher), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      fontSize: 13,
      fontWeight: 700,
      color: '#8a5e00'
    }
  }, lang === 'zh' ? '使用優惠券' : lang === 'en' ? 'Apply Voucher' : 'Gunakan Voucher'), /*#__PURE__*/React.createElement("span", {
    style: {
      width: 16,
      height: 16,
      display: 'flex',
      color: '#8a5e00'
    }
  }, SI_ICONS.chevR))), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '14px 16px',
      background: 'var(--si-card)',
      borderTop: '1px solid var(--si-line)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      marginBottom: 4,
      fontSize: 13,
      color: 'var(--si-text-2)'
    }
  }, /*#__PURE__*/React.createElement("span", null, t.subtotal), /*#__PURE__*/React.createElement("span", null, "NT$", subtotal)), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      marginBottom: 4,
      fontSize: 13,
      color: 'var(--si-text-2)'
    }
  }, /*#__PURE__*/React.createElement("span", null, t.shipping), /*#__PURE__*/React.createElement("span", null, shipping === 0 ? /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--si-success)'
    }
  }, lang === 'zh' ? '免運' : lang === 'en' ? 'FREE' : 'GRATIS') : `NT$${shipping}`)), discount > 0 && /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      marginBottom: 4,
      fontSize: 13,
      color: 'var(--si-red)'
    }
  }, /*#__PURE__*/React.createElement("span", null, t.discount), /*#__PURE__*/React.createElement("span", null, "\u2212 NT$", discount)), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      marginTop: 8,
      paddingTop: 8,
      borderTop: '1px dashed var(--si-line)',
      fontSize: 16,
      fontWeight: 700
    }
  }, /*#__PURE__*/React.createElement("span", null, t.total), /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--si-red)',
      fontFamily: 'var(--si-display)',
      fontSize: 20
    }
  }, "NT$", total)), /*#__PURE__*/React.createElement("button", {
    className: "btn btn-red btn-block btn-lg",
    style: {
      marginTop: 12
    },
    onClick: () => nav.go('checkout', {
      total,
      subtotal,
      shipping,
      discount
    })
  }, t.checkout, " (", cart.length, ")", /*#__PURE__*/React.createElement("span", {
    style: {
      width: 16,
      height: 16,
      display: 'flex'
    }
  }, SI_ICONS.arrowR)))));
}

// ─── CHECKOUT (multi-step) ─────────────────────────
function ScrCheckout({
  nav,
  t,
  lang,
  cart,
  params,
  user,
  completeOrder
}) {
  const [step, setStep] = React.useState(0); // 0=addr, 1=ship, 2=pay
  const [addr, setAddr] = React.useState(SI_ADDRESSES[0]);
  const [ship, setShip] = React.useState(SI_SHIPPING[0]);
  const [pay, setPay] = React.useState(SI_PAYMENTS[0]);
  const subtotal = (params === null || params === void 0 ? void 0 : params.subtotal) || cart.reduce((s, i) => s + i.price * i.qty, 0);
  const discount = (params === null || params === void 0 ? void 0 : params.discount) || 0;
  const shipPrice = ship.free && subtotal > 500 ? 0 : ship.price;
  const total = subtotal + shipPrice - discount;
  const steps = [{
    id: 'addr',
    label: t.addr_title
  }, {
    id: 'ship',
    label: t.ship_method
  }, {
    id: 'pay',
    label: t.pay_method
  }];
  const goNext = () => {
    if (step < 2) setStep(step + 1);else {
      const code = 'SI-' + Math.random().toString(36).substring(2, 8).toUpperCase();
      completeOrder({
        code,
        total,
        ship,
        pay,
        addr
      });
      nav.go('success', {
        code,
        total
      });
    }
  };
  return /*#__PURE__*/React.createElement("div", {
    className: "scr scr-transition"
  }, /*#__PURE__*/React.createElement(AppBar, {
    title: "Checkout",
    onBack: () => step > 0 ? setStep(step - 1) : nav.back(),
    small: true
  }), /*#__PURE__*/React.createElement("div", {
    className: "steps"
  }, steps.map((s, i) => /*#__PURE__*/React.createElement(React.Fragment, {
    key: s.id
  }, /*#__PURE__*/React.createElement("div", {
    className: 'step ' + (i === step ? 'active' : '') + (i < step ? ' done' : '')
  }, /*#__PURE__*/React.createElement("div", {
    className: "dot"
  }, i < step ? '✓' : i + 1), /*#__PURE__*/React.createElement("div", {
    className: "lbl"
  }, s.label)), i < steps.length - 1 && /*#__PURE__*/React.createElement("div", {
    className: 'sep ' + (i < step ? 'done' : '')
  })))), /*#__PURE__*/React.createElement("div", {
    className: "scr-body",
    style: {
      paddingBottom: 12
    }
  }, step === 0 && /*#__PURE__*/React.createElement("div", {
    className: "checkout-section"
  }, /*#__PURE__*/React.createElement("h4", null, /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--si-red)',
      width: 16,
      height: 16,
      display: 'inline-flex'
    }
  }, SI_ICONS.loc), " ", t.addr_title), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 10
    }
  }, SI_ADDRESSES.map(a => /*#__PURE__*/React.createElement("div", {
    key: a.id,
    className: "tap",
    onClick: () => setAddr(a),
    style: {
      padding: 12,
      borderRadius: 12,
      border: '1.5px solid ' + (addr.id === a.id ? 'var(--si-red)' : 'var(--si-line)'),
      background: addr.id === a.id ? 'var(--si-red-tint)' : 'transparent'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 8,
      marginBottom: 4
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 13,
      fontWeight: 700,
      color: 'var(--si-text)'
    }
  }, a.name), /*#__PURE__*/React.createElement("span", {
    className: "chip",
    style: {
      background: a.label === 'Rumah' ? 'var(--si-red-tint)' : 'var(--si-yellow-tint)',
      color: a.label === 'Rumah' ? 'var(--si-red)' : '#8a5e00',
      padding: '2px 8px',
      fontSize: 10
    }
  }, a.label), a.default && /*#__PURE__*/React.createElement("span", {
    className: "chip success",
    style: {
      fontSize: 10,
      padding: '2px 8px'
    }
  }, "Default")), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      color: 'var(--si-text-2)',
      lineHeight: 1.4
    }
  }, a.phone, /*#__PURE__*/React.createElement("br", null), a.addr, /*#__PURE__*/React.createElement("br", null), a.district, ", ", a.city, " ", a.zip))), /*#__PURE__*/React.createElement("button", {
    className: "btn btn-ghost",
    style: {
      padding: '10px 16px',
      fontSize: 13
    }
  }, "+ ", lang === 'zh' ? '新增地址' : lang === 'en' ? 'Add Address' : 'Tambah Alamat'))), step === 1 && /*#__PURE__*/React.createElement("div", {
    className: "checkout-section"
  }, /*#__PURE__*/React.createElement("h4", null, /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--si-red)',
      width: 16,
      height: 16,
      display: 'inline-flex'
    }
  }, SI_ICONS.shipping), " ", t.ship_method), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 10
    }
  }, SI_SHIPPING.map(s => {
    const free = s.free && subtotal > 500;
    const disabled = s.free && subtotal <= 500;
    return /*#__PURE__*/React.createElement("div", {
      key: s.id,
      className: "tap",
      onClick: () => !disabled && setShip(s),
      style: {
        padding: 12,
        borderRadius: 12,
        border: '1.5px solid ' + (ship.id === s.id ? 'var(--si-red)' : 'var(--si-line)'),
        background: ship.id === s.id ? 'var(--si-red-tint)' : 'transparent',
        opacity: disabled ? 0.5 : 1,
        display: 'flex',
        alignItems: 'center',
        gap: 10
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        flex: 1
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 13,
        fontWeight: 700
      }
    }, s.name[lang]), disabled && /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 10,
        color: 'var(--si-mute)',
        marginTop: 2
      }
    }, lang === 'zh' ? '需滿 NT$500' : lang === 'en' ? 'Min NT$500' : 'Min. NT$500')), /*#__PURE__*/React.createElement("div", {
      style: {
        fontFamily: 'var(--si-display)',
        fontSize: 16,
        fontWeight: 700,
        color: free ? 'var(--si-success)' : 'var(--si-red)'
      }
    }, free ? 'FREE' : 'NT$' + s.price));
  }))), step === 2 && /*#__PURE__*/React.createElement("div", {
    className: "checkout-section"
  }, /*#__PURE__*/React.createElement("h4", null, /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--si-red)',
      width: 16,
      height: 16,
      display: 'inline-flex'
    }
  }, SI_ICONS.card), " ", t.pay_method), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: 10
    }
  }, SI_PAYMENTS.map(p => /*#__PURE__*/React.createElement("div", {
    key: p.id,
    className: "tap",
    onClick: () => setPay(p),
    style: {
      padding: 12,
      borderRadius: 12,
      border: '1.5px solid ' + (pay.id === p.id ? 'var(--si-red)' : 'var(--si-line)'),
      background: pay.id === p.id ? 'var(--si-red-tint)' : 'transparent',
      textAlign: 'center'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 28,
      marginBottom: 4
    }
  }, p.icon), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      fontWeight: 700
    }
  }, p.name), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 9,
      color: 'var(--si-text-2)',
      marginTop: 2
    }
  }, p.sub[lang]))))), /*#__PURE__*/React.createElement("div", {
    className: "checkout-section",
    style: {
      marginTop: 12
    }
  }, /*#__PURE__*/React.createElement("h4", null, lang === 'zh' ? '訂單摘要' : lang === 'en' ? 'Order Summary' : 'Ringkasan Pesanan'), cart.slice(0, 2).map(i => /*#__PURE__*/React.createElement("div", {
    key: i.id,
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 10,
      padding: '6px 0',
      fontSize: 12
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 36,
      height: 36,
      borderRadius: 8,
      background: 'var(--si-bg)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: 18
    }
  }, i.emoji), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontWeight: 600
    }
  }, i.name), /*#__PURE__*/React.createElement("div", {
    style: {
      color: 'var(--si-mute)'
    }
  }, "x", i.qty)), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--si-display)',
      fontWeight: 700,
      color: 'var(--si-red)'
    }
  }, "NT$", i.price * i.qty))), cart.length > 2 && /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      color: 'var(--si-mute)',
      textAlign: 'center',
      padding: 4
    }
  }, "+ ", cart.length - 2, " ", lang === 'zh' ? '其他商品' : lang === 'en' ? 'more items' : 'item lain'))), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '12px 16px',
      background: 'var(--si-card)',
      borderTop: '1px solid var(--si-line)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'baseline',
      marginBottom: 10
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 12,
      color: 'var(--si-text-2)'
    }
  }, t.total), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--si-display)',
      fontSize: 22,
      fontWeight: 700,
      color: 'var(--si-red)'
    }
  }, "NT$", total)), /*#__PURE__*/React.createElement("button", {
    className: "btn btn-red btn-block btn-lg",
    onClick: goNext
  }, step === 2 ? t.place_order : t.next, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 16,
      height: 16,
      display: 'flex'
    }
  }, SI_ICONS.arrowR))));
}

// ─── SUCCESS ──────────────────────────────────────
function ScrSuccess({
  nav,
  t,
  lang,
  params
}) {
  const code = (params === null || params === void 0 ? void 0 : params.code) || 'SI-7B3K9M';
  const total = (params === null || params === void 0 ? void 0 : params.total) || 0;
  return /*#__PURE__*/React.createElement("div", {
    className: "scr scr-transition"
  }, /*#__PURE__*/React.createElement("div", {
    className: "scr-body",
    style: {
      display: 'flex',
      flexDirection: 'column',
      padding: '40px 24px 24px',
      alignItems: 'center',
      textAlign: 'center'
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "success-circle"
  }, /*#__PURE__*/React.createElement("svg", {
    width: "48",
    height: "48",
    viewBox: "0 0 24 24",
    fill: "none"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M5 12l5 5L20 7",
    stroke: "#fff",
    strokeWidth: "3",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }))), /*#__PURE__*/React.createElement("h2", {
    className: "display",
    style: {
      fontSize: 28,
      margin: '12px 0 6px',
      color: 'var(--si-text)'
    }
  }, t.success_title), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 13,
      color: 'var(--si-text-2)',
      lineHeight: 1.5,
      margin: '0 0 22px',
      maxWidth: 280
    }
  }, t.success_sub), /*#__PURE__*/React.createElement("div", {
    style: {
      background: 'var(--si-card)',
      border: '2px solid var(--si-yellow)',
      borderRadius: 14,
      padding: '14px 22px',
      marginBottom: 22
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "eyebrow",
    style: {
      color: 'var(--si-text-2)',
      marginBottom: 4
    }
  }, t.order_code), /*#__PURE__*/React.createElement("div", {
    className: "display",
    style: {
      fontSize: 22,
      letterSpacing: '0.1em',
      color: 'var(--si-text)'
    }
  }, code)), /*#__PURE__*/React.createElement("div", {
    style: {
      width: '100%',
      background: 'var(--si-card)',
      borderRadius: 14,
      padding: 14,
      border: '1px solid var(--si-line)',
      textAlign: 'left'
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "eyebrow",
    style: {
      color: 'var(--si-text-2)',
      marginBottom: 10
    }
  }, t.track_details), /*#__PURE__*/React.createElement("div", {
    className: "timeline"
  }, [{
    lbl: t.order_placed,
    time: 'Sekarang',
    done: true,
    active: false
  }, {
    lbl: t.order_packed,
    time: '~ 2 jam',
    done: false,
    active: true
  }, {
    lbl: t.order_shipped,
    time: '~ 1-2 hari',
    done: false,
    active: false
  }, {
    lbl: t.order_delivered,
    time: '~ 3-5 hari',
    done: false,
    active: false
  }].map((s, i, all) => /*#__PURE__*/React.createElement("div", {
    key: i,
    className: 'tl-row ' + (s.done ? 'done' : '') + (s.active ? ' active' : '')
  }, /*#__PURE__*/React.createElement("div", {
    className: "tl-dot"
  }, s.done ? /*#__PURE__*/React.createElement("span", {
    style: {
      width: 14,
      height: 14,
      display: 'flex'
    }
  }, SI_ICONS.check) : /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 11,
      fontWeight: 700
    }
  }, i + 1)), /*#__PURE__*/React.createElement("div", {
    className: "tl-info"
  }, /*#__PURE__*/React.createElement("div", {
    className: "tl-name"
  }, s.lbl), /*#__PURE__*/React.createElement("div", {
    className: "tl-time"
  }, s.time)))))), /*#__PURE__*/React.createElement("div", {
    style: {
      width: '100%',
      marginTop: 22,
      display: 'flex',
      flexDirection: 'column',
      gap: 10
    }
  }, /*#__PURE__*/React.createElement("button", {
    className: "btn btn-red btn-block btn-lg",
    onClick: () => nav.go('orders')
  }, t.track_order), /*#__PURE__*/React.createElement("button", {
    className: "btn btn-ghost btn-block",
    onClick: () => nav.go('home')
  }, t.continue_shop))));
}
Object.assign(window, {
  ScrHome,
  ScrSearch,
  ScrCategories,
  ScrCatList,
  ScrProduct,
  ScrCart,
  ScrCheckout,
  ScrSuccess
});

export { ScrHome, ScrSearch, ScrCategories, ScrCatList, ScrProduct, ScrCart, ScrCheckout, ScrSuccess };
