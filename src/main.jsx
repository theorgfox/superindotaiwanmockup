import React from 'react';
import ReactDOM from 'react-dom/client';
import './fonts.css';
import './App.css';
import App from './components/AppMain.jsx';

const root = ReactDOM.createRoot(document.getElementById('app'));
root.render(React.createElement(App, null));

// Navbar scroll behavior
(function() {
  let navbar = null;
  let hidden = false;
  
  function getNavbar() {
    if (!navbar) navbar = document.querySelector('.page-navbar');
    return navbar;
  }
  
  window.addEventListener('scroll', function() {
    const y = window.scrollY || window.pageYOffset;
    const n = getNavbar();
    if (!n) return;
    if (!hidden && y > 80) {
      n.classList.add('navbar-hidden');
      hidden = true;
    }
    if (hidden && y <= 0) {
      n.classList.remove('navbar-hidden');
      hidden = false;
    }
  }, { passive: true });
})();
