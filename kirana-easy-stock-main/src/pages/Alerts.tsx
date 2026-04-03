import { useApp } from '@/contexts/AppContext';
import { t, tProductName, tUnit } from '@/utils/translations';
import { calculateDaysLeft, getDaysToExpiry, getStockStatus, isFastSelling, getReorderQuantity, getAvgDailySales, getExpiryUrgency } from '@/utils/predictions';
import { getProductImage } from '@/utils/productImages';
import { MessageSquare, BarChart3, TrendingUp, AlertTriangle } from 'lucide-react';
import BottomNav from '@/components/BottomNav';

export default function Alerts() {
  const { language, products, sales } = useApp();

  const stockAlerts = products.filter(p => getStockStatus(p, sales) !== 'green').map(p => ({
    product: p,
    daysLeft: calculateDaysLeft(p, sales),
    status: getStockStatus(p, sales),
    reorderQty: getReorderQuantity(p, sales),
    avgDaily: getAvgDailySales(p, sales),
  }));

  const expiryAlerts = products.filter(p => {
    const urgency = getExpiryUrgency(p);
    return urgency === 'critical' || urgency === 'warning';
  }).map(p => ({
    product: p,
    daysToExpiry: getDaysToExpiry(p)!,
    urgency: getExpiryUrgency(p)!,
  }));

  const fastSelling = products.filter(p => isFastSelling(p, sales));

  return (
    <div className="min-h-screen bg-background pb-20">
      <div className="px-5 pt-12 pb-4">
        <h1 className="text-xl font-bold text-foreground">{t('alerts', language)}</h1>
      </div>

      <div className="px-4 space-y-4">
        {stockAlerts.length > 0 && (
          <div className="bg-card rounded-2xl p-4 border border-border shadow-sm">
            <div className="flex items-center gap-2 mb-3">
              <AlertTriangle className="text-warning" size={18} />
              <h3 className="font-semibold text-foreground">{t('stockAlerts', language)}</h3>
            </div>
            <div className="space-y-4">
              {stockAlerts.map(({ product: p, daysLeft, status, reorderQty, avgDaily }) => {
                const name = tProductName(p.name, language);
                const unit = tUnit(p.unit, language);
                return (
                  <div key={p.id} className="space-y-2">
                    <div className="flex items-center gap-3">
                      <div className={`w-2.5 h-2.5 rounded-full shrink-0 ${status === 'red' ? 'bg-danger' : 'bg-warning'}`} />
                      <img src={getProductImage(p.image, p.name, p.category)} alt={name} className="w-10 h-10 rounded-lg object-cover" loading="lazy" width={40} height={40} />
                      <div className="flex-1">
                        <p className="text-sm font-medium text-foreground">{name}</p>
                        <p className="text-xs text-muted-foreground">{p.quantity} {unit} · ~{daysLeft} {t('daysLeft', language)}</p>
                      </div>
                    </div>
                    <div className="ml-6 bg-info/5 rounded-xl p-3 border border-info/10">
                      <div className="flex items-center gap-1.5 mb-1">
                        <BarChart3 className="text-info" size={12} />
                        <span className="text-[10px] font-semibold text-info uppercase tracking-wider">{t('aiInsight', language)}</span>
                      </div>
                      <p className="text-xs text-foreground">{t('avgDailySales', language)}: {avgDaily} {unit}</p>
                      <p className="text-xs text-foreground">{t('suggestReorder', language, { qty: reorderQty, unit })}</p>
                    </div>
                    <div className="ml-6 bg-success/5 rounded-xl p-3 border border-success/10 flex items-start gap-2">
                      <MessageSquare className="text-success shrink-0 mt-0.5" size={14} />
                      <p className="text-xs text-foreground">
                        {t('stockRunOut', language, { product: name, days: daysLeft })}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {expiryAlerts.length > 0 && (
          <div className="bg-card rounded-2xl p-4 border border-border shadow-sm">
            <div className="flex items-center gap-2 mb-3">
              <AlertTriangle className="text-danger" size={18} />
              <h3 className="font-semibold text-foreground">{t('expiryAlerts', language)}</h3>
            </div>
            <div className="space-y-3">
              {expiryAlerts.map(({ product: p, daysToExpiry, urgency }) => {
                const name = tProductName(p.name, language);
                return (
                  <div key={p.id} className="space-y-2">
                    <div className="flex items-center gap-3">
                      <div className={`w-2.5 h-2.5 rounded-full shrink-0 ${urgency === 'critical' ? 'bg-danger' : 'bg-warning'}`} />
                      <img src={getProductImage(p.image, p.name, p.category)} alt={name} className="w-10 h-10 rounded-lg object-cover" loading="lazy" width={40} height={40} />
                      <div className="flex-1">
                        <p className="text-sm font-medium text-foreground">{name}</p>
                        <p className="text-xs text-muted-foreground">{daysToExpiry} {t('days', language)} {t('daysLeft', language)}</p>
                      </div>
                    </div>
                    <div className="ml-6 bg-warning/5 rounded-xl p-3 border border-warning/10 flex items-start gap-2">
                      <MessageSquare className="text-warning shrink-0 mt-0.5" size={14} />
                      <p className="text-xs text-foreground">
                        {t('expiryWarning', language, { product: name, days: daysToExpiry })}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {fastSelling.length > 0 && (
          <div className="bg-card rounded-2xl p-4 border border-border shadow-sm">
            <div className="flex items-center gap-2 mb-3">
              <TrendingUp className="text-success" size={18} />
              <h3 className="font-semibold text-foreground">{t('fastSelling', language)}</h3>
            </div>
            <div className="space-y-2">
              {fastSelling.map(p => (
                <div key={p.id} className="flex items-center gap-3 py-1">
                  <img src={getProductImage(p.image, p.name, p.category)} alt={tProductName(p.name, language)} className="w-10 h-10 rounded-lg object-cover" loading="lazy" width={40} height={40} />
                  <span className="text-sm font-medium text-foreground">{tProductName(p.name, language)}</span>
                  <span className="ml-auto text-xs text-muted-foreground">{getAvgDailySales(p, sales)}{t('perDay', language)}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {stockAlerts.length === 0 && expiryAlerts.length === 0 && (
          <div className="text-center py-16">
            <div className="w-16 h-16 bg-success/10 rounded-full flex items-center justify-center mx-auto mb-3">
              <BarChart3 className="text-success" size={28} />
            </div>
            <p className="text-muted-foreground">{t('noAlerts', language)}</p>
          </div>
        )}
      </div>

      <BottomNav />
    </div>
  );
}
