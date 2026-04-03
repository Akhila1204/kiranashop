import { useApp } from '@/contexts/AppContext';
import { t } from '@/utils/translations';
import { useNavigate } from 'react-router-dom';
import { getCategoryImage } from '@/utils/productImages';
import BottomNav from '@/components/BottomNav';

const categories = [
  { id: 'rice-grains', key: 'riceGrains' },
  { id: 'pulses-dal', key: 'pulsesDal' },
  { id: 'oil-ghee', key: 'oilGhee' },
  { id: 'spices-masala', key: 'spicesMasala' },
  { id: 'biscuits', key: 'biscuitsSnacks' },
  { id: 'dairy', key: 'dairyProducts' },
  { id: 'beverages', key: 'beverages' },
  { id: 'fruits', key: 'fruitsVegetables' },
  { id: 'grocery', key: 'groceryEssentials' },
  { id: 'cleaning', key: 'cleaningHousehold' },
  { id: 'personal-care', key: 'personalCare' },
  { id: 'packaged-foods', key: 'packagedFoods' },
  { id: 'bakery', key: 'bakeryItems' },
];

export default function Categories() {
  const { language, products } = useApp();
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background pb-20">
      <div className="px-5 pt-12 pb-4">
        <h1 className="text-xl font-bold text-foreground">{t('categories', language)}</h1>
      </div>

      <div className="px-4 flex flex-col gap-3">
        {categories.map(cat => {
          const count = products.filter(p => p.category === cat.id).length;
          return (
            <button
              key={cat.id}
              onClick={() => navigate(`/category/${cat.id}`)}
              className="bg-card rounded-xl p-3 border border-border shadow-sm active:scale-[0.97] transition-transform flex items-center gap-4"
            >
              <div className="w-16 h-16 flex-shrink-0 flex items-center justify-center p-2 bg-muted/20 rounded-lg">
                <img
                  src={getCategoryImage(cat.id)}
                  alt={t(cat.key, language)}
                  className="w-full h-full object-contain drop-shadow-sm"
                  loading="lazy"
                  width={64}
                  height={64}
                />
              </div>
              <div className="text-left flex-1">
                <p className="text-sm font-semibold text-foreground leading-tight">{t(cat.key, language)}</p>
                <p className="text-xs text-muted-foreground mt-0.5">{count} {t('items', language)}</p>
              </div>
            </button>
          );
        })}
      </div>

      <BottomNav />
    </div>
  );
}
