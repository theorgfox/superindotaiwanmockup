import React from 'react';
import { SI_I18N, SI_CATEGORIES, SI_CITIES } from '../data/appData.js';
import { SI_ICONS, PhStripe, TabBar, AppBar, BottomBar, Dots, ProductCard, Toast } from './UIComponents.jsx';

function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/* ════════════════════════════════════════════════════
   Onboarding screens — splash, intro, language, login,
   OTP, location, categories, permissions
   ════════════════════════════════════════════════════ */

// ─── SPLASH ─────────────────────────────────────────
function ScrSplash({
  nav,
  t
}) {
  React.useEffect(() => {
    const id = setTimeout(() => nav.go('intro'), 2000);
    return () => clearTimeout(id);
  }, []);
  return /*#__PURE__*/React.createElement("div", {
    className: "scr scr-transition"
  }, /*#__PURE__*/React.createElement("div", {
    className: "splash"
  }, /*#__PURE__*/React.createElement("div", {
    className: "splash-logo"
  }, /*#__PURE__*/React.createElement("img", {
    src: window.SI_LOGO_URL,
    alt: "Super Indo",
    style: {
      width: 76,
      height: 76,
      objectFit: 'contain'
    }
  })), /*#__PURE__*/React.createElement("div", {
    className: "splash-title"
  }, "Super", /*#__PURE__*/React.createElement("em", null, "Indo"), /*#__PURE__*/React.createElement("br", null), "Taiwan"), /*#__PURE__*/React.createElement("div", {
    className: "splash-tagline"
  }, t.splash_tagline), /*#__PURE__*/React.createElement("div", {
    className: "splash-loader"
  })));
}

// ─── INTRO CAROUSEL ────────────────────────────────
function ScrIntro({
  nav,
  t
}) {
  const [step, setStep] = React.useState(0);
  const slides = [{
    ill: 'noodle',
    key: 'intro1'
  }, {
    ill: 'coin',
    key: 'intro2'
  }, {
    ill: 'globe',
    key: 'intro3'
  }, {
    ill: 'community',
    key: 'intro4'
  }];
  const s = slides[step];
  const last = step === slides.length - 1;
  return /*#__PURE__*/React.createElement("div", {
    className: "scr scr-transition"
  }, /*#__PURE__*/React.createElement("button", {
    className: "intro-skip tap",
    onClick: () => nav.go('language')
  }, t.skip), /*#__PURE__*/React.createElement("div", {
    className: "onb",
    style: {
      paddingTop: 24
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "onb-illus",
    key: step
  }, /*#__PURE__*/React.createElement(IntroIllustration, {
    kind: s.ill
  })), /*#__PURE__*/React.createElement(Dots, {
    count: slides.length,
    active: step
  }), /*#__PURE__*/React.createElement("h1", {
    className: "onb-title"
  }, t[s.key + '_title']), /*#__PURE__*/React.createElement("p", {
    className: "onb-sub"
  }, t[s.key + '_sub']), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 10
    }
  }, step > 0 && /*#__PURE__*/React.createElement("button", {
    className: "btn btn-ghost",
    onClick: () => setStep(step - 1),
    style: {
      width: 60
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 18,
      height: 18,
      display: 'flex'
    }
  }, SI_ICONS.arrowL)), /*#__PURE__*/React.createElement("button", {
    className: "btn btn-red btn-block btn-lg",
    onClick: () => last ? nav.go('language') : setStep(step + 1)
  }, last ? t.get_started : t.next, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 16,
      height: 16,
      display: 'flex'
    }
  }, SI_ICONS.arrowR)))));
}
function IntroIllustration({
  kind
}) {
  // Abstract SVG illustrations using brand colors
  const common = {
    width: 240,
    height: 200
  };
  if (kind === 'noodle') return /*#__PURE__*/React.createElement("svg", _extends({}, common, {
    viewBox: "0 0 240 200"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "120",
    cy: "110",
    r: "78",
    fill: "#D81A1D",
    opacity: "0.08"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "120",
    cy: "110",
    r: "56",
    fill: "#D81A1D"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M75 110 Q90 95 105 110 T135 110 T165 110",
    stroke: "#E9A514",
    strokeWidth: "4",
    fill: "none",
    strokeLinecap: "round"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M75 122 Q90 107 105 122 T135 122 T165 122",
    stroke: "#E9A514",
    strokeWidth: "4",
    fill: "none",
    strokeLinecap: "round"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M75 134 Q90 119 105 134 T135 134 T165 134",
    stroke: "#fff",
    strokeWidth: "3",
    fill: "none",
    strokeLinecap: "round",
    opacity: "0.7"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M105 70 Q100 55 110 50 Q120 45 115 30",
    stroke: "#fff",
    strokeWidth: "3",
    fill: "none",
    strokeLinecap: "round",
    opacity: "0.8"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M125 70 Q130 55 120 50 Q110 45 115 30",
    stroke: "#fff",
    strokeWidth: "3",
    fill: "none",
    strokeLinecap: "round",
    opacity: "0.5"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M140 75 Q135 60 145 55",
    stroke: "#fff",
    strokeWidth: "3",
    fill: "none",
    strokeLinecap: "round",
    opacity: "0.6"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "40",
    cy: "60",
    r: "3",
    fill: "#E9A514"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "200",
    cy: "50",
    r: "4",
    fill: "#D81A1D",
    opacity: "0.5"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "210",
    cy: "150",
    r: "3",
    fill: "#E9A514"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "35",
    cy: "160",
    r: "2.5",
    fill: "#D81A1D",
    opacity: "0.5"
  }));
  if (kind === 'coin') return /*#__PURE__*/React.createElement("svg", _extends({}, common, {
    viewBox: "0 0 240 200"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "120",
    cy: "110",
    r: "85",
    fill: "#E9A514",
    opacity: "0.1"
  }), /*#__PURE__*/React.createElement("ellipse", {
    cx: "120",
    cy: "150",
    rx: "50",
    ry: "14",
    fill: "#b88003"
  }), /*#__PURE__*/React.createElement("rect", {
    x: "70",
    y: "115",
    width: "100",
    height: "35",
    fill: "#E9A514"
  }), /*#__PURE__*/React.createElement("ellipse", {
    cx: "120",
    cy: "115",
    rx: "50",
    ry: "14",
    fill: "#F5C800"
  }), /*#__PURE__*/React.createElement("text", {
    x: "120",
    y: "122",
    textAnchor: "middle",
    fontFamily: "Oswald",
    fontSize: "14",
    fontWeight: "700",
    fill: "#7a5400"
  }, "POINT"), /*#__PURE__*/React.createElement("ellipse", {
    cx: "90",
    cy: "100",
    rx: "38",
    ry: "11",
    fill: "#b88003"
  }), /*#__PURE__*/React.createElement("rect", {
    x: "52",
    y: "75",
    width: "76",
    height: "25",
    fill: "#E9A514"
  }), /*#__PURE__*/React.createElement("ellipse", {
    cx: "90",
    cy: "75",
    rx: "38",
    ry: "11",
    fill: "#F5C800"
  }), /*#__PURE__*/React.createElement("text", {
    x: "90",
    y: "80",
    textAnchor: "middle",
    fontFamily: "Oswald",
    fontSize: "11",
    fontWeight: "700",
    fill: "#7a5400"
  }, "100"), /*#__PURE__*/React.createElement("path", {
    d: "M180 50 l3 8 8 3-8 3-3 8-3-8-8-3 8-3z",
    fill: "#D81A1D"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M40 70 l2 5 5 2-5 2-2 5-2-5-5-2 5-2z",
    fill: "#E9A514"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "200",
    cy: "160",
    r: "3",
    fill: "#D81A1D"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "30",
    cy: "140",
    r: "3",
    fill: "#E9A514"
  }));
  if (kind === 'globe') return /*#__PURE__*/React.createElement("svg", _extends({}, common, {
    viewBox: "0 0 240 200"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "120",
    cy: "110",
    r: "80",
    fill: "#D81A1D",
    opacity: "0.08"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "120",
    cy: "110",
    r: "62",
    fill: "#D81A1D"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "120",
    cy: "110",
    r: "62",
    fill: "none",
    stroke: "#fff",
    strokeWidth: "2",
    opacity: "0.4"
  }), /*#__PURE__*/React.createElement("ellipse", {
    cx: "120",
    cy: "110",
    rx: "62",
    ry: "22",
    fill: "none",
    stroke: "#fff",
    strokeWidth: "2",
    opacity: "0.5"
  }), /*#__PURE__*/React.createElement("ellipse", {
    cx: "120",
    cy: "110",
    rx: "22",
    ry: "62",
    fill: "none",
    stroke: "#fff",
    strokeWidth: "2",
    opacity: "0.5"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M58 110 Q120 80 182 110",
    stroke: "#fff",
    strokeWidth: "2",
    opacity: "0.5",
    fill: "none"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M58 110 Q120 140 182 110",
    stroke: "#fff",
    strokeWidth: "2",
    opacity: "0.5",
    fill: "none"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "155",
    cy: "80",
    r: "6",
    fill: "#E9A514"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "155",
    cy: "80",
    r: "2",
    fill: "#fff"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "85",
    cy: "125",
    r: "6",
    fill: "#E9A514"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "85",
    cy: "125",
    r: "2",
    fill: "#fff"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M85 125 Q120 60 155 80",
    stroke: "#E9A514",
    strokeWidth: "2",
    fill: "none",
    strokeDasharray: "3 3"
  }));
  // community
  return /*#__PURE__*/React.createElement("svg", _extends({}, common, {
    viewBox: "0 0 240 200"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "120",
    cy: "110",
    r: "82",
    fill: "#D81A1D",
    opacity: "0.08"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "120",
    cy: "100",
    r: "22",
    fill: "#D81A1D"
  }), /*#__PURE__*/React.createElement("rect", {
    x: "98",
    y: "120",
    width: "44",
    height: "36",
    rx: "22",
    fill: "#D81A1D"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "68",
    cy: "115",
    r: "18",
    fill: "#E9A514"
  }), /*#__PURE__*/React.createElement("rect", {
    x: "50",
    y: "132",
    width: "36",
    height: "30",
    rx: "18",
    fill: "#E9A514"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "172",
    cy: "115",
    r: "18",
    fill: "#E9A514"
  }), /*#__PURE__*/React.createElement("rect", {
    x: "154",
    y: "132",
    width: "36",
    height: "30",
    rx: "18",
    fill: "#E9A514"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "60",
    cy: "62",
    r: "14",
    fill: "#fff",
    stroke: "#D81A1D",
    strokeWidth: "2"
  }), /*#__PURE__*/React.createElement("text", {
    x: "60",
    y: "68",
    textAnchor: "middle",
    fontSize: "14"
  }, "\uD83D\uDCAC"), /*#__PURE__*/React.createElement("circle", {
    cx: "180",
    cy: "60",
    r: "14",
    fill: "#fff",
    stroke: "#E9A514",
    strokeWidth: "2"
  }), /*#__PURE__*/React.createElement("text", {
    x: "180",
    y: "66",
    textAnchor: "middle",
    fontSize: "14"
  }, "\u2764\uFE0F"));
}

// ─── LANGUAGE PICKER ───────────────────────────────
function ScrLanguage({
  nav,
  t,
  lang,
  setLang
}) {
  const opts = [{
    code: 'id',
    name: 'Bahasa Indonesia',
    sub: 'Indonesia',
    flag: '🇮🇩'
  }, {
    code: 'zh',
    name: '繁體中文',
    sub: 'Traditional Chinese',
    flag: '🇹🇼'
  }, {
    code: 'en',
    name: 'English',
    sub: 'English',
    flag: '🇬🇧'
  }];
  return /*#__PURE__*/React.createElement("div", {
    className: "scr scr-transition"
  }, /*#__PURE__*/React.createElement("div", {
    className: "onb",
    style: {
      paddingTop: 24
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      marginBottom: 28
    }
  }, /*#__PURE__*/React.createElement("h1", {
    className: "onb-title"
  }, t.pick_lang), /*#__PURE__*/React.createElement("p", {
    className: "onb-sub",
    style: {
      marginBottom: 0
    }
  }, t.pick_lang_sub)), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 10,
      flex: 1
    }
  }, opts.map(o => /*#__PURE__*/React.createElement("div", {
    key: o.code,
    className: 'tap card ' + (lang === o.code ? '' : ''),
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 14,
      borderColor: lang === o.code ? 'var(--si-red)' : 'var(--si-line)',
      background: lang === o.code ? 'var(--si-red-tint)' : 'var(--si-card)',
      borderWidth: 1.5
    },
    onClick: () => setLang(o.code)
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 32
    }
  }, o.flag), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 15,
      fontWeight: 700,
      color: 'var(--si-text)'
    }
  }, o.name), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      color: 'var(--si-text-2)',
      marginTop: 2
    }
  }, o.sub)), /*#__PURE__*/React.createElement("div", {
    style: {
      width: 22,
      height: 22,
      borderRadius: '50%',
      border: '2px solid ' + (lang === o.code ? 'var(--si-red)' : 'var(--si-line-strong)'),
      background: lang === o.code ? 'var(--si-red)' : 'transparent',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: '#fff'
    }
  }, lang === o.code && /*#__PURE__*/React.createElement("span", {
    style: {
      width: 12,
      height: 12,
      display: 'flex'
    }
  }, SI_ICONS.check))))), /*#__PURE__*/React.createElement("button", {
    className: "btn btn-red btn-block btn-lg",
    style: {
      marginTop: 20
    },
    onClick: () => nav.go('login')
  }, t.continue)));
}

// ─── LOGIN ─────────────────────────────────────────
function ScrLogin({
  nav,
  t,
  lang
}) {
  const [phone, setPhone] = React.useState('');
  const [mode, setMode] = React.useState('login'); // 'login' | 'signup'
  const isSignup = mode === 'signup';
  return /*#__PURE__*/React.createElement("div", {
    className: "scr scr-transition"
  }, /*#__PURE__*/React.createElement("button", {
    className: "ic-btn tap",
    onClick: () => nav.go('language'),
    style: {
      position: 'absolute',
      top: 14,
      left: 12,
      width: 38,
      height: 38,
      borderRadius: '50%',
      background: 'transparent',
      border: 0,
      color: 'var(--si-text)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 10
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 22,
      height: 22,
      display: 'flex'
    }
  }, SI_ICONS.arrowL)), /*#__PURE__*/React.createElement("div", {
    className: "onb",
    style: {
      paddingTop: 56
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      marginBottom: 24
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 72,
      height: 72,
      marginBottom: 18,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: window.SI_LOGO_URL,
    alt: "Super Indo",
    style: {
      width: 72,
      height: 72,
      objectFit: 'contain'
    }
  })), /*#__PURE__*/React.createElement("h1", {
    className: "onb-title",
    style: {
      marginBottom: 6
    }
  }, isSignup ? t.sign_up || 'Sign Up' : t.welcome), /*#__PURE__*/React.createElement("p", {
    className: "onb-sub"
  }, t.welcome_sub)), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 14
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "field-label"
  }, t.phone_label), /*#__PURE__*/React.createElement("div", {
    className: "input-group"
  }, /*#__PURE__*/React.createElement("span", {
    className: "prefix"
  }, "\uD83C\uDDF9\uD83C\uDDFC +886"), /*#__PURE__*/React.createElement("input", {
    className: "input",
    type: "tel",
    placeholder: t.phone_placeholder,
    value: phone,
    onChange: e => setPhone(e.target.value)
  }))), /*#__PURE__*/React.createElement("button", {
    className: "btn btn-red btn-block btn-lg",
    onClick: () => nav.go('otp', {
      phone
    })
  }, t.login_phone, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 16,
      height: 16,
      display: 'flex'
    }
  }, SI_ICONS.arrowR))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 10,
      margin: '22px 0 18px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      height: 1,
      background: 'var(--si-line)'
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 11,
      color: 'var(--si-mute)',
      fontWeight: 600,
      letterSpacing: 0.04
    }
  }, t.or_continue), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      height: 1,
      background: 'var(--si-line)'
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 10
    }
  }, /*#__PURE__*/React.createElement("button", {
    className: "tap",
    onClick: () => nav.go('location'),
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 10,
      background: '#fff',
      color: '#3c4043',
      border: '1.5px solid var(--si-line-strong)',
      borderRadius: 999,
      padding: '13px 18px',
      fontSize: 14,
      fontWeight: 700,
      cursor: 'pointer'
    }
  }, /*#__PURE__*/React.createElement("svg", {
    width: "20",
    height: "20",
    viewBox: "0 0 48 48"
  }, /*#__PURE__*/React.createElement("path", {
    fill: "#FFC107",
    d: "M43.6 20.5H42V20.4H24v7.2h11.3c-1.5 4.2-5.5 7.2-10.3 7.2A11 11 0 0 1 13 24a11 11 0 0 1 18.6-7.9l5.1-5.1A18.2 18.2 0 0 0 24 6 18 18 0 1 0 24 42c9.9 0 18-7.4 18-18 0-1.2-.1-2.3-.4-3.5z"
  }), /*#__PURE__*/React.createElement("path", {
    fill: "#FF3D00",
    d: "M8.3 15.7l5.9 4.4A11 11 0 0 1 24 13a11 11 0 0 1 7.6 2.9l5.1-5.1A18.2 18.2 0 0 0 24 6 18 18 0 0 0 8.3 15.7z"
  }), /*#__PURE__*/React.createElement("path", {
    fill: "#4CAF50",
    d: "M24 42a18 18 0 0 0 12.2-4.7l-5.6-4.7A10.9 10.9 0 0 1 24 35c-4.8 0-8.8-3-10.3-7.2L7.8 32.4A18 18 0 0 0 24 42z"
  }), /*#__PURE__*/React.createElement("path", {
    fill: "#1976D2",
    d: "M43.6 20.5H42V20.4H24v7.2h11.3a11.1 11.1 0 0 1-3.7 5.2l5.6 4.7c-.4.4 6-4.4 6-13.5 0-1.2-.1-2.3-.4-3.5z"
  })), /*#__PURE__*/React.createElement("span", null, lang === 'zh' ? '使用 Google 繼續' : lang === 'en' ? 'Continue with Google' : 'Lanjut dengan Google')), /*#__PURE__*/React.createElement("button", {
    className: "tap",
    onClick: () => nav.go('location'),
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 10,
      background: '#06C755',
      color: '#fff',
      border: 0,
      borderRadius: 999,
      padding: '13px 18px',
      fontSize: 14,
      fontWeight: 700,
      cursor: 'pointer',
      boxShadow: '0 4px 12px rgba(6, 199, 85, 0.25)'
    }
  }, /*#__PURE__*/React.createElement("svg", {
    width: "22",
    height: "22",
    viewBox: "0 0 24 24"
  }, /*#__PURE__*/React.createElement("path", {
    fill: "#fff",
    d: "M19.4 4H4.6A2.6 2.6 0 0 0 2 6.6v8.5c0 1.4 1.2 2.6 2.6 2.6h2.8v3.4c0 .5.5.8 1 .5l4.6-3.1c.2-.2.5-.2.8-.2h5.6A2.6 2.6 0 0 0 22 15.6V6.6A2.6 2.6 0 0 0 19.4 4z"
  }), /*#__PURE__*/React.createElement("path", {
    fill: "#06C755",
    d: "M7 9v4.5c0 .3-.2.5-.5.5H6c-.3 0-.5-.2-.5-.5V9c0-.3.2-.5.5-.5h.5c.3 0 .5.2.5.5zm2.6 0v4.5c0 .3-.2.5-.5.5h-.4c-.3 0-.5-.2-.5-.5V9c0-.3.2-.5.5-.5h.4c.3 0 .5.2.5.5zm5 0v4.5c0 .3-.2.5-.5.5h-.5l-2.3-3.1v2.6c0 .3-.2.5-.5.5h-.4c-.3 0-.5-.2-.5-.5V9c0-.3.2-.5.5-.5h.5l2.3 3.1V9c0-.3.2-.5.5-.5h.4c.3 0 .5.2.5.5zm4 0v.4c0 .3-.2.5-.5.5h-1.8v.8h1.8c.3 0 .5.2.5.5v.4c0 .3-.2.5-.5.5h-1.8v.8h1.8c.3 0 .5.2.5.5v.4c0 .3-.2.5-.5.5h-2.7c-.3 0-.5-.2-.5-.5V9c0-.3.2-.5.5-.5h2.7c.3 0 .5.2.5.5z"
  })), /*#__PURE__*/React.createElement("span", null, lang === 'zh' ? '使用 LINE 繼續' : lang === 'en' ? 'Continue with LINE' : 'Lanjut dengan LINE'))), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 'auto',
      paddingTop: 20,
      textAlign: 'center',
      fontSize: 13,
      color: 'var(--si-text-2)'
    }
  }, isSignup ? t.have_account : t.no_account, ' ', /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--si-red)',
      fontWeight: 700,
      cursor: 'pointer'
    },
    onClick: () => setMode(isSignup ? 'login' : 'signup')
  }, isSignup ? t.log_in : t.sign_up))));
}

// ─── OTP ───────────────────────────────────────────
function ScrOTP({
  nav,
  t,
  params
}) {
  const [code, setCode] = React.useState(['', '', '', '', '', '']);
  const [countdown, setCountdown] = React.useState(45);
  const inputs = React.useRef([]);
  const phone = (params === null || params === void 0 ? void 0 : params.phone) || '912345678';
  React.useEffect(() => {
    const id = setInterval(() => setCountdown(c => Math.max(0, c - 1)), 1000);
    return () => clearInterval(id);
  }, []);
  const setDigit = (i, v) => {
    var _inputs$current;
    const nc = [...code];
    nc[i] = v.slice(-1);
    setCode(nc);
    if (v && i < 5) (_inputs$current = inputs.current[i + 1]) === null || _inputs$current === void 0 || _inputs$current.focus();
    // auto-submit if filled
    if (i === 5 && v && nc.every(d => d)) {
      setTimeout(() => nav.go('location'), 350);
    }
  };
  const onKey = (i, e) => {
    var _inputs$current2;
    if (e.key === 'Backspace' && !code[i] && i > 0) (_inputs$current2 = inputs.current[i - 1]) === null || _inputs$current2 === void 0 || _inputs$current2.focus();
  };
  const filled = code.every(d => d !== '');
  return /*#__PURE__*/React.createElement("div", {
    className: "scr scr-transition"
  }, /*#__PURE__*/React.createElement("button", {
    className: "ic-btn tap",
    onClick: () => nav.back(),
    style: {
      position: 'absolute',
      top: 14,
      left: 12,
      width: 38,
      height: 38,
      borderRadius: '50%',
      background: 'transparent',
      border: 0,
      color: 'var(--si-text)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 10
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 22,
      height: 22,
      display: 'flex'
    }
  }, SI_ICONS.arrowL)), /*#__PURE__*/React.createElement("div", {
    className: "onb",
    style: {
      paddingTop: 56
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      marginBottom: 28
    }
  }, /*#__PURE__*/React.createElement("h1", {
    className: "onb-title"
  }, t.otp_title), /*#__PURE__*/React.createElement("p", {
    className: "onb-sub",
    style: {
      marginBottom: 0
    }
  }, t.otp_sub, " ", /*#__PURE__*/React.createElement("strong", {
    style: {
      color: 'var(--si-text)'
    }
  }, "+886 ", phone))), /*#__PURE__*/React.createElement("div", {
    className: "otp-row",
    style: {
      marginBottom: 24
    }
  }, code.map((d, i) => /*#__PURE__*/React.createElement("input", {
    key: i,
    ref: el => inputs.current[i] = el,
    className: 'otp-box ' + (d ? 'filled' : ''),
    style: {
      outline: 'none',
      textAlign: 'center'
    },
    value: d,
    onChange: e => setDigit(i, e.target.value.replace(/\D/g, '')),
    onKeyDown: e => onKey(i, e),
    maxLength: 1,
    inputMode: "numeric"
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: 'center',
      fontSize: 13,
      color: 'var(--si-text-2)'
    }
  }, countdown > 0 ? /*#__PURE__*/React.createElement(React.Fragment, null, t.resend_in, " ", /*#__PURE__*/React.createElement("strong", {
    style: {
      color: 'var(--si-text)'
    }
  }, countdown, "s")) : /*#__PURE__*/React.createElement("span", {
    className: "tap",
    style: {
      color: 'var(--si-red)',
      fontWeight: 700
    },
    onClick: () => setCountdown(45)
  }, t.resend)), /*#__PURE__*/React.createElement("button", {
    className: "btn btn-red btn-block btn-lg",
    style: {
      marginTop: 'auto',
      opacity: filled ? 1 : 0.45,
      pointerEvents: filled ? 'auto' : 'none'
    },
    onClick: () => nav.go('location')
  }, t.verify)));
}

// ─── LOCATION PICKER ───────────────────────────────
function ScrLocation({
  nav,
  t,
  lang,
  setLocation
}) {
  const [picked, setPicked] = React.useState(null);
  const [search, setSearch] = React.useState('');
  const filtered = SI_CITIES.filter(c => !search || c.name.toLowerCase().includes(search.toLowerCase()) || c.en.toLowerCase().includes(search.toLowerCase()) || c.zh.includes(search));
  return /*#__PURE__*/React.createElement("div", {
    className: "scr scr-transition"
  }, /*#__PURE__*/React.createElement("button", {
    className: "ic-btn tap",
    onClick: () => nav.back(),
    style: {
      position: 'absolute',
      top: 14,
      left: 12,
      width: 38,
      height: 38,
      borderRadius: '50%',
      background: 'transparent',
      border: 0,
      color: 'var(--si-text)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 10
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 22,
      height: 22,
      display: 'flex'
    }
  }, SI_ICONS.arrowL)), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '54px 24px 12px',
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement("h1", {
    className: "onb-title",
    style: {
      marginBottom: 6
    }
  }, t.loc_title), /*#__PURE__*/React.createElement("p", {
    className: "onb-sub",
    style: {
      marginBottom: 14
    }
  }, t.loc_sub), /*#__PURE__*/React.createElement("button", {
    className: "card tap",
    onClick: () => {
      setPicked(SI_CITIES[0]);
      setLocation && setLocation(SI_CITIES[0]);
      nav.go('preferences');
    },
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 12,
      marginBottom: 10,
      background: 'var(--si-yellow-tint)',
      borderColor: 'var(--si-yellow)',
      borderWidth: 1.5,
      color: 'var(--si-text)',
      textAlign: 'left',
      width: '100%'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 38,
      height: 38,
      borderRadius: 12,
      background: 'var(--si-yellow)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: '#111'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 22,
      height: 22,
      display: 'flex'
    }
  }, SI_ICONS.loc)), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 14,
      fontWeight: 700
    }
  }, t.loc_use_current), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      color: 'var(--si-text-2)',
      marginTop: 2
    }
  }, "GPS \xB7 Cepat & otomatis"))), /*#__PURE__*/React.createElement("div", {
    className: "input-group"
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
    className: "input",
    placeholder: t.loc_search,
    value: search,
    onChange: e => setSearch(e.target.value)
  }))), /*#__PURE__*/React.createElement("div", {
    className: "scr-body",
    style: {
      padding: '4px 24px 16px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 6
    }
  }, filtered.map(c => /*#__PURE__*/React.createElement("div", {
    key: c.name,
    className: "tap",
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 12,
      padding: '12px 14px',
      background: 'var(--si-card)',
      borderRadius: 12,
      border: '1.5px solid ' + ((picked === null || picked === void 0 ? void 0 : picked.name) === c.name ? 'var(--si-red)' : 'var(--si-line)'),
      transition: 'border-color 0.15s, background 0.15s',
      backgroundColor: (picked === null || picked === void 0 ? void 0 : picked.name) === c.name ? 'var(--si-red-tint)' : 'var(--si-card)'
    },
    onClick: () => {
      setPicked(c);
      setLocation && setLocation(c);
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 24
    }
  }, c.emoji), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 14,
      fontWeight: 700,
      color: 'var(--si-text)'
    }
  }, lang === 'zh' ? c.zh : c.en), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      color: 'var(--si-text-2)'
    }
  }, lang === 'zh' ? c.en : c.zh)), (picked === null || picked === void 0 ? void 0 : picked.name) === c.name && /*#__PURE__*/React.createElement("div", {
    style: {
      width: 22,
      height: 22,
      borderRadius: '50%',
      background: 'var(--si-red)',
      color: '#fff',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 13,
      height: 13,
      display: 'flex'
    }
  }, SI_ICONS.check)))))), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '12px 24px 18px',
      background: 'var(--si-card)',
      borderTop: '1px solid var(--si-line)'
    }
  }, /*#__PURE__*/React.createElement("button", {
    className: "btn btn-red btn-block btn-lg",
    style: {
      opacity: picked ? 1 : 0.45,
      pointerEvents: picked ? 'auto' : 'none'
    },
    onClick: () => nav.go('preferences')
  }, picked ? `${t.continue} → ${lang === 'zh' ? picked.zh : picked.en}` : t.continue)));
}

// ─── CATEGORY PREFERENCES ──────────────────────────
function ScrPreferences({
  nav,
  t,
  lang,
  setPrefs
}) {
  const [picked, setPicked] = React.useState({});
  const toggle = id => setPicked(p => ({
    ...p,
    [id]: !p[id]
  }));
  const count = Object.values(picked).filter(Boolean).length;
  const enough = count >= 3;
  return /*#__PURE__*/React.createElement("div", {
    className: "scr scr-transition"
  }, /*#__PURE__*/React.createElement("button", {
    className: "ic-btn tap",
    onClick: () => nav.back(),
    style: {
      position: 'absolute',
      top: 14,
      left: 12,
      width: 38,
      height: 38,
      borderRadius: '50%',
      background: 'transparent',
      border: 0,
      color: 'var(--si-text)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 10
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 22,
      height: 22,
      display: 'flex'
    }
  }, SI_ICONS.arrowL)), /*#__PURE__*/React.createElement("button", {
    className: "intro-skip tap",
    onClick: () => nav.go('permissions')
  }, t.skip), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '54px 24px 8px',
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement("h1", {
    className: "onb-title",
    style: {
      marginBottom: 6
    }
  }, t.pref_title), /*#__PURE__*/React.createElement("p", {
    className: "onb-sub",
    style: {
      marginBottom: 8
    }
  }, t.pref_sub), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      fontWeight: 700,
      color: enough ? 'var(--si-success)' : 'var(--si-text-2)'
    }
  }, count, " / 3+ ", lang === 'zh' ? '已選' : lang === 'en' ? 'selected' : 'dipilih')), /*#__PURE__*/React.createElement("div", {
    className: "scr-body",
    style: {
      padding: '8px 24px 16px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: 10
    }
  }, SI_CATEGORIES.map(c => {
    const on = !!picked[c.id];
    return /*#__PURE__*/React.createElement("div", {
      key: c.id,
      className: "tap",
      onClick: () => toggle(c.id),
      style: {
        padding: '14px 10px',
        borderRadius: 14,
        border: '1.5px solid ' + (on ? 'var(--si-red)' : 'var(--si-line)'),
        background: on ? 'var(--si-red-tint)' : 'var(--si-card)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 8,
        position: 'relative'
      }
    }, on && /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        top: 6,
        right: 6,
        width: 18,
        height: 18,
        borderRadius: '50%',
        background: 'var(--si-red)',
        color: '#fff',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        width: 12,
        height: 12,
        display: 'flex'
      }
    }, SI_ICONS.check)), /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 28
      }
    }, c.icon), /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 11,
        fontWeight: 700,
        textAlign: 'center',
        lineHeight: 1.2,
        color: 'var(--si-text)'
      }
    }, c.name[lang]));
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '12px 24px 18px',
      background: 'var(--si-card)',
      borderTop: '1px solid var(--si-line)'
    }
  }, /*#__PURE__*/React.createElement("button", {
    className: "btn btn-red btn-block btn-lg",
    style: {
      opacity: enough ? 1 : 0.45,
      pointerEvents: enough ? 'auto' : 'none'
    },
    onClick: () => {
      setPrefs && setPrefs(picked);
      nav.go('permissions');
    }
  }, t.continue)));
}

// ─── PERMISSIONS ───────────────────────────────────
function ScrPermissions({
  nav,
  t
}) {
  const [step, setStep] = React.useState(0);
  const perms = [{
    key: 'notif',
    icon: '🔔',
    color: '#D81A1D'
  }, {
    key: 'loc',
    icon: '📍',
    color: '#E9A514'
  }];
  const p = perms[step];
  const done = () => {
    if (step < perms.length - 1) setStep(step + 1);else nav.go('home');
  };
  return /*#__PURE__*/React.createElement("div", {
    className: "scr scr-transition"
  }, /*#__PURE__*/React.createElement("div", {
    className: "onb",
    style: {
      paddingTop: 24
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      marginBottom: 24
    }
  }, /*#__PURE__*/React.createElement("h1", {
    className: "onb-title"
  }, t.perm_title), /*#__PURE__*/React.createElement("p", {
    className: "onb-sub",
    style: {
      marginBottom: 0
    }
  }, t.perm_sub)), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 130,
      height: 130,
      borderRadius: '50%',
      background: p.color,
      color: '#fff',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: 64,
      marginBottom: 24,
      boxShadow: '0 20px 60px ' + p.color + '40',
      animation: 'pop 400ms cubic-bezier(0.34, 1.56, 0.64, 1)',
      position: 'relative'
    },
    key: step
  }, p.icon, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: -8,
      borderRadius: '50%',
      border: '2px solid ' + p.color,
      opacity: 0.3,
      animation: 'pop 600ms 100ms backwards cubic-bezier(0.34, 1.56, 0.64, 1)'
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--si-display)',
      fontSize: 22,
      fontWeight: 700,
      textTransform: 'uppercase',
      marginBottom: 8
    }
  }, t['perm_' + p.key]), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      color: 'var(--si-text-2)',
      textAlign: 'center',
      maxWidth: 280,
      lineHeight: 1.5
    }
  }, t['perm_' + p.key + '_sub']), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 6,
      marginTop: 24
    }
  }, perms.map((_, i) => /*#__PURE__*/React.createElement("span", {
    key: i,
    style: {
      width: i === step ? 22 : 6,
      height: 6,
      borderRadius: 999,
      background: i === step ? 'var(--si-red)' : 'var(--si-line-strong)',
      transition: 'all 0.25s'
    }
  })))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 10
    }
  }, /*#__PURE__*/React.createElement("button", {
    className: "btn btn-red btn-block btn-lg",
    onClick: done
  }, t.allow), /*#__PURE__*/React.createElement("button", {
    className: "btn btn-ghost btn-block",
    onClick: done
  }, t.not_now))));
}
Object.assign(window, {
  ScrSplash,
  ScrIntro,
  ScrLanguage,
  ScrLogin,
  ScrOTP,
  ScrLocation,
  ScrPreferences,
  ScrPermissions
});

export { ScrSplash, ScrIntro, IntroIllustration, ScrLanguage, ScrLogin, ScrOTP, ScrLocation, ScrPreferences, ScrPermissions };
