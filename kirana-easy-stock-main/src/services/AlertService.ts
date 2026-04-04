import { Product } from '@/contexts/AppContext';

export class AlertService {
  /**
   * Analyzes products that were just checked out to see if they fell below
   * their `minStockThreshold`. Dispatches an SMS alert for any breaches.
   */
  static async checkStockAlerts(cart: any[], updatedProducts: Product[], phone: string, language: string): Promise<void> {
    for (const item of cart) {
      const p = updatedProducts.find(prod => prod.id === item.productId);
      if (!p) continue;

      const threshold = p.minStockThreshold || 5;

      // If quantity drops below or matches the threshold, trigger the warning
      if (p.quantity <= threshold) {
        try {
          const message = `⚠️ Stock Alert: ${p.name} is low (only ${p.quantity} left). Reorder soon.`;
          console.log("Triggering Alert: ", message);

          // We send this to our backend SMS dispatcher (`server.js`)
          await fetch('https://kiranashop-jc7h.onrender.com/api/send-alert', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ phone, message })
          }).catch(console.error);
        } catch (err) {
          console.error("Failed to send stock alert: ", err);
        }
      }
    }
  }
}
