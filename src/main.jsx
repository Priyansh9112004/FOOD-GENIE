import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import AppRouter from './router'
import { CartProvider } from './context/CartContext'
import { StoreProvider } from './context/StoreContext'
import { AuthProvider } from './context/AuthContext'
import './styles/design-tokens.css'
import './index.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AuthProvider>
      <StoreProvider>
        <CartProvider>
          <AppRouter />
        </CartProvider>
      </StoreProvider>
    </AuthProvider>
  </StrictMode>
)
