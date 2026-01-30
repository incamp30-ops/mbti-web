"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";
import { Loader2, Plus, LogOut } from "lucide-react";
import Link from "next/link";

export default function DashboardPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState<any>(null);
  const [results, setResults] = useState<any[]>([]);

  useEffect(() => {
    const checkUser = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) {
        router.push("/auth");
        return;
      }
      setUser(user);

      // Fetch results
      const { data, error } = await supabase
        .from("mbti_results")
        .select("*")
        .eq("user_id", user.id)
        .order("created_at", { ascending: false });
        
      if (data) setResults(data);
      setLoading(false);
    };

    checkUser();
  }, [router]);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.push("/");
  };

  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center bg-gray-900 text-white">
        <Loader2 className="animate-spin w-8 h-8 text-purple-500" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-900 text-white p-6">
      <header className="flex justify-between items-center mb-8 pb-4 border-b border-gray-800">
        <h1 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-amber-400">
          대시보드
        </h1>
        <div className="flex items-center gap-4">
          <span className="text-gray-400 text-sm hidden md:block">{user?.email}</span>
          <button 
            onClick={handleLogout}
            className="p-2 rounded-full hover:bg-gray-800 text-gray-400 hover:text-white transition-colors"
            aria-label="로그아웃"
          >
            <LogOut className="w-5 h-5" />
          </button>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* New Test Card */}
        <Link 
          href="/payment"
          className="group flex flex-col items-center justify-center p-8 rounded-2xl border-2 border-dashed border-gray-700 hover:border-purple-500 bg-gray-800/20 hover:bg-gray-800/50 transition-all cursor-pointer min-h-[200px]"
        >
          <div className="w-12 h-12 rounded-full bg-purple-500/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
            <Plus className="w-6 h-6 text-purple-400" />
          </div>
          <span className="font-medium text-gray-300 group-hover:text-white">새로운 테스트 시작</span>
        </Link>

        {/* Results List */}
        {results.map((result) => (
          <Link 
            key={result.id}
            href={`/result/${result.id}`}
            className="block p-6 rounded-2xl glass-card bg-gray-800 hover:bg-gray-700/80 transition-all border border-gray-700 hover:border-purple-500/50 relative overflow-hidden group"
          >
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
              <span className="text-6xl font-black text-white">{result.mbti_type}</span>
            </div>
            <div className="relative z-10">
              <h3 className="text-2xl font-bold text-white mb-2">{result.mbti_type}</h3>
              <p className="text-sm text-gray-400 mb-4">
                {new Date(result.created_at).toLocaleDateString()} 분석 결과
              </p>
              <div className="inline-block px-3 py-1 rounded-full bg-purple-500/20 text-purple-300 text-xs font-medium">
                결과 보기
              </div>
            </div>
          </Link>
        ))}
      </div>

      {results.length === 0 && (
        <div className="text-center mt-12 text-gray-500">
          <p>아직 결과가 없습니다. 테스트를 시작해보세요!</p>
        </div>
      )}
    </div>
  );
}
