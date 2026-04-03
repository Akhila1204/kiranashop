// Product image imports
import milkImg from '@/assets/products/milk.jpg';
import biscuitsImg from '@/assets/products/biscuits.jpg';
import riceImg from '@/assets/products/rice.jpg';
import tomatoesImg from '@/assets/products/tomatoes.jpg';
import colaImg from '@/assets/products/cola.jpg';
import butterImg from '@/assets/products/butter.jpg';
import onionsImg from '@/assets/products/onions.jpg';
import noodlesImg from '@/assets/products/noodles.jpg';
import dalImg from '@/assets/products/dal.jpg';
import curdImg from '@/assets/products/curd.jpg';
import chipsImg from '@/assets/products/chips.jpg';
import juiceImg from '@/assets/products/juice.jpg';
import sugarImg from '@/assets/products/sugar.jpg';
import bananasImg from '@/assets/products/bananas.jpg';
import teaImg from '@/assets/products/tea.jpg';
import oilImg from '@/assets/products/oil.jpg';
import attaImg from '@/assets/products/atta.jpg';
import saltImg from '@/assets/products/salt.jpg';
import spicesImg from '@/assets/products/spices.jpg';
import gheeImg from '@/assets/products/ghee.jpg';
import detergentImg from '@/assets/products/detergent.jpg';
import soapImg from '@/assets/products/soap.jpg';
import breadImg from '@/assets/products/bread.jpg';

// Category image imports
import biscuitsCatImg from '@/assets/categories/biscuits-snacks.jpg';
import dairyCatImg from '@/assets/categories/dairy.jpg';
import fruitsCatImg from '@/assets/categories/fruits-vegetables.jpg';
import beveragesCatImg from '@/assets/categories/beverages.jpg';
import groceryCatImg from '@/assets/categories/grocery.jpg';
import riceGrainsCatImg from '@/assets/categories/rice-grains.jpg';
import pulsesDalCatImg from '@/assets/categories/pulses-dal.jpg';
import oilGheeCatImg from '@/assets/categories/oil-ghee.jpg';
import spicesMasalaCatImg from '@/assets/categories/spices-masala.jpg';
import cleaningCatImg from '@/assets/categories/cleaning-household.jpg';
import personalCareCatImg from '@/assets/categories/personal-care.jpg';
import packagedFoodsCatImg from '@/assets/categories/packaged-foods.jpg';
import bakeryCatImg from '@/assets/categories/bakery.jpg';

export const productImageMap: Record<string, string> = {
  milk: milkImg,
  biscuits: biscuitsImg,
  rice: riceImg,
  tomatoes: tomatoesImg,
  cola: colaImg,
  butter: butterImg,
  onions: onionsImg,
  noodles: noodlesImg,
  dal: dalImg,
  curd: curdImg,
  chips: chipsImg,
  juice: juiceImg,
  sugar: sugarImg,
  bananas: bananasImg,
  tea: teaImg,
  oil: oilImg,
  atta: attaImg,
  salt: saltImg,
  spices: spicesImg,
  ghee: gheeImg,
  detergent: detergentImg,
  soap: soapImg,
  bread: breadImg,
};

export const categoryImageMap: Record<string, string> = {
  biscuits: biscuitsCatImg,
  dairy: dairyCatImg,
  fruits: fruitsCatImg,
  beverages: beveragesCatImg,
  grocery: groceryCatImg,
  'rice-grains': riceGrainsCatImg,
  'pulses-dal': pulsesDalCatImg,
  'oil-ghee': oilGheeCatImg,
  'spices-masala': spicesMasalaCatImg,
  cleaning: cleaningCatImg,
  'personal-care': personalCareCatImg,
  'packaged-foods': packagedFoodsCatImg,
  bakery: bakeryCatImg,
};

const nameKeywordMap: Array<{ keywords: string[]; image: string }> = [
  { keywords: ['milk', 'amul', 'दूध', 'పాలు'], image: 'milk' },
  { keywords: ['curd', 'yogurt', 'dahi', 'दही', 'పెరుగు'], image: 'curd' },
  { keywords: ['butter', 'मक्खन', 'వెన్న'], image: 'butter' },
  { keywords: ['ghee', 'घी', 'నెయ్యి'], image: 'ghee' },
  { keywords: ['tomato', 'टमाटर', 'టమాటా'], image: 'tomatoes' },
  { keywords: ['onion', 'प्याज', 'ఉల్లి'], image: 'onions' },
  { keywords: ['banana', 'केला', 'అరటి'], image: 'bananas' },
  { keywords: ['rice', 'basmati', 'चावल', 'బియ్యం'], image: 'rice' },
  { keywords: ['atta', 'flour', 'wheat', 'आटा', 'పిండి', 'aashirvaad'], image: 'atta' },
  { keywords: ['dal', 'toor', 'moong', 'chana', 'दाल', 'పప్పు'], image: 'dal' },
  { keywords: ['sugar', 'चीनी', 'పంచదార'], image: 'sugar' },
  { keywords: ['salt', 'tata', 'नमक', 'ఉప్పు'], image: 'salt' },
  { keywords: ['oil', 'fortune', 'तेल', 'నూనె'], image: 'oil' },
  { keywords: ['tea', 'chai', 'चाय', 'టీ'], image: 'tea' },
  { keywords: ['biscuit', 'parle', 'cookie', 'बिस्कुट', 'బిస్కెట్'], image: 'biscuits' },
  { keywords: ['chips', 'lays', 'kurkure', 'चिप्स'], image: 'chips' },
  { keywords: ['noodle', 'maggi', 'नूडल', 'నూడుల్స్'], image: 'noodles' },
  { keywords: ['cola', 'coca', 'pepsi', 'soda', 'sprite', 'thums'], image: 'cola' },
  { keywords: ['juice', 'mango', 'जूस', 'జ్యూస్'], image: 'juice' },
  { keywords: ['spice', 'masala', 'haldi', 'turmeric', 'mirchi', 'मसाला', 'మసాలా'], image: 'spices' },
  { keywords: ['detergent', 'surf', 'washing', 'डिटर्जेंट'], image: 'detergent' },
  { keywords: ['soap', 'lux', 'dettol', 'साबुन', 'సబ్బు'], image: 'soap' },
  { keywords: ['bread', 'pav', 'ब्रेड', 'బ్రెడ్'], image: 'bread' },
];

const categoryFallbackMap: Record<string, string> = {
  dairy: 'milk',
  biscuits: 'biscuits',
  fruits: 'tomatoes',
  beverages: 'cola',
  grocery: 'rice',
  'rice-grains': 'rice',
  'pulses-dal': 'dal',
  'oil-ghee': 'oil',
  'spices-masala': 'spices',
  cleaning: 'detergent',
  'personal-care': 'soap',
  'packaged-foods': 'noodles',
  bakery: 'bread',
};

export function getProductImage(imageKey: string, productName?: string, category?: string): string {
  if (productImageMap[imageKey]) {
    return productImageMap[imageKey];
  }

  const searchTerms = [imageKey, productName].filter(Boolean).map(s => s!.toLowerCase());
  for (const term of searchTerms) {
    for (const entry of nameKeywordMap) {
      if (entry.keywords.some(kw => term.includes(kw))) {
        return productImageMap[entry.image];
      }
    }
  }

  if (category && categoryFallbackMap[category]) {
    return productImageMap[categoryFallbackMap[category]];
  }

  return groceryCatImg;
}

export function getCategoryImage(categoryId: string): string {
  return categoryImageMap[categoryId] || groceryCatImg;
}
