import { useState } from 'react';
import { useApp } from '@/contexts/AppContext';
import { t, tUnit } from '@/utils/translations';
import { getAutoUnit } from '@/utils/predictions';
import { getCategoryImage } from '@/utils/productImages';
import { ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useToast } from '@/hooks/use-toast';

const categoryOptions = [
  { id: 'biscuits', key: 'biscuitsSnacks' },
  { id: 'dairy', key: 'dairyProducts' },
  { id: 'fruits', key: 'fruitsVegetables' },
  { id: 'beverages', key: 'beverages' },
  { id: 'grocery', key: 'groceryEssentials' },
];

export default function AddProduct() {
  const { language, addProduct } = useApp();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [name, setName] = useState('');
  const [quantity, setQuantity] = useState('');
  const [category, setCategory] = useState('');
  const [expiryDate, setExpiryDate] = useState('');

  const unit = name ? getAutoUnit(name) : '';

  const handleSave = () => {
    if (!name || !quantity || !category) return;
    const nameKey = name.toLowerCase().replace(/[^a-z]/g, '');
    addProduct({
      name,
      quantity: Number(quantity),
      unit: unit || 'Pieces',
      category,
      image: nameKey,
      expiryDate: expiryDate || undefined,
    });
    toast({ title: t('productAdded', language), duration: 2000 });
    navigate(-1);
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="flex items-center gap-3 px-4 pt-12 pb-4">
        <button onClick={() => navigate(-1)} className="w-10 h-10 rounded-xl bg-card border border-border flex items-center justify-center">
          <ArrowLeft size={20} />
        </button>
        <h1 className="text-lg font-bold text-foreground">{t('addProduct', language)}</h1>
      </div>

      <div className="px-4 space-y-4 pb-8">
        <div>
          <label className="text-sm font-medium text-foreground mb-1.5 block">{t('productName', language)}</label>
          <input
            type="text"
            placeholder={t('productName', language)}
            value={name}
            onChange={e => setName(e.target.value)}
            className="w-full h-14 px-4 text-lg bg-card border border-border rounded-xl focus:ring-2 focus:ring-primary outline-none"
          />
        </div>

        <div>
          <label className="text-sm font-medium text-foreground mb-1.5 block">{t('quantity', language)}</label>
          <div className="flex gap-3">
            <input
              type="number"
              placeholder="0"
              value={quantity}
              onChange={e => setQuantity(e.target.value)}
              className="flex-1 h-14 px-4 text-lg bg-card border border-border rounded-xl focus:ring-2 focus:ring-primary outline-none"
            />
            {unit && (
              <div className="h-14 px-5 bg-accent text-accent-foreground rounded-xl flex items-center text-sm font-medium">
                {tUnit(unit, language)}
              </div>
            )}
          </div>
        </div>

        <div>
          <label className="text-sm font-medium text-foreground mb-1.5 block">{t('selectCategory', language)}</label>
          <div className="grid grid-cols-2 gap-2">
            {categoryOptions.map(cat => (
              <button
                key={cat.id}
                onClick={() => setCategory(cat.id)}
                className={`h-20 rounded-xl flex flex-col items-center justify-center gap-1 text-sm font-medium transition-all overflow-hidden relative ${
                  category === cat.id
                    ? 'ring-2 ring-primary'
                    : 'border border-border'
                }`}
              >
                <img
                  src={getCategoryImage(cat.id)}
                  alt={t(cat.key, language)}
                  className="absolute inset-0 w-full h-full object-cover opacity-30"
                  loading="lazy"
                />
                <span className="relative z-10 text-xs font-semibold text-foreground">{t(cat.key, language)}</span>
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="text-sm font-medium text-foreground mb-1.5 block">{t('expiryDate', language)}</label>
          <input
            type="date"
            value={expiryDate}
            onChange={e => setExpiryDate(e.target.value)}
            className="w-full h-14 px-4 text-base bg-card border border-border rounded-xl focus:ring-2 focus:ring-primary outline-none text-foreground"
          />
        </div>

        <button
          onClick={handleSave}
          disabled={!name || !quantity || !category}
          className="w-full h-14 bg-success text-success-foreground text-lg font-bold rounded-xl disabled:opacity-40 active:scale-[0.98] transition-transform shadow-md"
        >
          {t('save', language)}
        </button>
      </div>
    </div>
  );
}
