import { supabase } from "@/integrations/supabase/client";

export interface AnalyticsResult {
  total_revenue: number;
  total_cost: number;
  total_profit: number;
  top_products: Array<{ id: string; name: string; quantity: number; revenue: number; cost: number; profit: number }>;
  low_products: Array<{ id: string; name: string; quantity: number; revenue: number; cost: number; profit: number }>;
  business_status: string;
}

/**
 * Invokes the Supabase Edge Function to evaluate the business deterministically.
 * Requires the `evaluate-business` Edge Function to be deployed.
 */
export async function runCloudEvaluator(): Promise<AnalyticsResult> {
  const { data, error } = await supabase.functions.invoke('evaluate-business');
  
  if (error) {
    console.error("Failed to execute cloud evaluator:", error);
    throw new Error(error.message || "Failed to execute cloud evaluator");
  }

  if (!data?.success) {
    throw new Error("Edge function returned an error: " + data?.error);
  }

  return data.data as AnalyticsResult;
}
