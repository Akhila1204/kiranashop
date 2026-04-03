import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Language } from '@/utils/translations';
import { mockProducts, mockSales } from '@/utils/mockData';

export interface Product {
  id: string;
  name: string;
  category: string;
  quantity: number;
  unit: string;
  image: string;
  expiryDate?: string;
}

export interface SaleRecord {
  id: string;
  productId: string;
  quantity: number;
  date: string;
}

interface AppState {
  isLoggedIn: boolean;
  phone: string;
  language: Language;
  products: Product[];
  sales: SaleRecord[];
  setLoggedIn: (v: boolean) => void;
  setPhone: (v: string) => void;
  setLanguage: (v: Language) => void;
  addProduct: (p: Omit<Product, 'id'>) => void;
  updateStock: (productId: string, delta: number) => void;
  recordSale: (productId: string, qty: number) => void;
  logout: () => void;
}

const AppContext = createContext<AppState | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [isLoggedIn, setLoggedIn] = useState(() => localStorage.getItem('kirana_logged') === 'true');
  const [phone, setPhone] = useState(() => localStorage.getItem('kirana_phone') || '');
  const [language, setLanguage] = useState<Language>(() => (localStorage.getItem('kirana_lang') as Language) || 'en');
  const [products, setProducts] = useState<Product[]>(() => {
    const saved = localStorage.getItem('kirana_products');
    return saved ? JSON.parse(saved) : mockProducts;
  });
  const [sales, setSales] = useState<SaleRecord[]>(() => {
    const saved = localStorage.getItem('kirana_sales');
    return saved ? JSON.parse(saved) : mockSales;
  });

  useEffect(() => { localStorage.setItem('kirana_logged', String(isLoggedIn)); }, [isLoggedIn]);
  useEffect(() => { localStorage.setItem('kirana_phone', phone); }, [phone]);
  useEffect(() => { localStorage.setItem('kirana_lang', language); }, [language]);
  useEffect(() => { localStorage.setItem('kirana_products', JSON.stringify(products)); }, [products]);
  useEffect(() => { localStorage.setItem('kirana_sales', JSON.stringify(sales)); }, [sales]);

  const addProduct = (p: Omit<Product, 'id'>) => {
    setProducts(prev => [...prev, { ...p, id: Date.now().toString() }]);
  };

  const updateStock = (productId: string, delta: number) => {
    setProducts(prev => prev.map(p =>
      p.id === productId ? { ...p, quantity: Math.max(0, p.quantity + delta) } : p
    ));
  };

  const recordSale = (productId: string, qty: number) => {
    setSales(prev => [...prev, { id: Date.now().toString(), productId, quantity: qty, date: new Date().toISOString().split('T')[0] }]);
    setProducts(prev => prev.map(p => p.id === productId ? { ...p, quantity: Math.max(0, p.quantity - qty) } : p));
  };

  const logout = () => {
    setLoggedIn(false);
    setPhone('');
    localStorage.removeItem('kirana_lang');
  };

  return (
    <AppContext.Provider value={{ isLoggedIn, phone, language, products, sales, setLoggedIn, setPhone, setLanguage, addProduct, updateStock, recordSale, logout }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be inside AppProvider');
  return ctx;
}
