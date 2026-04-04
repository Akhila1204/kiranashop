import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.7.1";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders });
  }

  try {
    const supabaseClient = createClient(
      Deno.env.get('SUPABASE_URL') ?? '',
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? '' // Need admin rights to bypass RLS and evaluate
    );

    // 1. Fetch Sales Data
    const { data: sales, error: salesError } = await supabaseClient
      .from('sales')
      .select('*');

    if (salesError) throw salesError;

    // 2. Fetch Restocks Data
    const { data: restocks, error: restocksError } = await supabaseClient
      .from('restocks')
      .select('*');

    if (restocksError) throw restocksError;

    // 3. Fetch Products Data
    const { data: products, error: productsError } = await supabaseClient
      .from('products')
      .select('*');

    if (productsError) throw productsError;

    // CORE CALCULATIONS
    
    // Total Revenue
    const totalRevenue = sales?.reduce((acc, sale) => acc + Number(sale.total_amount), 0) || 0;

    // Total Cost
    const totalCost = restocks?.reduce((acc, restock) => acc + Number(restock.total_cost), 0) || 0;

    // Profit
    const totalProfit = totalRevenue - totalCost;

    // Product-wise calculations
    const productStats: Record<string, { id: string, name: string, quantity: number, revenue: number, cost: number, profit: number }> = {};
    
    products?.forEach(p => {
      productStats[p.id] = { id: p.id, name: p.name, quantity: 0, revenue: 0, cost: 0, profit: 0 };
    });

    sales?.forEach(sale => {
      const items = typeof sale.items === 'string' ? JSON.parse(sale.items) : (sale.items || []);
      items.forEach((item: any) => {
        if (productStats[item.productId]) {
          productStats[item.productId].quantity += Number(item.quantity);
          const revenue = Number(item.quantity) * Number(item.sellingPrice);
          productStats[item.productId].revenue += revenue;
          productStats[item.productId].profit += revenue;
        }
      });
    });

    restocks?.forEach(restock => {
      if (productStats[restock.product_id]) {
        const cost = Number(restock.quantity_added) * Number(restock.cost_price);
        productStats[restock.product_id].cost += cost;
        productStats[restock.product_id].profit -= cost; // Because profit = revenue - cost
      }
    });

    // Top and Low Products
    const sortedProducts = Object.values(productStats).sort((a, b) => b.profit - a.profit);
    const topProducts = sortedProducts.slice(0, 5);
    const lowProducts = sortedProducts.slice(-5).reverse();

    // Business Health Score
    let businessStatus = "Needs Improvement ⚠️";
    if (totalProfit > 10000) {
      businessStatus = "Excellent 🚀";
    } else if (totalProfit > 0) {
      businessStatus = "Good Business 📈";
    }

    // Prepare Result
    const analyticsResult = {
      total_revenue: totalRevenue,
      total_cost: totalCost,
      total_profit: totalProfit,
      top_products: topProducts,
      low_products: lowProducts,
      business_status: businessStatus,
    };

    // Store in analytics table
    const { data: insertedAnalytics, error: insertError } = await supabaseClient
      .from('analytics')
      .insert([analyticsResult])
      .select()
      .single();

    if (insertError) throw insertError;

    return new Response(JSON.stringify({
      success: true,
      message: "Analytics generated deterministically.",
      data: insertedAnalytics
    }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      status: 200,
    });

  } catch (error: any) {
    return new Response(JSON.stringify({ error: error.message }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      status: 400,
    });
  }
});
