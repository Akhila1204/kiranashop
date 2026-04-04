// AnalyticsService.ts
import { SaleRecord, Product } from '@/contexts/AppContext';

export interface DailyReport {
  date: string;
  totalSales: number;
  totalCost: number;
  profit: number;
  totalBills: number;
}

export class AnalyticsService {
  /**
   * Called automatically after every checkout bill generation.
   * Modifies dailyReports persistent state/storage.
   */
  static async updateDailySales(cart: { productId: string, quantity: number }[], totalSellingPrice: number, totalCostPrice: number): Promise<void> {
    const today = new Date().toISOString().split('T')[0];
    const profitFromBill = totalSellingPrice - totalCostPrice;

    // Retrieve existing reports
    const saved = localStorage.getItem('kirana_daily_reports');
    let reports: DailyReport[] = saved ? JSON.parse(saved) : [];

    const existingReportIndex = reports.findIndex(r => r.date === today);

    if (existingReportIndex >= 0) {
      reports[existingReportIndex].totalSales += totalSellingPrice;
      reports[existingReportIndex].totalCost += totalCostPrice;
      reports[existingReportIndex].profit += profitFromBill;
      reports[existingReportIndex].totalBills += 1;
    } else {
      reports.push({
        date: today,
        totalSales: totalSellingPrice,
        totalCost: totalCostPrice,
        profit: profitFromBill,
        totalBills: 1
      });
    }

    localStorage.setItem('kirana_daily_reports', JSON.stringify(reports));
  }
}
