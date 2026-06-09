import React from 'react';
import { SI_I18N, SI_PRODUCTS, SI_CATEGORIES } from '../data/appData.js';

/* ════════════════════════════════════════════════════
   Superindo Taiwan — Shared UI primitives
   ════════════════════════════════════════════════════ */

// ─── Icon set (inline SVGs, currentColor) ──────────
const SI_ICONS = {
  home: /*#__PURE__*/React.createElement("svg", {
    viewBox: "0 0 24 24",
    fill: "none"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M3 11l9-7 9 7v9a2 2 0 01-2 2h-4v-6h-6v6H5a2 2 0 01-2-2v-9z",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinejoin: "round"
  })),
  homeF: /*#__PURE__*/React.createElement("svg", {
    viewBox: "0 0 24 24"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M3 11l9-7 9 7v9a2 2 0 01-2 2h-4v-6h-6v6H5a2 2 0 01-2-2v-9z",
    fill: "currentColor"
  })),
  grid: /*#__PURE__*/React.createElement("svg", {
    viewBox: "0 0 24 24",
    fill: "none"
  }, /*#__PURE__*/React.createElement("rect", {
    x: "4",
    y: "4",
    width: "6",
    height: "6",
    rx: "1.5",
    stroke: "currentColor",
    strokeWidth: "2"
  }), /*#__PURE__*/React.createElement("rect", {
    x: "14",
    y: "4",
    width: "6",
    height: "6",
    rx: "1.5",
    stroke: "currentColor",
    strokeWidth: "2"
  }), /*#__PURE__*/React.createElement("rect", {
    x: "4",
    y: "14",
    width: "6",
    height: "6",
    rx: "1.5",
    stroke: "currentColor",
    strokeWidth: "2"
  }), /*#__PURE__*/React.createElement("rect", {
    x: "14",
    y: "14",
    width: "6",
    height: "6",
    rx: "1.5",
    stroke: "currentColor",
    strokeWidth: "2"
  })),
  gridF: /*#__PURE__*/React.createElement("svg", {
    viewBox: "0 0 24 24"
  }, /*#__PURE__*/React.createElement("rect", {
    x: "4",
    y: "4",
    width: "6",
    height: "6",
    rx: "1.5",
    fill: "currentColor"
  }), /*#__PURE__*/React.createElement("rect", {
    x: "14",
    y: "4",
    width: "6",
    height: "6",
    rx: "1.5",
    fill: "currentColor"
  }), /*#__PURE__*/React.createElement("rect", {
    x: "4",
    y: "14",
    width: "6",
    height: "6",
    rx: "1.5",
    fill: "currentColor"
  }), /*#__PURE__*/React.createElement("rect", {
    x: "14",
    y: "14",
    width: "6",
    height: "6",
    rx: "1.5",
    fill: "currentColor"
  })),
  box: /*#__PURE__*/React.createElement("svg", {
    viewBox: "0 0 24 24",
    fill: "none"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M3 8l9-5 9 5v8l-9 5-9-5V8z",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinejoin: "round"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M3 8l9 5 9-5M12 13v8",
    stroke: "currentColor",
    strokeWidth: "2"
  })),
  boxF: /*#__PURE__*/React.createElement("svg", {
    viewBox: "0 0 24 24"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M3 8l9-5 9 5v8l-9 5-9-5V8z",
    fill: "currentColor"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M3 8l9 5 9-5",
    stroke: "#fff",
    strokeWidth: "1.5"
  })),
  user: /*#__PURE__*/React.createElement("svg", {
    viewBox: "0 0 24 24",
    fill: "none"
  }, /*#__PURE__*/React.createElement("circle", {
    cx: "12",
    cy: "8",
    r: "4",
    stroke: "currentColor",
    strokeWidth: "2"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M4 21a8 8 0 0116 0",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinecap: "round"
  })),
  userF: /*#__PURE__*/React.createElement("svg", {
    viewBox: "0 0 24 24"
  }, /*#__PURE__*/React.createElement("circle", {
    cx: "12",
    cy: "8",
    r: "4",
    fill: "currentColor"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M4 21a8 8 0 0116 0",
    fill: "currentColor"
  })),
  search: /*#__PURE__*/React.createElement("svg", {
    viewBox: "0 0 24 24",
    fill: "none"
  }, /*#__PURE__*/React.createElement("circle", {
    cx: "11",
    cy: "11",
    r: "7",
    stroke: "currentColor",
    strokeWidth: "2"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M20 20l-4-4",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinecap: "round"
  })),
  cart: /*#__PURE__*/React.createElement("svg", {
    viewBox: "0 0 24 24",
    fill: "none"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M3 4h2l2.5 12h11l2-9H6.5",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinejoin: "round",
    strokeLinecap: "round"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "9",
    cy: "20",
    r: "1.5",
    fill: "currentColor"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "17",
    cy: "20",
    r: "1.5",
    fill: "currentColor"
  })),
  heart: /*#__PURE__*/React.createElement("svg", {
    viewBox: "0 0 24 24",
    fill: "none"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M12 21s-7-4.5-9.5-9c-2-3.6.5-8 4.5-8 2 0 4 1 5 3 1-2 3-3 5-3 4 0 6.5 4.4 4.5 8C19 16.5 12 21 12 21z",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinejoin: "round"
  })),
  heartF: /*#__PURE__*/React.createElement("svg", {
    viewBox: "0 0 24 24"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M12 21s-7-4.5-9.5-9c-2-3.6.5-8 4.5-8 2 0 4 1 5 3 1-2 3-3 5-3 4 0 6.5 4.4 4.5 8C19 16.5 12 21 12 21z",
    fill: "currentColor"
  })),
  bell: /*#__PURE__*/React.createElement("svg", {
    viewBox: "0 0 24 24",
    fill: "none"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M6 8a6 6 0 1112 0c0 7 3 9 3 9H3s3-2 3-9z",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinejoin: "round"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M10 21a2 2 0 004 0",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinecap: "round"
  })),
  arrowL: /*#__PURE__*/React.createElement("svg", {
    viewBox: "0 0 24 24",
    fill: "none"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M15 18l-6-6 6-6",
    stroke: "currentColor",
    strokeWidth: "2.2",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  })),
  arrowR: /*#__PURE__*/React.createElement("svg", {
    viewBox: "0 0 24 24",
    fill: "none"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M9 6l6 6-6 6",
    stroke: "currentColor",
    strokeWidth: "2.2",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  })),
  chevR: /*#__PURE__*/React.createElement("svg", {
    viewBox: "0 0 24 24",
    fill: "none"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M10 6l6 6-6 6",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  })),
  chevD: /*#__PURE__*/React.createElement("svg", {
    viewBox: "0 0 24 24",
    fill: "none"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M6 10l6 6 6-6",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  })),
  check: /*#__PURE__*/React.createElement("svg", {
    viewBox: "0 0 24 24",
    fill: "none"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M5 12l5 5L20 7",
    stroke: "currentColor",
    strokeWidth: "2.5",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  })),
  star: /*#__PURE__*/React.createElement("svg", {
    viewBox: "0 0 24 24",
    fill: "currentColor"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M12 2l3 7h7l-5.5 4.5L18 21l-6-4-6 4 1.5-7.5L2 9h7z"
  })),
  plus: /*#__PURE__*/React.createElement("svg", {
    viewBox: "0 0 24 24",
    fill: "none"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M12 5v14M5 12h14",
    stroke: "currentColor",
    strokeWidth: "2.5",
    strokeLinecap: "round"
  })),
  minus: /*#__PURE__*/React.createElement("svg", {
    viewBox: "0 0 24 24",
    fill: "none"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M5 12h14",
    stroke: "currentColor",
    strokeWidth: "2.5",
    strokeLinecap: "round"
  })),
  loc: /*#__PURE__*/React.createElement("svg", {
    viewBox: "0 0 24 24",
    fill: "none"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M12 22s8-8 8-13a8 8 0 10-16 0c0 5 8 13 8 13z",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinejoin: "round"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "12",
    cy: "9",
    r: "2.5",
    stroke: "currentColor",
    strokeWidth: "2"
  })),
  share: /*#__PURE__*/React.createElement("svg", {
    viewBox: "0 0 24 24",
    fill: "none"
  }, /*#__PURE__*/React.createElement("circle", {
    cx: "6",
    cy: "12",
    r: "3",
    stroke: "currentColor",
    strokeWidth: "2"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "18",
    cy: "6",
    r: "3",
    stroke: "currentColor",
    strokeWidth: "2"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "18",
    cy: "18",
    r: "3",
    stroke: "currentColor",
    strokeWidth: "2"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M8.5 10.5l7-3M8.5 13.5l7 3",
    stroke: "currentColor",
    strokeWidth: "2"
  })),
  copy: /*#__PURE__*/React.createElement("svg", {
    viewBox: "0 0 24 24",
    fill: "none"
  }, /*#__PURE__*/React.createElement("rect", {
    x: "8",
    y: "8",
    width: "12",
    height: "13",
    rx: "2",
    stroke: "currentColor",
    strokeWidth: "2"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M16 8V5a2 2 0 00-2-2H6a2 2 0 00-2 2v9a2 2 0 002 2h2",
    stroke: "currentColor",
    strokeWidth: "2"
  })),
  edit: /*#__PURE__*/React.createElement("svg", {
    viewBox: "0 0 24 24",
    fill: "none"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M4 20h4l11-11-4-4L4 16v4z",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinejoin: "round"
  })),
  settings: /*#__PURE__*/React.createElement("svg", {
    viewBox: "0 0 24 24",
    fill: "none"
  }, /*#__PURE__*/React.createElement("circle", {
    cx: "12",
    cy: "12",
    r: "3",
    stroke: "currentColor",
    strokeWidth: "2"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M19.4 15a1.7 1.7 0 00.34 1.87l.06.06a2 2 0 11-2.83 2.83l-.06-.06a1.7 1.7 0 00-1.87-.34 1.7 1.7 0 00-1.03 1.56V21a2 2 0 01-4 0v-.1a1.7 1.7 0 00-1.1-1.56 1.7 1.7 0 00-1.87.34l-.06.06a2 2 0 11-2.83-2.83l.06-.06a1.7 1.7 0 00.34-1.87 1.7 1.7 0 00-1.56-1.03H3a2 2 0 010-4h.1a1.7 1.7 0 001.56-1.1 1.7 1.7 0 00-.34-1.87l-.06-.06a2 2 0 112.83-2.83l.06.06a1.7 1.7 0 001.87.34H9a1.7 1.7 0 001.03-1.56V3a2 2 0 014 0v.1a1.7 1.7 0 001.03 1.56 1.7 1.7 0 001.87-.34l.06-.06a2 2 0 112.83 2.83l-.06.06a1.7 1.7 0 00-.34 1.87V9a1.7 1.7 0 001.56 1.03H21a2 2 0 010 4h-.1a1.7 1.7 0 00-1.5 1z",
    stroke: "currentColor",
    strokeWidth: "2"
  })),
  play: /*#__PURE__*/React.createElement("svg", {
    viewBox: "0 0 24 24",
    fill: "currentColor"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M8 5v14l11-7z"
  })),
  reseller: /*#__PURE__*/React.createElement("svg", {
    viewBox: "0 0 24 24",
    fill: "none"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M3 7l9-4 9 4-9 4-9-4zM3 7v8l9 4 9-4V7",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinejoin: "round"
  })),
  question: /*#__PURE__*/React.createElement("svg", {
    viewBox: "0 0 24 24",
    fill: "none"
  }, /*#__PURE__*/React.createElement("circle", {
    cx: "12",
    cy: "12",
    r: "9",
    stroke: "currentColor",
    strokeWidth: "2"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M9.5 9a2.5 2.5 0 015 0c0 2-2.5 2.5-2.5 4M12 17h.01",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinecap: "round"
  })),
  doc: /*#__PURE__*/React.createElement("svg", {
    viewBox: "0 0 24 24",
    fill: "none"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M6 3h9l4 4v14H6V3z",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinejoin: "round"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M15 3v4h4",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinejoin: "round"
  })),
  shield: /*#__PURE__*/React.createElement("svg", {
    viewBox: "0 0 24 24",
    fill: "none"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M12 3l8 3v6c0 5-3 8-8 9-5-1-8-4-8-9V6l8-3z",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinejoin: "round"
  })),
  logout: /*#__PURE__*/React.createElement("svg", {
    viewBox: "0 0 24 24",
    fill: "none"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M15 4h4a2 2 0 012 2v12a2 2 0 01-2 2h-4M10 16l-4-4 4-4M6 12h12",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  })),
  more: /*#__PURE__*/React.createElement("svg", {
    viewBox: "0 0 24 24",
    fill: "currentColor"
  }, /*#__PURE__*/React.createElement("circle", {
    cx: "5",
    cy: "12",
    r: "2"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "12",
    cy: "12",
    r: "2"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "19",
    cy: "12",
    r: "2"
  })),
  filter: /*#__PURE__*/React.createElement("svg", {
    viewBox: "0 0 24 24",
    fill: "none"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M4 5h16l-6 8v6l-4-2v-4L4 5z",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinejoin: "round"
  })),
  close: /*#__PURE__*/React.createElement("svg", {
    viewBox: "0 0 24 24",
    fill: "none"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M6 6l12 12M18 6L6 18",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinecap: "round"
  })),
  shipping: /*#__PURE__*/React.createElement("svg", {
    viewBox: "0 0 24 24",
    fill: "none"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M3 6h11v10H3zM14 9h4l3 3v4h-7",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinejoin: "round"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "7",
    cy: "18",
    r: "2",
    stroke: "currentColor",
    strokeWidth: "2"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "17",
    cy: "18",
    r: "2",
    stroke: "currentColor",
    strokeWidth: "2"
  })),
  card: /*#__PURE__*/React.createElement("svg", {
    viewBox: "0 0 24 24",
    fill: "none"
  }, /*#__PURE__*/React.createElement("rect", {
    x: "3",
    y: "6",
    width: "18",
    height: "13",
    rx: "2",
    stroke: "currentColor",
    strokeWidth: "2"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M3 10h18",
    stroke: "currentColor",
    strokeWidth: "2"
  })),
  scan: /*#__PURE__*/React.createElement("svg", {
    viewBox: "0 0 24 24",
    fill: "none"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M4 8V5a1 1 0 011-1h3M4 16v3a1 1 0 001 1h3M20 8V5a1 1 0 00-1-1h-3M20 16v3a1 1 0 01-1 1h-3M4 12h16",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinecap: "round"
  })),
  voucher: /*#__PURE__*/React.createElement("svg", {
    viewBox: "0 0 24 24",
    fill: "none"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M3 8a2 2 0 012-2h14a2 2 0 012 2v2a2 2 0 000 4v2a2 2 0 01-2 2H5a2 2 0 01-2-2v-2a2 2 0 000-4V8z",
    stroke: "currentColor",
    strokeWidth: "2"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M10 8v8",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeDasharray: "2 2"
  })),
  coin: /*#__PURE__*/React.createElement("svg", {
    viewBox: "0 0 24 24",
    fill: "none"
  }, /*#__PURE__*/React.createElement("circle", {
    cx: "12",
    cy: "12",
    r: "9",
    stroke: "currentColor",
    strokeWidth: "2"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M12 7v10M9 10c0-1.5 1.3-2 3-2s3 .8 3 2-1.3 2-3 2-3 .5-3 2 1.3 2 3 2 3-.5 3-2",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinecap: "round"
  }))
};

// ─── Striped placeholder ────────────────────────────
function PhStripe({
  label = 'image',
  w = '100%',
  h = '100%',
  style = {}
}) {
  return /*#__PURE__*/React.createElement("div", {
    className: "ph-stripe",
    style: {
      width: w,
      height: h,
      ...style
    }
  }, label);
}

// ─── Bottom tab bar ─────────────────────────────────
function TabBar({
  active,
  onNavigate,
  cartCount = 0,
  t
}) {
  const tabs = [{
    id: 'home',
    icon: SI_ICONS.home,
    iconF: SI_ICONS.homeF,
    label: t.tab_home
  }, {
    id: 'products',
    icon: SI_ICONS.grid,
    iconF: SI_ICONS.gridF,
    label: t.tab_products
  }, {
    id: 'orders',
    icon: SI_ICONS.box,
    iconF: SI_ICONS.boxF,
    label: t.tab_orders
  }, {
    id: 'account',
    icon: SI_ICONS.user,
    iconF: SI_ICONS.userF,
    label: t.tab_account
  }];
  return /*#__PURE__*/React.createElement("div", {
    className: "tabbar"
  }, tabs.map(tab => /*#__PURE__*/React.createElement("div", {
    key: tab.id,
    className: 'tabbar-item tap ' + (active === tab.id ? 'active' : ''),
    onClick: () => onNavigate(tab.id)
  }, /*#__PURE__*/React.createElement("div", {
    className: "ic-wrap"
  }, /*#__PURE__*/React.createElement("div", {
    className: "ic"
  }, active === tab.id ? tab.iconF : tab.icon)), /*#__PURE__*/React.createElement("span", null, tab.label))));
}

// ─── App bar ────────────────────────────────────────
function AppBar({
  title,
  onBack,
  right,
  transparent = false,
  small = false
}) {
  return /*#__PURE__*/React.createElement("div", {
    className: 'appbar' + (transparent ? ' transparent' : '')
  }, onBack && /*#__PURE__*/React.createElement("button", {
    className: "ic-btn",
    onClick: onBack
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 22,
      height: 22,
      display: 'flex'
    }
  }, SI_ICONS.arrowL)), /*#__PURE__*/React.createElement("div", {
    className: small ? 'title-sm' : 'title'
  }, title), right);
}

// ─── Sticky bottom CTA bar ──────────────────────────
function BottomBar({
  children
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '12px 16px 16px',
      background: 'var(--si-card)',
      borderTop: '1px solid var(--si-line)',
      display: 'flex',
      gap: 10
    }
  }, children);
}

// ─── Onboarding progress dots ───────────────────────
function Dots({
  count,
  active
}) {
  return /*#__PURE__*/React.createElement("div", {
    className: "intro-dots"
  }, Array.from({
    length: count
  }).map((_, i) => /*#__PURE__*/React.createElement("span", {
    key: i,
    className: i === active ? 'active' : ''
  })));
}

// ─── Product card (grid) ────────────────────────────
function ProductCard({
  product,
  onClick,
  t,
  lang
}) {
  return /*#__PURE__*/React.createElement("div", {
    className: "prod-card tap",
    onClick: () => onClick && onClick(product)
  }, /*#__PURE__*/React.createElement("div", {
    className: "prod-img"
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 56
    }
  }, product.emoji), product.badge && /*#__PURE__*/React.createElement("span", {
    className: "prod-badge"
  }, product.badge), /*#__PURE__*/React.createElement("div", {
    className: "prod-fav",
    onClick: e => e.stopPropagation()
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 14,
      height: 14,
      display: 'flex',
      color: 'var(--si-mute)'
    }
  }, SI_ICONS.heart))), /*#__PURE__*/React.createElement("div", {
    className: "prod-body"
  }, /*#__PURE__*/React.createElement("div", {
    className: "prod-name"
  }, product.name), /*#__PURE__*/React.createElement("div", {
    className: "prod-price-row"
  }, /*#__PURE__*/React.createElement("span", {
    className: "prod-price"
  }, "NT$", product.price), product.orig && /*#__PURE__*/React.createElement("span", {
    className: "prod-price-orig"
  }, "NT$", product.orig)), /*#__PURE__*/React.createElement("div", {
    className: "prod-meta"
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--si-yellow)',
      width: 10,
      height: 10,
      display: 'flex'
    }
  }, SI_ICONS.star), /*#__PURE__*/React.createElement("span", null, product.rating), /*#__PURE__*/React.createElement("span", null, "\xB7"), /*#__PURE__*/React.createElement("span", null, product.sold, " sold"))));
}

// ─── Toast ─────────────────────────────────────────
function Toast({
  message,
  onDone
}) {
  React.useEffect(() => {
    const t = setTimeout(() => onDone(), 1800);
    return () => clearTimeout(t);
  }, [message]);
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      bottom: 80,
      left: '50%',
      transform: 'translateX(-50%)',
      zIndex: 50,
      background: 'rgba(20,18,15,0.92)',
      color: '#fff',
      padding: '10px 18px',
      borderRadius: 999,
      fontSize: 13,
      fontWeight: 600,
      animation: 'scrIn 200ms',
      whiteSpace: 'nowrap'
    }
  }, message);
}
Object.assign(window, {
  SI_ICONS,
  PhStripe,
  TabBar,
  AppBar,
  BottomBar,
  Dots,
  ProductCard,
  Toast
});

export { SI_ICONS, PhStripe, TabBar, AppBar, BottomBar, Dots, ProductCard, Toast };
