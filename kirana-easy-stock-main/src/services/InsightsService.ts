// InsightsService.ts
import { Product, SaleRecord } from '@/contexts/AppContext';
import { t, tProductName, Language } from '@/utils/translations';

export class InsightsService {
  /**
   * Generates business insights dynamically based on raw local data.
   */
  static generateInsights(products: Product[], sales: SaleRecord[], lang: Language = 'en'): string[] {
    const insights: string[] = [];
    if (!sales.length) return [t('noSalesInsight', lang)];

    // Find top selling product
    const productSales: Record<string, number> = {};
    sales.forEach(sale => {
      productSales[sale.productId] = (productSales[sale.productId] || 0) + sale.quantity;
    });

    let topProduct = null;
    let maxQty = 0;
    for (const [id, qty] of Object.entries(productSales)) {
      if (qty > maxQty) {
        maxQty = qty;
        topProduct = products.find(p => p.id === id);
      }
    }

    if (topProduct) {
      insights.push(t('topSellerInsight', lang, { product: tProductName(topProduct.name, lang), qty: maxQty }));
    }

    const lowStockCount = products.filter(p => p.quantity <= (p.minStockThreshold || 5)).length;
    if (lowStockCount > 0) {
      insights.push(t('lowStockInsight', lang, { count: lowStockCount }));
    }

    return insights;
  }

  /**
   * Return items that are highly sold but low on stock.
   */
  static getReorderSuggestions(products: Product[]): Product[] {
    return products.filter(p => p.quantity <= (p.minStockThreshold || 5));
  }

  /**
   * Crafts promotional texts to blast to customers.
   */
  static generateCustomerMessage(products: Product[], lang: Language = 'en'): string {
    const inStock = products.filter(p => p.quantity > 20);
    if (!inStock.length) return t('noPromo', lang);

    const highlight = inStock.slice(0, 2).map(p => tProductName(p.name, lang)).join(' & ');
    return t('promoMessage', lang, { products: highlight });
  }
}
