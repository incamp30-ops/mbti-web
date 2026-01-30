import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

export async function POST(req: NextRequest) {
  try {
    const { paymentId, userId } = await req.json();
    const secret = process.env.PORTONE_API_SECRET;
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
    const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

    if (!paymentId || !userId) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    // 1. Verify with PortOne
    const portoneRes = await fetch(`https://api.portone.io/payments/${paymentId}`, {
      headers: { "Authorization": `PortOne ${secret}` },
    });

    if (!portoneRes.ok) {
       const errorText = await portoneRes.text();
       console.error("PortOne verify failed:", errorText);
       return NextResponse.json({ error: `Verification failed: ${errorText}` }, { status: 400 });
    }

    const paymentData = await portoneRes.json();
    
    // Check Status (assuming "PAID" based on common PortOne V2 response, adjust if needed)
    if (paymentData.status !== "PAID") {
      return NextResponse.json({ error: "Payment not completed" }, { status: 400 });
    }

    // 2. Insert into Supabase
    // Pass Authorization header to respect RLS
    const authHeader = req.headers.get('Authorization');
    const supabase = createClient(supabaseUrl, supabaseKey, {
      global: { headers: { Authorization: authHeader || '' } }
    });

    const { error } = await supabase.from("payments").insert({
      payment_id: paymentId,
      user_id: userId,
      amount: paymentData.amount?.total || 1000, 
      status: "PAID"
    });

    if (error) {
       console.error("Supabase insert error:", error);
       return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({ success: true });
  } catch (err: any) {
    console.error("Payment API Error:", err);
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
