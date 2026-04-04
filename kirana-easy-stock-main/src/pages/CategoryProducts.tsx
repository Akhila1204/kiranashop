import { useApp } from '@/contexts/AppContext';
import { t, tProductName, tUnit } from '@/utils/translations';
import { getStockStatus, calculateDaysLeft } from '@/utils/predictions';
import { getProductImage } from '@/utils/productImages';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Plus, Minus } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import BottomNav from '@/components/BottomNav';

const categoryNames: Record<string, string> = {
  biscuits: 'biscuitsSnacks',
  dairy: 'dairyProducts',
  fruits: 'fruitsVegetables',
  beverages: 'beverages',
  grocery: 'groceryEssentials',
  'rice-grains': 'riceGrains',
  'pulses-dal': 'pulsesDal',
  'oil-ghee': 'oilGhee',
  'spices-masala': 'spicesMasala',
  cleaning: 'cleaningHousehold',
  'personal-care': 'personalCare',
  'packaged-foods': 'packagedFoods',
  bakery: 'bakeryItems',
};

export default function CategoryProducts() {
  const { id } = useParams();
  const { language, products, sales, updateStock } = useApp();
  const navigate = useNavigate();
  const { toast } = useToast();

  const filtered = products.filter(p => p.category === id);
  const title = categoryNames[id || ''] || 'products';

  const handleStockChange = (productId: string, delta: number) => {
    updateStock(productId, delta);
    toast({ title: t('stockUpdated', language), duration: 1500 });
  };

  return (
    <div className="min-h-screen bg-background pb-20">
      <div className="flex items-center gap-3 px-4 pt-12 pb-4">
        <button onClick={() => navigate(-1)} className="w-10 h-10 rounded-xl bg-card border border-border flex items-center justify-center">
          <ArrowLeft size={20} />
        </button>
        <h1 className="text-lg font-bold text-foreground">{t(title, language)}</h1>
      </div>

      <div className="px-4 space-y-3">
        {filtered.length === 0 ? (
          <p className="text-center text-muted-foreground py-10">{t('noProducts', language)}</p>
        ) : (
          filtered.map(p => {
            const status = getStockStatus(p, sales);
            const daysLeft = calculateDaysLeft(p, sales);
            const translatedName = tProductName(p.name, language);
            const translatedUnit = tUnit(p.unit, language);
            return (
              <div key={p.id} className="bg-card rounded-2xl p-4 border border-border shadow-sm">
                <div className="flex items-center gap-4">
                  <img
                    src={getProductImage(p.image, p.name, p.category)}
                    alt={translatedName}
                    className="w-14 h-14 rounded-xl object-cover"
                    loading="lazy"
                    width={56}
                    height={56}
                  />
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-foreground truncate">{translatedName}</p>
                    <p className="text-xs text-muted-foreground">{p.quantity} {translatedUnit} {t('inStock', language)}</p>
                    <p className="text-xs text-muted-foreground">~{daysLeft} {t('daysLeft', language)}</p>
                  </div>
                  <div className={`w-3 h-3 rounded-full shrink-0 ${
                    status === 'green' ? 'bg-success' : status === 'yellow' ? 'bg-warning' : 'bg-danger'
                  }`} />
                </div>
                <div className="flex items-center justify-center gap-4 mt-3 pt-3 border-t border-border">
                  <button
                    onClick={() => handleStockChange(p.id, -5)}
                    disabled={p.quantity <= 0}
                    className="w-14 h-14 bg-danger/10 text-danger rounded-2xl flex items-center justify-center active:scale-90 transition-transform disabled:opacity-30"
                  >
                    <Minus size={24} />
                  </button>
                  <input
                    type="number"
                    value={p.quantity || ''}
                    onChange={(e) => {
                      const val = parseInt(e.target.value);
                      if (!isNaN(val) && val >= 0) {
                        updateStock(p.id, val - p.quantity);
                      } else if (e.target.value === '') {
                        updateStock(p.id, -p.quantity);
                      }
                    }}
                    className="text-2xl font-bold text-foreground w-20 text-center bg-transparent outline-none border-b-2 border-transparent focus:border-primary focus:bg-muted/30 rounded-lg transition-all"
                  />
                  <button
                    onClick={() => handleStockChange(p.id, 5)}
                    className="w-14 h-14 bg-success/10 text-success rounded-2xl flex items-center justify-center active:scale-90 transition-transform"
                  >
                    <Plus size={24} />
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>

      <button
        onClick={() => navigate('/add-product')}
        className="fixed bottom-20 right-4 w-14 h-14 bg-success text-success-foreground rounded-full shadow-lg flex items-center justify-center active:scale-90 transition-transform z-40"
      >
        <Plus size={28} />
      </button>

      <BottomNav />
    </div>
  );
}
