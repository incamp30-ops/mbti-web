"use client";

import { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { questions } from "@/lib/questions";
import { supabase } from "@/lib/supabase";
import { ChevronRight, Check } from "lucide-react";

export default function TestPage() {
  const { paymentId } = useParams();
  const router = useRouter();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  
  const [loading, setLoading] = useState(false);

  const handleAnswer = (value: number) => {
    setAnswers(prev => ({ ...prev, [questions[currentIndex].id]: value }));
    if (currentIndex < questions.length - 1) {
      setTimeout(() => setCurrentIndex(prev => prev + 1), 200);
    } else {
      // Finished
    }
  };

  const calculateResult = () => {
    const scores = { EI: 0, SN: 0, TF: 0, JP: 0 };
    
    questions.forEach(q => {
      const answer = answers[q.id] || 0;
      scores[q.dimension] += answer * q.direction;
    });

    const type = [
      scores.EI >= 0 ? "E" : "I",
      scores.SN >= 0 ? "S" : "N",
      scores.TF >= 0 ? "T" : "F",
      scores.JP >= 0 ? "J" : "P"
    ].join("");

    return { type, scores };
  };

  const handleSubmit = async () => {
    setLoading(true);
    const result = calculateResult();
    
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) throw new Error("결과를 저장하려면 로그인이 필요합니다.");

      // Fetch payment record
      const { data: paymentRecord, error: paymentError } = await supabase
        .from("payments")
        .select("id")
        .eq("payment_id", paymentId)
        .single();
        
      if (paymentError || !paymentRecord) throw new Error("결제 정보를 찾을 수 없습니다.");

      const { data: insertData, error: insertError } = await supabase
        .from("mbti_results")
        .insert({
          user_id: user.id,
          payment_id: paymentRecord.id,
          mbti_type: result.type,
          scores: result.scores,
          answers: answers
        })
        .select()
        .single();

      if (insertError) throw insertError;
      
      router.push(`/result/${insertData.id}`);
    } catch (err: any) {
      alert("결과 저장 중 오류가 발생했습니다: " + err.message);
    } finally {
      setLoading(false);
    }
  };

  const progress = ((currentIndex + 1) / questions.length) * 100;
  const currentQ = questions[currentIndex];

  return (
    <div className="min-h-screen bg-gray-900 text-white flex flex-col justify-center items-center p-6 relative overflow-hidden">
      {/* Background blobs */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
        <div className="absolute top-10 right-10 w-72 h-72 bg-purple-600/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-10 left-10 w-72 h-72 bg-amber-600/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>

      <div className="w-full max-w-2xl z-10 glass-card p-8 md:p-12 relative flex flex-col min-h-[500px]">
        {/* Progress Bar */}
        <div className="w-full h-2 bg-gray-700 rounded-full mb-8 overflow-hidden">
          <motion.div 
            className="h-full bg-gradient-to-r from-purple-500 to-amber-500"
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.5 }}
          />
        </div>

        <div className="text-sm text-gray-400 mb-2 uppercase tracking-wider font-semibold">
          질문 {currentIndex + 1} / {questions.length}
        </div>

        <AnimatePresence mode="wait">
          <motion.h2 
            key={currentIndex}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="text-2xl md:text-3xl font-bold mb-12 flex-grow break-keep"
          >
            {currentQ.text}
          </motion.h2>
        </AnimatePresence>

        <div className="space-y-4">
          <div className="flex justify-between text-xs text-gray-400 px-2 mb-2">
            <span>매우 비동의</span>
            <span>매우 동의</span>
          </div>
          <div className="flex gap-2">
            {[-2, -1, 0, 1, 2].map((value) => (
              <button
                key={value}
                onClick={() => handleAnswer(value)}
                className={`flex-1 h-12 rounded-lg transition-all transform hover:scale-105 flex items-center justify-center ${
                  answers[currentQ.id] === value 
                    ? "bg-purple-600 ring-2 ring-purple-300 shadow-lg shadow-purple-500/50" 
                    : "bg-gray-800 hover:bg-gray-700 border border-gray-700"
                }`}
              >
                <div className={`rounded-full transition-all duration-300 ${
                  value === 0 ? "w-4 h-4 bg-gray-500" :
                  Math.abs(value) === 1 ? "w-6 h-6 " + (value > 0 ? "bg-purple-400" : "bg-amber-400") :
                  "w-8 h-8 " + (value > 0 ? "bg-purple-600" : "bg-amber-600")
                }`} />
              </button>
            ))}
          </div>
        </div>

        {currentIndex === questions.length - 1 && Object.keys(answers).length === questions.length && (
          <motion.button
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            onClick={handleSubmit}
            disabled={loading}
            className="mt-8 w-full py-4 bg-gradient-to-r from-purple-600 to-amber-600 rounded-xl font-bold text-lg shadow-lg hover:shadow-purple-500/20 disabled:opacity-50"
          >
            {loading ? "분석 중..." : "결과 보기"}
          </motion.button>
        )}
      </div>
    </div>
  );
}
