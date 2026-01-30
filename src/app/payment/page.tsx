"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";
import * as PortOne from "@portone/browser-sdk/v2";
import { Loader2, CreditCard, Lock } from "lucide-react";

export default function PaymentPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    const checkUser = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) {
        router.push("/auth");
        return;
      }
      setUser(user);
    };
    checkUser();
  }, [router]);

  const handlePayment = async () => {
    if (!user) return;
    setLoading(true);

    const paymentId = `payment-${crypto.randomUUID()}`;

    try {
      const response = await PortOne.requestPayment({
        storeId: process.env.NEXT_PUBLIC_PORTONE_STORE_ID!,
        channelKey: process.env.NEXT_PUBLIC_PORTONE_CHANNEL_KEY!,
        paymentId: paymentId,
        orderName: "MBTI 프리미엄 분석",
        totalAmount: 1000,
        currency: "CURRENCY_KRW",
        payMethod: "CARD",
        customer: {
          email: user.email,
        }
      });

      if (response && response.code != null) {
        // According to PortOne V2, if code is present it usually means error.
        throw new Error(response.message || `Payment failed with code: ${response.code}`);
      }

      // Call internal verify
      const verifyRes = await fetch("/api/payment/complete", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${(await supabase.auth.getSession()).data.session?.access_token || ""}`
        },
        body: JSON.stringify({
          paymentId: paymentId,
          userId: user.id
        })
      });

      const verifyData = await verifyRes.json();

      if (!verifyRes.ok) {
        throw new Error(verifyData.error || "결제 검증에 실패했습니다.");
      }

      if (verifyData.success) {
        router.push(`/test/${paymentId}`);
      }

    } catch (error: any) {
      console.error("Payment error:", error);
      alert(`결제 실패: ${error.message}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white flex items-center justify-center p-6 relative">
      <div className="absolute inset-0 bg-[url('/grid.svg')] bg-center [mask-image:linear-gradient(180deg,white,rgba(255,255,255,0))]"></div>
      
      <div className="w-full max-w-md bg-gray-800 border border-gray-700 rounded-2xl p-8 shadow-2xl relative z-10">
        <div className="flex justify-center mb-6">
          <div className="w-16 h-16 bg-purple-500/10 rounded-full flex items-center justify-center">
            <CreditCard className="w-8 h-8 text-purple-500" />
          </div>
        </div>

        <h2 className="text-3xl font-bold text-center mb-2">전체 리포트 잠금 해제</h2>
        <p className="text-center text-gray-400 mb-8">
          당신의 성격 유형, 커리어, 관계 조언이 담긴 상세 리포트를 확인하세요.
        </p>

        <div className="bg-gray-900/50 rounded-xl p-4 mb-8 border border-gray-700">
          <div className="flex justify-between items-center mb-2">
            <span className="text-gray-300">MBTI 프리미엄 분석</span>
            <span className="font-bold text-white">1,000원</span>
          </div>
          <div className="h-px bg-gray-700 my-2" />
          <div className="flex justify-between items-center text-sm">
            <span className="text-gray-500">총 결제금액</span>
            <span className="font-bold text-lg text-amber-400">1,000원</span>
          </div>
        </div>

        <button
          onClick={handlePayment}
          disabled={loading}
          className="w-full py-4 bg-gradient-to-r from-purple-600 to-amber-600 hover:from-purple-700 hover:to-amber-700 rounded-xl font-bold text-lg shadow-lg hover:shadow-purple-500/20 transition-all flex justify-center items-center gap-2"
        >
          {loading ? (
            <Loader2 className="animate-spin" />
          ) : (
            <>
              <Lock className="w-4 h-4" /> 결제하고 테스트 시작
            </>
          )}
        </button>

        <p className="text-center text-xs text-gray-500 mt-6">
          PortOne을 통한 안전한 결제. 계속 진행 시 이용약관에 동의하는 것으로 간주합니다.
        </p>
      </div>
    </div>
  );
}
