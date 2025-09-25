
import React, { useContext } from 'react';
import { HashRouter, Routes, Route, Link, NavLink, useLocation } from 'react-router-dom';
import { AppProvider, AppContext } from './context/AppContext';
import { Language, Currency, CartItem } from './types';
import { ICONS } from './constants';

import HomePage from './pages/HomePage';
import ProductListPage from './pages/ProductListPage';
import ProductDetailPage from './pages/ProductDetailPage';
import CartPage from './pages/CartPage';
import AuthAndProfilePage from './pages/AuthAndProfilePage';
import AdminPage from './pages/AdminPage';
import AdminLoginPage from './pages/AdminLoginPage';

// Header Component
const Header: React.FC = () => {
    const { state, dispatch } = useContext(AppContext);
    const totalItems = state.cart.reduce((sum, item) => sum + item.quantity, 0);

    const toggleTheme = () => dispatch({ type: 'TOGGLE_THEME' });
    const setLanguage = (lang: Language) => dispatch({ type: 'SET_LANGUAGE', payload: lang });
    const setCurrency = (curr: Currency) => dispatch({ type: 'SET_CURRENCY', payload: curr });

    return (
        <header className="bg-white/80 dark:bg-dark/80 backdrop-blur-sm shadow-md sticky top-0 z-50">
            <nav className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    <div className="flex items-center">
                        <Link to="/" className="flex-shrink-0 flex items-center gap-2 text-primary font-bold text-xl">
                            {ICONS.gem}
                            <span>مجوهرات بالجملة</span>
                        </Link>
                        <div className="hidden md:block">
                            <div className="mr-10 flex items-baseline space-x-4 space-x-reverse">
                                {state.categories.map(cat => (
                                    <NavLink key={cat.id} to={`/category/${cat.id}`} className={({isActive}) => `px-3 py-2 rounded-md text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 ${isActive ? 'bg-gray-100 dark:bg-gray-700' : ''}`}>
                                        {cat.name}
                                    </NavLink>
                                ))}
                            </div>
                        </div>
                    </div>
                    <div className="flex items-center gap-4">
                        <button onClick={toggleTheme} className="p-2 rounded-full text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700">
                            {state.theme === 'light' ? ICONS.moon : ICONS.sun}
                        </button>
                        <Link to="/cart" className="relative p-2 rounded-full text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700">
                            {ICONS.cart}
                            {totalItems > 0 && <span className="absolute top-0 right-0 block h-5 w-5 rounded-full text-xs flex items-center justify-center bg-primary text-white">{totalItems}</span>}
                        </Link>
                        <Link to="/profile" className="p-2 rounded-full text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700">
                            {ICONS.user}
                        </Link>
                        {state.user?.isAdmin && (
                            <Link to="/admin" className="p-2 rounded-full text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700" title="لوحة التحكم">
                               {ICONS.settings}
                            </Link>
                        )}
                    </div>
                </div>
            </nav>
        </header>
    );
};

// Footer Component
const Footer: React.FC = () => (
    <footer className="bg-gray-100 dark:bg-secondary mt-12">
        <div className="container mx-auto py-8 px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div>
                    <h3 className="text-lg font-bold text-gray-800 dark:text-white">مجوهرات بالجملة</h3>
                    <p className="mt-2 text-gray-600 dark:text-gray-400">وجهتكم الأولى لمجوهرات الجملة الفاخرة.</p>
                </div>
                <div>
                    <h3 className="text-lg font-bold text-gray-800 dark:text-white">روابط سريعة</h3>
                    <ul className="mt-2 space-y-1">
                        <li><Link to="/" className="text-gray-600 dark:text-gray-400 hover:text-primary">الرئيسية</Link></li>
                        <li><Link to="/cart" className="text-gray-600 dark:text-gray-400 hover:text-primary">السلة</Link></li>
                        <li><Link to="/profile" className="text-gray-600 dark:text-gray-400 hover:text-primary">حسابي</Link></li>
                        <li><Link to="/admin/login" className="text-sm text-gray-500 dark:text-gray-400 hover:text-primary">دخول المسؤول</Link></li>
                    </ul>
                </div>
                <div>
                    <h3 className="text-lg font-bold text-gray-800 dark:text-white">تواصل معنا</h3>
                    <p className="mt-2 text-gray-600 dark:text-gray-400">info@wholesale-jewelry.com</p>
                </div>
            </div>
            <div className="mt-8 border-t border-gray-200 dark:border-gray-700 pt-4 text-center text-gray-500 dark:text-gray-400">
                &copy; {new Date().getFullYear()} مجوهرات بالجملة. جميع الحقوق محفوظة.
            </div>
        </div>
    </footer>
);

const AppLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const location = useLocation();
    const isAdminPage = location.pathname.startsWith('/admin');
    
    if (isAdminPage) {
        return <main>{children}</main>;
    }

    return (
        <div className="bg-light dark:bg-dark text-gray-800 dark:text-gray-200 min-h-screen flex flex-col">
            <Header />
            <main className="flex-grow container mx-auto px-4 sm:px-6 lg:px-8 py-8">
                {children}
            </main>
            <Footer />
        </div>
    );
};

export default function App() {
  return (
    <AppProvider>
      <HashRouter>
        <AppLayout>
            <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/category/:categoryId" element={<ProductListPage />} />
                <Route path="/product/:productId" element={<ProductDetailPage />} />
                <Route path="/cart" element={<CartPage />} />
                <Route path="/profile" element={<AuthAndProfilePage />} />
                <Route path="/admin/login" element={<AdminLoginPage />} />
                <Route path="/admin/*" element={<AdminPage />} />
            </Routes>
        </AppLayout>
      </HashRouter>
    </AppProvider>
  );
}
