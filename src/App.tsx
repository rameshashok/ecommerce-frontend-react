import { useState } from 'react'
import { AuthProvider } from './context/AuthContext'
import { CartProvider } from './context/CartContext'
import { Header } from './components/Header'
import { AuthModal } from './components/AuthModal'
import { CartModal } from './components/CartModal'
import { ProductsPage } from './pages/ProductsPage'

function App() {
  const [showAuthModal, setShowAuthModal] = useState(false)
  const [showCartModal, setShowCartModal] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')

  return (
    <AuthProvider>
      <CartProvider>
        <div className="min-h-screen bg-gray-50">
          <Header 
            onSearch={setSearchQuery}
            onShowAuth={() => setShowAuthModal(true)}
            onShowCart={() => setShowCartModal(true)}
          />
          
          <ProductsPage searchQuery={searchQuery} />
          
          <AuthModal 
            isOpen={showAuthModal} 
            onClose={() => setShowAuthModal(false)} 
          />
          
          <CartModal 
            isOpen={showCartModal} 
            onClose={() => setShowCartModal(false)} 
          />
        </div>
      </CartProvider>
    </AuthProvider>
  )
}

export default App
