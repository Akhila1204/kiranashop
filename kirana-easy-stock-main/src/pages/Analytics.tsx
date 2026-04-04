import { useApp } from '@/contexts/AppContext';
import { t } from '@/utils/translations';
import { ArrowLeft, TrendingUp, DollarSign, Package, TrendingDown, Cloud, Loader2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { runCloudEvaluator, AnalyticsResult } from '@/utils/cloudEvaluator';
import { toast } from 'sonner';

export default function Analytics() {
  const { language, products, sales } = useApp();
  const navigate = useNavigate();
  const [cloudData, setCloudData] = useState<AnalyticsResult | null>(null);
  const [isCloudLoading, setIsCloudLoading] = useState(false);

  const handleRunCloudEvaluator = async () => {
    setIsCloudLoading(true);
    try {
      const data = await runCloudEvaluator();
      setCloudData(data);
      toast.success("Cloud evaluation successful!");
    } catch (error: any) {
      toast.error(error.message || "Failed to run cloud evaluator. Ensure Edge Function is deployed and data is in Supabase.");
    } finally {
      setIsCloudLoading(false);
    }
  };

  // 1. Weekly Sales Analysis
  const last7Days = new Date();
  last7Days.setDate(last7Days.getDate() - 7);
  
  const recentSales = sales.filter(s => new Date(s.date) >= last7Days);
  
  let totalRevenue = 0;
  let totalProfit = 0;
  let totalItemsSold = 0;
  const productTallies: Record<string, { name: string, quantity: number, revenue: number, profit: number }> = {};

  recentSales.forEach(sale => {
     const p = products.find(prod => prod.id === sale.productId);
     if (!p) return; // Skip deleted items
     
     const sellingPrice = p.pricePerUnit || 10;
     const costPrice = p.costPrice || Math.floor(sellingPrice * 0.7);
     const profitPerItem = sellingPrice - costPrice;
     
     const revenue = sellingPrice * sale.quantity;
     const profit = profitPerItem * sale.quantity;

     totalRevenue += revenue;
     totalProfit += profit;
     totalItemsSold += sale.quantity;

     if (!productTallies[p.id]) {
        productTallies[p.id] = { name: p.name, quantity: 0, revenue: 0, profit: 0 };
     }
     productTallies[p.id].quantity += sale.quantity;
     productTallies[p.id].revenue += revenue;
     productTallies[p.id].profit += profit;
  });

  const sortedProducts = Object.values(productTallies).sort((a, b) => b.quantity - a.quantity);
  const localTopProducts = sortedProducts.slice(0, 3);
  const slowProducts = sortedProducts.slice(-3).reverse().filter(s => s.quantity < 3);

  // Use Cloud Data if available, fallback to Local Data
  const displayRevenue = cloudData ? cloudData.total_revenue : totalRevenue;
  const displayProfit = cloudData ? cloudData.total_profit : totalProfit;
  const displayTopProducts = cloudData ? cloudData.top_products.map(p => ({
      name: p.name,
      quantity: p.quantity,
      revenue: p.revenue,
      profit: p.profit
  })) : localTopProducts;
  
  const displayTransactions = cloudData ? (cloudData as any).sales_count || recentSales.length : recentSales.length;

  return (
    <div className="min-h-screen bg-background flex flex-col pb-6">
      <div className="flex items-center gap-3 px-4 pt-12 pb-4 bg-card border-b border-border z-10 sticky top-0 shadow-sm">
        <button onClick={() => navigate(-1)} className="w-10 h-10 rounded-xl bg-muted flex items-center justify-center active:scale-95 transition-transform">
          <ArrowLeft size={20} />
        </button>
        <h1 className="text-lg font-bold text-foreground">{t('advancedAnalytics', language)}</h1>
      </div>

      <div className="flex-1 overflow-y-auto px-4 py-6 space-y-6">

        {/* ☁️ Cloud Evaluator Section */}
        <section>
          <div className="bg-card border border-primary/30 rounded-2xl p-4 shadow-sm relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-bl-[100px] -z-0"></div>
            <div className="relative z-10">
              <h2 className="text-base font-bold text-foreground mb-2 flex items-center gap-2">
                <Cloud className="text-primary" size={20} />
                Deterministic Cloud Evaluator
              </h2>
              <p className="text-sm text-muted-foreground mb-4">
                Calculate REAL business performance using Supabase Edge Functions based on actual database entries.
              </p>
              
              {cloudData ? (
                <div className="space-y-4 mb-4">
                  <div className="grid grid-cols-2 gap-3 text-sm">
                    <div className="bg-background rounded-xl p-3 border border-border">
                      <p className="text-xs text-muted-foreground">Cloud Revenue</p>
                      <p className="font-bold">₹{cloudData.total_revenue.toFixed(0)}</p>
                    </div>
                    <div className="bg-background rounded-xl p-3 border border-border">
                      <p className="text-xs text-muted-foreground">Cloud Cost</p>
                      <p className="font-bold">₹{cloudData.total_cost.toFixed(0)}</p>
                    </div>
                    <div className="bg-background rounded-xl p-3 border border-border">
                      <p className="text-xs text-muted-foreground">Cloud Profit</p>
                      <p className={`font-bold ${cloudData.total_profit > 0 ? 'text-success' : 'text-destructive'}`}>
                        ₹{cloudData.total_profit.toFixed(0)}
                      </p>
                    </div>
                    <div className="bg-background rounded-xl p-3 border border-border">
                      <p className="text-xs text-muted-foreground">Status</p>
                      <p className="font-bold">{cloudData.business_status}</p>
                    </div>
                  </div>
                </div>
              ) : null}

              <button 
                onClick={handleRunCloudEvaluator}
                disabled={isCloudLoading}
                className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold py-3 rounded-xl transition-all flex items-center justify-center gap-2"
              >
                {isCloudLoading ? <Loader2 className="animate-spin" size={18} /> : <Cloud size={18} />}
                {cloudData ? "Recalculate in Cloud" : "Run Deterministic Evaluator"}
              </button>
            </div>
          </div>
        </section>
        
        {/* 📅 Weekly Report Section */}
        <section>
          <div className="grid grid-cols-2 gap-3">
             <div className="bg-primary/10 rounded-2xl p-4 border border-primary/20">
                <div className="bg-primary/20 w-8 h-8 rounded-lg flex items-center justify-center text-primary mb-2">
                   <DollarSign size={18} />
                </div>
                <p className="text-xs font-semibold text-primary/80 uppercase tracking-wider mb-1">{t('totalRevenue', language)}</p>
                <p className="text-2xl font-black text-foreground">₹{displayRevenue.toFixed(0)}</p>
             </div>
             
             <div className="bg-success/10 rounded-2xl p-4 border border-success/20">
                <div className="bg-success/20 w-8 h-8 rounded-lg flex items-center justify-center text-success mb-2">
                   <TrendingUp size={18} />
                </div>
                <p className="text-xs font-semibold text-success/80 uppercase tracking-wider mb-1">{t('netProfit', language)}</p>
                <p className="text-2xl font-black text-foreground">₹{displayProfit.toFixed(0)}</p>
             </div>
             
             <div className="bg-info/10 rounded-2xl p-4 border border-info/20 col-span-2 flex items-center justify-between">
                <div>
                   <p className="text-xs font-semibold text-info/80 uppercase tracking-wider mb-0.5">{t('weeklyOrders', language)}</p>
                   <p className="text-xl font-bold text-foreground">{displayTransactions} {t('transactions', language)}</p>
                </div>
                <div className="bg-info/20 p-2.5 rounded-xl text-info">
                  <Package size={20} />
                </div>
             </div>
          </div>
        </section>

        {/* 🧠 Smart Insights Section */}
        <section>
          <h2 className="text-base font-bold text-foreground mb-3 flex items-center gap-2">
             🧠 {t('businessInsights', language)}
          </h2>
          <div className="bg-card border border-border rounded-2xl p-4 space-y-3 shadow-sm">
            {displayTopProducts.length > 0 && (
              <div className="flex items-start gap-3">
                <span className="text-xl">🏆</span>
                <p className="text-sm text-foreground">{t('bestSellerAlert', language, { product: displayTopProducts[0].name, qty: displayTopProducts[0].quantity })}</p>
              </div>
            )}
            {displayProfit > 0 && (
              <div className="flex items-start gap-3">
                <span className="text-xl">💰</span>
                <p className="text-sm text-foreground">{t('profitAlert', language, { profit: displayProfit.toFixed(0) })}</p>
              </div>
            )}
            {slowProducts.length > 0 && slowProducts[0].quantity > 0 && (
              <div className="flex items-start gap-3">
                <span className="text-xl">📉</span>
                <p className="text-sm text-foreground">{t('slowMovingAlert', language, { product: slowProducts[0].name })}</p>
              </div>
            )}
          </div>
        </section>

        {/* 🏆 Top Products Section */}
        <section>
           <h2 className="text-base font-bold text-foreground mb-3">🔥 {t('topSellingItems', language)}</h2>
           <div className="space-y-2">
             {displayTopProducts.map((p, index) => (
                <div key={p.name} className="flex items-center bg-card border border-border rounded-xl p-3 shadow-sm">
                  <div className="w-6 h-6 rounded-full bg-muted flex items-center justify-center font-bold text-xs mr-3">
                    {index + 1}
                  </div>
                  <div className="flex-1">
                     <p className="text-sm font-bold text-foreground">{p.name}</p>
                     <p className="text-xs text-muted-foreground mr-2">{p.quantity} {t('unitsSold', language)}</p>
                  </div>
                  <div className="text-right">
                     <p className="text-sm font-bold text-success">+₹{p.revenue?.toFixed(0) || 0}</p>
                  </div>
                </div>
             ))}
           </div>
        </section>

      </div>
    </div>
  );
}
