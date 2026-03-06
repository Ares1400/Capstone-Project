// pages/_app.js
// Week 3 requirement: Wrap entire app with Context API providers

import { CartProvider } from '../context/CartContext';
import { CurrencyProvider } from '../context/CurrencyContext';
import '../styles/globals.css';

export default function App({ Component, pageProps }) {
  return (
    <CurrencyProvider>
      <CartProvider>
        <Component {...pageProps} />
      </CartProvider>
    </CurrencyProvider>
  );
}
