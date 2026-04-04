import { useState } from 'react';
import { useApp } from '@/contexts/AppContext';
import { t, tProductName, tUnit } from '@/utils/translations';
import { getProductImage } from '@/utils/productImages';
import { AnalyticsService } from '@/services/AnalyticsService';
import { AlertService } from '@/services/AlertService';
import { ArrowLeft, Minus, Plus, ShoppingCart } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useToast } from '@/hooks/use-toast';

export default function Sales() {
  const { language, phone, products, recordBill } = useApp();
  const navigate = useNavigate();
  const { toast } = useToast();
  
  // Cart state holds multiple items currently being billed
  const [cart, setCart] = useState<{ productId: string; quantity: number; pricePerUnit: number }[]>([]);

  const handleAddToCart = (productId: string, price: number) => {
    const existing = cart.find(c => c.productId === productId);
    const product = products.find(p => p.id === productId);
    
    if (existing) {
       if (product && existing.quantity >= product.quantity) {
          toast({ title: t('insufficientStock', language), description: `You only have ${product.quantity} left`, duration: 2000 });
          return;
       }
      setCart(cart.map(c => c.productId === productId ? { ...c, quantity: c.quantity + 1 } : c));
    } else {
      setCart([...cart, { productId, quantity: 1, pricePerUnit: price }]);
    }
  };

  const updateCartQty = (productId: string, qty: number) => {
    if (qty <= 0) {
       setCart(cart.filter(c => c.productId !== productId));
    } else {
       const product = products.find(p => p.id === productId);
       if (product && qty > product.quantity) {
          toast({ title: t('maxStockReached', language), variant: "destructive", description: `You only have ${product.quantity} left`, duration: 2000 });
          setCart(cart.map(c => c.productId === productId ? { ...c, quantity: product.quantity } : c));
       } else {
          setCart(cart.map(c => c.productId === productId ? { ...c, quantity: qty } : c));
       }
    }
  };

  // Grand total calculation using dynamic iteration
  const grandTotal = cart.reduce((sum, item) => sum + (item.quantity * item.pricePerUnit), 0);

  const handleGenerateBill = () => {
    if (cart.length === 0) return;
    
    // Calculate total cost mathematically to derive profit offline
    const totalCostPrice = cart.reduce((sum, item) => {
      const p = products.find(prod => prod.id === item.productId);
      return sum + (item.quantity * (p?.costPrice || 0));
    }, 0);

    // Predict updated stock natively for alerting logic
    const updatedProducts = products.map(p => {
       const cartItem = cart.find(c => c.productId === p.id);
       if (cartItem) {
          return { ...p, quantity: Math.max(0, p.quantity - cartItem.quantity) };
       }
       return p;
    });

    recordBill(cart, grandTotal);
    
    // Dispatch offline hooks
    AnalyticsService.updateDailySales(cart, grandTotal, totalCostPrice).catch(console.error);
    AlertService.checkStockAlerts(cart, updatedProducts, phone, language).catch(console.error);

    toast({ 
      title: t('billGenerated', language), 
      description: t('stockReducedMsg', language, { count: cart.length }), 
      duration: 3500 
    });
    setCart([]);
    navigate(-1); // Return to home automatically
  };

  return (
    <div className="min-h-screen bg-background flex flex-col pb-6">
      {/* Dynamic Header */}
      <div className="flex items-center gap-3 px-4 pt-12 pb-4 bg-card border-b border-border z-10 sticky top-0 shadow-sm">
        <button onClick={() => navigate(-1)} className="w-10 h-10 rounded-xl bg-muted flex items-center justify-center active:scale-95 transition-transform">
          <ArrowLeft size={20} />
        </button>
        <h1 className="text-lg font-bold text-foreground flex-1">{t('pointOfSale', language)}</h1>
        <div className="bg-primary/10 text-primary px-3 py-1.5 rounded-lg flex items-center gap-2 font-semibold">
           <ShoppingCart size={16} /> {cart.length}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-6">
        
        {/* Realtime Cart UI */}
        {cart.length > 0 && (
          <div className="bg-card rounded-3xl p-4 shadow-sm border border-border">
            <h2 className="font-semibold mb-4 text-foreground flex items-center justify-between">
              {t('currentBill', language)}
              <span className="text-primary text-xl">₹{grandTotal.toFixed(0)}</span>
            </h2>
            <div className="space-y-3">
              {cart.map((c) => {
                const p = products.find(prod => prod.id === c.productId);
                if (!p) return null;
                return (
                  <div key={c.productId} className="flex items-center justify-between bg-background rounded-2xl p-3 border border-border transition-all">
                    <div className="flex-1 truncate pr-2">
                      <p className="text-sm font-semibold truncate text-foreground">{tProductName(p.name, language)}</p>
                      <p className="text-xs text-muted-foreground mt-0.5">₹{c.pricePerUnit} / {tUnit(p.unit, language)}</p>
                    </div>
                    
                    <div className="flex items-center gap-3 shrink-0">
                      <div className="flex items-center bg-muted/60 rounded-xl p-1">
                        <button onClick={() => updateCartQty(c.productId, c.quantity - 1)} className="w-8 h-8 flex items-center justify-center rounded-lg bg-background text-foreground shadow-sm active:scale-90 transition-transform">
                          <Minus size={16} />
                        </button>
                        <span className="w-8 text-center text-sm font-bold">{c.quantity}</span>
                        <button onClick={() => updateCartQty(c.productId, c.quantity + 1)} className="w-8 h-8 flex items-center justify-center rounded-lg bg-background text-foreground shadow-sm active:scale-90 transition-transform">
                          <Plus size={16} />
                        </button>
                      </div>
                      <p className="w-12 text-right font-bold text-foreground">₹{(c.quantity * c.pricePerUnit).toFixed(0)}</p>
                    </div>
                  </div>
                )
              })}
            </div>
            
            <button
              onClick={handleGenerateBill}
              className="w-full mt-5 h-14 bg-info hover:bg-info/90 text-info-foreground text-lg font-bold rounded-2xl active:scale-[0.98] transition-transform shadow-lg"
            >
              {t('generateBillAndPay', language, { total: grandTotal.toFixed(0) })}
            </button>
          </div>
        )}

        {/* Product Selection Catalog */}
        <div className={cart.length > 0 ? "pt-2 border-t border-border" : ""}>
           <h3 className="text-sm font-medium text-muted-foreground mb-4 px-1">{t('tapToAdd', language)}</h3>
           <div className="grid grid-cols-2 gap-3">
             {products.filter(p => p.quantity > 0).map(p => (
                <button
                  key={p.id}
                  onClick={() => handleAddToCart(p.id, p.pricePerUnit || 10)}
                  className="bg-card rounded-2xl p-3 text-left border border-border flex flex-col gap-3 relative active:scale-95 transition-transform"
                >
                  <div className="w-full aspect-square bg-muted/30 rounded-xl flex items-center justify-center p-2">
                    <img
                      src={getProductImage(p.image, p.name, p.category)}
                      alt={p.name}
                      className="w-16 h-16 object-contain"
                      loading="lazy"
                    />
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-foreground truncate leading-tight mb-1">{tProductName(p.name, language)}</h4>
                    <div className="flex items-center justify-between mt-2">
                       <p className="text-[10px] bg-muted/60 px-2 py-1 rounded-md text-muted-foreground font-medium">{p.quantity} {tUnit(p.unit, language)}</p>
                       <p className="text-xs font-bold text-primary">₹{p.pricePerUnit || 10}</p>
                    </div>
                  </div>

                  {cart.find(c => c.productId === p.id) && (
                    <div className="absolute -top-1.5 -right-1.5 w-6 h-6 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-xs font-bold shadow-sm">
                       {cart.find(c => c.productId === p.id)?.quantity}
                    </div>
                  )}
                </button>
             ))}
           </div>
        </div>

      </div>
    </div>
  );
}
