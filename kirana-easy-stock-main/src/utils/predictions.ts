import { Product, SaleRecord } from '@/contexts/AppContext';

export function calculateDaysLeft(product: Product, sales: SaleRecord[]): number {
  const productSales = sales.filter(s => s.productId === product.id);
  if (productSales.length === 0) return product.quantity > 0 ? 30 : 0;

  const totalSold = productSales.reduce((sum, s) => sum + s.quantity, 0);
  const daysCovered = Math.max(1, productSales.length);
  const avgDaily = totalSold / daysCovered;

  if (avgDaily === 0) return 30;
  return Math.round(product.quantity / avgDaily);
}

export function getAvgDailySales(product: Product, sales: SaleRecord[]): number {
  const productSales = sales.filter(s => s.productId === product.id);
  if (productSales.length === 0) return 0;
  const totalSold = productSales.reduce((sum, s) => sum + s.quantity, 0);
  return Math.round((totalSold / Math.max(1, productSales.length)) * 10) / 10;
}

export function getReorderQuantity(product: Product, sales: SaleRecord[]): number {
  const avg = getAvgDailySales(product, sales);
  // Suggest 7 days worth of stock
  return Math.ceil(avg * 7);
}

export function getStockStatus(product: Product, sales: SaleRecord[]): 'green' | 'yellow' | 'red' {
  const daysLeft = calculateDaysLeft(product, sales);
  if (daysLeft <= 2) return 'red';
  if (daysLeft <= 5) return 'yellow';
  return 'green';
}

export function getDaysToExpiry(product: Product): number | null {
  if (!product.expiryDate) return null;
  const now = new Date();
  const expiry = new Date(product.expiryDate);
  return Math.ceil((expiry.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
}

export function getExpiryUrgency(product: Product): 'safe' | 'warning' | 'critical' | null {
  const days = getDaysToExpiry(product);
  if (days === null) return null;
  const name = product.name.toLowerCase();
  
  // Smart expiry rules per product type
  if (['milk', 'curd', 'दूध', 'పాలు'].some(w => name.includes(w))) {
    if (days <= 1) return 'critical';
    if (days <= 2) return 'warning';
    return 'safe';
  }
  if (['tomato', 'banana', 'fruit', 'vegetable', 'onion', 'टमाटर', 'టమాటా'].some(w => name.includes(w))) {
    if (days <= 1) return 'critical';
    if (days <= 3) return 'warning';
    return 'safe';
  }
  // Packaged items
  if (days <= 2) return 'critical';
  if (days <= 5) return 'warning';
  return 'safe';
}

export function getAutoUnit(name: string): string {
  const lower = name.toLowerCase();
  if (['milk', 'oil', 'juice', 'water', 'lassi', 'buttermilk', 'दूध', 'तेल', 'పాలు'].some(w => lower.includes(w))) return 'Litres';
  if (['rice', 'wheat', 'flour', 'sugar', 'salt', 'dal', 'atta', 'चावल', 'आटा', 'బియ్యం'].some(w => lower.includes(w))) return 'Kg';
  if (['egg', 'अंडे', 'గుడ్లు'].some(w => lower.includes(w))) return 'Dozen';
  return 'Pieces';
}

export function isFastSelling(product: Product, sales: SaleRecord[]): boolean {
  const productSales = sales.filter(s => s.productId === product.id);
  if (productSales.length < 2) return false;
  const totalSold = productSales.reduce((sum, s) => sum + s.quantity, 0);
  const avgDaily = totalSold / productSales.length;
  return avgDaily > 5;
}
