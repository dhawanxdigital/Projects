import React from 'react';

import ReactDOM from 'react-dom/client';

import { BrowserRouter } from 'react-router-dom';

import './index.css';

import App from './App';

import reportWebVitals from './reportWebVitals';

/* CONTEXT PROVIDERS */

import AuthProvider from './context/AuthContext';
import CartProvider from './context/CartContext';

/* REMIX ICON */

import 'remixicon/fonts/remixicon.css';

/* ROOT */

const root = ReactDOM.createRoot(
  document.getElementById('root')
);

root.render(

  <React.StrictMode>

    <BrowserRouter>

      {/* AUTH PROVIDER */}

      <AuthProvider>

        {/* CART PROVIDER */}

        <CartProvider>

          <App />

        </CartProvider>

      </AuthProvider>

    </BrowserRouter>

  </React.StrictMode>

);

/* PERFORMANCE */

reportWebVitals();