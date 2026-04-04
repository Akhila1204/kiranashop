export type Language = 'en' | 'hi' | 'te';

const translations: Record<string, Record<Language, string>> = {
  // Navigation
  home: { en: 'Home', hi: 'होम', te: 'హోమ్' },
  categories: { en: 'Categories', hi: 'श्रेणियाँ', te: 'వర్గాలు' },
  alerts: { en: 'Alerts', hi: 'अलर्ट', te: 'హెచ్చరికలు' },
  profile: { en: 'Profile', hi: 'प्रोफ़ाइल', te: 'ప్రొఫైల్' },

  // Home
  welcomeBack: { en: 'Welcome back!', hi: 'वापस स्वागत है!', te: 'తిరిగి స్వాగతం!' },
  currentLocation: { en: 'Current Location', hi: 'वर्तमान स्थान', te: 'ప్రస్తుత స్థానం' },
  gmritLocation: { en: 'GMRIT ▾', hi: 'GMRIT ▾', te: 'GMRIT ▾' },
  totalProducts: { en: 'Total Products', hi: 'कुल उत्पाद', te: 'మొత్తం ఉత్పత్తులు' },
  lowStock: { en: 'Low Stock', hi: 'कम स्टॉक', te: 'తక్కువ స్టాక్' },
  expiringSoon: { en: 'Expiring Soon', hi: 'जल्दी एक्सपायर', te: 'త్వరలో గడువు' },

  // Categories
  biscuitsSnacks: { en: 'Biscuits & Snacks', hi: 'बिस्कुट और नाश्ता', te: 'బిస్కెట్లు & స్నాక్స్' },
  dairyProducts: { en: 'Dairy Products', hi: 'डेयरी उत्पाद', te: 'పాల ఉత్పత్తులు' },
  fruitsVegetables: { en: 'Fruits & Vegetables', hi: 'फल और सब्ज़ी', te: 'పండ్లు & కూరగాయలు' },
  beverages: { en: 'Beverages', hi: 'पेय पदार्थ', te: 'పానీయాలు' },
  groceryEssentials: { en: 'Grocery Essentials', hi: 'किराना ज़रूरी', te: 'కిరాణా అవసరాలు' },
  riceGrains: { en: 'Rice & Grains', hi: 'चावल और अनाज', te: 'బియ్యం & ధాన్యాలు' },
  pulsesDal: { en: 'Pulses & Dal', hi: 'दालें', te: 'పప్పులు & దాల్' },
  oilGhee: { en: 'Oil & Ghee', hi: 'तेल और घी', te: 'నూనె & నెయ్యి' },
  spicesMasala: { en: 'Spices & Masala', hi: 'मसाले', te: 'మసాలాలు' },
  cleaningHousehold: { en: 'Cleaning & Household', hi: 'सफ़ाई और घरेलू', te: 'శుభ్రం & గృహ' },
  personalCare: { en: 'Personal Care', hi: 'व्यक्तिगत देखभाल', te: 'వ్యక్తిగత సంరక్షణ' },
  packagedFoods: { en: 'Packaged Foods', hi: 'पैक्ड खाद्य', te: 'ప్యాక్ చేసిన ఆహారం' },
  bakeryItems: { en: 'Bakery Items', hi: 'बेकरी सामान', te: 'బేకరీ వస్తువులు' },

  // Add Product
  addProduct: { en: 'Add Product', hi: 'उत्पाद जोड़ें', te: 'ఉత్పత్తిని జోడించండి' },
  productName: { en: 'Product Name', hi: 'उत्पाद का नाम', te: 'ఉత్పత్తి పేరు' },
  quantity: { en: 'Quantity', hi: 'मात्रा', te: 'పరిమాణం' },
  category: { en: 'Category', hi: 'श्रेणी', te: 'వర్గం' },
  expiryDate: { en: 'Expiry Date (Optional)', hi: 'एक्सपायरी तारीख (वैकल्पिक)', te: 'గడువు తేదీ (ఐచ్ఛికం)' },
  save: { en: 'Save Product', hi: 'सेव करें', te: 'సేవ్ చేయండి' },
  selectCategory: { en: 'Select Category', hi: 'श्रेणी चुनें', te: 'వర్గాన్ని ఎంచుకోండి' },

  // Sales
  dailySales: { en: 'Daily Sales', hi: 'दैनिक बिक्री', te: 'రోజువారీ అమ్మకాలు' },
  selectProduct: { en: 'Select Product', hi: 'उत्पाद चुनें', te: 'ఉత్పత్తిని ఎంచుకోండి' },
  soldQuantity: { en: 'Sold Quantity', hi: 'बेची गई मात्रा', te: 'అమ్మిన పరిమాణం' },
  recordSale: { en: 'Record Sale', hi: 'बिक्री दर्ज करें', te: 'అమ్మకం నమోదు' },

  // Alerts
  stockAlerts: { en: 'Stock Alerts', hi: 'स्टॉक अलर्ट', te: 'స్టాక్ హెచ్చరికలు' },
  expiryAlerts: { en: 'Expiry Alerts', hi: 'एक्सपायरी अलर्ट', te: 'గడువు హెచ్చరికలు' },
  predictions: { en: 'AI Predictions', hi: 'AI पूर्वानुमान', te: 'AI అంచనాలు' },

  // AI
  aiInsight: { en: 'AI Insight', hi: 'AI अंतर्दृष्टि', te: 'AI అంతర్దృష్టి' },
  avgDailySales: { en: 'Avg. daily sales', hi: 'औसत दैनिक बिक्री', te: 'సగటు రోజువారీ అమ్మకాలు' },
  suggestReorder: { en: 'Suggested reorder: {qty} {unit}', hi: 'सुझाव: {qty} {unit} ऑर्डर करें', te: 'సూచించిన ఆర్డర్: {qty} {unit}' },
  perDay: { en: '/day', hi: '/दिन', te: '/రోజు' },

  // Common
  pointOfSale: { en: 'Point of Sale', hi: 'पॉइंट ऑफ़ सेल', te: 'పాయింట్ ఆఫ్ సేల్' },
  advancedAnalytics: { en: 'Advanced Business Insights', hi: 'उन्नत व्यापार अंतर्दृष्टि', te: 'అధునాతన వ్యాపార అంతర్దృష్టులు' },
  currentBill: { en: 'Current Bill', hi: 'वर्तमान बिल', te: 'ప్రస్తుత బిల్లు' },
  generateBillAndPay: { en: 'Generate Bill (₹{total})', hi: 'बिल जनरेट करें (₹{total})', te: 'బిల్లును రూపొందించండి (₹{total})' },
  tapToAdd: { en: 'Tap products to add to bill', hi: 'बिल में जोड़ने के लिए उत्पादों पर टैप करें', te: 'బిల్లులో జోడించడానికి ఉత్పత్తులను నొక్కండి' },
  billGenerated: { en: 'Bill Generated ✅', hi: 'बिल जनरेट हुआ ✅', te: 'బిల్లు రూపొందించబడింది ✅' },
  stockReducedMsg: { en: 'Stock for {count} items successfully reduced!', hi: '{count} वस्तुओं का स्टॉक कम हो गया!', te: '{count} వస్తువుల స్టాక్ విజయవంతంగా తగ్గించబడింది!' },
  insufficientStock: { en: 'Insufficient Stock', hi: 'अपर्याप्त स्टॉक', te: 'సరిపోని స్టాక్' },
  maxStockReached: { en: 'Max Stock Reached', hi: 'अधिकतम स्टॉक हो गया', te: 'గరిష్ట స్టాక్ చేరుకుంది' },
  weeklyOrders: { en: 'Weekly Orders', hi: 'साप्ताहिक ऑर्डर', te: 'వారపు ఆర్డర్లు' },
  transactions: { en: 'Transactions', hi: 'लेन-देन', te: 'లావాదేవీలు' },
  businessInsights: { en: 'Business Insights', hi: 'व्यापार अंतर्दृष्टि', te: 'వ్యాపార అంతర్దృష్టులు' },
  topSellingItems: { en: 'Top Selling Items', hi: 'सबसे ज्यादा बिकने वाली वस्तुएं', te: 'ఎక్కువగా అమ్ముడైన వస్తువులు' },
  unitsSold: { en: 'units sold', hi: 'इकाइयाँ बिकीं', te: 'యూనిట్లు అమ్ముడయ్యాయి' },
  netProfit: { en: 'Net Profit', hi: 'शुद्ध लाभ', te: 'నికర లాభం' },
  totalRevenue: { en: 'Total Revenue', hi: 'कुल राजस्व', te: 'మొత్తం ఆదాయం' },
  bestSellerAlert: { en: '{product} is your best-seller this week ({qty} units!).', hi: '{product} इस हफ़्ते आपका सबसे अधिक बिकने वाला उत्पाद है ({qty} इकाइयाँ!).', te: '{product} ఈ వారం మీ బెస్ట్ సెల్లర్ ({qty} యూనిట్లు!).' },
  profitAlert: { en: 'Your business is scaling! You generated a net profit of ₹{profit} in just the last 7 days.', hi: 'लगातार वृद्धि! आपने पिछले 7 दिनों में ₹{profit} का शुद्ध लाभ कमाया है।', te: 'వ్యాపారం పెరుగుతోంది! గత 7 రోజుల్లో ₹{profit} నికర లాభం పొందారు.' },
  slowMovingAlert: { en: '{product} is moving slowly. Consider placing it at the front of the store or offering a discount.', hi: '{product} धीमी गति से बिक रहा है। छूट देने पर विचार करें।', te: '{product} నెమ్మదిగా రన్ అవుతుంది. డిస్కౌంట్ ఇవ్వడం గురించి ఆలోచించండి.' },
  items: { en: 'items', hi: 'वस्तुएँ', te: 'వస్తువులు' },
  days: { en: 'days', hi: 'दिन', te: 'రోజులు' },
  logout: { en: 'Logout', hi: 'लॉग आउट', te: 'లాగ్ అవుట్' },
  language: { en: 'Language', hi: 'भाषा', te: 'భాష' },
  shopName: { en: 'Shop Name', hi: 'दुकान का नाम', te: 'దుకాణం పేరు' },
  enterPhone: { en: 'Enter Phone Number', hi: 'फ़ोन नंबर दर्ज करें', te: 'ఫోన్ నంబర్ నమోదు చేయండి' },
  sendOTP: { en: 'Send OTP', hi: 'OTP भेजें', te: 'OTP పంపండి' },
  enterOTP: { en: 'Enter OTP', hi: 'OTP दर्ज करें', te: 'OTP నమోదు చేయండి' },
  verify: { en: 'Verify & Login', hi: 'सत्यापित करें', te: 'ధృవీకరించి లాగిన్ అవ్వండి' },
  chooseLanguage: { en: 'Choose Language', hi: 'भाषा चुनें', te: 'భాషను ఎంచుకోండి' },
  selectPreferredLanguage: { en: 'Select your preferred language', hi: 'अपनी पसंदीदा भाषा चुनें', te: 'మీకు ఇష్టమైన భాషను ఎంచుకోండి' },
  whatsappAlert: { en: 'WhatsApp Alert', hi: 'व्हाट्सएप अलर्ट', te: 'వాట్సాప్ హెచ్చరిక' },
  daysLeft: { en: 'days left', hi: 'दिन बाकी', te: 'రోజులు మిగిలి ఉన్నాయి' },
  reorderNow: { en: 'Reorder Now', hi: 'अभी ऑर्डर करें', te: 'ఇప్పుడే ఆర్డర్ చేయండి' },
  stockRunOut: {
    en: '{product} will run out in {days} days. Please reorder.',
    hi: '{product} {days} दिन में खत्म हो जाएगा। कृपया ऑर्डर करें।',
    te: '{product} {days} రోజుల్లో అయిపోతుంది. దయచేసి మళ్లీ ఆర్డర్ చేయండి.'
  },
  expiryWarning: {
    en: '{product} expires in {days} days! Consider selling at a discount.',
    hi: '{product} {days} दिन में एक्सपायर हो जाएगा! छूट पर बेचने पर विचार करें।',
    te: '{product} {days} రోజుల్లో గడువు తీరిపోతుంది! తగ్గింపుతో అమ్మడం ఆలోచించండి.'
  },
  fastSelling: { en: 'Fast Selling', hi: 'तेज़ बिक्री', te: 'వేగంగా అమ్ముడవుతోంది' },
  updateStock: { en: 'Update Stock', hi: 'स्टॉक अपडेट', te: 'స్టాక్ అప్‌డేట్' },
  saleRecorded: { en: 'Sale recorded successfully!', hi: 'बिक्री दर्ज हो गई!', te: 'అమ్మకం నమోదైంది!' },
  productAdded: { en: 'Product added successfully!', hi: 'उत्पाद जोड़ा गया!', te: 'ఉత్పత్తి జోడించబడింది!' },
  noAlerts: { en: 'All good! No alerts right now.', hi: 'सब ठीक है! अभी कोई अलर्ट नहीं।', te: 'అంతా బాగుంది! ప్రస్తుతం హెచ్చరికలు లేవు.' },
  noProducts: { en: 'No products in this category yet.', hi: 'इस श्रेणी में अभी कोई उत्पाद नहीं।', te: 'ఈ వర్గంలో ఇంకా ఉత్పత్తులు లేవు.' },
  demoOtp: { en: 'Demo OTP: {otp}', hi: 'डेमो OTP: {otp}', te: 'డెమో OTP: {otp}' },
  otpSentTo: { en: 'OTP sent to +91', hi: 'OTP +91 पर भेजा गया', te: 'OTP +91 కు పంపబడింది' },
  productIcon: { en: 'Product Image', hi: 'उत्पाद छवि', te: 'ఉత్పత్తి చిత్రం' },
  smartKirana: { en: 'Smart Kirana AI', hi: 'स्मार्ट किराना AI', te: 'స్మార్ట్ కిరాణా AI' },
  tagline: { en: 'Your AI-powered shop assistant', hi: 'आपका AI-संचालित दुकान सहायक', te: 'మీ AI ఆధారిత షాప్ సహాయకుడు' },
  inStock: { en: 'in stock', hi: 'स्टॉक में', te: 'స్టాక్‌లో' },
  stockUpdated: { en: 'Stock updated!', hi: 'स्टॉक अपडेट हुआ!', te: 'స్టాక్ అప్‌డేట్ అయింది!' },
  products: { en: 'Products', hi: 'उत्पाद', te: 'ఉత్పత్తులు' },
  
  // Custom Dynamic Insights & Alerts
  noSalesInsight: { en: 'Start recording sales to see smart insights here!', hi: 'यहाँ स्मार्ट अंतर्दृष्टि देखने के लिए बिक्री दर्ज करना शुरू करें!', te: 'స్మార్ట్ అంతర్దృష్టులను చూడటానికి అమ్మకాలను నమోదు చేయడం పారంభించండి!' },
  topSellerInsight: { en: '{product} is the highest selling product overall with {qty} units sold.', hi: '{product} सबसे अधिक बिकने वाला उत्पाद है, जिसकी {qty} इकाइयाँ बिकी हैं।', te: '{product} అత్యధికంగా అమ్ముడైన ఉత్పత్తి, {qty} యూనిట్లు అమ్ముడయ్యాయి.' },
  lowStockInsight: { en: 'You currently have {count} items running critically low on stock.', hi: 'आपके पास वर्तमान में {count} वस्तुओं का स्टॉक बहुत कम है।', te: 'ప్రస్తుతం {count} వస్తువులు స్టాక్‌లో చాలా తక్కువగా ఉన్నాయి.' },
  promoMessage: { en: 'Fresh stock available! Visit today for best offers on {products}.', hi: 'ताजा स्टॉक उपलब्ध है! {products} पर बेहतरीन ऑफ़र के लिए आज ही पधारें।', te: 'కొత్త స్టాక్ అందుబాటులో ఉంది! {products} పై ఉత్తమ ఆఫర్ల కోసం ఈరోజే సందర్శించండి.' },
  noPromo: { en: 'Fresh stock arrives soon! Stay tuned to Smart Kirana AI.', hi: 'ताजा स्टॉक जल्द ही आ रहा है! स्मार्ट किराना AI के साथ बने रहें।', te: 'కొత్త స్టాక్ త్వరలో వస్తుంది! స్మార్ట్ కిరాణా AI తో కనెక్ట్ అయి ఉండండి.' },
};

// Product name translations
const productNames: Record<string, Record<Language, string>> = {
  'Amul Milk': { en: 'Amul Milk', hi: 'अमूल दूध', te: 'అమూల్ పాలు' },
  'Parle-G Biscuits': { en: 'Parle-G Biscuits', hi: 'पार्ले-जी बिस्कुट', te: 'పార్లే-జి బిస్కెట్లు' },
  'Basmati Rice': { en: 'Basmati Rice', hi: 'बासमती चावल', te: 'బాస్మతి బియ్యం' },
  'Tomatoes': { en: 'Tomatoes', hi: 'टमाटर', te: 'టమాటాలు' },
  'Thums Up': { en: 'Thums Up', hi: 'थम्स अप', te: 'థమ్స్ అప్' },
  'Amul Butter': { en: 'Amul Butter', hi: 'अमूल मक्खन', te: 'అమూల్ వెన్న' },
  'Onions': { en: 'Onions', hi: 'प्याज़', te: 'ఉల్లిపాయలు' },
  'Maggi Noodles': { en: 'Maggi Noodles', hi: 'मैगी नूडल्स', te: 'మ్యాగీ నూడుల్స్' },
  'Toor Dal': { en: 'Toor Dal', hi: 'तूर दाल', te: 'కందిపప్పు' },
  'Curd': { en: 'Curd', hi: 'दही', te: 'పెరుగు' },
  'Lays Chips': { en: 'Lays Chips', hi: 'लेज़ चिप्स', te: 'లేస్ చిప్స్' },
  'Mango Juice': { en: 'Mango Juice', hi: 'आम का जूस', te: 'మామిడి జ్యూస్' },
  'Sugar': { en: 'Sugar', hi: 'चीनी', te: 'పంచదార' },
  'Bananas': { en: 'Bananas', hi: 'केले', te: 'అరటిపండ్లు' },
  'Tea Powder': { en: 'Tea Powder', hi: 'चाय पाउडर', te: 'టీ పొడి' },
  'Aashirvaad Atta': { en: 'Aashirvaad Atta', hi: 'आशीर्वाद आटा', te: 'ఆశీర్వాద్ ఆటా' },
  'Fortune Oil': { en: 'Fortune Oil', hi: 'फॉर्चून तेल', te: 'ఫార్చ్యూన్ నూనె' },
  'Desi Ghee': { en: 'Desi Ghee', hi: 'देसी घी', te: 'నాటు నెయ్యి' },
  'Turmeric Powder': { en: 'Turmeric Powder', hi: 'हल्दी पाउडर', te: 'పసుపు పొడి' },
  'Tata Salt': { en: 'Tata Salt', hi: 'टाटा नमक', te: 'టాటా ఉప్పు' },
  'Surf Excel': { en: 'Surf Excel', hi: 'सर्फ एक्सेल', te: 'సర్ఫ్ ఎక్సెల్' },
  'Lux Soap': { en: 'Lux Soap', hi: 'लक्स साबुन', te: 'లక్స్ సబ్బు' },
  'Bread': { en: 'Bread', hi: 'ब्रेड', te: 'బ్రెడ్' },
  'Milk': { en: 'Milk', hi: 'दूध', te: 'పాలు' },
  'Rice (Basmati)': { en: 'Rice (Basmati)', hi: 'चावल (बासमती)', te: 'బియ్యం (బాస్మతి)' },
  'Coca Cola': { en: 'Coca Cola', hi: 'कोका कोला', te: 'కోకా కోలా' },
};

// Unit translations
const unitTranslations: Record<string, Record<Language, string>> = {
  'Litres': { en: 'Litres', hi: 'लीटर', te: 'లీటర్లు' },
  'Kg': { en: 'Kg', hi: 'किलो', te: 'కిలోలు' },
  'Pieces': { en: 'Pieces', hi: 'पीस', te: 'ముక్కలు' },
  'Dozen': { en: 'Dozen', hi: 'दर्जन', te: 'డజను' },
};

export function t(key: string, lang: Language, params?: Record<string, string | number>): string {
  let text = translations[key]?.[lang] || translations[key]?.['en'] || key;
  if (params) {
    Object.entries(params).forEach(([k, v]) => {
      text = text.replace(`{${k}}`, String(v));
    });
  }
  return text;
}

export function tProductName(name: string, lang: Language): string {
  return productNames[name]?.[lang] || name;
}

export function tUnit(unit: string, lang: Language): string {
  return unitTranslations[unit]?.[lang] || unit;
}
