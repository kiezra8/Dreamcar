import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import {
  loadCarsData, saveCarsData,
  loadCategories, saveCategories,
  loadBanners, saveBanners,
} from '../data/carsData';

const AppContext = createContext(null);

const ADMIN_EMAIL = 'admin@dreamcar.com';

export function AppProvider({ children }) {
  // ---- Data ----
  const [cars, setCars]             = useState(loadCarsData);
  const [categories, setCategories] = useState(loadCategories);
  const [banners, setBanners]       = useState(loadBanners);

  // ---- UI State ----
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery]       = useState('');
  const [currentPage, setCurrentPage]       = useState('home');   // home | categories | cart | account | detail | admin
  const [selectedCar, setSelectedCar]       = useState(null);
  const [toasts, setToasts]                 = useState([]);

  // ---- Cart ----
  const [cart, setCart] = useState(() => {
    try { return JSON.parse(localStorage.getItem('dreamcar_cart') || '[]'); } catch { return []; }
  });

  // ---- Auth ----
  const [user, setUser] = useState(() => {
    try { return JSON.parse(localStorage.getItem('dreamcar_user') || 'null'); } catch { return null; }
  });

  // ---- Persist ----
  useEffect(() => { saveCarsData(cars); },         [cars]);
  useEffect(() => { saveCategories(categories); }, [categories]);
  useEffect(() => { saveBanners(banners); },       [banners]);
  useEffect(() => { localStorage.setItem('dreamcar_cart', JSON.stringify(cart)); }, [cart]);
  useEffect(() => { localStorage.setItem('dreamcar_user', JSON.stringify(user)); }, [user]);

  // ---- Derived ----
  const isAdmin = user?.email === ADMIN_EMAIL;

  const filteredCars = cars.filter(car => {
    const matchCat = activeCategory === 'all' || car.category === activeCategory;
    const q = searchQuery.toLowerCase();
    const matchQ = !q ||
      car.name.toLowerCase().includes(q) ||
      car.brand.toLowerCase().includes(q) ||
      car.category.toLowerCase().includes(q);
    return matchCat && matchQ;
  });

  const cartCount = cart.reduce((acc, i) => acc + i.qty, 0);
  const cartTotal = cart.reduce((acc, i) => acc + i.price * i.qty, 0);

  // ---- Toasts ----
  const showToast = useCallback((message, type = 'success') => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => setToasts(prev => prev.filter(t => t.id !== id)), 3000);
  }, []);

  // ---- Cart Actions ----
  const addToCart = useCallback((car) => {
    setCart(prev => {
      const existing = prev.find(i => i.id === car.id);
      if (existing) {
        return prev.map(i => i.id === car.id ? { ...i, qty: i.qty + 1 } : i);
      }
      return [...prev, { id: car.id, name: car.name, brand: car.brand, price: car.price, image: car.image, qty: 1 }];
    });
    showToast(`${car.name} added to enquiry`, 'success');
  }, [showToast]);

  const removeFromCart = useCallback((id) => {
    setCart(prev => prev.filter(i => i.id !== id));
    showToast('Removed from enquiry', 'info');
  }, [showToast]);

  const updateQty = useCallback((id, delta) => {
    setCart(prev => prev
      .map(i => i.id === id ? { ...i, qty: Math.max(1, i.qty + delta) } : i)
    );
  }, []);

  const clearCart = useCallback(() => setCart([]), []);

  // ---- Auth ----
  const login = useCallback(({ name, email, password }) => {
    const u = { name, email, isAdmin: email === ADMIN_EMAIL };
    setUser(u);
    showToast(`Welcome back, ${name}!`, 'success');
  }, [showToast]);

  const logout = useCallback(() => {
    setUser(null);
    showToast('Logged out', 'info');
  }, [showToast]);

  // ---- Navigation ----
  const navigate = useCallback((page, car = null) => {
    setCurrentPage(page);
    if (car) setSelectedCar(car);
    window.scrollTo(0, 0);
  }, []);

  // ---- Admin CRUD: Cars ----
  const adminAddCar = useCallback((car) => {
    const newCar = { ...car, id: 'car-' + Date.now() };
    setCars(prev => [newCar, ...prev]);
    showToast('Car added successfully', 'success');
  }, [showToast]);

  const adminUpdateCar = useCallback((updated) => {
    setCars(prev => prev.map(c => c.id === updated.id ? updated : c));
    showToast('Car updated', 'success');
  }, [showToast]);

  const adminDeleteCar = useCallback((id) => {
    setCars(prev => prev.filter(c => c.id !== id));
    showToast('Car removed', 'info');
  }, [showToast]);

  // ---- Admin CRUD: Categories ----
  const adminAddCategory = useCallback((cat) => {
    const newCat = { ...cat, id: 'cat-' + Date.now() };
    setCategories(prev => [...prev, newCat]);
    showToast('Category added', 'success');
  }, [showToast]);

  const adminDeleteCategory = useCallback((id) => {
    setCategories(prev => prev.filter(c => c.id !== id));
    showToast('Category removed', 'info');
  }, [showToast]);

  // ---- Admin CRUD: Banners ----
  const adminAddBanner = useCallback((banner) => {
    const newBanner = { ...banner, id: 'b-' + Date.now() };
    setBanners(prev => [...prev, newBanner]);
    showToast('Banner added', 'success');
  }, [showToast]);

  const adminDeleteBanner = useCallback((id) => {
    setBanners(prev => prev.filter(b => b.id !== id));
    showToast('Banner removed', 'info');
  }, [showToast]);

  const value = {
    // data
    cars, categories, banners, filteredCars,
    // ui
    activeCategory, setActiveCategory,
    searchQuery, setSearchQuery,
    currentPage, selectedCar,
    navigate,
    // cart
    cart, cartCount, cartTotal,
    addToCart, removeFromCart, updateQty, clearCart,
    // auth
    user, isAdmin, login, logout,
    // toast
    toasts, showToast,
    // admin
    adminAddCar, adminUpdateCar, adminDeleteCar,
    adminAddCategory, adminDeleteCategory,
    adminAddBanner, adminDeleteBanner,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export const useApp = () => {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
};
