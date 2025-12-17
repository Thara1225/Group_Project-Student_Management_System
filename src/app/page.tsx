

"use client";

import { useEffect, useState, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { useCartUI } from "@/context/CartUIContext";
import { useNotifications } from "@/context/NotificationContext";
import UserProfilePopup from "@/components/UserProfilePopup";
import NotificationDropdown from "@/components/NotificationDropdown";

export default function Home() {
  const { totalCount } = useCart();
  const { open } = useCartUI();
  const { unreadCount, fetchNotifications, checkForNewNotifications } = useNotifications();
  const images = ["/bestdeal1.jpg", "/bestdeal2.jpg", "/bestdeal3.jpg"];
  const [idx, setIdx] = useState(0);
  const [mounted, setMounted] = useState(false);
  const [currentUser, setCurrentUser] = useState<any>(null);
  const [showUserDropdown, setShowUserDropdown] = useState(false);
  const [showProfilePopup, setShowProfilePopup] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);

  useEffect(() => {
    const t = setInterval(() => setIdx((i) => (i + 1) % images.length), 3000);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    setMounted(true);
    return () => setMounted(false);
  }, []);

  // Check if user is logged in on component mount
  useEffect(() => {
    const userData = localStorage.getItem('currentUser');
    if (userData) {
      const user = JSON.parse(userData);
      console.log('🔍 Customer logged in with email:', user.email);
      setCurrentUser(user);
      // Fetch notifications for the logged-in user
      if (user.email) {
        console.log('📧 Fetching notifications for customer email:', user.email);
        fetchNotifications(user.email);
      }
    } else {
      console.log('❌ No customer logged in');
    }
  }, [fetchNotifications]);

  // Periodic check for new notifications every 2 minutes (reduced frequency)
  useEffect(() => {
    if (!currentUser?.email) return;

    const interval = setInterval(() => {
      console.log('🔄 Checking for new notifications...');
      checkForNewNotifications(currentUser.email);
    }, 120000); // Check every 2 minutes instead of 30 seconds

    return () => clearInterval(interval);
  }, [currentUser?.email, checkForNewNotifications]);

  const handleLogout = () => {
    localStorage.removeItem('currentUser');
    localStorage.removeItem('userAuthenticated');
    setCurrentUser(null);
    setShowUserDropdown(false);
    window.location.href = '/';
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

  const prev = () => setIdx((i) => (i - 1 + images.length) % images.length);
  const next = () => setIdx((i) => (i + 1) % images.length);
  const [navVisible, setNavVisible] = useState(true);
  const lastScroll = useRef(0);
  const rafRef = useRef<number | null>(null);
  const cardRefs = useRef<Array<HTMLElement | null>>([]);

  const handleTilt = (e: React.MouseEvent, el: HTMLElement | null) => {
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width; // 0..1
    const py = (e.clientY - rect.top) / rect.height; // 0..1
    const rx = (0.5 - py) * 10; // rotateX
    const ry = (px - 0.5) * 10; // rotateY
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(() => {
      el.style.setProperty('--rx', `${rx}deg`);
      el.style.setProperty('--ry', `${ry}deg`);
      el.setAttribute('data-tilt', 'true');
    });
  };

  const resetTilt = (el: HTMLElement | null) => {
    if (!el) return;
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(() => {
      el.style.setProperty('--rx', `0deg`);
      el.style.setProperty('--ry', `0deg`);
      el.removeAttribute('data-tilt');
    });
  };

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY || window.pageYOffset;
      if (y > lastScroll.current && y > 60) {
        // scrolling down
        setNavVisible(false);
      } else {
        // scrolling up
        setNavVisible(true);
      }
      lastScroll.current = y;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <main className="min-h-screen bg-gray-50">
      {/* Navigation Bar */}
  <nav className={`w-full bg-white shadow sticky top-0 z-50 animate-navEnter transition-transform duration-700 ${navVisible ? 'translate-y-0 opacity-100' : '-translate-y-16 opacity-0 nav-hidden'}`}>
        <div className="relative px-6 py-4 flex items-center">
          <div className="flex items-center gap-2">
            <Image src="/globe.svg" alt="Logo" width={36} height={36} aria-hidden />
            <span className="text-xl font-bold text-green-700 logo-anim">SMSTORE</span>
          </div>

          <div className="absolute left-1/2 transform -translate-x-1/2 flex gap-6">
            <Link href="/" className="text-green-700 hover:text-green-400 font-medium nav-link">Home</Link>
            <Link href="/shop" className="text-green-700 hover:text-green-400 font-medium nav-link">Shop</Link>
            <Link href="/reviews" className="text-green-700 hover:text-green-400 font-medium nav-link">Reviews</Link>
            <a href="#about" className="text-green-700 hover:text-green-400 font-medium nav-link">About</a>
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

            {/* Notification Icon - Show when logged in */}
            {currentUser && (
              <div className="relative">
                <button 
                  onClick={() => {
                    setShowNotifications(!showNotifications);
                    setShowUserDropdown(false);
                  }}
                  className="relative p-2 bg-white text-green-700 rounded-full border border-green-200 hover:bg-green-50 transition"
                >
                  <span className="sr-only">Notifications</span>
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden>
                    <path d="M12 2C13.1 2 14 2.9 14 4C14 4.74 13.6 5.39 13 5.73V7C16.86 7.5 20 10 20 14V16L22 18V19H2V18L4 16V14C4 10 7.14 7.5 11 7V5.73C10.4 5.39 10 4.74 10 4C10 2.9 10.9 2 12 2ZM7.5 21C7.5 22.38 8.62 23.5 10 23.5S12.5 22.38 12.5 21H7.5Z" />
                  </svg>
                  {unreadCount > 0 && (
                    <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] flex items-center justify-center text-xs font-bold text-white bg-red-500 rounded-full ring-2 ring-white">
                      {unreadCount > 99 ? '99+' : unreadCount}
                    </span>
                  )}
                </button>
                
                {/* Notification Dropdown */}
                <NotificationDropdown
                  isOpen={showNotifications}
                  onClose={() => setShowNotifications(false)}
                />
              </div>
            )}
            
            {/* User Icon - Show when logged in */}
            {currentUser ? (
              <div className="relative">
                <button 
                  onClick={() => {
                    setShowUserDropdown(!showUserDropdown);
                    setShowNotifications(false);
                  }}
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
                      <Link
                        href="/my-orders"
                        onClick={() => setShowUserDropdown(false)}
                        className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                      >
                        My Orders
                      </Link>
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

      {/* Hero Section */}
      <section className="py-16 bg-gradient-to-r from-green-700 to-green-600 text-white relative overflow-hidden">
        {/* Decorative background shape - hidden on small screens */}
        <div className="hidden md:block absolute right-0 top-0 h-full w-1/2 pointer-events-none opacity-30">
          <svg className="h-full w-full" viewBox="0 0 600 600" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="300" cy="300" r="300" fill="#ffffff" />
          </svg>
        </div>
        {/* Decorative full-bleed bg image placed above the gradient but behind content */}
        <div className="hidden md:block absolute inset-0 z-0 pointer-events-none">
          <Image src="/bgt.jpg" alt="decorative bg" fill className="object-cover opacity-35" />
        </div>

        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center gap-8 relative z-10">
          <div className="flex-1 text-center md:text-left">
            <div className="inline-flex items-center gap-3 bg-white/10 px-3 py-1 rounded-full mb-4">
              <span className="bg-white text-green-700 px-2 py-0.5 rounded-full font-semibold text-sm">20% OFF</span>
              <span className="text-sm opacity-90">on your first order — use code WELCOME</span>
            </div>

            <h1 className="text-4xl md:text-5xl font-extrabold leading-tight mb-4 flex items-center gap-3">
              <span className={`inline-flex items-center ${mounted ? 'animate-lightning' : ''}`} aria-hidden>
                <svg className="w-7 h-7 lightning-icon" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
                  <path d="M13 2L3 14h7l-1 8L21 10h-7l-1-8z" fill="currentColor" />
                </svg>
              </span>
              <span>Fresh groceries, delivered fast</span>
            </h1>

            {/* Scoped animation for the lightning icon (respects prefers-reduced-motion) */}
            <style jsx>{`
              .lightning-icon {
                color: #FFEA00; /* brighter yellow for contrast */
                transform-origin: 50% 50%;
                filter: drop-shadow(0 3px 10px rgba(0,0,0,0.25));
                will-change: transform, opacity;
              }

              /* play flash immediately on mount, then a gentle pulse that starts sooner */
              .animate-lightning .lightning-icon {
                animation: flash 0.9s cubic-bezier(.2,.8,.2,1) 2, pulse 2.6s ease-in-out 900ms infinite;
              }

              @keyframes flash {
                0% { opacity: 0; transform: scale(0.6) rotate(-8deg); }
                20% { opacity: 1; transform: scale(1.05) rotate(2deg); }
                40% { opacity: 0.9; transform: scale(0.95) rotate(-2deg); }
                60% { opacity: 1; transform: scale(1) rotate(0deg); }
                100% { opacity: 1; transform: scale(1) rotate(0deg); }
              }

              @keyframes pulse {
                0% { transform: scale(1); opacity: 1; }
                50% { transform: scale(1.04); opacity: 0.95; }
                100% { transform: scale(1); opacity: 1; }
              }

              @media (prefers-reduced-motion: reduce) {
                .lightning-icon {
                  animation: none !important;
                }
              }
            `}</style>
            <p className="text-lg md:text-xl mb-6 text-green-100 max-w-lg">Shop from local farms and trusted brands. Fast delivery, great prices, and quality you can rely on.</p>

            <div className="flex items-center gap-4">
              <Link href="/shop" className={`px-6 py-3 bg-white text-green-700 rounded-full font-semibold shadow hover:bg-green-100 transition transform ${mounted ? 'animate-pop' : ''}`}>Shop Now</Link>
            </div>
          </div>

          <div className="flex-1">
            <div className="bg-white rounded-xl p-4 shadow-lg text-green-800">
              <h4 className="font-semibold mb-3 text-center">BEST SELLING PRODUCT</h4>
              <div className="relative">
                <div className="w-full h-56 md:h-72 overflow-hidden rounded-md relative bg-gray-50">
                  <Image src={images[idx]} alt={`slide-${idx + 1}`} fill className="object-cover" />
                </div>

                <button onClick={prev} aria-label="Previous" className="absolute left-2 top-1/2 -translate-y-1/2 bg-white/90 p-2 rounded-full shadow">‹</button>
                <button onClick={next} aria-label="Next" className="absolute right-2 top-1/2 -translate-y-1/2 bg-white/90 p-2 rounded-full shadow">›</button>

                <div className="mt-3 flex items-center justify-center gap-2">
                  {images.map((_, i) => (
                    <button key={i} onClick={() => setIdx(i)} aria-label={`Go to slide ${i + 1}`} className={`w-2 h-2 rounded-full ${i === idx ? "bg-green-700" : "bg-gray-300"}`}></button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>


      {/* Featured Categories */}
      <section id="categories" className="py-12 px-4 max-w-6xl mx-auto">
        <h2 className="text-2xl md:text-3xl font-bold text-center mb-8 text-green-700">FEATURED CATEGORIES</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
          <Link href="/categories/fruits" className={`relative overflow-hidden rounded-lg shadow-lg h-56 md:h-64 hover:shadow-2xl transform hover:-translate-y-2 transition ${mounted ? 'animate-fadeUp' : ''}`} style={{ animationDelay: mounted ? '120ms' : '0ms' }}>
            <div className="absolute inset-0">
              <Image src="/category1.jpg" alt="Fruits & Vegetables" fill className="object-cover opacity-80" />
            </div>
            <div className="relative z-10 flex h-full items-end pb-6 px-6">
              <h3 className="text-white text-xl font-bold drop-shadow">Fruits & Vegetables</h3>
            </div>
          </Link>

          <Link href="/categories/dairy" className={`relative overflow-hidden rounded-lg shadow-lg h-56 md:h-64 hover:shadow-2xl transform hover:-translate-y-2 transition ${mounted ? 'animate-fadeUp' : ''}`} style={{ animationDelay: mounted ? '220ms' : '0ms' }}>
            <div className="absolute inset-0">
              <Image src="/category2.jpg" alt="Dairy & Bakery" fill className="object-cover opacity-80" />
            </div>
            <div className="relative z-10 flex h-full items-end pb-6 px-6">
              <h3 className="text-white text-xl font-bold drop-shadow">Dairy & Bakery</h3>
            </div>
          </Link>

          <Link href="/categories/snacks" className={`relative overflow-hidden rounded-lg shadow-lg h-56 md:h-64 hover:shadow-2xl transform hover:-translate-y-2 transition ${mounted ? 'animate-fadeUp' : ''}`} style={{ animationDelay: mounted ? '320ms' : '0ms' }}>
            <div className="absolute inset-0">
              <Image src="/category3.jpg" alt="Snacks & Beverages" fill className="object-cover opacity-80" />
            </div>
            <div className="relative z-10 flex h-full items-end pb-6 px-6">
              <h3 className="text-white text-xl font-bold drop-shadow">Snacks & Beverages</h3>
            </div>
          </Link>

          <Link href="/categories/household" className={`relative overflow-hidden rounded-lg shadow-lg h-56 md:h-64 hover:shadow-2xl transform hover:-translate-y-2 transition ${mounted ? 'animate-fadeUp' : ''}`} style={{ animationDelay: mounted ? '420ms' : '0ms' }}>
            <div className="absolute inset-0">
              <Image src="/category4.jpg" alt="Household Essentials" fill className="object-cover opacity-80" />
            </div>
            <div className="relative z-10 flex h-full items-end pb-6 px-6">
              <h3 className="text-white text-xl font-bold drop-shadow">Household Essentials</h3>
            </div>
          </Link>

        </div>
      </section>

      
      {/* Features Row */}
      <section className="py-10 bg-gray-100">
        <div className="relative overflow-hidden">
          {/* decorative animated background images */}
          <div className="absolute -left-12 top-0 w-1/2 h-[480px] feature-bg-left pointer-events-none z-0">
            <Image src="/bgt.jpg" alt="decorative running bg" fill className="object-cover opacity-80" />
          </div>
          <div className="absolute -right-12 bottom-0 w-1/2 h-[480px] feature-bg-right pointer-events-none z-0">
            <Image src="/bgt.jpg" alt="decorative running bg" fill className="object-cover opacity-70" />
          </div>

          {/* subtle overlay but more transparent so background shows */}
          <div className="absolute inset-0 bg-gray-100/50 z-10 pointer-events-none"></div>

          <style jsx>{`
            .feature-bg-left, .feature-bg-right { will-change: transform, opacity; }
            .feature-bg-left { animation: slide-left 14s linear infinite; }
            .feature-bg-right { animation: slide-right 18s linear infinite; }

            @keyframes slide-left {
              0% { transform: translateX(0); opacity: 0.95; }
              50% { transform: translateX(12%); opacity: 1; }
              100% { transform: translateX(0); opacity: 0.95; }
            }
            @keyframes slide-right {
              0% { transform: translateX(0); opacity: 0.9; }
              50% { transform: translateX(-10%); opacity: 1; }
              100% { transform: translateX(0); opacity: 0.9; }
            }
            @media (prefers-reduced-motion: reduce) {
              .feature-bg-left, .feature-bg-right { animation: none !important; }
            }
          `}</style>

          <div className="relative z-20 max-w-6xl mx-auto px-6 text-center mb-6">
            <h2 className="text-2xl font-bold text-green-700">Why choose SMSTORE</h2>
          </div>

          <div className="relative z-20 max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
          <div ref={(el) => { cardRefs.current[0] = el as HTMLElement | null; }} onMouseMove={(e) => handleTilt(e, cardRefs.current[0])} onMouseLeave={() => resetTilt(cardRefs.current[0])} className={`p-6 bg-white rounded-lg shadow flex flex-col items-center md:min-h-[220px] feature-card ${mounted ? 'animate-fadeUp' : ''}`} style={{ animationDelay: mounted ? '160ms' : '0ms' }}>
            <div className="feature-icon">
              <Image src="/globe.svg" alt="Fresh & Local" width={40} height={40} />
            </div>
            <h4 className="font-semibold text-green-700 mt-3 mb-2">Fresh & Local</h4>
            <p className="text-sm text-gray-600">Sourced from nearby farms and suppliers.</p>
          </div>
          <div ref={(el) => { cardRefs.current[1] = el as HTMLElement | null; }} onMouseMove={(e) => handleTilt(e, cardRefs.current[1])} onMouseLeave={() => resetTilt(cardRefs.current[1])} className={`p-6 bg-white rounded-lg shadow flex flex-col items-center md:min-h-[220px] feature-card ${mounted ? 'animate-fadeUp' : ''}`} style={{ animationDelay: mounted ? '260ms' : '0ms' }}>
            <div className="feature-icon">
              <Image src="/vercel.svg" alt="Fast Delivery" width={40} height={40} />
            </div>
            <h4 className="font-semibold text-green-700 mt-3 mb-2">Fast Delivery</h4>
            <p className="text-sm text-gray-600">Get your order in as little as 2 hours (where available).</p>
          </div>
          <div ref={(el) => { cardRefs.current[2] = el as HTMLElement | null; }} onMouseMove={(e) => handleTilt(e, cardRefs.current[2])} onMouseLeave={() => resetTilt(cardRefs.current[2])} className={`p-6 bg-white rounded-lg shadow flex flex-col items-center md:min-h-[220px] feature-card ${mounted ? 'animate-fadeUp' : ''}`} style={{ animationDelay: mounted ? '360ms' : '0ms' }}>
            <div className="feature-icon">
              <Image src="/window.svg" alt="Always Affordable" width={40} height={40} />
            </div>
            <h4 className="font-semibold text-green-700 mt-3 mb-2">Always Affordable</h4>
            <p className="text-sm text-gray-600">Great prices and weekly deals.</p>
          </div>
          </div>
        </div>
      </section>


      
      {/* Footer */}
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
              <li><Link href="/reviews" className="hover:text-blue-400">Reviews</Link></li>
              <li><a href="#about" className="hover:text-blue-400">About</a></li>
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

