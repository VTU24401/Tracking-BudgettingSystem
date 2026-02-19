import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { savingsAmount } = await req.json();
    const EXPENSES_TRACKER_API_KEY = Deno.env.get("EXPENSES_TRACKER_API_KEY");
    
    if (!EXPENSES_TRACKER_API_KEY) {
      throw new Error("EXPENSES_TRACKER_API_KEY is not configured");
    }

    console.log("Generating investment suggestions for savings:", savingsAmount);

    const response = await fetch("https://ai.gateway.expenses-tracker.dev/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${EXPENSES_TRACKER_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "google/gemini-2.5-flash",
        messages: [
          {
            role: "system",
            content: `You are a financial advisor AI. Given a savings amount in Indian Rupees (INR), suggest how to distribute it across 5 investment categories: Mutual Funds, Fixed Deposit, Gold, Emergency Fund, and Others. 
            
            Rules:
            - Always allocate exactly 100% of the savings
            - Prioritize Emergency Fund (at least 20% for safety)
            - Mutual Funds should get a good portion for growth (20-40%)
            - Fixed Deposit for stability (15-25%)
            - Gold for diversification (10-20%)
            - Others for flexibility (5-15%)
            
            Return ONLY a valid JSON object with this exact format (no markdown, no explanation):
            {"mutual-funds": number, "fixed-deposit": number, "gold": number, "emergency-fund": number, "others": number}
            
            The numbers should be the actual amounts in INR, not percentages.`
          },
          {
            role: "user",
            content: `My total savings amount is ₹${savingsAmount}. Suggest how I should distribute this across the investment categories.`
          }
        ],
      }),
    });

    if (!response.ok) {
      if (response.status === 429) {
        return new Response(JSON.stringify({ error: "Rate limit exceeded. Please try again later." }), {
          status: 429,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }
      if (response.status === 402) {
        return new Response(JSON.stringify({ error: "Payment required. Please add credits." }), {
          status: 402,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }
      const errorText = await response.text();
      console.error("AI gateway error:", response.status, errorText);
      throw new Error("AI gateway error");
    }

    const data = await response.json();
    const content = data.choices?.[0]?.message?.content;
    
    console.log("AI response:", content);

    // Parse the JSON from the response
    let suggestions;
    try {
      // Try to extract JSON from the response
      const jsonMatch = content.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        suggestions = JSON.parse(jsonMatch[0]);
      } else {
        throw new Error("No JSON found in response");
      }
    } catch (parseError) {
      console.error("Failed to parse AI response:", parseError);
      // Fallback to default distribution
      suggestions = {
        "mutual-funds": Math.round(savingsAmount * 0.30),
        "fixed-deposit": Math.round(savingsAmount * 0.20),
        "gold": Math.round(savingsAmount * 0.15),
        "emergency-fund": Math.round(savingsAmount * 0.25),
        "others": Math.round(savingsAmount * 0.10),
      };
    }

    return new Response(JSON.stringify({ suggestions }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (error) {
    console.error("Error in suggest-investments:", error);
    return new Response(JSON.stringify({ error: error instanceof Error ? error.message : "Unknown error" }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
