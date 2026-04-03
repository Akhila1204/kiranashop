import { useApp } from '@/contexts/AppContext';
import { t, tProductName, tUnit } from '@/utils/translations';
import { getStockStatus, getDaysToExpiry } from '@/utils/predictions';
import { Package, TrendingDown, Clock, Plus } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { getProductImage } from '@/utils/productImages';
import BottomNav from '@/components/BottomNav';

export default function HomePage() {
  const { language, products, sales } = useApp();
  const navigate = useNavigate();

  const totalProducts = products.length;
  const lowStockItems = products.filter(p => getStockStatus(p, sales) !== 'green').length;
  const expiringItems = products.filter(p => {
    const days = getDaysToExpiry(p);
    return days !== null && days <= 3;
  }).length;

  const cards = [
    { label: t('totalProducts', language), value: totalProducts, icon: Package, color: 'bg-info/10 text-info' },
    { label: t('lowStock', language), value: lowStockItems, icon: TrendingDown, color: 'bg-warning/10 text-warning' },
    { label: t('expiringSoon', language), value: expiringItems, icon: Clock, color: 'bg-danger/10 text-danger' },
  ];

  return (
    <div className="min-h-screen bg-background pb-20">
      <div className="bg-gradient-to-br from-primary to-primary/80 px-5 pt-12 pb-8 rounded-b-3xl">
        <p className="text-primary-foreground/70 text-sm">{t('welcomeBack', language)}</p>
        <h1 className="text-xl font-bold text-primary-foreground">{t('smartKirana', language)}</h1>
      </div>

      <div className="px-4 -mt-4 space-y-4">
        <div className="grid grid-cols-3 gap-3">
          {cards.map(card => (
            <div key={card.label} className="bg-card rounded-2xl p-3 shadow-sm border border-border text-center">
              <div className={`w-10 h-10 ${card.color} rounded-xl flex items-center justify-center mx-auto mb-2`}>
                <card.icon size={20} />
              </div>
              <p className="text-2xl font-bold text-foreground">{card.value}</p>
              <p className="text-[10px] text-muted-foreground leading-tight mt-1">{card.label}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-2 gap-3">
          <button
            onClick={() => navigate('/add-product')}
            className="h-14 bg-success text-success-foreground font-semibold rounded-2xl flex items-center justify-center gap-2 active:scale-[0.98] transition-transform shadow-sm"
          >
            <Plus size={20} />
            {t('addProduct', language)}
          </button>
          <button
            onClick={() => navigate('/sales')}
            className="h-14 bg-info text-info-foreground font-semibold rounded-2xl flex items-center justify-center gap-2 active:scale-[0.98] transition-transform shadow-sm"
          >
            <TrendingDown size={20} />
            {t('dailySales', language)}
          </button>
        </div>

        {lowStockItems > 0 && (
          <div className="bg-card rounded-2xl p-4 shadow-sm border border-border">
            <h3 className="font-semibold text-foreground mb-3">{t('lowStock', language)}</h3>
            <div className="space-y-2">
              {products
                .filter(p => getStockStatus(p, sales) !== 'green')
                .slice(0, 4)
                .map(p => {
                  const status = getStockStatus(p, sales);
                  return (
                    <div key={p.id} className="flex items-center justify-between py-1">
                      <div className="flex items-center gap-3">
                        <img
                          src={getProductImage(p.image, p.name, p.category)}
                          alt={tProductName(p.name, language)}
                          className="w-10 h-10 rounded-lg object-cover"
                          loading="lazy"
                          width={40}
                          height={40}
                        />
                        <span className="text-sm text-foreground">{tProductName(p.name, language)}</span>
                      </div>
                      <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${
                        status === 'red' ? 'bg-danger/10 text-danger' : 'bg-warning/10 text-warning'
                      }`}>
                        {p.quantity} {tUnit(p.unit, language)}
                      </span>
                    </div>
                  );
                })}
            </div>
          </div>
        )}
      </div>

      <BottomNav />
    </div>
  );
}
