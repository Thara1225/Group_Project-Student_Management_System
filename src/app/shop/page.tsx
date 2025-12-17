"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { useCartUI } from "@/context/CartUIContext";
import { useProducts, Product } from "@/context/ProductContext";
import UserProfilePopup from "@/components/UserProfilePopup";

export default function ShopPage() {
  const [navVisible, setNavVisible] = useState(true);
  const lastScroll = useRef(0);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [currentUser, setCurrentUser] = useState<any>(null);
  const [showUserDropdown, setShowUserDropdown] = useState(false);
  const [showProfilePopup, setShowProfilePopup] = useState(false);
  const { addItem, totalCount } = useCart();
  const { open } = useCartUI();
  const { products } = useProducts();

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY || window.pageYOffset;
      if (y > lastScroll.current && y > 60) {
        setNavVisible(false);
      } else {
        setNavVisible(true);
      }
      lastScroll.current = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Check if user is logged in on component mount
  useEffect(() => {
    const userData = localStorage.getItem('currentUser');
    if (userData) {
      setCurrentUser(JSON.parse(userData));
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('currentUser');
    localStorage.removeItem('userAuthenticated');
    setCurrentUser(null);
    setShowUserDropdown(false);
    window.location.href = '/';
  };

  const checkAuthAndAddToCart = (product: Product, action: 'buy' | 'add') => {
    const userAuth = localStorage.getItem('userAuthenticated');
    const currentUser = localStorage.getItem('currentUser');
    
    if (userAuth !== 'true' || !currentUser) {
      alert('You are not signed in. Please sign in first.');
      window.location.href = '/signin';
      return;
    }
    
    // Check stock availability
    if (product.stock <= 0) {
      alert('This product is currently out of stock.');
      return;
    }
    
    // User is authenticated, proceed with the action
    addItem({ 
      id: parseInt(product.id), 
      name: product.name, 
      price: product.price, 
      image: product.image, 
      category: product.category 
    });
    setSelectedProduct(null);
    
    if (action === 'buy') {
      window.location.href = '/checkout';
    }
  };

  const checkAuthAndOpenCart = () => {
    const userAuth = localStorage.getItem('userAuthenticated');
    const currentUser = localStorage.getItem('currentUser');
    
    if (userAuth !== 'true' || !currentUser) {
      alert('You are not signed in. Please sign in first.');
      window.location.href = '/signin';
      return;
    }
    
    // User is authenticated, open cart
    open();
  };

  // Get unique categories from products
  const categories = Array.from(new Set(products.map(p => p.category))).sort();

  const filtered = products.filter((p) => {
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.trim().toLowerCase()) || 
                         p.description.toLowerCase().includes(searchQuery.trim().toLowerCase());
    const matchesCategory = activeCategory ? p.category === activeCategory : true;
    const hasStock = p.stock > 0; // Only show products with stock
    return matchesSearch && matchesCategory && hasStock;
  });

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedProduct(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <main className="min-h-screen bg-gray-50">
      {/* Navigation Bar (same as Home) */}
      <nav className={`w-full bg-white shadow sticky top-0 z-50 animate-navEnter transition-transform duration-700 ${navVisible ? "translate-y-0 opacity-100" : "-translate-y-16 opacity-0 nav-hidden"}`}>
        <div className="relative px-6 py-4 flex items-center">
          <div className="flex items-center gap-2">
            <Image src="/globe.svg" alt="Logo" width={36} height={36} aria-hidden />
            <span className="text-xl font-bold text-green-700 logo-anim">SMSTORE</span>
          </div>

          <div className="absolute left-1/2 transform -translate-x-1/2 flex gap-6">
            <Link href="/" className="text-green-700 hover:text-green-400 font-medium nav-link">Home</Link>
            <Link href="/shop" className="text-green-700 hover:text-green-400 font-medium nav-link">Shop</Link>
            
            <Link href="/reviews" className="text-green-700 hover:text-green-400 font-medium nav-link">Reviews</Link>
            <Link href="/\#about" className="text-green-700 hover:text-green-400 font-medium nav-link">About</Link>
          </div>

          <div className="ml-auto flex items-center gap-3">
            <button onClick={checkAuthAndOpenCart} className="relative p-2 bg-white text-green-700 rounded-full border border-green-200 hover:bg-green-50 transition">
              <span className="sr-only">Open cart</span>
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden>
                <path d="M3 3h2l.4 2M7 13h10l3-7H6.4M7 13L5.4 5M7 13l-2 8h14M10 21a1 1 0 1 0 0-2 1 1 0 0 0 0 2zm8 0a1 1 0 1 0 0-2 1 1 0 0 0 0 2z" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              {totalCount > 0 && (
                <span className="absolute -bottom-1 -right-1 w-2.5 h-2.5 rounded-full bg-red-500 ring-2 ring-white" aria-hidden></span>
              )}
            </button>
            
            {/* User Icon - Show when logged in */}
            {currentUser ? (
              <div className="relative">
                <button 
                  onClick={() => setShowUserDropdown(!showUserDropdown)}
                  className="relative p-2 bg-white text-green-700 rounded-full border border-green-200 hover:bg-green-50 transition"
                >
                  <span className="sr-only">User menu</span>
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden>
                    <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" fill="currentColor"/>
                  </svg>
                </button>
                
                {/* User Dropdown */}
                {showUserDropdown && (
                  <div className="absolute right-0 mt-2 w-64 bg-white rounded-md shadow-lg border border-gray-200 py-2 z-50">
                    <div className="px-4 py-3 border-b border-gray-100">
                      <p className="text-sm font-medium text-gray-900">{currentUser.name}</p>
                      <p className="text-sm text-gray-500">{currentUser.email}</p>
                    </div>
                    <div className="py-1">
                      <button
                        onClick={() => {
                          setShowProfilePopup(true);
                          setShowUserDropdown(false);
                        }}
                        className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                      >
                        View Profile
                      </button>
                      <button
                        onClick={handleLogout}
                        className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                      >
                        Sign Out
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <>
                {/* Sign Up Button */}
                <Link href="/signup" className="px-4 py-2 bg-white text-green-700 rounded-full font-semibold border border-green-200 hover:bg-green-50 transition">Create Account</Link>
                
                {/* Sign In Button */}
                <Link href="/signin" className="px-4 py-2 bg-green-600 text-white rounded-full font-semibold shadow hover:bg-green-700 transition">Sign In</Link>
              </>
            )}
          </div>
        </div>
      </nav>

      {/* Page Header */}
      <section className="bg-gradient-to-r from-green-100 to-green-50 text-white relative overflow-hidden">
        {/* Animated decorative background images */}
        <div className="hidden md:block absolute -left-16 top-0 h-full w-1/2 pointer-events-none opacity-30 z-0 animate-shop-slide-left">
          <Image src="/bgt.jpg" alt="decorative bg" fill className="object-cover" />
        </div>
        <div className="hidden md:block absolute -right-16 bottom-0 h-full w-1/2 pointer-events-none opacity-30 z-0 animate-shop-slide-right">
          <Image src="/bgt.jpg" alt="decorative bg" fill className="object-cover" />
        </div>

        <style jsx>{`
          .animate-shop-slide-left { animation: shop-slide-left 16s linear infinite; will-change: transform, opacity; }
          .animate-shop-slide-right { animation: shop-slide-right 20s linear infinite; will-change: transform, opacity; }
          @keyframes shop-slide-left {
            0% { transform: translateX(0); opacity: 0.9; }
            50% { transform: translateX(8%); opacity: 1; }
            100% { transform: translateX(0); opacity: 0.9; }
          }
          @keyframes shop-slide-right {
            0% { transform: translateX(0); opacity: 0.9; }
            50% { transform: translateX(-8%); opacity: 1; }
            100% { transform: translateX(0); opacity: 0.9; }
          }
          @media (prefers-reduced-motion: reduce) {
            .animate-shop-slide-left, .animate-shop-slide-right { animation: none !important; }
          }
        `}</style>

        <div className="max-w-6xl mx-auto px-6 py-12 relative z-10">
          <h1 className="text-3xl md:text-4xl font-extrabold mb-4">Shop</h1>
          <p className="text-green-100 mb-6">Discover fresh products and great deals. Add to cart and checkout fast.</p>

          <div className="bg-white/10 backdrop-blur rounded-xl p-4">
            <div className="flex flex-col gap-3 items-stretch">
              <div className="relative flex-1">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search products..."
                  className="w-full px-4 py-3 rounded-full bg-white text-green-800 placeholder-gray-400 outline-none focus:ring-2 focus:ring-green-300"
                />
                <span className="absolute right-4 top-1/2 -translate-y-1/2 text-green-700">⌕</span>
              </div>
              <div className="flex gap-2 flex-wrap mt-1 justify-center">
                {categories.map((c) => (
                  <button
                    key={c}
                    onClick={() => setActiveCategory((curr) => (curr === c ? null : c))}
                    className={`px-4 py-2 rounded-full font-semibold border transition ${activeCategory === c ? "bg-green-600 text-white border-green-600" : "bg-white text-green-700 border-green-200 hover:bg-green-50"}`}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>
            {activeCategory || searchQuery ? (
              <div className="mt-3 text-sm text-green-50">
                Showing results {activeCategory ? `in ${activeCategory}` : ""} {searchQuery ? `for "${searchQuery}"` : ""}
                {(activeCategory || searchQuery) && (
                  <button onClick={() => { setActiveCategory(null); setSearchQuery(""); }} className="ml-3 underline hover:no-underline">Clear</button>
                )}
              </div>
            ) : null}
          </div>
        </div>
      </section>

      {/* Product Grid */}
      <section className="max-w-6xl mx-auto px-6 py-10">
        {filtered.length === 0 ? (
          <div className="text-center py-12">
            <div className="text-gray-400 mb-4">
              <svg className="mx-auto h-12 w-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
              </svg>
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">No products found</h3>
            <p className="text-gray-500 mb-4">
              {products.length === 0 
                ? "No products have been added yet. Check back later!" 
                : "Try adjusting your search or filter criteria."}
            </p>
            {(activeCategory || searchQuery) && (
              <button 
                onClick={() => { setActiveCategory(null); setSearchQuery(""); }} 
                className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition"
              >
                Clear Filters
              </button>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {filtered.map((p) => (
            <button key={p.id} onClick={() => setSelectedProduct(p)} className="text-left bg-gray-200 rounded-lg shadow hover:shadow-lg transition overflow-hidden flex flex-col focus:outline-none focus:ring-2 focus:ring-green-300">
              <div className="relative w-full h-48">
                <Image src={p.image} alt={p.name} fill className="object-cover" />
              </div>
              <div className="p-4 flex-1 flex flex-col">
                <h3 className="font-semibold text-green-800">{p.name}</h3>
                <div className="text-xs text-gray-500">{p.category}</div>
                <div className="mt-2 text-green-700 font-bold">LKR {p.price.toFixed(2)}</div>
                <div className="text-xs text-gray-500">Stock: {p.stock} units</div>
                <div className="mt-4"><span className="px-3 py-1 text-xs bg-white text-green-700 rounded-full border border-green-200">View details</span></div>
              </div>
            </button>
            ))}
          </div>
        )}
      </section>

      {selectedProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div className="absolute inset-0 bg-black/50" onClick={() => setSelectedProduct(null)} />
          <div className="relative bg-white rounded-xl shadow-2xl max-w-4xl w-[96%] p-6 md:p-8 z-10">
            <button aria-label="Close" onClick={() => setSelectedProduct(null)} className="absolute top-3 right-3 w-9 h-9 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center">✕</button>
            <div className="md:grid md:grid-cols-2 md:gap-6">
              <div className="relative w-full h-60 md:h-[420px] rounded-lg overflow-hidden">
                <Image src={selectedProduct.image} alt={selectedProduct.name} fill className="object-cover" />
              </div>
              <div className="mt-4 md:mt-0 flex flex-col">
                <h3 className="text-2xl font-extrabold text-green-800">{selectedProduct.name}</h3>
                <div className="mt-1 text-sm text-gray-500">{selectedProduct.category}</div>
                <div className="mt-3 text-green-700 text-xl font-extrabold">${selectedProduct.price.toFixed(2)}</div>
                <div className="mt-2 text-sm text-gray-500">Stock: {selectedProduct.stock} units available</div>
                <p className="mt-4 text-sm text-gray-600 leading-6">
                  {selectedProduct.description}
                </p>
                <div className="mt-14 flex gap-3">
                  <button onClick={() => checkAuthAndAddToCart(selectedProduct, 'buy')} className="px-5 py-3 bg-green-600 text-white rounded-full font-semibold shadow hover:bg-green-700 transition">Buy Now</button>
                  <button onClick={() => checkAuthAndAddToCart(selectedProduct, 'add')} className="px-5 py-3 bg-white text-green-700 rounded-full font-semibold border border-green-200 hover:bg-green-50 transition">Add to Cart</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Footer (same as Home) */}
      <footer className="bg-green-700 border-t mt-12">
        <div className="max-w-6xl mx-auto px-6 py-10 grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h4 className="text-lg font-bold text-white mb-2">SMSTORE</h4>
            <p className="text-sm text-white">Fresh groceries delivered fast. Quality you can trust.</p>
          </div>

          <div>
            <h5 className="font-semibold mb-2">Quick Links</h5>
            <ul className="text-sm text-white space-y-1">
              <li><Link href="/shop" className="hover:text-blue-400">Shop</Link></li>
              <li><Link href="/\#deliver" className="hover:text-blue-400">Deliver</Link></li>
              <li><Link href="/reviews" className="hover:text-blue-400">Reviews</Link></li>
              <li><Link href="/\#about" className="hover:text-blue-400">About</Link></li>
            </ul>
          </div>

          <div>
            <h5 className="font-semibold mb-2">Customer Service</h5>
            <ul className="text-sm text-white space-y-1">
              <li><a href="#" className="hover:text-blue-400">FAQ</a></li>
              <li><a href="#" className="hover:text-blue-400">Support</a></li>
            </ul>
          </div>

          <div>
            <h5 className="font-semibold mb-2">Contact</h5>
            <p className="text-sm text-white">Email: support@samansiriwebmart.example</p>
            <p className="text-sm text-white">Phone: +1 (555) 123-4567</p>
            <div className="mt-3 flex gap-3">
              <a href="#" className="text-sm text-white hover:text-blue-400">Terms</a>
              <a href="#" className="text-sm text-white hover:text-blue-400">Privacy</a>
            </div>
          </div>
        </div>

        <div className="bg-gray-50 py-4">
          <div className="max-w-6xl mx-auto px-6 text-sm text-gray-500 text-center">© {new Date().getFullYear()} Samansiri Webmart. All rights reserved.</div>
        </div>
      </footer>

      {/* User Profile Popup */}
      {currentUser && (
        <UserProfilePopup
          isOpen={showProfilePopup}
          onClose={() => setShowProfilePopup(false)}
          user={currentUser}
        />
      )}
    </main>
  );
}


