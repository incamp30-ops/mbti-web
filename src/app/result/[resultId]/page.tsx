"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";
import { mbtiData } from "@/lib/mbti";
import { motion } from "framer-motion";
import { Briefcase, Heart, Shield, Zap, ArrowLeft, Share2 } from "lucide-react";
import Link from "next/link";

export default function ResultPage() {
  const { resultId } = useParams();
  const [result, setResult] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchResult = async () => {
      const { data, error } = await supabase
        .from("mbti_results")
        .select("*")
        .eq("id", resultId)
        .single();
      
      if (data) setResult(data);
      setLoading(false);
    };
    fetchResult();
  }, [resultId]);

  if (loading) return <div className="min-h-screen flex items-center justify-center bg-gray-900 text-purple-500">결과 불러오는 중...</div>;
  if (!result) return <div className="min-h-screen flex items-center justify-center bg-gray-900 text-white">결과를 찾을 수 없습니다</div>;

  const typeData = mbtiData[result.mbti_type] || mbtiData["INTJ"];
  const { scores } = result;

  return (
    <div className="min-h-screen bg-gray-900 text-white overflow-hidden font-sans">
      {/* Header / Hero */}
      <header className="relative p-6 pt-12 text-center pb-20 overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-purple-900/40 to-gray-900 z-0" />
        <div className="relative z-10 max-w-4xl mx-auto">
          <Link href="/dashboard" className="absolute top-6 left-6 text-gray-400 hover:text-white flex items-center gap-2 transition-colors">
            <ArrowLeft className="w-5 h-5" /> 돌아가기
          </Link>
          
          <motion.div 
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="mb-4"
          >
            <span className="inline-block py-1 px-3 rounded-full bg-amber-500/20 text-amber-300 text-sm font-bold tracking-wider mb-4 border border-amber-500/30">
              당신의 성격 유형
            </span>
            <h1 className="text-6xl md:text-8xl font-black text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-500 to-amber-500 drop-shadow-2xl">
              {result.mbti_type}
            </h1>
          </motion.div>
          
          <motion.h2 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-2xl md:text-3xl font-light text-gray-200 mb-6"
          >
            {typeData.title}
          </motion.h2>

          <p className="text-lg text-gray-300 max-w-2xl mx-auto leading-relaxed opacity-90 break-keep">
            {typeData.description}
          </p>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 pb-20 relative z-10 space-y-16 mt-[-40px]">
        {/* Dimensions Chart */}
        <section className="bg-gray-800/50 backdrop-blur-xl border border-gray-700/50 rounded-3xl p-8 shadow-2xl">
           <h3 className="text-xl font-bold mb-8 text-center text-gray-300">성향 상세 분석</h3>
           <div className="space-y-6">
             {[
               { label: "마음", left: "외향형 (E)", right: "내향형 (I)", key: "EI", val: scores.EI },
               { label: "에너지", left: "감각형 (S)", right: "직관형 (N)", key: "SN", val: scores.SN, flip: true }, 
               { label: "본성", left: "사고형 (T)", right: "감정형 (F)", key: "TF", val: scores.TF },
               { label: "전술", left: "판단형 (J)", right: "인식형 (P)", key: "JP", val: scores.JP },
             ].map((dim, idx) => {
               // Normalization logic: range -10 to 10 approx.
               const pct = Math.min(100, Math.max(0, ((dim.val + 10) / 20) * 100));
               
               return (
                 <div key={dim.key} className="flex flex-col md:flex-row items-center gap-4">
                   <div className={`w-24 text-right text-sm font-bold ${pct > 50 ? 'text-gray-500' : 'text-purple-400'}`}>{dim.left}</div>
                   <div className="flex-1 h-3 bg-gray-700 rounded-full overflow-hidden relative w-full">
                     <div className="absolute left-1/2 top-0 bottom-0 w-[2px] bg-gray-600 z-10" /> 
                     <motion.div 
                       initial={{ width: "50%" }}
                       animate={{ width: `${pct}%`, backgroundColor: pct > 50 ? "#D97706" : "#7C3AED" }} 
                       transition={{ duration: 1, delay: 0.5 + idx * 0.1 }}
                       className="h-full rounded-full absolute left-0 top-0 transition-colors"
                       style={{ width: `${pct}%` }} 
                     /> 
                   </div>
                   <div className={`w-24 text-left text-sm font-bold ${pct <= 50 ? 'text-gray-500' : 'text-amber-400'}`}>{dim.right}</div>
                 </div>
               )
             })}
           </div>
        </section>

        {/* Traits Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <motion.div 
            whileHover={{ y: -5 }}
            className="p-8 rounded-3xl bg-gradient-to-br from-purple-900/20 to-gray-800 border border-purple-500/20 relative overflow-hidden group"
          >
            <div className="absolute -right-10 -top-10 w-40 h-40 bg-purple-500/10 rounded-full blur-2xl group-hover:bg-purple-500/20 transition-all" />
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 rounded-xl bg-purple-500/20 text-purple-400"><Zap className="w-6 h-6" /></div>
              <h3 className="text-2xl font-bold">강점</h3>
            </div>
            <ul className="space-y-3">
              {typeData.strengths.map((s: string) => (
                <li key={s} className="flex items-start gap-2">
                  <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-purple-400 flex-shrink-0" />
                  <span className="text-gray-300">{s}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div 
            whileHover={{ y: -5 }}
            className="p-8 rounded-3xl bg-gradient-to-br from-amber-900/20 to-gray-800 border border-amber-500/20 relative overflow-hidden group"
          >
            <div className="absolute -right-10 -top-10 w-40 h-40 bg-amber-500/10 rounded-full blur-2xl group-hover:bg-amber-500/20 transition-all" />
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 rounded-xl bg-amber-500/20 text-amber-400"><Shield className="w-6 h-6" /></div>
              <h3 className="text-2xl font-bold">약점</h3>
            </div>
            <ul className="space-y-3">
              {typeData.weaknesses.map((w: string) => (
                <li key={w} className="flex items-start gap-2">
                  <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-amber-400 flex-shrink-0" />
                  <span className="text-gray-300">{w}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>

        {/* Career & Relations */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-8 rounded-3xl bg-gray-800/50 border border-gray-700">
             <div className="flex items-center gap-3 mb-6">
              <div className="p-3 rounded-xl bg-blue-500/20 text-blue-400"><Briefcase className="w-6 h-6" /></div>
              <h3 className="text-2xl font-bold">추천 커리어</h3>
            </div>
            <div className="flex flex-wrap gap-3">
              {typeData.best_jobs.map((job: string) => (
                <span key={job} className="px-4 py-2 rounded-lg bg-blue-500/10 text-blue-300 border border-blue-500/20">{job}</span>
              ))}
            </div>
          </div>

          <div className="p-8 rounded-3xl bg-gray-800/50 border border-gray-700">
             <div className="flex items-center gap-3 mb-6">
              <div className="p-3 rounded-xl bg-pink-500/20 text-pink-400"><Heart className="w-6 h-6" /></div>
              <h3 className="text-2xl font-bold">궁합</h3>
            </div>
            <div className="space-y-4">
              <div>
                <h4 className="text-sm text-gray-400 mb-2">최고의 궁합</h4>
                <div className="flex flex-wrap gap-3">
                  {typeData.good_match.map((m: string) => (
                    <span key={m} className="px-3 py-1 rounded-full bg-pink-500/20 text-pink-300 border border-pink-500/30 text-sm font-bold">{m}</span> 
                  ))}
                </div>
              </div>
               <div>
                <h4 className="text-sm text-gray-400 mb-2">주의 필요한 관계</h4>
                 <div className="flex flex-wrap gap-3">
                  {typeData.bad_match.map((m: string) => (
                    <span key={m} className="px-3 py-1 rounded-full bg-red-500/10 text-red-400 border border-red-500/20 text-sm">{m}</span> 
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

      </main>
    </div>
  );
}
