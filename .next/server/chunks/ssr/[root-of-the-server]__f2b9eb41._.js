module.exports = [
"[externals]/next/dist/compiled/next-server/app-page-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-page-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[project]/src/context/CartContext.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "CartProvider",
    ()=>CartProvider,
    "useCart",
    ()=>useCart
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
"use client";
;
;
const CartContext = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["createContext"])(undefined);
const STORAGE_KEY = "smstore_cart_v1";
function CartProvider({ children }) {
    const [items, setItems] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])([]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        try {
            const raw = localStorage.getItem(STORAGE_KEY);
            if (raw) {
                const parsed = JSON.parse(raw);
                setItems(Array.isArray(parsed) ? parsed : []);
            }
        } catch  {}
    }, []);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
        } catch  {}
    }, [
        items
    ]);
    const addItem = (item, quantity = 1)=>{
        setItems((prev)=>{
            const existing = prev.find((i)=>i.id === item.id);
            if (existing) {
                return prev.map((i)=>i.id === item.id ? {
                        ...i,
                        quantity: i.quantity + quantity
                    } : i);
            }
            return [
                ...prev,
                {
                    ...item,
                    quantity
                }
            ];
        });
    };
    const removeItem = (id)=>setItems((prev)=>prev.filter((i)=>i.id !== id));
    const updateQuantity = (id, quantity)=>{
        setItems((prev)=>prev.map((i)=>i.id === id ? {
                    ...i,
                    quantity: Math.max(1, quantity)
                } : i));
    };
    const clear = ()=>setItems([]);
    const { totalCount, totalPrice } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>{
        const totalCount = items.reduce((sum, i)=>sum + i.quantity, 0);
        const totalPrice = items.reduce((sum, i)=>sum + i.price * i.quantity, 0);
        return {
            totalCount,
            totalPrice
        };
    }, [
        items
    ]);
    const value = {
        items,
        addItem,
        removeItem,
        updateQuantity,
        clear,
        totalCount,
        totalPrice
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(CartContext.Provider, {
        value: value,
        children: children
    }, void 0, false, {
        fileName: "[project]/src/context/CartContext.tsx",
        lineNumber: 72,
        columnNumber: 10
    }, this);
}
function useCart() {
    const ctx = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useContext"])(CartContext);
    if (!ctx) throw new Error("useCart must be used within CartProvider");
    return ctx;
}
}),
"[project]/src/context/CartUIContext.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "CartUIProvider",
    ()=>CartUIProvider,
    "useCartUI",
    ()=>useCartUI
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
"use client";
;
;
const CartUIContext = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["createContext"])(undefined);
function CartUIProvider({ children }) {
    const [isOpen, setIsOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const open = ()=>setIsOpen(true);
    const close = ()=>setIsOpen(false);
    const toggle = ()=>setIsOpen((v)=>!v);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(CartUIContext.Provider, {
        value: {
            isOpen,
            open,
            close,
            toggle
        },
        children: children
    }, void 0, false, {
        fileName: "[project]/src/context/CartUIContext.tsx",
        lineNumber: 20,
        columnNumber: 5
    }, this);
}
function useCartUI() {
    const ctx = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useContext"])(CartUIContext);
    if (!ctx) throw new Error("useCartUI must be used within CartUIProvider");
    return ctx;
}
}),
"[externals]/util [external] (util, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("util", () => require("util"));

module.exports = mod;
}),
"[externals]/crypto [external] (crypto, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("crypto", () => require("crypto"));

module.exports = mod;
}),
"[externals]/process [external] (process, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("process", () => require("process"));

module.exports = mod;
}),
"[externals]/tls [external] (tls, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("tls", () => require("tls"));

module.exports = mod;
}),
"[externals]/fs [external] (fs, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("fs", () => require("fs"));

module.exports = mod;
}),
"[externals]/os [external] (os, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("os", () => require("os"));

module.exports = mod;
}),
"[externals]/net [external] (net, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("net", () => require("net"));

module.exports = mod;
}),
"[externals]/events [external] (events, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("events", () => require("events"));

module.exports = mod;
}),
"[externals]/stream [external] (stream, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("stream", () => require("stream"));

module.exports = mod;
}),
"[externals]/path [external] (path, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("path", () => require("path"));

module.exports = mod;
}),
"[externals]/http2 [external] (http2, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("http2", () => require("http2"));

module.exports = mod;
}),
"[externals]/http [external] (http, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("http", () => require("http"));

module.exports = mod;
}),
"[externals]/url [external] (url, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("url", () => require("url"));

module.exports = mod;
}),
"[externals]/dns [external] (dns, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("dns", () => require("dns"));

module.exports = mod;
}),
"[externals]/zlib [external] (zlib, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("zlib", () => require("zlib"));

module.exports = mod;
}),
"[project]/src/lib/firebase.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "auth",
    ()=>auth,
    "db",
    ()=>db,
    "default",
    ()=>__TURBOPACK__default__export__,
    "storage",
    ()=>storage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$firebase$2f$app$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/firebase/app/dist/index.mjs [app-ssr] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$app$2f$dist$2f$esm$2f$index$2e$esm$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@firebase/app/dist/esm/index.esm.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$firebase$2f$auth$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/firebase/auth/dist/index.mjs [app-ssr] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$auth$2f$dist$2f$node$2d$esm$2f$index$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@firebase/auth/dist/node-esm/index.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$firebase$2f$firestore$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/firebase/firestore/dist/index.mjs [app-ssr] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$node$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@firebase/firestore/dist/index.node.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$firebase$2f$storage$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/firebase/storage/dist/index.mjs [app-ssr] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$storage$2f$dist$2f$node$2d$esm$2f$index$2e$node$2e$esm$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@firebase/storage/dist/node-esm/index.node.esm.js [app-ssr] (ecmascript)");
;
;
;
;
// Firebase configuration
// Replace these values with your actual Firebase config
const firebaseConfig = {
    apiKey: "AIzaSyAVltSDcsz--c0M7dg8UHz3FKVDdOsVMG0",
    authDomain: "smstore-16f19.firebaseapp.com",
    projectId: "smstore-16f19",
    storageBucket: "smstore-16f19.firebasestorage.app",
    messagingSenderId: "694613403563",
    appId: "1:694613403563:web:513d41f7b50cea83b7d4ee",
    measurementId: "G-35D48ZRXQN"
};
// Initialize Firebase
const app = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$app$2f$dist$2f$esm$2f$index$2e$esm$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["initializeApp"])(firebaseConfig);
const auth = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$auth$2f$dist$2f$node$2d$esm$2f$index$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getAuth"])(app);
const db = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$node$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getFirestore"])(app);
const storage = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$storage$2f$dist$2f$node$2d$esm$2f$index$2e$node$2e$esm$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getStorage"])(app);
const __TURBOPACK__default__export__ = app;
}),
"[project]/src/lib/firebase-services.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "adminUserService",
    ()=>adminUserService,
    "getDefaultPermissionsForRole",
    ()=>getDefaultPermissionsForRole,
    "orderService",
    ()=>orderService,
    "productService",
    ()=>productService,
    "reviewService",
    ()=>reviewService,
    "userService",
    ()=>userService
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$firebase$2f$firestore$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/firebase/firestore/dist/index.mjs [app-ssr] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$node$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@firebase/firestore/dist/index.node.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$firebase$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/firebase.ts [app-ssr] (ecmascript)");
;
;
const getDefaultPermissionsForRole = (role)=>{
    switch(role){
        case 'super_admin':
            return {
                products: true,
                users: true,
                reviews: true,
                system: true
            };
        case 'admin':
            return {
                products: true,
                users: true,
                reviews: true,
                system: false
            };
        case 'system_manager':
            return {
                products: false,
                users: false,
                reviews: false,
                system: true
            };
        case 'product_manager':
            return {
                products: true,
                users: false,
                reviews: false,
                system: false
            };
        case 'review_manager':
            return {
                products: false,
                users: false,
                reviews: true,
                system: false
            };
        case 'delivery_manager':
            return {
                products: false,
                users: false,
                reviews: false,
                system: false
            };
        case 'user_logging_manager':
            return {
                products: false,
                users: true,
                reviews: false,
                system: false
            };
        default:
            return {
                products: false,
                users: false,
                reviews: false,
                system: false
            };
    }
};
const productService = {
    // Create product
    async createProduct (productData) {
        try {
            const docRef = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$node$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["addDoc"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$node$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["collection"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$firebase$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["db"], 'products'), {
                ...productData,
                createdAt: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$node$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["serverTimestamp"])(),
                updatedAt: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$node$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["serverTimestamp"])()
            });
            return docRef.id;
        } catch (error) {
            console.error('Error creating product:', error);
            throw error;
        }
    },
    // Get all products
    async getAllProducts () {
        try {
            const querySnapshot = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$node$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getDocs"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$node$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["collection"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$firebase$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["db"], 'products'));
            return querySnapshot.docs.map((doc)=>({
                    id: doc.id,
                    ...doc.data()
                }));
        } catch (error) {
            console.error('Error getting products:', error);
            throw error;
        }
    },
    // Get product by ID
    async getProductById (id) {
        try {
            const docRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$node$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["doc"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$firebase$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["db"], 'products', id);
            const docSnap = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$node$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getDoc"])(docRef);
            if (docSnap.exists()) {
                return {
                    id: docSnap.id,
                    ...docSnap.data()
                };
            }
            return null;
        } catch (error) {
            console.error('Error getting product:', error);
            throw error;
        }
    },
    // Update product
    async updateProduct (id, productData) {
        try {
            const docRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$node$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["doc"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$firebase$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["db"], 'products', id);
            await (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$node$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["updateDoc"])(docRef, {
                ...productData,
                updatedAt: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$node$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["serverTimestamp"])()
            });
        } catch (error) {
            console.error('Error updating product:', error);
            throw error;
        }
    },
    // Delete product
    async deleteProduct (id) {
        try {
            const docRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$node$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["doc"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$firebase$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["db"], 'products', id);
            await (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$node$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["deleteDoc"])(docRef);
        } catch (error) {
            console.error('Error deleting product:', error);
            throw error;
        }
    }
};
const userService = {
    // Create user
    async createUser (userData) {
        try {
            const docRef = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$node$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["addDoc"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$node$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["collection"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$firebase$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["db"], 'users'), {
                ...userData,
                createdAt: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$node$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["serverTimestamp"])(),
                updatedAt: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$node$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["serverTimestamp"])()
            });
            return docRef.id;
        } catch (error) {
            console.error('Error creating user:', error);
            throw error;
        }
    },
    // Get all users
    async getAllUsers () {
        try {
            const querySnapshot = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$node$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getDocs"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$node$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["collection"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$firebase$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["db"], 'users'));
            return querySnapshot.docs.map((doc)=>({
                    id: doc.id,
                    ...doc.data()
                }));
        } catch (error) {
            console.error('Error getting users:', error);
            throw error;
        }
    },
    // Get user by ID
    async getUserById (id) {
        try {
            const docRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$node$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["doc"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$firebase$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["db"], 'users', id);
            const docSnap = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$node$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getDoc"])(docRef);
            if (docSnap.exists()) {
                return {
                    id: docSnap.id,
                    ...docSnap.data()
                };
            }
            return null;
        } catch (error) {
            console.error('Error getting user:', error);
            throw error;
        }
    },
    // Get user by email
    async getUserByEmail (email) {
        try {
            const q = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$node$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["query"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$node$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["collection"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$firebase$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["db"], 'users'), (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$node$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["where"])('email', '==', email));
            const querySnapshot = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$node$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getDocs"])(q);
            if (!querySnapshot.empty) {
                const doc = querySnapshot.docs[0];
                return {
                    id: doc.id,
                    ...doc.data()
                };
            }
            return null;
        } catch (error) {
            console.error('Error getting user by email:', error);
            throw error;
        }
    },
    // Update user
    async updateUser (id, userData) {
        try {
            const docRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$node$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["doc"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$firebase$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["db"], 'users', id);
            await (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$node$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["updateDoc"])(docRef, {
                ...userData,
                updatedAt: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$node$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["serverTimestamp"])()
            });
        } catch (error) {
            console.error('Error updating user:', error);
            throw error;
        }
    },
    // Delete user
    async deleteUser (id) {
        try {
            const docRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$node$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["doc"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$firebase$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["db"], 'users', id);
            await (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$node$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["deleteDoc"])(docRef);
        } catch (error) {
            console.error('Error deleting user:', error);
            throw error;
        }
    }
};
const reviewService = {
    // Create review
    async createReview (reviewData) {
        try {
            const docRef = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$node$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["addDoc"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$node$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["collection"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$firebase$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["db"], 'reviews'), {
                ...reviewData,
                createdAt: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$node$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["serverTimestamp"])(),
                updatedAt: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$node$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["serverTimestamp"])()
            });
            return docRef.id;
        } catch (error) {
            console.error('Error creating review:', error);
            throw error;
        }
    },
    // Get all reviews
    async getAllReviews () {
        try {
            const querySnapshot = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$node$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getDocs"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$node$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["collection"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$firebase$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["db"], 'reviews'));
            return querySnapshot.docs.map((doc)=>({
                    id: doc.id,
                    ...doc.data()
                }));
        } catch (error) {
            console.error('Error getting reviews:', error);
            throw error;
        }
    },
    // Get reviews by product ID
    async getReviewsByProductId (productId) {
        try {
            const q = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$node$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["query"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$node$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["collection"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$firebase$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["db"], 'reviews'), (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$node$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["where"])('productId', '==', productId), (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$node$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["orderBy"])('createdAt', 'desc'));
            const querySnapshot = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$node$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getDocs"])(q);
            return querySnapshot.docs.map((doc)=>({
                    id: doc.id,
                    ...doc.data()
                }));
        } catch (error) {
            console.error('Error getting reviews by product:', error);
            throw error;
        }
    },
    // Get review by ID
    async getReviewById (id) {
        try {
            const docRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$node$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["doc"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$firebase$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["db"], 'reviews', id);
            const docSnap = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$node$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getDoc"])(docRef);
            if (docSnap.exists()) {
                return {
                    id: docSnap.id,
                    ...docSnap.data()
                };
            }
            return null;
        } catch (error) {
            console.error('Error getting review:', error);
            throw error;
        }
    },
    // Update review
    async updateReview (id, reviewData) {
        try {
            const docRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$node$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["doc"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$firebase$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["db"], 'reviews', id);
            await (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$node$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["updateDoc"])(docRef, {
                ...reviewData,
                updatedAt: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$node$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["serverTimestamp"])()
            });
        } catch (error) {
            console.error('Error updating review:', error);
            throw error;
        }
    },
    // Delete review
    async deleteReview (id) {
        try {
            const docRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$node$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["doc"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$firebase$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["db"], 'reviews', id);
            await (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$node$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["deleteDoc"])(docRef);
        } catch (error) {
            console.error('Error deleting review:', error);
            throw error;
        }
    }
};
const adminUserService = {
    // Create admin user
    async createAdminUser (adminUserData) {
        try {
            console.log('🔥 Firebase Service: Creating admin user with data:', adminUserData);
            console.log('🔥 Firebase Service: Database object:', __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$firebase$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["db"]);
            const adminUsersCollection = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$node$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["collection"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$firebase$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["db"], 'adminUsers');
            console.log('🔥 Firebase Service: Collection reference:', adminUsersCollection);
            const docData = {
                ...adminUserData,
                createdAt: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$node$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["serverTimestamp"])(),
                updatedAt: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$node$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["serverTimestamp"])()
            };
            console.log('🔥 Firebase Service: Document data to save:', docData);
            const docRef = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$node$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["addDoc"])(adminUsersCollection, docData);
            console.log('🔥 Firebase Service: Document created with ID:', docRef.id);
            return docRef.id;
        } catch (error) {
            console.error('🔥 Firebase Service: Error creating admin user:', error);
            console.error('🔥 Firebase Service: Error details:', {
                message: error.message,
                code: error.code,
                stack: error.stack
            });
            throw error;
        }
    },
    // Get all admin users
    async getAllAdminUsers () {
        try {
            console.log('🔥 Firebase Service: Getting all admin users...');
            const adminUsersCollection = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$node$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["collection"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$firebase$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["db"], 'adminUsers');
            console.log('🔥 Firebase Service: Collection reference for get:', adminUsersCollection);
            const q = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$node$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["query"])(adminUsersCollection, (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$node$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["orderBy"])('createdAt', 'desc'));
            console.log('🔥 Firebase Service: Query created:', q);
            const querySnapshot = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$node$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getDocs"])(q);
            console.log('🔥 Firebase Service: Query snapshot:', querySnapshot);
            console.log('🔥 Firebase Service: Number of documents:', querySnapshot.docs.length);
            const adminUsers = querySnapshot.docs.map((doc)=>{
                const data = doc.data();
                console.log('🔥 Firebase Service: Document data:', doc.id, data);
                return {
                    id: doc.id,
                    ...data
                };
            });
            console.log('🔥 Firebase Service: Final admin users array:', adminUsers);
            return adminUsers;
        } catch (error) {
            console.error('🔥 Firebase Service: Error getting admin users:', error);
            console.error('🔥 Firebase Service: Error details:', {
                message: error.message,
                code: error.code,
                stack: error.stack
            });
            throw error;
        }
    },
    // Get admin user by ID
    async getAdminUserById (id) {
        try {
            const docRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$node$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["doc"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$firebase$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["db"], 'adminUsers', id);
            const docSnap = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$node$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getDoc"])(docRef);
            if (docSnap.exists()) {
                return {
                    id: docSnap.id,
                    ...docSnap.data()
                };
            }
            return null;
        } catch (error) {
            console.error('Error getting admin user:', error);
            throw error;
        }
    },
    // Update admin user
    async updateAdminUser (id, adminUserData) {
        try {
            const docRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$node$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["doc"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$firebase$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["db"], 'adminUsers', id);
            await (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$node$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["updateDoc"])(docRef, {
                ...adminUserData,
                updatedAt: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$node$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["serverTimestamp"])()
            });
        } catch (error) {
            console.error('Error updating admin user:', error);
            throw error;
        }
    },
    // Delete admin user
    async deleteAdminUser (id) {
        try {
            const docRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$node$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["doc"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$firebase$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["db"], 'adminUsers', id);
            await (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$node$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["deleteDoc"])(docRef);
        } catch (error) {
            console.error('Error deleting admin user:', error);
            throw error;
        }
    }
};
const orderService = {
    // Create order
    async createOrder (orderData) {
        try {
            console.log('🔥 Order Service: Creating order with data:', orderData);
            console.log('🔥 Order Service: Database object:', __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$firebase$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["db"]);
            const ordersCollection = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$node$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["collection"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$firebase$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["db"], 'orders');
            console.log('🔥 Order Service: Collection reference:', ordersCollection);
            const docData = {
                ...orderData,
                createdAt: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$node$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["serverTimestamp"])(),
                updatedAt: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$node$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["serverTimestamp"])()
            };
            console.log('🔥 Order Service: Document data to save:', docData);
            const docRef = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$node$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["addDoc"])(ordersCollection, docData);
            console.log('🔥 Order Service: Document created with ID:', docRef.id);
            return docRef.id;
        } catch (error) {
            console.error('🔥 Order Service: Error creating order:', error);
            console.error('🔥 Order Service: Error details:', {
                message: error.message,
                code: error.code,
                stack: error.stack
            });
            throw error;
        }
    },
    // Get all orders
    async getAllOrders () {
        try {
            const q = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$node$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["query"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$node$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["collection"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$firebase$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["db"], 'orders'), (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$node$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["orderBy"])('createdAt', 'desc'));
            const querySnapshot = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$node$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getDocs"])(q);
            return querySnapshot.docs.map((doc)=>({
                    id: doc.id,
                    ...doc.data()
                }));
        } catch (error) {
            console.error('Error getting orders:', error);
            throw error;
        }
    },
    // Get orders by user ID
    async getOrdersByUserId (userId) {
        try {
            const q = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$node$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["query"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$node$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["collection"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$firebase$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["db"], 'orders'), (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$node$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["where"])('userId', '==', userId), (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$node$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["orderBy"])('createdAt', 'desc'));
            const querySnapshot = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$node$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getDocs"])(q);
            return querySnapshot.docs.map((doc)=>({
                    id: doc.id,
                    ...doc.data()
                }));
        } catch (error) {
            console.error('Error getting user orders:', error);
            throw error;
        }
    },
    // Get order by ID
    async getOrderById (id) {
        try {
            const docRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$node$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["doc"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$firebase$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["db"], 'orders', id);
            const docSnap = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$node$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getDoc"])(docRef);
            if (docSnap.exists()) {
                return {
                    id: docSnap.id,
                    ...docSnap.data()
                };
            }
            return null;
        } catch (error) {
            console.error('Error getting order:', error);
            throw error;
        }
    },
    // Update order
    async updateOrder (id, orderData) {
        try {
            const docRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$node$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["doc"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$firebase$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["db"], 'orders', id);
            await (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$node$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["updateDoc"])(docRef, {
                ...orderData,
                updatedAt: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$node$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["serverTimestamp"])()
            });
        } catch (error) {
            console.error('Error updating order:', error);
            throw error;
        }
    },
    // Delete order
    async deleteOrder (id) {
        try {
            const docRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$node$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["doc"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$firebase$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["db"], 'orders', id);
            await (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$node$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["deleteDoc"])(docRef);
        } catch (error) {
            console.error('Error deleting order:', error);
            throw error;
        }
    }
};
}),
"[project]/src/context/ProductContext.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ProductProvider",
    ()=>ProductProvider,
    "useProducts",
    ()=>useProducts
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$firebase$2d$services$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/firebase-services.ts [app-ssr] (ecmascript)");
"use client";
;
;
;
const ProductContext = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["createContext"])(undefined);
function ProductProvider({ children }) {
    const [products, setProducts] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])([]);
    const [loading, setLoading] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(true);
    const [error, setError] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    // Load products from Firebase on mount
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        loadProducts();
    }, []);
    const loadProducts = async ()=>{
        try {
            setLoading(true);
            setError(null);
            const productsData = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$firebase$2d$services$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["productService"].getAllProducts();
            // Convert Firebase Timestamps to strings for frontend compatibility
            const convertedProducts = productsData.map((product)=>({
                    ...product,
                    createdAt: product.createdAt ? product.createdAt.toDate().toISOString() : new Date().toISOString(),
                    updatedAt: product.updatedAt ? product.updatedAt.toDate().toISOString() : new Date().toISOString()
                }));
            console.log('Loaded products from Firebase:', convertedProducts);
            setProducts(convertedProducts);
        } catch (err) {
            console.error('Error loading products:', err);
            setError('Failed to load products');
            // Fallback to localStorage if Firebase fails
            const savedProducts = localStorage.getItem('adminProducts');
            if (savedProducts) {
                try {
                    const parsedProducts = JSON.parse(savedProducts);
                    setProducts(parsedProducts);
                } catch (parseError) {
                    console.error('Error parsing localStorage products:', parseError);
                }
            }
        } finally{
            setLoading(false);
        }
    };
    const addProduct = async (productData)=>{
        try {
            setError(null);
            console.log('Adding product to Firebase:', productData);
            const productId = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$firebase$2d$services$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["productService"].createProduct(productData);
            console.log('Product created with ID:', productId);
            // Refresh products from Firebase
            await loadProducts();
            console.log('Products refreshed after add');
        } catch (err) {
            console.error('Error adding product:', err);
            setError('Failed to add product');
            throw err;
        }
    };
    const updateProduct = async (id, productData)=>{
        try {
            setError(null);
            console.log('Updating product in Firebase:', id, productData);
            await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$firebase$2d$services$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["productService"].updateProduct(id, productData);
            console.log('Product updated successfully');
            // Refresh products from Firebase
            await loadProducts();
            console.log('Products refreshed after update');
        } catch (err) {
            console.error('Error updating product:', err);
            setError('Failed to update product');
            throw err;
        }
    };
    const deleteProduct = async (id)=>{
        try {
            setError(null);
            console.log('Deleting product from Firebase:', id);
            await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$firebase$2d$services$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["productService"].deleteProduct(id);
            console.log('Product deleted successfully');
            // Refresh products from Firebase
            await loadProducts();
            console.log('Products refreshed after delete');
        } catch (err) {
            console.error('Error deleting product:', err);
            setError('Failed to delete product');
            throw err;
        }
    };
    const updateStock = async (id, stock)=>{
        try {
            setError(null);
            await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$firebase$2d$services$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["productService"].updateProduct(id, {
                stock
            });
            // Refresh products from Firebase
            await loadProducts();
        } catch (err) {
            console.error('Error updating stock:', err);
            setError('Failed to update stock');
            throw err;
        }
    };
    const getProductById = (id)=>{
        console.log(`🔍 ProductContext: Looking for product with ID: "${id}"`);
        console.log(`🔍 ProductContext: Available products:`, products.map((p)=>({
                id: p.id,
                name: p.name
            })));
        const found = products.find((p)=>p.id === id);
        console.log(`🔍 ProductContext: Found product:`, found);
        return found;
    };
    const getProductsByCategory = (category)=>{
        return products.filter((p)=>p.category === category);
    };
    const refreshProducts = async ()=>{
        await loadProducts();
    };
    const value = {
        products,
        loading,
        error,
        addProduct,
        updateProduct,
        deleteProduct,
        updateStock,
        getProductById,
        getProductsByCategory,
        refreshProducts
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(ProductContext.Provider, {
        value: value,
        children: children
    }, void 0, false, {
        fileName: "[project]/src/context/ProductContext.tsx",
        lineNumber: 155,
        columnNumber: 5
    }, this);
}
function useProducts() {
    const context = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useContext"])(ProductContext);
    if (context === undefined) {
        throw new Error('useProducts must be used within a ProductProvider');
    }
    return context;
}
}),
"[project]/src/lib/notification-service.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "notificationService",
    ()=>notificationService
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$firebase$2f$firestore$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/firebase/firestore/dist/index.mjs [app-ssr] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$node$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@firebase/firestore/dist/index.node.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$firebase$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/firebase.ts [app-ssr] (ecmascript)");
;
;
class NotificationService {
    // Create a new notification
    async createNotification(notification) {
        try {
            const docRef = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$node$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["addDoc"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$node$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["collection"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$firebase$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["db"], 'notifications'), {
                ...notification,
                createdAt: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$node$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["serverTimestamp"])()
            });
            console.log('✅ Notification created with ID:', docRef.id);
            return docRef.id;
        } catch (error) {
            console.error('❌ Error creating notification:', error);
            throw error;
        }
    }
    // Get notifications for a specific user email
    async getNotificationsByEmail(userEmail) {
        try {
            const q = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$node$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["query"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$node$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["collection"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$firebase$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["db"], 'notifications'), (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$node$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["where"])('userEmail', '==', userEmail));
            const querySnapshot = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$node$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getDocs"])(q);
            const notifications = [];
            querySnapshot.forEach((doc)=>{
                notifications.push({
                    id: doc.id,
                    ...doc.data()
                });
            });
            // Sort notifications by createdAt in descending order (newest first)
            notifications.sort((a, b)=>{
                const dateA = a.createdAt?.toDate ? a.createdAt.toDate() : new Date(a.createdAt);
                const dateB = b.createdAt?.toDate ? b.createdAt.toDate() : new Date(b.createdAt);
                return dateB.getTime() - dateA.getTime();
            });
            return notifications;
        } catch (error) {
            console.error('❌ Error getting notifications:', error);
            throw error;
        }
    }
    // Send order decline notification with refund information
    async sendOrderDeclineNotification(userEmail, orderId, orderTotal) {
        try {
            const notification = {
                userEmail,
                orderId,
                type: 'order_declined',
                title: 'Order Declined - Refund Processing',
                message: `We regret to inform you that your order #${orderId.slice(-8)} has been declined. Your payment of $${orderTotal.toFixed(2)} will be refunded within 3-5 business days. If you have any questions, please contact our customer support.`,
                isRead: false
            };
            await this.createNotification(notification);
            console.log(`📧 Order decline notification sent to ${userEmail} for order ${orderId}`);
        } catch (error) {
            console.error('❌ Error sending order decline notification:', error);
            throw error;
        }
    }
    // Send order approval notification
    async sendOrderApprovalNotification(userEmail, orderId) {
        try {
            const notification = {
                userEmail,
                orderId,
                type: 'order_approved',
                title: 'Order Approved - Delivery Soon!',
                message: `Great news! Your order #${orderId.slice(-8)} has been approved and will be delivered shortly. We are now preparing your items for shipment. You will receive a tracking notification once your order is dispatched. Thank you for your business!`,
                isRead: false
            };
            await this.createNotification(notification);
            console.log(`📧 Order approval notification sent to ${userEmail} for order ${orderId}`);
        } catch (error) {
            console.error('❌ Error sending order approval notification:', error);
            throw error;
        }
    }
}
const notificationService = new NotificationService();
}),
"[project]/src/context/OrderContext.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "OrderProvider",
    ()=>OrderProvider,
    "useOrders",
    ()=>useOrders
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$firebase$2d$services$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/firebase-services.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$notification$2d$service$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/notification-service.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$firebase$2f$firestore$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/firebase/firestore/dist/index.mjs [app-ssr] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$node$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@firebase/firestore/dist/index.node.mjs [app-ssr] (ecmascript)");
"use client";
;
;
;
;
;
const OrderContext = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["createContext"])(undefined);
function OrderProvider({ children }) {
    const [orders, setOrders] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])([]);
    const [loading, setLoading] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(true);
    const [error, setError] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    // Utility function to clean up old orders
    const cleanupOldOrders = (ordersList)=>{
        const thirtyDaysAgo = new Date();
        thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
        // Keep only orders from the last 30 days or last 100 orders, whichever is smaller
        const recentOrders = ordersList.filter((order)=>{
            if (!order || !order.date) return false;
            const orderDate = new Date(order.date);
            return orderDate > thirtyDaysAgo;
        }).slice(-100);
        // For admin orders, don't optimize as they need all fields
        if (ordersList.length > 0 && ordersList[0].userName) {
            return recentOrders; // Return admin orders as-is
        }
        // Optimize orders for storage (user orders)
        return recentOrders.map((order)=>optimizeOrderForStorage(order));
    };
    // Utility function to safely save to localStorage
    const safeSetItem = (key, value)=>{
        try {
            localStorage.setItem(key, value);
            return true;
        } catch (error) {
            console.error(`Error saving to localStorage key "${key}":`, error);
            return false;
        }
    };
    // Utility function to optimize order data for storage
    const optimizeOrderForStorage = (order)=>{
        return {
            id: order.id,
            userId: order.userId,
            date: order.date,
            total: order.total,
            status: order.status,
            paymentStatus: order.paymentStatus,
            adminApproved: order.adminApproved,
            adminApprovedDate: order.adminApprovedDate,
            paymentMethod: order.paymentMethod,
            // Optimize items array - remove unnecessary fields
            items: order.items.map((item)=>({
                    productId: item.id,
                    productName: item.name,
                    quantity: item.quantity,
                    price: item.price
                })),
            // Optimize shipping address - only keep essential fields
            shippingAddress: {
                street: order.shippingAddress.address || order.shippingAddress.street || '',
                city: order.shippingAddress.city || '',
                state: order.shippingAddress.city || order.shippingAddress.state || '',
                zipCode: order.shippingAddress.postalCode || order.shippingAddress.zipCode || '',
                country: order.shippingAddress.country || 'Sri Lanka'
            },
            notes: order.notes
        };
    };
    // Load orders from Firebase on mount
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        loadOrders();
    }, []);
    const loadOrders = async ()=>{
        try {
            setLoading(true);
            setError(null);
            console.log('🔄 Loading orders from Firebase...');
            const firebaseOrders = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$firebase$2d$services$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["orderService"].getAllOrders();
            console.log('📦 Firebase orders loaded:', firebaseOrders);
            // Convert Firebase orders to OrderContext format
            const convertedOrders = firebaseOrders.map((firebaseOrder)=>({
                    id: firebaseOrder.id || '',
                    userId: firebaseOrder.userId,
                    date: firebaseOrder.orderDate ? firebaseOrder.orderDate.toDate ? firebaseOrder.orderDate.toDate().toISOString() : firebaseOrder.orderDate.toString() : new Date().toISOString(),
                    total: firebaseOrder.totalAmount,
                    status: firebaseOrder.status,
                    paymentStatus: firebaseOrder.paymentStatus,
                    adminApproved: firebaseOrder.adminApproved,
                    adminApprovedDate: firebaseOrder.adminApprovedDate ? firebaseOrder.adminApprovedDate.toDate ? firebaseOrder.adminApprovedDate.toDate().toISOString() : firebaseOrder.adminApprovedDate.toString() : undefined,
                    items: firebaseOrder.items.map((item)=>({
                            id: parseInt(item.productId) || 0,
                            name: item.productName,
                            price: item.price,
                            quantity: item.quantity,
                            image: '',
                            category: '' // Firebase orders don't store category
                        })),
                    shippingAddress: {
                        firstName: firebaseOrder.userName.split(' ')[0] || '',
                        lastName: firebaseOrder.userName.split(' ').slice(1).join(' ') || '',
                        email: firebaseOrder.userEmail || '',
                        phone: '',
                        address: firebaseOrder.shippingAddress.street || '',
                        city: firebaseOrder.shippingAddress.city || '',
                        postalCode: firebaseOrder.shippingAddress.zipCode || ''
                    },
                    paymentMethod: firebaseOrder.paymentMethod,
                    notes: firebaseOrder.notes
                }));
            console.log('✅ Converted orders:', convertedOrders);
            setOrders(convertedOrders);
        } catch (err) {
            console.error('Error loading orders:', err);
            setError('Failed to load orders');
            // Fallback to localStorage if Firebase fails
            const savedOrders = localStorage.getItem('userOrders');
            if (savedOrders) {
                try {
                    const parsedOrders = JSON.parse(savedOrders);
                    setOrders(parsedOrders);
                } catch (parseError) {
                    console.error('Error parsing localStorage orders:', parseError);
                }
            }
        } finally{
            setLoading(false);
        }
    };
    const addOrder = async (orderData)=>{
        try {
            setError(null);
            console.log('=== ADDING ORDER TO FIREBASE ===');
            console.log('Order data received:', orderData);
            // Validate order data
            if (!orderData.userId) {
                throw new Error('User ID is required');
            }
            if (!orderData.items || orderData.items.length === 0) {
                throw new Error('Order must contain at least one item');
            }
            if (orderData.total <= 0) {
                throw new Error('Order total must be greater than 0');
            }
            if (!orderData.shippingAddress) {
                throw new Error('Shipping address is required');
            }
            console.log('✅ Order data validation passed');
            // Create Firebase order format
            const firebaseOrder = {
                userId: orderData.userId,
                userName: (orderData.shippingAddress.firstName || '') + ' ' + (orderData.shippingAddress.lastName || ''),
                userEmail: orderData.shippingAddress.email || '',
                items: orderData.items.map((item)=>({
                        productId: item.id.toString(),
                        productName: item.name,
                        quantity: item.quantity,
                        price: item.price
                    })),
                totalAmount: orderData.total,
                shippingAddress: {
                    street: orderData.shippingAddress.address || '',
                    city: orderData.shippingAddress.city || '',
                    state: orderData.shippingAddress.city || '',
                    zipCode: orderData.shippingAddress.postalCode || '',
                    country: 'Sri Lanka' // Default country
                },
                status: 'completed',
                paymentStatus: 'completed',
                adminApproved: false,
                orderDate: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$node$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["serverTimestamp"])(),
                paymentMethod: orderData.paymentMethod
            };
            // Only add notes if it's not empty or undefined
            if (orderData.notes && orderData.notes.trim()) {
                firebaseOrder.notes = orderData.notes.trim();
            }
            console.log('Created Firebase order:', firebaseOrder);
            // Save to Firebase
            console.log('🔥 Calling orderService.createOrder...');
            const orderId = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$firebase$2d$services$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["orderService"].createOrder(firebaseOrder);
            console.log('✅ Order created in Firebase with ID:', orderId);
            // Refresh orders from Firebase
            console.log('🔄 Refreshing orders from Firebase...');
            await loadOrders();
            console.log('✅ Orders refreshed successfully');
            // Also save to localStorage as backup
            try {
                const existingOrders = JSON.parse(localStorage.getItem('userOrders') || '[]');
                const backupOrder = {
                    id: orderId,
                    ...firebaseOrder,
                    orderDate: new Date().toISOString()
                };
                const updatedOrders = [
                    ...existingOrders,
                    backupOrder
                ];
                localStorage.setItem('userOrders', JSON.stringify(updatedOrders));
                console.log('✅ Order also saved to localStorage as backup');
                // Also save to user-specific localStorage
                const userSpecificKey = `userOrders_${orderData.userId}`;
                const existingUserOrders = JSON.parse(localStorage.getItem(userSpecificKey) || '[]');
                const updatedUserOrders = [
                    ...existingUserOrders,
                    backupOrder
                ];
                localStorage.setItem(userSpecificKey, JSON.stringify(updatedUserOrders));
                console.log('✅ Order also saved to user-specific localStorage');
            } catch (backupError) {
                console.error('❌ Error saving to localStorage backup:', backupError);
            }
            console.log('=== ORDER ADDITION COMPLETE ===');
        } catch (err) {
            console.error('Error adding order:', err);
            setError('Failed to add order');
            throw err;
        }
    };
    const updateOrderStatus = async (orderId, status)=>{
        try {
            setError(null);
            await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$firebase$2d$services$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["orderService"].updateOrder(orderId, {
                status
            });
            // Refresh orders from Firebase
            await loadOrders();
        } catch (err) {
            console.error('Error updating order status:', err);
            setError('Failed to update order status');
            throw err;
        }
    };
    const updateDeliveryStep = async (orderId, deliveryStep)=>{
        try {
            setError(null);
            await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$firebase$2d$services$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["orderService"].updateOrder(orderId, {
                deliveryStep
            });
            // Refresh orders from Firebase
            await loadOrders();
        } catch (err) {
            console.error('Error updating delivery step:', err);
            setError('Failed to update delivery step');
            throw err;
        }
    };
    const approveOrder = async (orderId)=>{
        try {
            setError(null);
            // Find the order to get user email
            const order = orders.find((o)=>o.id === orderId);
            if (!order) {
                throw new Error('Order not found');
            }
            const approvedDate = new Date();
            await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$firebase$2d$services$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["orderService"].updateOrder(orderId, {
                adminApproved: true,
                adminApprovedDate: approvedDate,
                status: 'admin_approved'
            });
            // Send approval notification to customer
            if (order.shippingAddress?.email) {
                await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$notification$2d$service$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["notificationService"].sendOrderApprovalNotification(order.shippingAddress.email, orderId);
            }
            // Refresh orders from Firebase
            await loadOrders();
        } catch (err) {
            console.error('Error approving order:', err);
            setError('Failed to approve order');
            throw err;
        }
    };
    const declineOrder = async (orderId)=>{
        try {
            setError(null);
            // Find the order to get user email and total amount
            const order = orders.find((o)=>o.id === orderId);
            if (!order) {
                throw new Error('Order not found');
            }
            await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$firebase$2d$services$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["orderService"].updateOrder(orderId, {
                adminApproved: false,
                status: 'cancelled'
            });
            // Send decline notification with refund information to customer
            if (order.shippingAddress?.email) {
                await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$notification$2d$service$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["notificationService"].sendOrderDeclineNotification(order.shippingAddress.email, orderId, order.total);
            }
            // Refresh orders from Firebase
            await loadOrders();
        } catch (err) {
            console.error('Error declining order:', err);
            setError('Failed to decline order');
            throw err;
        }
    };
    const deleteOrder = async (orderId)=>{
        try {
            setError(null);
            console.log('🗑️ Deleting order:', orderId);
            await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$firebase$2d$services$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["orderService"].deleteOrder(orderId);
            console.log('✅ Order deleted successfully');
            // Refresh orders from Firebase
            await loadOrders();
        } catch (err) {
            console.error('❌ Error deleting order:', err);
            setError('Failed to delete order');
            throw err;
        }
    };
    const getUserOrders = (userId)=>{
        console.log('🔍 getUserOrders called with userId:', userId);
        console.log('🔍 All orders in context:', orders);
        console.log('🔍 Orders with matching userId:', orders.filter((order)=>order.userId === userId));
        return orders.filter((order)=>order.userId === userId);
    };
    const getOrderById = (orderId)=>{
        return orders.find((order)=>order.id === orderId);
    };
    const refreshOrders = async ()=>{
        await loadOrders();
    };
    const updateUserProfileStats = (userId, orderTotal)=>{
        try {
            const userProfile = JSON.parse(localStorage.getItem(`userProfile_${userId}`) || '{}');
            const updatedProfile = {
                ...userProfile,
                totalOrders: (userProfile.totalOrders || 0) + 1,
                totalSpent: (userProfile.totalSpent || 0) + orderTotal
            };
            localStorage.setItem(`userProfile_${userId}`, JSON.stringify(updatedProfile));
        } catch (error) {
            console.error('Error updating user profile stats:', error);
        }
    };
    const clearOldData = ()=>{
        try {
            // Clear all localStorage data related to orders
            const keys = Object.keys(localStorage);
            keys.forEach((key)=>{
                if (key.startsWith('userOrders_') || key === 'userOrders') {
                    localStorage.removeItem(key);
                }
            });
            // Reset orders state
            setOrders([]);
            console.log('Old order data cleared successfully');
        } catch (error) {
            console.error('Error clearing old data:', error);
        }
    };
    const updateShippingAddress = async (orderId, newAddress)=>{
        try {
            setError(null);
            // Update in Firebase
            const firebaseAddress = {
                street: newAddress.address,
                city: newAddress.city,
                state: newAddress.city,
                zipCode: newAddress.postalCode,
                country: 'Sri Lanka' // Default country
            };
            await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$firebase$2d$services$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["orderService"].updateOrder(orderId, {
                shippingAddress: firebaseAddress
            });
            // Update local state
            setOrders((prevOrders)=>prevOrders.map((order)=>order.id === orderId ? {
                        ...order,
                        shippingAddress: newAddress
                    } : order));
            console.log('✅ Shipping address updated successfully');
        } catch (error) {
            console.error('❌ Error updating shipping address:', error);
            setError('Failed to update shipping address');
            throw error;
        }
    };
    const confirmOrder = async (orderId)=>{
        try {
            setError(null);
            // Update order status to 'preparing' when customer confirms
            await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$firebase$2d$services$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["orderService"].updateOrder(orderId, {
                status: 'preparing'
            });
            // Update local state
            setOrders((prevOrders)=>prevOrders.map((order)=>order.id === orderId ? {
                        ...order,
                        status: 'preparing'
                    } : order));
            // Send notification to customer about order confirmation
            const order = orders.find((o)=>o.id === orderId);
            if (order) {
                await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$notification$2d$service$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["notificationService"].createNotification({
                    userEmail: order.shippingAddress.email,
                    type: 'general',
                    title: 'Order Confirmed',
                    message: `Your order #${orderId.slice(-8)} has been confirmed and is now being prepared for delivery. You will receive tracking information once your order is dispatched.`,
                    orderId,
                    isRead: false
                });
            }
            console.log('✅ Order confirmed successfully');
        } catch (error) {
            console.error('❌ Error confirming order:', error);
            setError('Failed to confirm order');
            throw error;
        }
    };
    const value = {
        orders,
        loading,
        error,
        addOrder,
        updateOrderStatus,
        updateDeliveryStep,
        approveOrder,
        declineOrder,
        deleteOrder,
        getUserOrders,
        getOrderById,
        updateShippingAddress,
        confirmOrder,
        refreshOrders,
        clearOldData
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(OrderContext.Provider, {
        value: value,
        children: children
    }, void 0, false, {
        fileName: "[project]/src/context/OrderContext.tsx",
        lineNumber: 542,
        columnNumber: 5
    }, this);
}
function useOrders() {
    const context = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useContext"])(OrderContext);
    if (context === undefined) {
        throw new Error('useOrders must be used within an OrderProvider');
    }
    return context;
}
}),
"[project]/src/context/ReviewContext.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ReviewProvider",
    ()=>ReviewProvider,
    "useReviews",
    ()=>useReviews
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$firebase$2d$services$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/firebase-services.ts [app-ssr] (ecmascript)");
"use client";
;
;
;
const ReviewContext = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["createContext"])(undefined);
function ReviewProvider({ children }) {
    const [reviews, setReviews] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])([]);
    const [loading, setLoading] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [error, setError] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    // Load reviews from Firebase on mount
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        loadReviews();
    }, []);
    const loadReviews = async ()=>{
        try {
            setLoading(true);
            setError(null);
            const reviewsData = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$firebase$2d$services$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["reviewService"].getAllReviews();
            // Convert Firebase Timestamps to strings for frontend compatibility
            const convertedReviews = reviewsData.map((review)=>({
                    ...review,
                    createdAt: review.createdAt ? review.createdAt.toDate().toISOString() : new Date().toISOString(),
                    updatedAt: review.updatedAt ? review.updatedAt.toDate().toISOString() : new Date().toISOString()
                }));
            console.log('Loaded reviews from Firebase:', convertedReviews);
            setReviews(convertedReviews);
        } catch (err) {
            console.error('Error loading reviews:', err);
            setError('Failed to load reviews');
            // Fallback to localStorage if Firebase fails
            const savedReviews = localStorage.getItem('adminReviews');
            if (savedReviews) {
                try {
                    const parsedReviews = JSON.parse(savedReviews);
                    setReviews(parsedReviews);
                } catch (parseError) {
                    console.error('Error parsing localStorage reviews:', parseError);
                }
            }
        } finally{
            setLoading(false);
        }
    };
    const addReview = async (reviewData)=>{
        try {
            setError(null);
            console.log('Adding review to Firebase:', reviewData);
            const reviewId = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$firebase$2d$services$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["reviewService"].createReview(reviewData);
            console.log('Review created with ID:', reviewId);
            // Refresh reviews from Firebase
            await loadReviews();
            console.log('Reviews refreshed after add');
        } catch (err) {
            console.error('Error adding review:', err);
            setError('Failed to add review');
            throw err;
        }
    };
    const updateReview = async (id, reviewData)=>{
        try {
            setError(null);
            console.log('Updating review in Firebase:', id, reviewData);
            await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$firebase$2d$services$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["reviewService"].updateReview(id, reviewData);
            console.log('Review updated successfully');
            // Refresh reviews from Firebase
            await loadReviews();
            console.log('Reviews refreshed after update');
        } catch (err) {
            console.error('Error updating review:', err);
            setError('Failed to update review');
            throw err;
        }
    };
    const deleteReview = async (id)=>{
        try {
            setError(null);
            console.log('Deleting review from Firebase:', id);
            await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$firebase$2d$services$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["reviewService"].deleteReview(id);
            console.log('Review deleted successfully');
            // Refresh reviews from Firebase
            await loadReviews();
            console.log('Reviews refreshed after delete');
        } catch (err) {
            console.error('Error deleting review:', err);
            setError('Failed to delete review');
            throw err;
        }
    };
    const getReviewById = (id)=>{
        return reviews.find((review)=>review.id === id);
    };
    const getReviewsByProductId = (productId)=>{
        return reviews.filter((review)=>review.productId === productId);
    };
    const refreshReviews = async ()=>{
        await loadReviews();
    };
    const value = {
        reviews,
        loading,
        error,
        addReview,
        updateReview,
        deleteReview,
        getReviewById,
        getReviewsByProductId,
        refreshReviews
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(ReviewContext.Provider, {
        value: value,
        children: children
    }, void 0, false, {
        fileName: "[project]/src/context/ReviewContext.tsx",
        lineNumber: 136,
        columnNumber: 5
    }, this);
}
function useReviews() {
    const context = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useContext"])(ReviewContext);
    if (context === undefined) {
        throw new Error('useReviews must be used within a ReviewProvider');
    }
    return context;
}
}),
"[project]/src/context/UserContext.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "UserProvider",
    ()=>UserProvider,
    "useUsers",
    ()=>useUsers
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$firebase$2d$services$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/firebase-services.ts [app-ssr] (ecmascript)");
"use client";
;
;
;
const UserContext = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["createContext"])(undefined);
function UserProvider({ children }) {
    const [users, setUsers] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])([]);
    const [loading, setLoading] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [error, setError] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    // Load users from Firebase on mount
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        loadUsers();
    }, []);
    const loadUsers = async ()=>{
        try {
            setLoading(true);
            setError(null);
            console.log('🔄 UserContext: Loading users from Firebase...');
            const usersData = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$firebase$2d$services$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["userService"].getAllUsers();
            console.log('🔄 UserContext: Raw Firebase data:', usersData);
            // Convert Firebase Timestamps to strings for frontend compatibility
            const convertedUsers = usersData.map((user)=>({
                    ...user,
                    createdAt: user.createdAt ? user.createdAt.toDate().toISOString() : new Date().toISOString(),
                    updatedAt: user.updatedAt ? user.updatedAt.toDate().toISOString() : new Date().toISOString()
                }));
            console.log('✅ UserContext: Loaded users from Firebase:', convertedUsers);
            setUsers(convertedUsers);
        } catch (err) {
            console.error('❌ UserContext: Error loading users:', err);
            console.error('❌ UserContext: Error details:', {
                message: err.message,
                code: err.code,
                stack: err.stack
            });
            setError('Failed to load users');
            // Fallback to localStorage if Firebase fails
            console.log('🔄 UserContext: Falling back to localStorage...');
            const savedUsers = localStorage.getItem('usersList');
            if (savedUsers) {
                try {
                    const parsedUsers = JSON.parse(savedUsers);
                    console.log('✅ UserContext: Loaded from localStorage:', parsedUsers);
                    setUsers(parsedUsers);
                } catch (parseError) {
                    console.error('❌ UserContext: Error parsing localStorage users:', parseError);
                }
            } else {
                console.log('ℹ️ UserContext: No users found in localStorage');
            }
        } finally{
            setLoading(false);
        }
    };
    const addUser = async (userData)=>{
        try {
            setError(null);
            console.log('🔄 UserContext: Adding user to Firebase:', userData);
            const userId = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$firebase$2d$services$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["userService"].createUser(userData);
            console.log('✅ UserContext: User created with ID:', userId);
            // Refresh users from Firebase
            console.log('🔄 UserContext: Refreshing users list...');
            await loadUsers();
            console.log('✅ UserContext: Users refreshed after add');
        } catch (err) {
            console.error('❌ UserContext: Error adding user:', err);
            console.error('❌ UserContext: Error details:', {
                message: err.message,
                code: err.code,
                stack: err.stack
            });
            setError('Failed to add user');
            throw err;
        }
    };
    const updateUser = async (id, userData)=>{
        try {
            setError(null);
            console.log('🔄 UserContext: Updating user in Firebase:', id, userData);
            await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$firebase$2d$services$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["userService"].updateUser(id, userData);
            console.log('✅ UserContext: User updated successfully');
            // Refresh users from Firebase
            console.log('🔄 UserContext: Refreshing users list...');
            await loadUsers();
            console.log('✅ UserContext: Users refreshed after update');
        } catch (err) {
            console.error('❌ UserContext: Error updating user:', err);
            console.error('❌ UserContext: Error details:', {
                message: err.message,
                code: err.code,
                stack: err.stack
            });
            setError('Failed to update user');
            throw err;
        }
    };
    const deleteUser = async (id)=>{
        try {
            setError(null);
            console.log('🔄 UserContext: Deleting user from Firebase:', id);
            await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$firebase$2d$services$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["userService"].deleteUser(id);
            console.log('✅ UserContext: User deleted successfully');
            // Refresh users from Firebase
            console.log('🔄 UserContext: Refreshing users list...');
            await loadUsers();
            console.log('✅ UserContext: Users refreshed after delete');
        } catch (err) {
            console.error('❌ UserContext: Error deleting user:', err);
            console.error('❌ UserContext: Error details:', {
                message: err.message,
                code: err.code,
                stack: err.stack
            });
            setError('Failed to delete user');
            throw err;
        }
    };
    const getUserById = (id)=>{
        return users.find((user)=>user.id === id);
    };
    const refreshUsers = async ()=>{
        await loadUsers();
    };
    const debugFirebaseConnection = async ()=>{
        console.log('🔍 UserContext: Debugging Firebase connection...');
        try {
            console.log('🔍 UserContext: Testing Firebase connection...');
            const testUsers = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$firebase$2d$services$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["userService"].getAllUsers();
            console.log('✅ UserContext: Firebase connection successful!');
            console.log('🔍 UserContext: Retrieved users:', testUsers);
            console.log('🔍 UserContext: Number of users:', testUsers.length);
            // Test creating a test user
            console.log('🔍 UserContext: Testing user creation...');
            const testUserData = {
                firstName: 'Test',
                lastName: 'User',
                email: `test-${Date.now()}@example.com`,
                phone: '1234567890',
                address: 'Test Address',
                role: 'user'
            };
            const testUserId = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$firebase$2d$services$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["userService"].createUser(testUserData);
            console.log('✅ UserContext: Test user created with ID:', testUserId);
            // Clean up test user
            console.log('🔍 UserContext: Cleaning up test user...');
            await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$firebase$2d$services$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["userService"].deleteUser(testUserId);
            console.log('✅ UserContext: Test user deleted successfully');
            console.log('✅ UserContext: All Firebase operations working correctly!');
        } catch (error) {
            console.error('❌ UserContext: Firebase connection test failed:', error);
            console.error('❌ UserContext: Error details:', {
                message: error.message,
                code: error.code,
                stack: error.stack
            });
        }
    };
    const value = {
        users,
        loading,
        error,
        addUser,
        updateUser,
        deleteUser,
        getUserById,
        refreshUsers,
        debugFirebaseConnection
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(UserContext.Provider, {
        value: value,
        children: children
    }, void 0, false, {
        fileName: "[project]/src/context/UserContext.tsx",
        lineNumber: 208,
        columnNumber: 5
    }, this);
}
function useUsers() {
    const context = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useContext"])(UserContext);
    if (context === undefined) {
        throw new Error('useUsers must be used within a UserProvider');
    }
    return context;
}
}),
"[project]/src/context/AdminUserContext.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "AdminUserProvider",
    ()=>AdminUserProvider,
    "useAdminUsers",
    ()=>useAdminUsers
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$firebase$2d$services$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/firebase-services.ts [app-ssr] (ecmascript)");
"use client";
;
;
;
const AdminUserContext = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["createContext"])(undefined);
function AdminUserProvider({ children }) {
    const [adminUsers, setAdminUsers] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])([]);
    const [loading, setLoading] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [error, setError] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    // Load admin users from Firebase on mount
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        loadAdminUsers();
    }, []);
    const loadAdminUsers = async ()=>{
        try {
            setLoading(true);
            setError(null);
            console.log('🔄 Loading admin users from Firebase...');
            const adminUsersData = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$firebase$2d$services$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["adminUserService"].getAllAdminUsers();
            console.log('✅ Firebase response:', adminUsersData);
            // Convert Firebase Timestamps to strings for frontend compatibility
            const convertedAdminUsers = adminUsersData.map((adminUser)=>({
                    ...adminUser,
                    createdAt: adminUser.createdAt ? adminUser.createdAt.toDate().toISOString() : new Date().toISOString(),
                    updatedAt: adminUser.updatedAt ? adminUser.updatedAt.toDate().toISOString() : new Date().toISOString(),
                    lastLogin: adminUser.lastLogin ? adminUser.lastLogin.toDate().toISOString() : undefined
                }));
            console.log('✅ Converted admin users:', convertedAdminUsers);
            setAdminUsers(convertedAdminUsers);
        } catch (err) {
            console.error('❌ Error loading admin users:', err);
            setError('Failed to load admin users');
            // Fallback to localStorage if Firebase fails
            console.log('🔄 Falling back to localStorage...');
            const savedAdminUsers = localStorage.getItem('adminUsersList');
            if (savedAdminUsers) {
                try {
                    const parsedAdminUsers = JSON.parse(savedAdminUsers);
                    console.log('✅ Loaded from localStorage:', parsedAdminUsers);
                    setAdminUsers(parsedAdminUsers);
                } catch (parseError) {
                    console.error('❌ Error parsing localStorage admin users:', parseError);
                }
            } else {
                console.log('ℹ️ No admin users found in localStorage');
            }
        } finally{
            setLoading(false);
        }
    };
    const addAdminUser = async (adminUserData)=>{
        try {
            setError(null);
            console.log('🔄 Adding admin user to Firebase:', adminUserData);
            const adminUserId = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$firebase$2d$services$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["adminUserService"].createAdminUser(adminUserData);
            console.log('✅ Admin user created with ID:', adminUserId);
            // Refresh admin users from Firebase
            console.log('🔄 Refreshing admin users list...');
            await loadAdminUsers();
            console.log('✅ Admin users refreshed after add');
        } catch (err) {
            console.error('❌ Error adding admin user:', err);
            setError('Failed to add admin user');
            throw err;
        }
    };
    const updateAdminUser = async (id, adminUserData)=>{
        try {
            setError(null);
            console.log('Updating admin user in Firebase:', id, adminUserData);
            await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$firebase$2d$services$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["adminUserService"].updateAdminUser(id, adminUserData);
            console.log('Admin user updated successfully');
            // Refresh admin users from Firebase
            await loadAdminUsers();
            console.log('Admin users refreshed after update');
        } catch (err) {
            console.error('Error updating admin user:', err);
            setError('Failed to update admin user');
            throw err;
        }
    };
    const deleteAdminUser = async (id)=>{
        try {
            setError(null);
            console.log('Deleting admin user from Firebase:', id);
            await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$firebase$2d$services$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["adminUserService"].deleteAdminUser(id);
            console.log('Admin user deleted successfully');
            // Refresh admin users from Firebase
            await loadAdminUsers();
            console.log('Admin users refreshed after delete');
        } catch (err) {
            console.error('Error deleting admin user:', err);
            setError('Failed to delete admin user');
            throw err;
        }
    };
    const getAdminUserById = (id)=>{
        return adminUsers.find((adminUser)=>adminUser.id === id);
    };
    const refreshAdminUsers = async ()=>{
        await loadAdminUsers();
    };
    const value = {
        adminUsers,
        loading,
        error,
        addAdminUser,
        updateAdminUser,
        deleteAdminUser,
        getAdminUserById,
        refreshAdminUsers
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(AdminUserContext.Provider, {
        value: value,
        children: children
    }, void 0, false, {
        fileName: "[project]/src/context/AdminUserContext.tsx",
        lineNumber: 142,
        columnNumber: 5
    }, this);
}
function useAdminUsers() {
    const context = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useContext"])(AdminUserContext);
    if (context === undefined) {
        throw new Error('useAdminUsers must be used within an AdminUserProvider');
    }
    return context;
}
}),
"[project]/src/context/UserLevelContext.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "UserLevelProvider",
    ()=>UserLevelProvider,
    "useUserLevel",
    ()=>useUserLevel
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
"use client";
;
;
const LEVEL_CONFIGS = [
    {
        level: 1,
        title: "Newcomer",
        requiredExp: 0,
        requiredOrders: 0,
        benefits: [
            "Welcome to our community!"
        ],
        color: "bg-gray-100 text-gray-800",
        icon: "🌱"
    },
    {
        level: 2,
        title: "Regular Customer",
        requiredExp: 50,
        requiredOrders: 1,
        benefits: [
            "Priority customer support",
            "5% discount on next order"
        ],
        color: "bg-blue-100 text-blue-800",
        icon: "🛒"
    },
    {
        level: 3,
        title: "Loyal Customer",
        requiredExp: 300,
        requiredOrders: 8,
        benefits: [
            "10% discount on all orders",
            "Free shipping",
            "Early access to sales"
        ],
        color: "bg-green-100 text-green-800",
        icon: "⭐"
    },
    {
        level: 4,
        title: "VIP Customer",
        requiredExp: 600,
        requiredOrders: 15,
        benefits: [
            "15% discount on all orders",
            "Free premium shipping",
            "Exclusive products access"
        ],
        color: "bg-purple-100 text-purple-800",
        icon: "👑"
    },
    {
        level: 5,
        title: "Elite Customer",
        requiredExp: 1000,
        requiredOrders: 25,
        benefits: [
            "20% discount on all orders",
            "Personal shopping assistant",
            "Birthday rewards"
        ],
        color: "bg-yellow-100 text-yellow-800",
        icon: "💎"
    },
    {
        level: 6,
        title: "Diamond Customer",
        requiredExp: 1500,
        requiredOrders: 40,
        benefits: [
            "25% discount on all orders",
            "Exclusive events access",
            "Custom product requests"
        ],
        color: "bg-red-100 text-red-800",
        icon: "💍"
    }
];
const UserLevelContext = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["createContext"])(undefined);
function UserLevelProvider({ children }) {
    const getUserLevel = (userId)=>{
        if ("TURBOPACK compile-time truthy", 1) return null;
        //TURBOPACK unreachable
        ;
        const savedLevel = undefined;
    };
    const updateUserLevel = async (userId, orderValue)=>{
        console.log('🎯 UserLevelContext: updateUserLevel called');
        console.log('🎯 UserID:', userId);
        console.log('🎯 Order Value:', orderValue);
        const currentLevel = getUserLevel(userId);
        console.log('🎯 Current Level:', currentLevel);
        if (!currentLevel) {
            console.log('❌ No current level found, creating default level');
            // Create default level for new users
            const defaultLevel = {
                id: userId,
                level: 1,
                experience: 0,
                totalOrders: 0,
                totalSpent: 0,
                levelTitle: "Newcomer",
                nextLevelExp: 100,
                lastUpdated: new Date().toISOString()
            };
            localStorage.setItem(`userLevel_${userId}`, JSON.stringify(defaultLevel));
            console.log('✅ Created default level for user');
            return;
        }
        // Calculate new stats
        const newTotalOrders = currentLevel.totalOrders + 1;
        const newTotalSpent = currentLevel.totalSpent + orderValue;
        // Calculate experience gained (base exp + order value bonus)
        const baseExp = 50; // Base experience per order
        const valueBonus = Math.floor(orderValue / 10); // 1 exp per $10 spent
        const newExperience = currentLevel.experience + baseExp + valueBonus;
        console.log('🎯 Level Calculation:');
        console.log('🎯 New Total Orders:', newTotalOrders);
        console.log('🎯 New Total Spent:', newTotalSpent);
        console.log('🎯 Base EXP:', baseExp);
        console.log('🎯 Value Bonus EXP:', valueBonus);
        console.log('🎯 New Experience:', newExperience);
        // Determine new level
        let newLevel = currentLevel.level;
        let newLevelTitle = currentLevel.levelTitle;
        let newNextLevelExp = currentLevel.nextLevelExp;
        // Check if user should level up
        console.log('🎯 Checking for level up...');
        for(let i = LEVEL_CONFIGS.length - 1; i >= 0; i--){
            const config = LEVEL_CONFIGS[i];
            console.log(`🎯 Checking Level ${config.level}: Need ${config.requiredExp} EXP and ${config.requiredOrders} orders`);
            console.log(`🎯 User has: ${newExperience} EXP and ${newTotalOrders} orders`);
            if (newExperience >= config.requiredExp && newTotalOrders >= config.requiredOrders) {
                newLevel = config.level;
                newLevelTitle = config.title;
                newNextLevelExp = LEVEL_CONFIGS[i + 1]?.requiredExp || config.requiredExp;
                console.log(`🎯 Level up to: ${newLevel} (${newLevelTitle})`);
                break;
            }
        }
        const updatedLevel = {
            id: userId,
            level: newLevel,
            experience: newExperience,
            totalOrders: newTotalOrders,
            totalSpent: newTotalSpent,
            levelTitle: newLevelTitle,
            nextLevelExp: newNextLevelExp,
            lastUpdated: new Date().toISOString()
        };
        // Save to localStorage
        console.log('🎯 Saving updated level:', updatedLevel);
        localStorage.setItem(`userLevel_${userId}`, JSON.stringify(updatedLevel));
        console.log('✅ Level saved to localStorage');
        // Show level up notification if leveled up
        if (newLevel > currentLevel.level) {
            console.log(`🎉 LEVEL UP! User leveled up from ${currentLevel.level} to ${newLevel}`);
            showLevelUpNotification(newLevel, newLevelTitle);
        } else {
            console.log('📈 User gained experience but did not level up');
        }
    };
    const showLevelUpNotification = (level, title)=>{
        // Create a temporary notification element
        const notification = document.createElement('div');
        notification.className = 'fixed top-4 right-4 bg-gradient-to-r from-green-500 to-blue-500 text-white px-6 py-4 rounded-lg shadow-lg z-50 transform transition-all duration-500';
        notification.innerHTML = `
      <div class="flex items-center space-x-3">
        <div class="text-2xl">🎉</div>
        <div>
          <div class="font-bold text-lg">Level Up!</div>
          <div class="text-sm">You're now a ${title} (Level ${level})</div>
        </div>
      </div>
    `;
        document.body.appendChild(notification);
        // Animate in
        setTimeout(()=>{
            notification.style.transform = 'translateX(0)';
        }, 100);
        // Remove after 5 seconds
        setTimeout(()=>{
            notification.style.transform = 'translateX(100%)';
            setTimeout(()=>{
                document.body.removeChild(notification);
            }, 500);
        }, 5000);
    };
    const getLevelConfig = (level)=>{
        return LEVEL_CONFIGS.find((config)=>config.level === level);
    };
    const getAllLevelConfigs = ()=>{
        return LEVEL_CONFIGS;
    };
    const getCurrentLevelProgress = (userLevel)=>{
        const currentLevel = getLevelConfig(userLevel.level);
        const nextLevel = getLevelConfig(userLevel.level + 1) || null;
        if (!currentLevel) {
            return {
                currentLevel: LEVEL_CONFIGS[0],
                nextLevel: LEVEL_CONFIGS[1] || null,
                expProgress: 0,
                orderProgress: 0
            };
        }
        const expProgress = nextLevel ? (userLevel.experience - currentLevel.requiredExp) / (nextLevel.requiredExp - currentLevel.requiredExp) * 100 : 100;
        const orderProgress = nextLevel ? (userLevel.totalOrders - currentLevel.requiredOrders) / (nextLevel.requiredOrders - currentLevel.requiredOrders) * 100 : 100;
        return {
            currentLevel,
            nextLevel,
            expProgress: Math.min(Math.max(expProgress, 0), 100),
            orderProgress: Math.min(Math.max(orderProgress, 0), 100)
        };
    };
    const getCODLimit = (userId)=>{
        console.log('💰 getCODLimit: Getting COD limit for userId:', userId);
        const userLevel = getUserLevel(userId);
        console.log('💰 getCODLimit: User level:', userLevel);
        if (!userLevel) {
            // Default COD limit for new users (Level 1)
            const defaultLimit = 3000;
            console.log('💰 getCODLimit: No level found, returning default limit:', defaultLimit);
            return defaultLimit;
        }
        // Calculate COD limit: Base 3000 + (3000 * (level - 1))
        // Level 1: 3000, Level 2: 6000, Level 3: 9000, etc.
        const codLimit = 3000 + 3000 * (userLevel.level - 1);
        console.log('💰 getCODLimit: Calculated COD limit:', codLimit, 'for level:', userLevel.level);
        return codLimit;
    };
    const debugUserLevels = ()=>{
        console.log('🔍 DEBUG: User Levels in localStorage:');
        if ("TURBOPACK compile-time truthy", 1) {
            console.log('🔍 DEBUG: Not in browser environment');
            return;
        }
        //TURBOPACK unreachable
        ;
        const currentUserData = undefined;
        // List all localStorage keys that start with 'userLevel_'
        const allKeys = undefined;
        const levelKeys = undefined;
    };
    const value = {
        getUserLevel,
        updateUserLevel,
        getLevelConfig,
        getAllLevelConfigs,
        getCurrentLevelProgress,
        getCODLimit,
        debugUserLevels
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(UserLevelContext.Provider, {
        value: value,
        children: children
    }, void 0, false, {
        fileName: "[project]/src/context/UserLevelContext.tsx",
        lineNumber: 358,
        columnNumber: 5
    }, this);
}
function useUserLevel() {
    const context = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useContext"])(UserLevelContext);
    if (context === undefined) {
        throw new Error('useUserLevel must be used within a UserLevelProvider');
    }
    return context;
}
}),
"[project]/src/context/NotificationContext.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "NotificationProvider",
    ()=>NotificationProvider,
    "useNotifications",
    ()=>useNotifications
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$notification$2d$service$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/notification-service.ts [app-ssr] (ecmascript)");
"use client";
;
;
;
const NotificationContext = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["createContext"])(undefined);
function NotificationProvider({ children }) {
    const [notifications, setNotifications] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])([]);
    const [loading, setLoading] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [error, setError] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const [isInitialLoad, setIsInitialLoad] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(true);
    const [removalTimers, setRemovalTimers] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(new Map());
    // Helper function to compare notification arrays
    const areNotificationsEqual = (oldNotifications, newNotifications)=>{
        if (oldNotifications.length !== newNotifications.length) {
            return false;
        }
        // Sort both arrays by ID to ensure consistent comparison
        const sortedOld = [
            ...oldNotifications
        ].sort((a, b)=>(a.id || '').localeCompare(b.id || ''));
        const sortedNew = [
            ...newNotifications
        ].sort((a, b)=>(a.id || '').localeCompare(b.id || ''));
        return sortedOld.every((oldNotif, index)=>{
            const newNotif = sortedNew[index];
            return oldNotif.id === newNotif.id && oldNotif.isRead === newNotif.isRead && oldNotif.title === newNotif.title && oldNotif.message === newNotif.message;
        });
    };
    const fetchNotifications = async (userEmail)=>{
        try {
            // Only show loading spinner on initial load
            if (isInitialLoad) {
                setLoading(true);
            }
            setError(null);
            const userNotifications = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$notification$2d$service$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["notificationService"].getNotificationsByEmail(userEmail);
            // Only update if notifications have actually changed
            if (!areNotificationsEqual(notifications, userNotifications)) {
                console.log('📫 New notifications found, updating state');
                setNotifications(userNotifications);
            } else {
                console.log('✅ No new notifications, keeping current state');
            }
            // Mark initial load as complete
            if (isInitialLoad) {
                setIsInitialLoad(false);
            }
        } catch (err) {
            console.error('Error fetching notifications:', err);
            setError('Failed to load notifications');
        } finally{
            // Only clear loading if we were showing it
            if (isInitialLoad) {
                setLoading(false);
            }
        }
    };
    // Check for new notifications without showing loading state
    const checkForNewNotifications = async (userEmail)=>{
        try {
            const userNotifications = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$notification$2d$service$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["notificationService"].getNotificationsByEmail(userEmail);
            // Only update if notifications have actually changed
            if (!areNotificationsEqual(notifications, userNotifications)) {
                console.log('📫 New notifications detected in background check');
                setNotifications(userNotifications);
            }
        } catch (err) {
            console.error('Error checking for new notifications:', err);
        // If it's a network error, we'll just try again on the next interval
        // Don't set error state for background checks to avoid UI disruption
        }
    };
    const markAsRead = (notificationId)=>{
        setNotifications((prev)=>prev.map((notification)=>notification.id === notificationId ? {
                    ...notification,
                    isRead: true
                } : notification));
        // Clear any existing timer for this notification
        const existingTimer = removalTimers.get(notificationId);
        if (existingTimer) {
            clearTimeout(existingTimer);
        }
        // Set timer to remove notification after 1 minute (60,000 ms)
        const timer = setTimeout(()=>{
            setNotifications((prev)=>prev.filter((notification)=>notification.id !== notificationId));
            setRemovalTimers((prev)=>{
                const newMap = new Map(prev);
                newMap.delete(notificationId);
                return newMap;
            });
            console.log(`🗑️ Removed read notification ${notificationId} after 1 minute`);
        }, 60000);
        // Store the timer
        setRemovalTimers((prev)=>new Map(prev).set(notificationId, timer));
    };
    const clearAll = ()=>{
        // Clear all removal timers
        removalTimers.forEach((timer)=>clearTimeout(timer));
        setRemovalTimers(new Map());
        setNotifications([]);
    };
    // Cleanup effect to clear timers on unmount
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        return ()=>{
            // Clear all timers when component unmounts
            removalTimers.forEach((timer)=>clearTimeout(timer));
        };
    }, [
        removalTimers
    ]);
    const unreadCount = notifications.filter((n)=>!n.isRead).length;
    const value = {
        notifications,
        unreadCount,
        loading,
        error,
        fetchNotifications,
        checkForNewNotifications,
        markAsRead,
        clearAll
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(NotificationContext.Provider, {
        value: value,
        children: children
    }, void 0, false, {
        fileName: "[project]/src/context/NotificationContext.tsx",
        lineNumber: 156,
        columnNumber: 5
    }, this);
}
function useNotifications() {
    const context = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useContext"])(NotificationContext);
    if (context === undefined) {
        throw new Error('useNotifications must be used within a NotificationProvider');
    }
    return context;
}
}),
"[externals]/next/dist/server/app-render/action-async-storage.external.js [external] (next/dist/server/app-render/action-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/action-async-storage.external.js", () => require("next/dist/server/app-render/action-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-unit-async-storage.external.js [external] (next/dist/server/app-render/work-unit-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/work-unit-async-storage.external.js", () => require("next/dist/server/app-render/work-unit-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-async-storage.external.js [external] (next/dist/server/app-render/work-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/work-async-storage.external.js", () => require("next/dist/server/app-render/work-async-storage.external.js"));

module.exports = mod;
}),
"[project]/src/components/CartDrawer.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>CartDrawer
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/image.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$CartContext$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/context/CartContext.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$CartUIContext$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/context/CartUIContext.tsx [app-ssr] (ecmascript)");
"use client";
;
;
;
;
;
function CartDrawer() {
    const { isOpen, close } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$CartUIContext$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCartUI"])();
    const { items, updateQuantity, removeItem, totalPrice } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$CartContext$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCart"])();
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: `fixed inset-0 z-[60] ${isOpen ? "pointer-events-auto" : "pointer-events-none"}`,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: `absolute inset-0 bg-black/40 transition-opacity ${isOpen ? "opacity-100" : "opacity-0"}`,
                onClick: close
            }, void 0, false, {
                fileName: "[project]/src/components/CartDrawer.tsx",
                lineNumber: 14,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("aside", {
                className: `absolute right-0 top-0 h-full w-[92%] sm:w-[420px] bg-white shadow-xl transition-transform ${isOpen ? "translate-x-0" : "translate-x-full"} flex flex-col`,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "p-4 border-b flex items-center justify-between",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                className: "text-lg font-extrabold text-green-700",
                                children: "Your Cart"
                            }, void 0, false, {
                                fileName: "[project]/src/components/CartDrawer.tsx",
                                lineNumber: 17,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                onClick: close,
                                className: "w-9 h-9 rounded-full bg-green-400 hover:bg-gray-200",
                                children: "✕"
                            }, void 0, false, {
                                fileName: "[project]/src/components/CartDrawer.tsx",
                                lineNumber: 18,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/CartDrawer.tsx",
                        lineNumber: 16,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "p-4 overflow-y-auto max-h-[58vh]",
                        children: items.length === 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "text-sm text-gray-600",
                            children: "Your cart is empty."
                        }, void 0, false, {
                            fileName: "[project]/src/components/CartDrawer.tsx",
                            lineNumber: 22,
                            columnNumber: 13
                        }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "space-y-4",
                            children: items.map((i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex gap-3 items-center",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "relative w-16 h-16 rounded overflow-hidden",
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                                src: i.image,
                                                alt: i.name,
                                                fill: true,
                                                className: "object-cover"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/CartDrawer.tsx",
                                                lineNumber: 28,
                                                columnNumber: 21
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/CartDrawer.tsx",
                                            lineNumber: 27,
                                            columnNumber: 19
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "flex-1",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "text-sm font-semibold text-green-800",
                                                    children: i.name
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/CartDrawer.tsx",
                                                    lineNumber: 31,
                                                    columnNumber: 21
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "text-xs text-gray-500",
                                                    children: [
                                                        "Rs ",
                                                        i.price.toFixed(2)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/CartDrawer.tsx",
                                                    lineNumber: 32,
                                                    columnNumber: 21
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "mt-1 flex items-center gap-2",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                            onClick: ()=>updateQuantity(i.id, i.quantity - 1),
                                                            className: "px-2 py-1 bg-gray-100 rounded",
                                                            children: "-"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/CartDrawer.tsx",
                                                            lineNumber: 34,
                                                            columnNumber: 23
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            className: "min-w-5 text-center text-sm",
                                                            children: i.quantity
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/CartDrawer.tsx",
                                                            lineNumber: 35,
                                                            columnNumber: 23
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                            onClick: ()=>updateQuantity(i.id, i.quantity + 1),
                                                            className: "px-2 py-1 bg-gray-100 rounded",
                                                            children: "+"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/CartDrawer.tsx",
                                                            lineNumber: 36,
                                                            columnNumber: 23
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/CartDrawer.tsx",
                                                    lineNumber: 33,
                                                    columnNumber: 21
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/CartDrawer.tsx",
                                            lineNumber: 30,
                                            columnNumber: 19
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                            "aria-label": "Remove item",
                                            title: "Remove",
                                            onClick: ()=>removeItem(i.id),
                                            className: "w-7 h-7 rounded-full bg-red-50 text-red-600 hover:bg-red-100 flex items-center justify-center text-sm",
                                            children: "✕"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/CartDrawer.tsx",
                                            lineNumber: 39,
                                            columnNumber: 19
                                        }, this)
                                    ]
                                }, i.id, true, {
                                    fileName: "[project]/src/components/CartDrawer.tsx",
                                    lineNumber: 26,
                                    columnNumber: 17
                                }, this))
                        }, void 0, false, {
                            fileName: "[project]/src/components/CartDrawer.tsx",
                            lineNumber: 24,
                            columnNumber: 13
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/components/CartDrawer.tsx",
                        lineNumber: 20,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "p-4 border-t",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex justify-between text-sm font-semibold",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "text-gray-700",
                                        children: "Total"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/CartDrawer.tsx",
                                        lineNumber: 47,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "text-green-700 font-extrabold",
                                        children: [
                                            "Rs ",
                                            totalPrice.toFixed(2)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/CartDrawer.tsx",
                                        lineNumber: 48,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/CartDrawer.tsx",
                                lineNumber: 46,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "mt-3",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                    href: "/checkout",
                                    onClick: close,
                                    className: "block w-full px-3 py-2 text-center rounded-full bg-green-600 text-white",
                                    children: "Checkout"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/CartDrawer.tsx",
                                    lineNumber: 51,
                                    columnNumber: 13
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/components/CartDrawer.tsx",
                                lineNumber: 50,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/CartDrawer.tsx",
                        lineNumber: 45,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/CartDrawer.tsx",
                lineNumber: 15,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/CartDrawer.tsx",
        lineNumber: 13,
        columnNumber: 5
    }, this);
}
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__f2b9eb41._.js.map