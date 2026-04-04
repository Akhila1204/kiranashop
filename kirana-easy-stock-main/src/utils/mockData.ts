import { Product, SaleRecord } from '@/contexts/AppContext';

export const mockProducts: Product[] = [
  // Dairy
  { id: '1', name: 'Amul Milk', category: 'dairy', quantity: 5, unit: 'Litres', pricePerUnit: 60, image: 'milk', expiryDate: new Date(Date.now() + 2 * 86400000).toISOString().split('T')[0] },
  { id: '6', name: 'Amul Butter', category: 'dairy', quantity: 20, unit: 'Pieces', pricePerUnit: 50, image: 'butter', expiryDate: new Date(Date.now() + 5 * 86400000).toISOString().split('T')[0] },
  { id: '10', name: 'Curd', category: 'dairy', quantity: 4, unit: 'Litres', pricePerUnit: 30, image: 'curd', expiryDate: new Date(Date.now() + 3 * 86400000).toISOString().split('T')[0] },
  { id: '24', name: 'Paneer', category: 'dairy', quantity: 10, unit: 'Kg', pricePerUnit: 350, image: 'paneer', expiryDate: new Date(Date.now() + 4 * 86400000).toISOString().split('T')[0] },

  // Rice & Grains
  { id: '3', name: 'Basmati Rice', category: 'rice-grains', quantity: 25, unit: 'Kg', pricePerUnit: 80, image: 'rice' },
  { id: '16', name: 'Aashirvaad Atta', category: 'rice-grains', quantity: 15, unit: 'Kg', pricePerUnit: 45, image: 'atta' },
  { id: '25', name: 'Brown Rice', category: 'rice-grains', quantity: 10, unit: 'Kg', pricePerUnit: 120, image: 'brown-rice' },

  // Pulses & Dal
  { id: '9', name: 'Toor Dal', category: 'pulses-dal', quantity: 10, unit: 'Kg', pricePerUnit: 140, image: 'dal' },
  { id: '26', name: 'Moong Dal', category: 'pulses-dal', quantity: 15, unit: 'Kg', pricePerUnit: 110, image: 'moong-dal' },
  { id: '27', name: 'Chana Dal', category: 'pulses-dal', quantity: 12, unit: 'Kg', pricePerUnit: 90, image: 'chana-dal' },

  // Oil & Ghee
  { id: '17', name: 'Fortune Oil', category: 'oil-ghee', quantity: 8, unit: 'Litres', pricePerUnit: 120, image: 'oil' },
  { id: '18', name: 'Desi Ghee', category: 'oil-ghee', quantity: 3, unit: 'Kg', pricePerUnit: 500, image: 'ghee' },
  { id: '28', name: 'Mustard Oil', category: 'oil-ghee', quantity: 15, unit: 'Litres', pricePerUnit: 160, image: 'mustard-oil' },

  // Spices & Masala
  { id: '19', name: 'Turmeric Powder', category: 'spices-masala', quantity: 5, unit: 'Kg', pricePerUnit: 200, image: 'spices' },
  { id: '20', name: 'Tata Salt', category: 'spices-masala', quantity: 30, unit: 'Kg', pricePerUnit: 25, image: 'salt' },
  { id: '29', name: 'Red Chilli Powder', category: 'spices-masala', quantity: 8, unit: 'Kg', pricePerUnit: 300, image: 'chilli-powder' },
  { id: '30', name: 'Coriander Powder', category: 'spices-masala', quantity: 6, unit: 'Kg', pricePerUnit: 180, image: 'coriander-powder' },

  // Biscuits & Snacks
  { id: '2', name: 'Parle-G Biscuits', category: 'biscuits', quantity: 50, unit: 'Pieces', pricePerUnit: 10, image: 'biscuits' },
  { id: '8', name: 'Maggi Noodles', category: 'biscuits', quantity: 30, unit: 'Pieces', pricePerUnit: 14, image: 'noodles' },
  { id: '11', name: 'Lays Chips', category: 'biscuits', quantity: 15, unit: 'Pieces', pricePerUnit: 20, image: 'chips' },
  { id: '31', name: 'Kurkure', category: 'biscuits', quantity: 40, unit: 'Pieces', pricePerUnit: 10, image: 'kurkure' },

  // Beverages
  { id: '5', name: 'Thums Up', category: 'beverages', quantity: 24, unit: 'Pieces', pricePerUnit: 40, image: 'cola' },
  { id: '12', name: 'Mango Juice', category: 'beverages', quantity: 12, unit: 'Pieces', pricePerUnit: 35, image: 'juice' },
  { id: '15', name: 'Tea Powder', category: 'beverages', quantity: 5, unit: 'Kg', pricePerUnit: 300, image: 'tea' },
  { id: '32', name: 'Sprite', category: 'beverages', quantity: 20, unit: 'Pieces', pricePerUnit: 40, image: 'sprite' },

  // Fruits & Vegetables
  { id: '4', name: 'Tomatoes', category: 'fruits', quantity: 3, unit: 'Kg', pricePerUnit: 40, image: 'tomatoes', expiryDate: new Date(Date.now() + 1 * 86400000).toISOString().split('T')[0] },
  { id: '7', name: 'Onions', category: 'fruits', quantity: 8, unit: 'Kg', pricePerUnit: 35, image: 'onions' },
  { id: '14', name: 'Bananas', category: 'fruits', quantity: 60, unit: 'Pieces', pricePerUnit: 5, image: 'bananas', expiryDate: new Date(Date.now() + 2 * 86400000).toISOString().split('T')[0] },
  { id: '33', name: 'Potatoes', category: 'fruits', quantity: 20, unit: 'Kg', pricePerUnit: 30, image: 'potatoes' },
  { id: '34', name: 'Apples', category: 'fruits', quantity: 10, unit: 'Kg', pricePerUnit: 150, image: 'apples', expiryDate: new Date(Date.now() + 5 * 86400000).toISOString().split('T')[0] },

  // Grocery Essentials
  { id: '13', name: 'Sugar', category: 'grocery', quantity: 20, unit: 'Kg', pricePerUnit: 45, image: 'sugar' },
  { id: '35', name: 'Jaggery', category: 'grocery', quantity: 15, unit: 'Kg', pricePerUnit: 60, image: 'jaggery' },

  // Cleaning & Household
  { id: '21', name: 'Surf Excel', category: 'cleaning', quantity: 10, unit: 'Pieces', pricePerUnit: 110, image: 'detergent' },
  { id: '37', name: 'Vim Bar', category: 'cleaning', quantity: 30, unit: 'Pieces', pricePerUnit: 10, image: 'dishwash' },
  { id: '38', name: 'Harpic', category: 'cleaning', quantity: 15, unit: 'Pieces', pricePerUnit: 85, image: 'toilet-cleaner' },

  // Personal Care
  { id: '22', name: 'Lux Soap', category: 'personal-care', quantity: 20, unit: 'Pieces', pricePerUnit: 30, image: 'soap' },
  { id: '39', name: 'Colgate Toothpaste', category: 'personal-care', quantity: 25, unit: 'Pieces', pricePerUnit: 55, image: 'toothpaste' },
  { id: '40', name: 'Clinic Plus Shampoo', category: 'personal-care', quantity: 15, unit: 'Pieces', pricePerUnit: 120, image: 'shampoo' },

  // Bakery
  { id: '23', name: 'Bread', category: 'bakery', quantity: 10, unit: 'Pieces', pricePerUnit: 40, image: 'bread', expiryDate: new Date(Date.now() + 3 * 86400000).toISOString().split('T')[0] },
  { id: '41', name: 'Britannia Cake', category: 'bakery', quantity: 12, unit: 'Pieces', pricePerUnit: 30, image: 'cake', expiryDate: new Date(Date.now() + 5 * 86400000).toISOString().split('T')[0] },
  { id: '42', name: 'Buns', category: 'bakery', quantity: 20, unit: 'Pieces', pricePerUnit: 25, image: 'buns', expiryDate: new Date(Date.now() + 2 * 86400000).toISOString().split('T')[0] },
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
