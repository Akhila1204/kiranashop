import { Product, SaleRecord } from '@/contexts/AppContext';

export const mockProducts: Product[] = [
  // Dairy
  { id: '1', name: 'Amul Milk', category: 'dairy', quantity: 5, unit: 'Litres', image: 'milk', expiryDate: new Date(Date.now() + 2 * 86400000).toISOString().split('T')[0] },
  { id: '6', name: 'Amul Butter', category: 'dairy', quantity: 20, unit: 'Pieces', image: 'butter', expiryDate: new Date(Date.now() + 5 * 86400000).toISOString().split('T')[0] },
  { id: '10', name: 'Curd', category: 'dairy', quantity: 4, unit: 'Litres', image: 'curd', expiryDate: new Date(Date.now() + 3 * 86400000).toISOString().split('T')[0] },
  // Rice & Grains
  { id: '3', name: 'Basmati Rice', category: 'rice-grains', quantity: 25, unit: 'Kg', image: 'rice' },
  { id: '16', name: 'Aashirvaad Atta', category: 'rice-grains', quantity: 15, unit: 'Kg', image: 'atta' },
  // Pulses & Dal
  { id: '9', name: 'Toor Dal', category: 'pulses-dal', quantity: 10, unit: 'Kg', image: 'dal' },
  // Oil & Ghee
  { id: '17', name: 'Fortune Oil', category: 'oil-ghee', quantity: 8, unit: 'Litres', image: 'oil' },
  { id: '18', name: 'Desi Ghee', category: 'oil-ghee', quantity: 3, unit: 'Kg', image: 'ghee' },
  // Spices & Masala
  { id: '19', name: 'Turmeric Powder', category: 'spices-masala', quantity: 5, unit: 'Kg', image: 'spices' },
  { id: '20', name: 'Tata Salt', category: 'spices-masala', quantity: 30, unit: 'Kg', image: 'salt' },
  // Biscuits & Snacks
  { id: '2', name: 'Parle-G Biscuits', category: 'biscuits', quantity: 50, unit: 'Pieces', image: 'biscuits' },
  { id: '8', name: 'Maggi Noodles', category: 'biscuits', quantity: 30, unit: 'Pieces', image: 'noodles' },
  { id: '11', name: 'Lays Chips', category: 'biscuits', quantity: 15, unit: 'Pieces', image: 'chips' },
  // Beverages
  { id: '5', name: 'Thums Up', category: 'beverages', quantity: 24, unit: 'Pieces', image: 'cola' },
  { id: '12', name: 'Mango Juice', category: 'beverages', quantity: 12, unit: 'Pieces', image: 'juice' },
  { id: '15', name: 'Tea Powder', category: 'beverages', quantity: 5, unit: 'Kg', image: 'tea' },
  // Fruits & Vegetables
  { id: '4', name: 'Tomatoes', category: 'fruits', quantity: 3, unit: 'Kg', image: 'tomatoes', expiryDate: new Date(Date.now() + 1 * 86400000).toISOString().split('T')[0] },
  { id: '7', name: 'Onions', category: 'fruits', quantity: 8, unit: 'Kg', image: 'onions' },
  { id: '14', name: 'Bananas', category: 'fruits', quantity: 60, unit: 'Pieces', image: 'bananas', expiryDate: new Date(Date.now() + 2 * 86400000).toISOString().split('T')[0] },
  // Grocery Essentials
  { id: '13', name: 'Sugar', category: 'grocery', quantity: 20, unit: 'Kg', image: 'sugar' },
  // Cleaning & Household
  { id: '21', name: 'Surf Excel', category: 'cleaning', quantity: 10, unit: 'Pieces', image: 'detergent' },
  // Personal Care
  { id: '22', name: 'Lux Soap', category: 'personal-care', quantity: 20, unit: 'Pieces', image: 'soap' },
  // Bakery
  { id: '23', name: 'Bread', category: 'bakery', quantity: 10, unit: 'Pieces', image: 'bread', expiryDate: new Date(Date.now() + 3 * 86400000).toISOString().split('T')[0] },
];

export const mockSales: SaleRecord[] = [
  { id: '1', productId: '1', quantity: 3, date: new Date(Date.now() - 86400000).toISOString().split('T')[0] },
  { id: '2', productId: '1', quantity: 2, date: new Date(Date.now() - 2 * 86400000).toISOString().split('T')[0] },
  { id: '3', productId: '2', quantity: 10, date: new Date(Date.now() - 86400000).toISOString().split('T')[0] },
  { id: '4', productId: '4', quantity: 2, date: new Date(Date.now() - 86400000).toISOString().split('T')[0] },
  { id: '5', productId: '5', quantity: 8, date: new Date(Date.now() - 86400000).toISOString().split('T')[0] },
  { id: '6', productId: '6', quantity: 5, date: new Date(Date.now() - 86400000).toISOString().split('T')[0] },
  { id: '7', productId: '17', quantity: 2, date: new Date(Date.now() - 86400000).toISOString().split('T')[0] },
  { id: '8', productId: '21', quantity: 3, date: new Date(Date.now() - 86400000).toISOString().split('T')[0] },
];
