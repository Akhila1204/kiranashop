import { useApp } from '@/contexts/AppContext';
import { t, tProductName, tUnit } from '@/utils/translations';
import { getStockStatus, getDaysToExpiry } from '@/utils/predictions';
import { Package, TrendingDown, Clock, Plus, User, MapPin, TrendingUp, Sparkles } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { getProductImage } from '@/utils/productImages';
import BottomNav from '@/components/BottomNav';
import { InsightsService } from '@/services/InsightsService';
import logoImg from '@/assets/logo.png';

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

  const generatedInsights = InsightsService.generateInsights(products, sales, language);

  return (
    <div className="min-h-screen bg-background pb-20">
      <div className="bg-gradient-to-br from-indigo-600 via-purple-600 to-fuchsia-600 px-5 pt-12 pb-14 rounded-b-[2rem] shadow-lg relative overflow-hidden">
        {/* Top Bar */}
        <div className="flex items-center justify-between mb-6 relative z-10">
          <div className="flex items-center gap-3">
            <div className="w-20 h-20 bg-white/20 backdrop-blur-md rounded-xl p-1 flex items-center justify-center border border-white/20">
              <img src={logoImg} alt="Logo" className="w-full h-full object-contain" />
            </div>
            <div>
              <p className="text-white/80 text-[10px] font-semibold uppercase tracking-wider">{t('welcomeBack', language)}</p>
              <h1 className="text-xl font-bold text-white tracking-tight">{t('smartKirana', language)}</h1>
            </div>
          </div>
          <button onClick={() => navigate('/profile')} className="w-10 h-10 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center border border-white/20 active:scale-95 transition-transform">
            <User size={20} className="text-white" />
          </button>
        </div>

        {/* Dynamic Contextual Location */}
        <div 
          className="bg-white/10 backdrop-blur-md border border-white/20 rounded-xl p-3 flex items-center justify-between relative z-10 cursor-pointer active:scale-[0.98] transition-transform"
          onClick={() => window.open('https://maps.google.com/?q=GMRIT', '_blank')}
        >
           <div className="flex items-center gap-3">
              <div className="bg-white/20 p-2 rounded-lg text-white">
                <MapPin size={18} />
              </div>
              <div className="text-left">
                <p className="text-white/70 text-[10px] font-medium uppercase tracking-wider">{t('currentLocation', language)}</p>
                <p className="text-white font-semibold text-sm">{t('gmritLocation', language)}</p>
              </div>
           </div>
        </div>

        {/* Decorative blobs */}
        <div className="absolute -top-24 -right-24 w-60 h-60 bg-white/10 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute -bottom-24 -left-24 w-60 h-60 bg-white/10 rounded-full blur-3xl pointer-events-none"></div>
      </div>

      <div className="px-4 -mt-8 space-y-4 relative z-20">
        <div className="grid grid-cols-3 gap-3">
          {cards.map(card => (
            <div key={card.label} className="bg-card/90 backdrop-blur-xl rounded-2xl p-3 shadow-md border border-border text-center">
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
            {t('pointOfSale', language)}
          </button>
        </div>

        {/* Analytics Dashboard Button */}
        <button
          onClick={() => navigate('/analytics')}
          className="w-full bg-indigo-50 text-indigo-700 border border-indigo-100 p-4 rounded-2xl flex items-center justify-between font-bold active:scale-[0.98] transition-transform shadow-sm"
        >
          <div className="flex items-center gap-3">
            <TrendingUp size={20} />
            {t('advancedAnalytics', language)}
          </div>
          <div className="w-6 h-6 bg-indigo-100 rounded-full flex items-center justify-center">
             <TrendingUp size={14} className="rotate-45" />
          </div>
        </button>

        {/* AI Business Insights Visualization */}
        <div className="bg-gradient-to-r from-violet-500 to-fuchsia-500 rounded-2xl p-[2px] shadow-sm">
          <div className="bg-card rounded-[14px] p-4 h-full relative overflow-hidden">
            <h3 className="font-bold text-foreground mb-3 flex items-center gap-2">
              <Sparkles size={18} className="text-fuchsia-500" />
              {t('businessInsights', language)}
            </h3>
            <ul className="space-y-3">
              {generatedInsights.map((insight, idx) => (
                <li key={idx} className="flex gap-3 text-sm text-muted-foreground items-start">
                   <div className="w-1.5 h-1.5 rounded-full bg-violet-400 mt-1.5 shrink-0" />
                   <span>{insight}</span>
                </li>
              ))}
            </ul>
             <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-fuchsia-500/10 rounded-full blur-2xl pointer-events-none"></div>
          </div>
        </div>

        {lowStockItems > 0 && (
          <div className="bg-card rounded-2xl p-4 shadow-sm border border-border">
            <h3 className="font-semibold text-foreground mb-3">{t('lowStock', language)}</h3>
            <div className="space-y-2">
              {products
                .filter(p => getStockStatus(p, sales) !== 'green')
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
