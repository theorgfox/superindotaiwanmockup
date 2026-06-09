import React from 'react';
import { SI_I18N, SI_USER, SI_ORDERS, SI_PRODUCTS, SI_ADDRESSES, SI_CITIES, SI_PAYMENTS } from '../data/appData.js';
import { SI_ICONS, PhStripe, TabBar, AppBar, BottomBar, ProductCard, Toast } from './UIComponents.jsx';

/* ════════════════════════════════════════════════════
   Orders & Account screens
   ════════════════════════════════════════════════════ */

// ─── ORDERS LIST ───────────────────────────────────
function ScrOrders({
  nav,
  t,
  lang,
  orders
}) {
  const [tab, setTab] = React.useState('active');
  const filtered = orders.filter(o => {
    if (tab === 'active') return o.status !== 'delivered' && o.status !== 'cancelled';
    if (tab === 'completed') return o.status === 'delivered';
    return o.status === 'cancelled';
  });
  const tabs = [{
    id: 'active',
    lbl: t.order_active,
    n: orders.filter(o => o.status !== 'delivered' && o.status !== 'cancelled').length
  }, {
    id: 'completed',
    lbl: t.order_completed,
    n: orders.filter(o => o.status === 'delivered').length
  }, {
    id: 'cancelled',
    lbl: t.order_cancelled,
    n: 0
  }];
  const STATUS_MAP = {
    pending: {
      lbl: t.status_pending,
      color: 'var(--si-yellow)',
      tint: 'var(--si-yellow-tint)',
      emoji: '⏳'
    },
    paid: {
      lbl: t.status_paid,
      color: 'var(--si-info)',
      tint: '#dbeafe',
      emoji: '📦'
    },
    shipped: {
      lbl: t.status_shipped,
      color: 'var(--si-red)',
      tint: 'var(--si-red-tint)',
      emoji: '🚚'
    },
    delivered: {
      lbl: t.status_delivered,
      color: 'var(--si-success)',
      tint: 'var(--si-success-tint)',
      emoji: '✓'
    }
  };
  return /*#__PURE__*/React.createElement("div", {
    className: "scr scr-transition"
  }, /*#__PURE__*/React.createElement("div", {
    className: "appbar"
  }, /*#__PURE__*/React.createElement("div", {
    className: "title"
  }, t.orders_title), /*#__PURE__*/React.createElement("button", {
    className: "ic-btn"
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 20,
      height: 20,
      display: 'flex'
    }
  }, SI_ICONS.search))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      background: 'var(--si-card)',
      borderBottom: '1px solid var(--si-line)',
      padding: '0 6px'
    }
  }, tabs.map(tb => /*#__PURE__*/React.createElement("div", {
    key: tb.id,
    className: "tap",
    onClick: () => setTab(tb.id),
    style: {
      flex: 1,
      textAlign: 'center',
      padding: '14px 8px',
      fontSize: 13,
      fontWeight: 700,
      position: 'relative',
      color: tab === tb.id ? 'var(--si-red)' : 'var(--si-text-2)',
      letterSpacing: 0.02
    }
  }, tb.lbl, " ", tb.n > 0 && /*#__PURE__*/React.createElement("span", {
    style: {
      color: tab === tb.id ? 'var(--si-red)' : 'var(--si-mute)'
    }
  }, "(", tb.n, ")"), tab === tb.id && /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      bottom: -1,
      left: '25%',
      right: '25%',
      height: 3,
      background: 'var(--si-red)',
      borderRadius: '3px 3px 0 0'
    }
  })))), /*#__PURE__*/React.createElement("div", {
    className: "scr-body",
    style: {
      padding: '12px'
    }
  }, filtered.length === 0 ? /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: 'center',
      padding: 40
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 56,
      marginBottom: 12
    }
  }, "\uD83D\uDCE6"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 14,
      fontWeight: 700,
      color: 'var(--si-text)',
      marginBottom: 6
    }
  }, lang === 'zh' ? '尚無訂單' : lang === 'en' ? 'No orders yet' : 'Belum ada pesanan'), /*#__PURE__*/React.createElement("button", {
    className: "btn btn-red btn-lg",
    style: {
      marginTop: 16
    },
    onClick: () => nav.go('home')
  }, t.cart_browse)) : /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 10
    }
  }, filtered.map(o => {
    const s = STATUS_MAP[o.status] || STATUS_MAP.pending;
    return /*#__PURE__*/React.createElement("div", {
      key: o.id,
      className: "card tap",
      onClick: () => nav.go('order-detail', {
        order: o
      })
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: 10
      }
    }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
      className: "eyebrow",
      style: {
        color: 'var(--si-text-2)'
      }
    }, o.id), /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 11,
        color: 'var(--si-mute)',
        marginTop: 2
      }
    }, o.date)), /*#__PURE__*/React.createElement("span", {
      className: "chip",
      style: {
        background: s.tint,
        color: s.color,
        fontWeight: 700
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 11
      }
    }, s.emoji), " ", s.lbl)), /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        gap: 8,
        marginBottom: 10
      }
    }, o.items.slice(0, 3).map((it, i) => /*#__PURE__*/React.createElement("div", {
      key: i,
      style: {
        width: 48,
        height: 48,
        borderRadius: 10,
        background: 'var(--si-bg)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: 24
      }
    }, it.emoji)), o.items.length > 3 && /*#__PURE__*/React.createElement("div", {
      style: {
        width: 48,
        height: 48,
        borderRadius: 10,
        background: 'var(--si-bg)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: 11,
        fontWeight: 700,
        color: 'var(--si-text-2)'
      }
    }, "+", o.items.length - 3)), /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingTop: 10,
        borderTop: '1px solid var(--si-line)'
      }
    }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 11,
        color: 'var(--si-text-2)'
      }
    }, o.items.length, " item \xB7 ", t.total), /*#__PURE__*/React.createElement("div", {
      className: "display",
      style: {
        fontSize: 18,
        color: 'var(--si-red)'
      }
    }, "NT$", o.total + o.shipping)), /*#__PURE__*/React.createElement("button", {
      className: "btn btn-red",
      style: {
        padding: '8px 14px',
        fontSize: 12
      },
      onClick: e => {
        e.stopPropagation();
        nav.go('order-detail', {
          order: o
        });
      }
    }, o.status === 'shipped' ? t.track_order : lang === 'zh' ? '查看詳情' : lang === 'en' ? 'View Details' : 'Lihat Detail')));
  }))));
}

// ─── ORDER DETAIL ──────────────────────────────────
function ScrOrderDetail({
  nav,
  t,
  lang,
  params
}) {
  var _tlByStatus$o$status;
  const o = (params === null || params === void 0 ? void 0 : params.order) || SI_ORDERS[0];
  const tlByStatus = {
    pending: {
      activeIdx: 0
    },
    paid: {
      activeIdx: 1
    },
    shipped: {
      activeIdx: 2
    },
    delivered: {
      activeIdx: 3
    }
  };
  const activeIdx = ((_tlByStatus$o$status = tlByStatus[o.status]) === null || _tlByStatus$o$status === void 0 ? void 0 : _tlByStatus$o$status.activeIdx) ?? 0;
  const steps = [{
    lbl: t.order_placed,
    time: o.date + ', 10:24',
    detail: lang === 'zh' ? '訂單已送出' : lang === 'en' ? 'Order received & confirmed' : 'Pesanan diterima & dikonfirmasi'
  }, {
    lbl: t.order_packed,
    time: o.date + ', 13:15',
    detail: lang === 'zh' ? '正在準備' : lang === 'en' ? 'Preparing your items' : 'Sedang dikemas oleh gudang'
  }, {
    lbl: t.order_shipped,
    time: o.status === 'shipped' || o.status === 'delivered' ? '25 Mei 2026, 09:30' : '—',
    detail: lang === 'zh' ? 'SF Express' : lang === 'en' ? 'SF Express · #SF7392842' : 'SF Express · No. resi #SF7392842'
  }, {
    lbl: t.order_delivered,
    time: o.status === 'delivered' ? '26 Mei 2026, 14:20' : '—',
    detail: lang === 'zh' ? '已送達您指定的地址' : lang === 'en' ? 'Delivered to recipient' : 'Pesanan tiba di tujuan'
  }];
  return /*#__PURE__*/React.createElement("div", {
    className: "scr scr-transition"
  }, /*#__PURE__*/React.createElement(AppBar, {
    title: o.id,
    onBack: () => nav.back(),
    small: true,
    right: /*#__PURE__*/React.createElement("button", {
      className: "ic-btn",
      style: {
        background: 'transparent',
        border: 0,
        width: 36,
        height: 36,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: 'var(--si-text)'
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        width: 18,
        height: 18,
        display: 'flex'
      }
    }, SI_ICONS.share))
  }), /*#__PURE__*/React.createElement("div", {
    className: "scr-body",
    style: {
      paddingBottom: 16
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      background: 'linear-gradient(135deg, #D81A1D, #E9A514)',
      color: '#fff',
      padding: '18px 16px',
      display: 'flex',
      alignItems: 'center',
      gap: 12
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 48,
      height: 48,
      borderRadius: 14,
      background: 'rgba(255,255,255,0.2)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: 24
    }
  }, o.status === 'shipped' ? '🚚' : o.status === 'delivered' ? '✓' : '📦'), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--si-display)',
      fontSize: 16,
      fontWeight: 700,
      textTransform: 'uppercase'
    }
  }, o.status === 'shipped' ? t.status_shipped : o.status === 'delivered' ? t.status_delivered : t.status_paid), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      opacity: 0.9,
      marginTop: 2
    }
  }, lang === 'zh' ? '預計' : lang === 'en' ? 'Est.' : 'Estimasi', " 26-28 Mei 2026"))), /*#__PURE__*/React.createElement("div", {
    className: "checkout-section"
  }, /*#__PURE__*/React.createElement("h4", null, t.track_details), /*#__PURE__*/React.createElement("div", {
    className: "timeline"
  }, steps.map((s, i) => {
    const done = i < activeIdx;
    const active = i === activeIdx;
    return /*#__PURE__*/React.createElement("div", {
      key: i,
      className: 'tl-row ' + (done ? 'done' : '') + (active ? ' active' : '')
    }, /*#__PURE__*/React.createElement("div", {
      className: "tl-dot"
    }, done ? /*#__PURE__*/React.createElement("span", {
      style: {
        width: 14,
        height: 14,
        display: 'flex'
      }
    }, SI_ICONS.check) : active ? /*#__PURE__*/React.createElement("span", {
      style: {
        width: 8,
        height: 8,
        borderRadius: '50%',
        background: 'currentColor'
      }
    }) : /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 11,
        fontWeight: 700
      }
    }, i + 1)), /*#__PURE__*/React.createElement("div", {
      className: "tl-info"
    }, /*#__PURE__*/React.createElement("div", {
      className: "tl-name",
      style: {
        color: done || active ? 'var(--si-text)' : 'var(--si-mute)'
      }
    }, s.lbl), /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 11,
        color: 'var(--si-text-2)',
        marginTop: 2
      }
    }, s.detail), /*#__PURE__*/React.createElement("div", {
      className: "tl-time"
    }, s.time)));
  }))), /*#__PURE__*/React.createElement("div", {
    className: "checkout-section"
  }, /*#__PURE__*/React.createElement("h4", null, lang === 'zh' ? '商品' : lang === 'en' ? 'Items' : 'Item Pesanan', " (", o.items.length, ")"), o.items.map((it, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 10,
      padding: '8px 0',
      borderBottom: i === o.items.length - 1 ? 0 : '1px solid var(--si-line)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 44,
      height: 44,
      borderRadius: 10,
      background: 'var(--si-bg)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: 22
    }
  }, it.emoji), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      fontWeight: 600
    }
  }, it.name), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      color: 'var(--si-mute)'
    }
  }, "x", it.qty)), /*#__PURE__*/React.createElement("div", {
    className: "display",
    style: {
      fontSize: 15,
      color: 'var(--si-red)'
    }
  }, "NT$", it.price * it.qty)))), /*#__PURE__*/React.createElement("div", {
    className: "checkout-section"
  }, /*#__PURE__*/React.createElement("h4", null, lang === 'zh' ? '付款摘要' : lang === 'en' ? 'Payment Summary' : 'Ringkasan Pembayaran'), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 6,
      fontSize: 13
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      color: 'var(--si-text-2)'
    }
  }, /*#__PURE__*/React.createElement("span", null, t.subtotal), /*#__PURE__*/React.createElement("span", null, "NT$", o.total)), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      color: 'var(--si-text-2)'
    }
  }, /*#__PURE__*/React.createElement("span", null, t.shipping), /*#__PURE__*/React.createElement("span", null, o.shipping === 0 ? /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--si-success)'
    }
  }, "FREE") : 'NT$' + o.shipping)), /*#__PURE__*/React.createElement("div", {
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
      fontSize: 18
    }
  }, "NT$", o.total + o.shipping)), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      marginTop: 6,
      fontSize: 12,
      color: 'var(--si-text-2)'
    }
  }, /*#__PURE__*/React.createElement("span", null, lang === 'zh' ? '付款方式' : lang === 'en' ? 'Paid via' : 'Dibayar via'), /*#__PURE__*/React.createElement("span", {
    style: {
      fontWeight: 700,
      color: 'var(--si-text)'
    }
  }, o.paid))))), /*#__PURE__*/React.createElement(BottomBar, null, /*#__PURE__*/React.createElement("button", {
    className: "btn btn-ghost",
    style: {
      flex: 1
    }
  }, lang === 'zh' ? '聯絡客服' : lang === 'en' ? 'Help' : 'Bantuan'), o.status === 'shipped' && /*#__PURE__*/React.createElement("button", {
    className: "btn btn-red",
    style: {
      flex: 1
    }
  }, lang === 'zh' ? '查看追蹤' : lang === 'en' ? 'Track Live' : 'Lacak Live'), o.status === 'delivered' && /*#__PURE__*/React.createElement("button", {
    className: "btn btn-red",
    style: {
      flex: 1
    }
  }, lang === 'zh' ? '再次購買' : lang === 'en' ? 'Buy Again' : 'Beli Lagi')));
}

// ─── ACCOUNT ───────────────────────────────────────
function ScrAccount({
  nav,
  t,
  lang,
  user,
  setLang,
  theme,
  setTheme,
  logout
}) {
  const [copied, setCopied] = React.useState(false);
  const copy = () => {
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };
  const menu1 = [{
    ic: SI_ICONS.edit,
    lbl: t.edit_profile,
    go: 'edit-profile'
  }, {
    ic: SI_ICONS.settings,
    lbl: t.account_setting,
    go: 'settings'
  }, {
    ic: SI_ICONS.reseller,
    lbl: t.referral,
    go: null
  }, {
    ic: SI_ICONS.coin,
    lbl: t.referral_history,
    go: null
  }];
  const menu2 = [{
    ic: SI_ICONS.loc,
    lbl: t.saved_addr,
    go: 'addresses'
  }, {
    ic: SI_ICONS.box,
    lbl: t.my_orders,
    go: 'orders'
  }, {
    ic: SI_ICONS.star,
    lbl: t.review,
    go: null
  }, {
    ic: SI_ICONS.heart,
    lbl: t.wishlist,
    go: 'wishlist'
  }];
  const menu3 = [{
    ic: SI_ICONS.question,
    lbl: t.help_center,
    go: null
  }, {
    ic: SI_ICONS.star,
    lbl: t.rate_us,
    go: null
  }, {
    ic: SI_ICONS.doc,
    lbl: t.terms,
    go: null
  }, {
    ic: SI_ICONS.shield,
    lbl: t.privacy,
    go: null
  }];
  return /*#__PURE__*/React.createElement("div", {
    className: "scr scr-transition",
    style: {
      background: 'var(--si-bg)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "scr-body",
    style: {
      paddingBottom: 16
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "acc-hero"
  }, /*#__PURE__*/React.createElement("div", {
    className: "acc-row"
  }, /*#__PURE__*/React.createElement("div", {
    className: "acc-avatar"
  }, user.avatar), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "acc-name"
  }, user.name), /*#__PURE__*/React.createElement("div", {
    className: "acc-email"
  }, user.email), /*#__PURE__*/React.createElement("div", {
    className: "acc-badge"
  }, t.customer)), /*#__PURE__*/React.createElement("button", {
    className: "ic-btn tap",
    style: {
      background: 'rgba(255,255,255,0.15)',
      width: 36,
      height: 36,
      borderRadius: '50%',
      border: 0,
      color: '#fff',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    },
    onClick: () => nav.go('edit-profile')
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 18,
      height: 18,
      display: 'flex'
    }
  }, SI_ICONS.edit))), /*#__PURE__*/React.createElement("div", {
    className: "acc-stats"
  }, /*#__PURE__*/React.createElement("div", {
    className: "acc-stat",
    onClick: () => nav.go('points')
  }, /*#__PURE__*/React.createElement("div", {
    className: "as-ic"
  }, "\uD83E\uDE99"), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "as-num"
  }, user.points), /*#__PURE__*/React.createElement("div", {
    className: "as-lbl"
  }, t.points_label))), /*#__PURE__*/React.createElement("div", {
    className: "acc-stat",
    onClick: () => nav.go('vouchers')
  }, /*#__PURE__*/React.createElement("div", {
    className: "as-ic"
  }, "\uD83C\uDF9F\uFE0F"), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "as-num"
  }, user.vouchers), /*#__PURE__*/React.createElement("div", {
    className: "as-lbl"
  }, t.voucher_label)))), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 10,
      background: 'rgba(0,0,0,0.2)',
      borderRadius: 12,
      padding: '10px 12px',
      display: 'flex',
      alignItems: 'center',
      gap: 10
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 10,
      opacity: 0.8,
      letterSpacing: 0.06,
      textTransform: 'uppercase',
      fontWeight: 700
    }
  }, t.referral_code), /*#__PURE__*/React.createElement("div", {
    className: "display",
    style: {
      fontSize: 18,
      letterSpacing: 0.08
    }
  }, user.referral)), /*#__PURE__*/React.createElement("button", {
    onClick: copy,
    style: {
      marginLeft: 'auto',
      background: 'var(--si-yellow)',
      color: '#111',
      border: 0,
      padding: '6px 12px',
      borderRadius: 999,
      fontSize: 11,
      fontWeight: 700,
      cursor: 'pointer',
      display: 'inline-flex',
      alignItems: 'center',
      gap: 4
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 12,
      height: 12,
      display: 'flex'
    }
  }, SI_ICONS.copy), copied ? t.copied : t.copy_code))), /*#__PURE__*/React.createElement("div", {
    style: {
      margin: '12px',
      padding: '10px 12px',
      background: '#fff7ed',
      border: '1px solid #fed7aa',
      borderRadius: 10,
      display: 'flex',
      alignItems: 'center',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 16
    }
  }, "\u26A0\uFE0F"), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      fontSize: 12,
      color: '#9a3412'
    }
  }, t.complete_profile), /*#__PURE__*/React.createElement("span", {
    style: {
      width: 14,
      height: 14,
      display: 'flex',
      color: '#9a3412'
    }
  }, SI_ICONS.chevR)), /*#__PURE__*/React.createElement("div", {
    className: "menu-list"
  }, menu1.map((m, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    className: "menu-row tap",
    onClick: () => m.go && nav.go(m.go)
  }, /*#__PURE__*/React.createElement("div", {
    className: "mr-ic"
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 18,
      height: 18,
      display: 'flex'
    }
  }, m.ic)), /*#__PURE__*/React.createElement("div", {
    className: "mr-lbl"
  }, m.lbl), /*#__PURE__*/React.createElement("span", {
    className: "mr-chev",
    style: {
      width: 16,
      height: 16,
      display: 'flex'
    }
  }, SI_ICONS.chevR)))), /*#__PURE__*/React.createElement("div", {
    className: "menu-list"
  }, menu2.map((m, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    className: "menu-row tap",
    onClick: () => m.go && nav.go(m.go)
  }, /*#__PURE__*/React.createElement("div", {
    className: "mr-ic"
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 18,
      height: 18,
      display: 'flex'
    }
  }, m.ic)), /*#__PURE__*/React.createElement("div", {
    className: "mr-lbl"
  }, m.lbl), /*#__PURE__*/React.createElement("span", {
    className: "mr-chev",
    style: {
      width: 16,
      height: 16,
      display: 'flex'
    }
  }, SI_ICONS.chevR)))), /*#__PURE__*/React.createElement("div", {
    className: "menu-list"
  }, /*#__PURE__*/React.createElement("div", {
    className: "menu-row",
    style: {
      cursor: 'default'
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "mr-ic"
  }, "\uD83C\uDF10"), /*#__PURE__*/React.createElement("div", {
    className: "mr-lbl"
  }, t.language), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 4,
      background: 'var(--si-bg)',
      borderRadius: 999,
      padding: 3
    }
  }, [{
    c: 'id',
    l: 'ID'
  }, {
    c: 'zh',
    l: '中'
  }, {
    c: 'en',
    l: 'EN'
  }].map(o => /*#__PURE__*/React.createElement("button", {
    key: o.c,
    onClick: () => setLang(o.c),
    style: {
      padding: '4px 10px',
      borderRadius: 999,
      border: 0,
      background: lang === o.c ? 'var(--si-red)' : 'transparent',
      color: lang === o.c ? '#fff' : 'var(--si-text-2)',
      fontSize: 11,
      fontWeight: 700,
      cursor: 'pointer'
    }
  }, o.l))))), menu3.length > 0 && /*#__PURE__*/React.createElement("div", {
    className: "menu-list"
  }, menu3.map((m, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    className: "menu-row tap",
    onClick: () => m.go && nav.go(m.go)
  }, /*#__PURE__*/React.createElement("div", {
    className: "mr-ic"
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 18,
      height: 18,
      display: 'flex'
    }
  }, m.ic)), /*#__PURE__*/React.createElement("div", {
    className: "mr-lbl"
  }, m.lbl), /*#__PURE__*/React.createElement("span", {
    className: "mr-chev",
    style: {
      width: 16,
      height: 16,
      display: 'flex'
    }
  }, SI_ICONS.chevR)))), /*#__PURE__*/React.createElement("div", {
    className: "menu-list",
    style: {
      marginBottom: 12
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "menu-row tap",
    onClick: logout,
    style: {
      color: 'var(--si-red)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "mr-ic",
    style: {
      background: 'var(--si-red-tint)'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 18,
      height: 18,
      display: 'flex',
      color: 'var(--si-red)'
    }
  }, SI_ICONS.logout)), /*#__PURE__*/React.createElement("div", {
    className: "mr-lbl",
    style: {
      color: 'var(--si-red)'
    }
  }, t.logout))), /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: 'center',
      fontSize: 10,
      color: 'var(--si-mute)',
      padding: 12
    }
  }, "Superindo Taiwan \xB7 Version 3.2.0")));
}

// ─── EDIT PROFILE ──────────────────────────────────
function ScrEditProfile({
  nav,
  t,
  lang,
  user
}) {
  return /*#__PURE__*/React.createElement("div", {
    className: "scr scr-transition"
  }, /*#__PURE__*/React.createElement(AppBar, {
    title: t.edit_profile,
    onBack: () => nav.back(),
    small: true
  }), /*#__PURE__*/React.createElement("div", {
    className: "scr-body",
    style: {
      padding: '20px 16px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      marginBottom: 28
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 96,
      height: 96,
      borderRadius: '50%',
      background: 'var(--si-red-tint)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: 48
    }
  }, user.avatar), /*#__PURE__*/React.createElement("button", {
    className: "tap",
    style: {
      position: 'absolute',
      bottom: 0,
      right: 0,
      width: 32,
      height: 32,
      borderRadius: '50%',
      background: 'var(--si-red)',
      color: '#fff',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      border: '3px solid var(--si-bg)',
      cursor: 'pointer'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 14,
      height: 14,
      display: 'flex'
    }
  }, SI_ICONS.edit))), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--si-display)',
      fontSize: 18,
      fontWeight: 700,
      marginTop: 10
    }
  }, user.name), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      color: 'var(--si-text-2)'
    }
  }, "Joined Aug 2024")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 14
    }
  }, [{
    lbl: t.name,
    val: user.name
  }, {
    lbl: t.email_label,
    val: user.email
  }, {
    lbl: t.phone_label,
    val: user.phone,
    warn: false
  }, {
    lbl: lang === 'zh' ? '出生日期' : lang === 'en' ? 'Birthday' : 'Tanggal Lahir',
    val: '12 Aug 1992'
  }, {
    lbl: lang === 'zh' ? '性別' : lang === 'en' ? 'Gender' : 'Gender',
    val: lang === 'zh' ? '男' : lang === 'en' ? 'Male' : 'Pria'
  }].map(f => /*#__PURE__*/React.createElement("div", {
    key: f.lbl
  }, /*#__PURE__*/React.createElement("div", {
    className: "field-label"
  }, f.lbl), /*#__PURE__*/React.createElement("input", {
    className: "input",
    defaultValue: f.val
  }))))), /*#__PURE__*/React.createElement(BottomBar, null, /*#__PURE__*/React.createElement("button", {
    className: "btn btn-red btn-block btn-lg"
  }, lang === 'zh' ? '儲存變更' : lang === 'en' ? 'Save Changes' : 'Simpan Perubahan')));
}

// ─── ACCOUNT SETTINGS ──────────────────────────────
function ScrSettings({
  nav,
  t,
  lang,
  theme,
  setTheme,
  logout
}) {
  const [notif, setNotif] = React.useState(true);
  const [push, setPush] = React.useState(true);
  const [email, setEmail] = React.useState(false);
  const [biometric, setBiometric] = React.useState(true);
  const Toggle = ({
    on,
    set
  }) => /*#__PURE__*/React.createElement("button", {
    onClick: () => set(!on),
    style: {
      width: 40,
      height: 24,
      borderRadius: 999,
      background: on ? 'var(--si-red)' : 'var(--si-line-strong)',
      border: 0,
      padding: 0,
      cursor: 'pointer',
      position: 'relative',
      transition: 'background 0.2s'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      top: 2,
      left: on ? 18 : 2,
      width: 20,
      height: 20,
      borderRadius: '50%',
      background: '#fff',
      transition: 'left 0.2s',
      boxShadow: '0 1px 3px rgba(0,0,0,0.2)'
    }
  }));
  return /*#__PURE__*/React.createElement("div", {
    className: "scr scr-transition"
  }, /*#__PURE__*/React.createElement(AppBar, {
    title: t.account_setting,
    onBack: () => nav.back(),
    small: true
  }), /*#__PURE__*/React.createElement("div", {
    className: "scr-body",
    style: {
      padding: '14px 0'
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "eyebrow",
    style: {
      padding: '0 16px 8px',
      color: 'var(--si-text-2)'
    }
  }, lang === 'zh' ? '通知' : lang === 'en' ? 'Notifications' : 'Notifikasi'), /*#__PURE__*/React.createElement("div", {
    className: "menu-list"
  }, [{
    lbl: lang === 'zh' ? '所有通知' : lang === 'en' ? 'All Notifications' : 'Semua Notifikasi',
    v: notif,
    s: setNotif
  }, {
    lbl: lang === 'zh' ? '推播通知' : lang === 'en' ? 'Push Notifications' : 'Push Notification',
    v: push,
    s: setPush
  }, {
    lbl: lang === 'zh' ? '電子郵件' : lang === 'en' ? 'Email Updates' : 'Email Update',
    v: email,
    s: setEmail
  }].map(r => /*#__PURE__*/React.createElement("div", {
    key: r.lbl,
    className: "menu-row",
    style: {
      cursor: 'default'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      fontSize: 14,
      fontWeight: 600
    }
  }, r.lbl), /*#__PURE__*/React.createElement(Toggle, {
    on: r.v,
    set: r.s
  })))), /*#__PURE__*/React.createElement("div", {
    className: "eyebrow",
    style: {
      padding: '14px 16px 8px',
      color: 'var(--si-text-2)'
    }
  }, lang === 'zh' ? '外觀' : lang === 'en' ? 'Appearance' : 'Tampilan'), /*#__PURE__*/React.createElement("div", {
    className: "menu-list"
  }, /*#__PURE__*/React.createElement("div", {
    className: "menu-row",
    style: {
      cursor: 'default'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      fontSize: 14,
      fontWeight: 600
    }
  }, lang === 'zh' ? '深色模式' : lang === 'en' ? 'Dark Mode' : 'Mode Gelap'), /*#__PURE__*/React.createElement(Toggle, {
    on: theme === 'dark',
    set: v => setTheme(v ? 'dark' : 'light')
  }))), /*#__PURE__*/React.createElement("div", {
    className: "eyebrow",
    style: {
      padding: '14px 16px 8px',
      color: 'var(--si-text-2)'
    }
  }, lang === 'zh' ? '安全' : lang === 'en' ? 'Security' : 'Keamanan'), /*#__PURE__*/React.createElement("div", {
    className: "menu-list"
  }, /*#__PURE__*/React.createElement("div", {
    className: "menu-row",
    style: {
      cursor: 'default'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      fontSize: 14,
      fontWeight: 600
    }
  }, lang === 'zh' ? '生物識別登入' : lang === 'en' ? 'Biometric Login' : 'Login Sidik Jari'), /*#__PURE__*/React.createElement(Toggle, {
    on: biometric,
    set: setBiometric
  })), /*#__PURE__*/React.createElement("div", {
    className: "menu-row tap"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      fontSize: 14,
      fontWeight: 600
    }
  }, lang === 'zh' ? '變更密碼' : lang === 'en' ? 'Change Password' : 'Ganti Kata Sandi'), /*#__PURE__*/React.createElement("span", {
    style: {
      width: 16,
      height: 16,
      display: 'flex',
      color: 'var(--si-mute)'
    }
  }, SI_ICONS.chevR)), /*#__PURE__*/React.createElement("div", {
    className: "menu-row tap"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      fontSize: 14,
      fontWeight: 600
    }
  }, lang === 'zh' ? '登入紀錄' : lang === 'en' ? 'Login History' : 'Riwayat Login'), /*#__PURE__*/React.createElement("span", {
    style: {
      width: 16,
      height: 16,
      display: 'flex',
      color: 'var(--si-mute)'
    }
  }, SI_ICONS.chevR))), /*#__PURE__*/React.createElement("div", {
    className: "menu-list",
    style: {
      marginTop: 12,
      marginBottom: 12
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "menu-row tap",
    style: {
      color: 'var(--si-red)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      fontSize: 14,
      fontWeight: 600,
      color: 'var(--si-red)'
    }
  }, lang === 'zh' ? '刪除帳號' : lang === 'en' ? 'Delete Account' : 'Hapus Akun'), /*#__PURE__*/React.createElement("span", {
    style: {
      width: 16,
      height: 16,
      display: 'flex'
    }
  }, SI_ICONS.chevR))), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '8px 16px 20px'
    }
  }, /*#__PURE__*/React.createElement("button", {
    className: "btn btn-block btn-lg tap",
    onClick: logout,
    style: {
      background: 'var(--si-red)',
      color: '#fff',
      boxShadow: '0 4px 14px rgba(216,26,29,0.25)'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 18,
      height: 18,
      display: 'flex',
      marginRight: 4
    }
  }, SI_ICONS.logout), t.logout))));
}

// ─── ADDRESSES ─────────────────────────────────────
function ScrAddresses({
  nav,
  t,
  lang
}) {
  return /*#__PURE__*/React.createElement("div", {
    className: "scr scr-transition"
  }, /*#__PURE__*/React.createElement(AppBar, {
    title: t.saved_addr,
    onBack: () => nav.back(),
    small: true
  }), /*#__PURE__*/React.createElement("div", {
    className: "scr-body",
    style: {
      padding: 14
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 10
    }
  }, SI_ADDRESSES.map(a => /*#__PURE__*/React.createElement("div", {
    key: a.id,
    className: "card"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'flex-start',
      gap: 10,
      marginBottom: 6
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 6,
      marginBottom: 4
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 14,
      fontWeight: 700
    }
  }, a.name), /*#__PURE__*/React.createElement("span", {
    className: "chip red",
    style: {
      fontSize: 10,
      padding: '2px 8px'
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
  }, a.phone, /*#__PURE__*/React.createElement("br", null), a.addr, /*#__PURE__*/React.createElement("br", null), a.district, ", ", a.city, " ", a.zip))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 8,
      marginTop: 8,
      paddingTop: 8,
      borderTop: '1px solid var(--si-line)'
    }
  }, /*#__PURE__*/React.createElement("button", {
    className: "btn-text",
    style: {
      fontSize: 12
    }
  }, lang === 'zh' ? '編輯' : lang === 'en' ? 'Edit' : 'Edit'), !a.default && /*#__PURE__*/React.createElement("button", {
    className: "btn-text",
    style: {
      fontSize: 12
    }
  }, lang === 'zh' ? '設為預設' : lang === 'en' ? 'Set Default' : 'Set Default'), /*#__PURE__*/React.createElement("button", {
    className: "btn-text",
    style: {
      fontSize: 12,
      color: 'var(--si-mute)',
      marginLeft: 'auto'
    }
  }, lang === 'zh' ? '刪除' : lang === 'en' ? 'Delete' : 'Hapus')))))), /*#__PURE__*/React.createElement(BottomBar, null, /*#__PURE__*/React.createElement("button", {
    className: "btn btn-red btn-block btn-lg"
  }, "+ ", lang === 'zh' ? '新增地址' : lang === 'en' ? 'Add New Address' : 'Tambah Alamat Baru')));
}

// ─── WISHLIST ──────────────────────────────────────
function ScrWishlist({
  nav,
  t,
  lang
}) {
  const items = SI_PRODUCTS.slice(0, 4);
  return /*#__PURE__*/React.createElement("div", {
    className: "scr scr-transition"
  }, /*#__PURE__*/React.createElement(AppBar, {
    title: t.wishlist,
    onBack: () => nav.back(),
    small: true
  }), /*#__PURE__*/React.createElement("div", {
    className: "scr-body",
    style: {
      padding: '14px 0'
    }
  }, items.length === 0 ? /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: 'center',
      padding: 40
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 56,
      marginBottom: 12
    }
  }, "\u2764\uFE0F"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 14,
      fontWeight: 700
    }
  }, "Wishlist kosong")) : /*#__PURE__*/React.createElement("div", {
    className: "prod-grid"
  }, items.map(p => /*#__PURE__*/React.createElement(ProductCard, {
    key: p.id,
    product: p,
    t: t,
    lang: lang,
    onClick: () => nav.go('product', {
      product: p
    })
  })))));
}

// ─── POINTS ────────────────────────────────────────
function ScrPoints({
  nav,
  t,
  lang,
  user
}) {
  const history = [{
    type: 'earned',
    lbl: 'Order SI-7B3K9M',
    val: '+45',
    date: '24 Mei 2026'
  }, {
    type: 'earned',
    lbl: 'Daily Login Bonus',
    val: '+5',
    date: '23 Mei 2026'
  }, {
    type: 'spent',
    lbl: 'Voucher NT$50',
    val: '-50',
    date: '20 Mei 2026'
  }, {
    type: 'earned',
    lbl: 'Order SI-6A2H8L',
    val: '+18',
    date: '20 Mei 2026'
  }, {
    type: 'earned',
    lbl: 'Referral CIKC4C1',
    val: '+100',
    date: '15 Mei 2026'
  }];
  return /*#__PURE__*/React.createElement("div", {
    className: "scr scr-transition"
  }, /*#__PURE__*/React.createElement(AppBar, {
    title: t.points_label,
    onBack: () => nav.back(),
    small: true
  }), /*#__PURE__*/React.createElement("div", {
    className: "scr-body"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      margin: 14,
      padding: 20,
      borderRadius: 18,
      background: 'linear-gradient(135deg, #E9A514, #F5C800)',
      color: '#3d2900',
      position: 'relative',
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: -20,
      right: -20,
      width: 120,
      height: 120,
      borderRadius: '50%',
      background: 'rgba(255,255,255,0.2)'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      bottom: -40,
      right: -40,
      width: 100,
      height: 100,
      borderRadius: '50%',
      background: 'rgba(255,255,255,0.15)'
    }
  }), /*#__PURE__*/React.createElement("div", {
    className: "eyebrow",
    style: {
      marginBottom: 6,
      color: '#3d2900'
    }
  }, t.points_label), /*#__PURE__*/React.createElement("div", {
    className: "display",
    style: {
      fontSize: 48,
      color: '#3d2900',
      lineHeight: 1
    }
  }, user.points), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      marginTop: 6,
      opacity: 0.8
    }
  }, "\u2248 NT$", user.points, " value")), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '0 14px 14px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "eyebrow",
    style: {
      color: 'var(--si-text-2)',
      marginBottom: 10
    }
  }, lang === 'zh' ? '賺取方式' : lang === 'en' ? 'Earn More' : 'Cara Mendapatkan'), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: 10
    }
  }, [{
    e: '🛒',
    l: lang === 'zh' ? '購物' : lang === 'en' ? 'Shop' : 'Belanja',
    v: '+1% / NT$'
  }, {
    e: '👥',
    l: lang === 'zh' ? '推薦朋友' : lang === 'en' ? 'Invite Friends' : 'Ajak Teman',
    v: '+100 pts'
  }, {
    e: '⭐',
    l: lang === 'zh' ? '商品評價' : lang === 'en' ? 'Reviews' : 'Beri Review',
    v: '+10 pts'
  }, {
    e: '📅',
    l: lang === 'zh' ? '每日登入' : lang === 'en' ? 'Daily Login' : 'Login Harian',
    v: '+5 pts'
  }].map(w => /*#__PURE__*/React.createElement("div", {
    key: w.l,
    className: "card-flat tap",
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 10,
      padding: 12,
      background: 'var(--si-card)',
      border: '1px solid var(--si-line)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 22
    }
  }, w.e), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      fontWeight: 700
    }
  }, w.l), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 10,
      color: 'var(--si-red)',
      fontWeight: 700
    }
  }, w.v)))))), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '0 14px 14px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "eyebrow",
    style: {
      color: 'var(--si-text-2)',
      marginBottom: 10
    }
  }, lang === 'zh' ? '紀錄' : lang === 'en' ? 'History' : 'Riwayat'), /*#__PURE__*/React.createElement("div", {
    className: "card-flat",
    style: {
      padding: 0,
      background: 'var(--si-card)',
      border: '1px solid var(--si-line)'
    }
  }, history.map((h, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 10,
      padding: '12px 14px',
      borderBottom: i === history.length - 1 ? 0 : '1px solid var(--si-line)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 32,
      height: 32,
      borderRadius: '50%',
      background: h.type === 'earned' ? 'var(--si-success-tint)' : 'var(--si-red-tint)',
      color: h.type === 'earned' ? 'var(--si-success)' : 'var(--si-red)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: 16,
      fontWeight: 700
    }
  }, h.type === 'earned' ? '+' : '−'), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      fontWeight: 600
    }
  }, h.lbl), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 10,
      color: 'var(--si-mute)'
    }
  }, h.date)), /*#__PURE__*/React.createElement("div", {
    className: "display",
    style: {
      fontSize: 16,
      color: h.type === 'earned' ? 'var(--si-success)' : 'var(--si-red)'
    }
  }, h.val)))))));
}

// ─── VOUCHERS ──────────────────────────────────────
function ScrVouchers({
  nav,
  t,
  lang
}) {
  const vouchers = [{
    id: 'v1',
    val: 'NT$50',
    cond: 'Min NT$300',
    exp: '31 Mei 2026',
    code: 'SAVE50',
    type: 'red',
    title: lang === 'zh' ? '折抵 NT$50' : lang === 'en' ? 'NT$50 OFF' : 'Diskon NT$50'
  }, {
    id: 'v2',
    val: '10%',
    cond: 'Max NT$80',
    exp: '15 Jun 2026',
    code: 'NEW10',
    type: 'yellow',
    title: lang === 'zh' ? '新會員 10%' : lang === 'en' ? 'New Member 10%' : 'Member Baru 10%'
  }, {
    id: 'v3',
    val: 'FREE',
    cond: 'Min NT$200',
    exp: '5 Jun 2026',
    code: 'SHIPFREE',
    type: 'success',
    title: lang === 'zh' ? '免運費' : lang === 'en' ? 'Free Shipping' : 'Gratis Ongkir'
  }];
  const typeMap = {
    red: {
      bg: '#D81A1D',
      text: '#fff',
      tint: 'var(--si-red-tint)'
    },
    yellow: {
      bg: '#E9A514',
      text: '#3d2900',
      tint: 'var(--si-yellow-tint)'
    },
    success: {
      bg: '#16a34a',
      text: '#fff',
      tint: 'var(--si-success-tint)'
    }
  };
  return /*#__PURE__*/React.createElement("div", {
    className: "scr scr-transition"
  }, /*#__PURE__*/React.createElement(AppBar, {
    title: t.voucher_label,
    onBack: () => nav.back(),
    small: true
  }), /*#__PURE__*/React.createElement("div", {
    className: "scr-body",
    style: {
      padding: '14px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 12
    }
  }, vouchers.map(v => {
    const tm = typeMap[v.type];
    return /*#__PURE__*/React.createElement("div", {
      key: v.id,
      style: {
        display: 'flex',
        borderRadius: 14,
        overflow: 'hidden',
        background: 'var(--si-card)',
        border: '1px solid var(--si-line)',
        boxShadow: 'var(--si-shadow-sm)'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        width: 100,
        padding: 14,
        background: tm.bg,
        color: tm.text,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative'
      }
    }, /*#__PURE__*/React.createElement("div", {
      className: "display",
      style: {
        fontSize: 22
      }
    }, v.val), /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 10,
        opacity: 0.85,
        textAlign: 'center',
        marginTop: 4
      }
    }, v.cond), /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        right: -8,
        top: '50%',
        transform: 'translateY(-50%)',
        width: 16,
        height: 16,
        borderRadius: '50%',
        background: 'var(--si-bg)'
      }
    })), /*#__PURE__*/React.createElement("div", {
      style: {
        flex: 1,
        padding: '12px 14px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        borderLeft: '2px dashed var(--si-line)'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 13,
        fontWeight: 700,
        marginBottom: 4
      }
    }, v.title), /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 10,
        color: 'var(--si-mute)'
      }
    }, lang === 'zh' ? '有效至' : lang === 'en' ? 'Valid until' : 'Berlaku sampai', " ", v.exp), /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginTop: 8
      }
    }, /*#__PURE__*/React.createElement("span", {
      className: "chip outline",
      style: {
        fontFamily: 'var(--si-mono)',
        fontSize: 10
      }
    }, v.code), /*#__PURE__*/React.createElement("button", {
      className: "btn btn-red",
      style: {
        padding: '5px 12px',
        fontSize: 11
      }
    }, lang === 'zh' ? '使用' : lang === 'en' ? 'Use' : 'Pakai'))));
  })), /*#__PURE__*/React.createElement("button", {
    className: "btn btn-ghost btn-block",
    style: {
      marginTop: 16,
      padding: '12px'
    }
  }, "+ ", lang === 'zh' ? '輸入優惠券代碼' : lang === 'en' ? 'Enter Voucher Code' : 'Masukkan Kode Voucher')));
}
Object.assign(window, {
  ScrOrders,
  ScrOrderDetail,
  ScrAccount,
  ScrEditProfile,
  ScrSettings,
  ScrAddresses,
  ScrWishlist,
  ScrPoints,
  ScrVouchers
});

export { ScrOrders, ScrOrderDetail, ScrAccount, ScrEditProfile, ScrSettings, ScrAddresses, ScrWishlist, ScrPoints, ScrVouchers };
