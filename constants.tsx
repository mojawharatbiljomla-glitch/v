import { Product, Category, Order, HomepageSettings } from './types';
import React from 'react';

export const INITIAL_CATEGORIES: Category[] = [
  { id: 'womens-watches', name: 'ساعات نسائية', imageUrl: 'https://picsum.photos/seed/womens-watches/600/400' },
  { id: 'mens-watches', name: 'ساعات رجالية', imageUrl: 'https://picsum.photos/seed/mens-watches/600/400' },
  { id: 'sets', name: 'أطقم', imageUrl: 'https://picsum.photos/seed/sets/600/400' },
  { id: 'necklaces', name: 'سلاسل', imageUrl: 'https://picsum.photos/seed/necklaces/600/400' },
  { id: 'rings', name: 'خواتم', imageUrl: 'https://picsum.photos/seed/rings/600/400' },
];

export const MOCK_PRODUCTS: Product[] = [
  { id: 1, name: 'ساعة ذهبية فاخرة', description: 'ساعة نسائية مرصعة بالألماس، تصميم أنيق وعصري.', price: 1200, imageUrl: 'https://picsum.photos/seed/product1/400/400', category: 'womens-watches', rating: 4.8, reviewCount: 150, stock: 15 },
  { id: 2, name: 'ساعة كرونوغراف رياضية', description: 'ساعة رجالية متعددة الوظائف مع سوار من الجلد الطبيعي.', price: 850, imageUrl: 'https://picsum.photos/seed/product2/400/400', category: 'mens-watches', rating: 4.6, reviewCount: 210, stock: 25 },
  { id: 3, name: 'طقم مجوهرات اللؤلؤ', description: 'طقم كامل يتضمن قلادة، أقراط، وسوار من اللؤلؤ الطبيعي.', price: 2500, imageUrl: 'https://picsum.photos/seed/product3/400/400', category: 'sets', rating: 4.9, reviewCount: 80, stock: 10 },
  { id: 4, name: 'سلسلة قلب الحب', description: 'سلسلة من الفضة الإسترليني مع قلادة على شكل قلب.', price: 350, imageUrl: 'https://picsum.photos/seed/product4/400/400', category: 'necklaces', rating: 4.5, reviewCount: 300, stock: 50 },
  { id: 5, name: 'خاتم سوليتير', description: 'خاتم خطوبة من الذهب الأبيض مع فص ألماس.', price: 4500, imageUrl: 'https://picsum.photos/seed/product5/400/400', category: 'rings', rating: 5.0, reviewCount: 120, stock: 8 },
  { id: 6, name: 'ساعة كلاسيكية جلدية', description: 'ساعة رجالية بتصميم بسيط وأنيق، مثالية للمناسبات الرسمية.', price: 600, imageUrl: 'https://picsum.photos/seed/product6/400/400', category: 'mens-watches', rating: 4.7, reviewCount: 180, stock: 30 },
  { id: 7, name: 'طقم الفراشة الذهبي', description: 'طقم ناعم للبنات يتكون من سلسلة وأقراط على شكل فراشة.', price: 450, imageUrl: 'https://picsum.photos/seed/product7/400/400', category: 'sets', rating: 4.4, reviewCount: 95, stock: 22 },
  { id: 8, name: 'خاتم رجالي من الفضة', description: 'خاتم فضة بتصميم عصري مع حجر عقيق.', price: 280, imageUrl: 'https://picsum.photos/seed/product8/400/400', category: 'rings', rating: 4.6, reviewCount: 250, stock: 40 },
];

export const MOCK_ORDERS: Order[] = [
    { id: 'ORD001', date: '2023-10-26', items: [MOCK_PRODUCTS[0], MOCK_PRODUCTS[2]].map(p => ({...p, quantity: 1})), total: 3700, shippingCost: 0, status: 'تم التوصيل' },
    { id: 'ORD002', date: '2023-11-15', items: [MOCK_PRODUCTS[3]].map(p => ({...p, quantity: 2})), total: 700, shippingCost: 30, status: 'تم الشحن' },
    { id: 'ORD003', date: '2023-11-20', items: [MOCK_PRODUCTS[1]].map(p => ({...p, quantity: 1})), total: 850, shippingCost: 30, status: 'قيد المعالجة' },
];

export const INITIAL_HOMEPAGE_SETTINGS: HomepageSettings = {
  hero: {
    title: 'أناقة تتخطى الحدود',
    subtitle: 'اكتشف مجموعتنا الحصرية من المجوهرات الفاخرة بأسعار الجملة.',
    ctaText: 'تسوق الآن',
    imageUrl: 'https://picsum.photos/seed/hero/1200/400',
  },
  featuredProductsTitle: 'منتجات مميزة',
};

export const MIN_ORDER_AMOUNT = 300;

export const getShippingCost = (total: number): number => {
  if (total < MIN_ORDER_AMOUNT) return 0; // No shipping if order is not valid
  if (total >= MIN_ORDER_AMOUNT && total <= 599) return 45;
  if (total >= 600 && total <= 2999) return 30;
  return 0; // Free shipping for orders 3000 or more
};

export const ICONS = {
    sun: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>,
    moon: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>,
    cart: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"/></svg>,
    user: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>,
    search: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>,
    trash: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/></svg>,
    edit: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 3a2.85 2.85 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/><path d="m15 5 4 4"/></svg>,
    starFull: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>,
    starEmpty: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>,
    star: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>,
    logo: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/></svg>,
    gem: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 3h12l4 6-10 13L2 9Z"/><path d="M12 22V9"/><path d="m3.29 9 8.71 13 8.71-13"/></svg>,
    dashboard: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="7" height="7"></rect><rect x="14" y="3" width="7" height="7"></rect><rect x="14" y="14" width="7" height="7"></rect><rect x="3" y="14" width="7" height="7"></rect></svg>,
    tag: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12.586 2.586a2 2 0 0 0-2.828 0L2.172 10.172a2 2 0 0 0 0 2.828l7.414 7.414a2 2 0 0 0 2.828 0l7.586-7.586a2 2 0 0 0 0-2.828l-7.414-7.414Z"/><circle cx="16" cy="8" r="1"/></svg>,
    box: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/></svg>,
    settings: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 0 2l-.15.08a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.38a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1 0-2l.15.08a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/></svg>
};