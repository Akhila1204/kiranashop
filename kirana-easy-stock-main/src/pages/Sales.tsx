import { useState } from 'react';
import { useApp } from '@/contexts/AppContext';
import { t, tProductName, tUnit } from '@/utils/translations';
import { getProductImage } from '@/utils/productImages';
import { ArrowLeft, Minus, Plus } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useToast } from '@/hooks/use-toast';

export default function Sales() {
  const { language, products, recordSale } = useApp();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [selectedId, setSelectedId] = useState('');
  const [qty, setQty] = useState(1);

  const selectedProduct = products.find(p => p.id === selectedId);

  const handleRecord = () => {
    if (!selectedId || qty <= 0) return;
    recordSale(selectedId, qty);
    toast({ title: t('saleRecorded', language), duration: 2000 });
    setSelectedId('');
    setQty(1);
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="flex items-center gap-3 px-4 pt-12 pb-4">
        <button onClick={() => navigate(-1)} className="w-10 h-10 rounded-xl bg-card border border-border flex items-center justify-center">
          <ArrowLeft size={20} />
        </button>
        <h1 className="text-lg font-bold text-foreground">{t('dailySales', language)}</h1>
      </div>

      <div className="px-4 space-y-4">
        <div className="bg-card rounded-2xl p-4 border border-border">
          <p className="text-sm font-medium text-foreground mb-3">{t('selectProduct', language)}</p>
          <div className="space-y-2 max-h-60 overflow-y-auto">
            {products.map(p => (
              <button
                key={p.id}
                onClick={() => setSelectedId(p.id)}
                className={`w-full h-14 rounded-xl flex items-center gap-3 px-3 text-left transition-all ${
                  selectedId === p.id ? 'bg-primary text-primary-foreground' : 'bg-muted text-foreground'
                }`}
              >
                <img
                  src={getProductImage(p.image, p.name, p.category)}
                  alt={tProductName(p.name, language)}
                  className="w-9 h-9 rounded-lg object-cover"
                  loading="lazy"
                  width={36}
                  height={36}
                />
                <span className="text-sm font-medium flex-1 truncate">{tProductName(p.name, language)}</span>
                <span className="text-xs opacity-70">{p.quantity} {tUnit(p.unit, language)}</span>
              </button>
            ))}
          </div>
        </div>

        {selectedProduct && (
          <div className="bg-card rounded-2xl p-4 border border-border">
            <p className="text-sm font-medium text-foreground mb-3">{t('soldQuantity', language)}</p>
            <div className="flex items-center justify-center gap-6">
              <button
                onClick={() => setQty(q => Math.max(1, q - 1))}
                className="w-14 h-14 bg-muted rounded-xl flex items-center justify-center active:scale-90 transition-transform"
              >
                <Minus size={24} />
              </button>
              <span className="text-3xl font-bold text-foreground w-16 text-center">{qty}</span>
              <button
                onClick={() => setQty(q => Math.min(selectedProduct.quantity, q + 1))}
                className="w-14 h-14 bg-muted rounded-xl flex items-center justify-center active:scale-90 transition-transform"
              >
                <Plus size={24} />
              </button>
            </div>
            <p className="text-center text-xs text-muted-foreground mt-2">
              {tUnit(selectedProduct.unit, language)} · {t('inStock', language)}: {selectedProduct.quantity}
            </p>
          </div>
        )}

        <button
          onClick={handleRecord}
          disabled={!selectedId || qty <= 0}
          className="w-full h-14 bg-info text-info-foreground text-lg font-bold rounded-xl disabled:opacity-40 active:scale-[0.98] transition-transform shadow-md"
        >
          {t('recordSale', language)}
        </button>
      </div>
    </div>
  );
}
