import Link from "next/link";
import { ArrowRight, Sparkles, Star, Heart } from "lucide-react";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-6 bg-gradient-to-b from-gray-900 to-black text-white relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-600 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
        <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-yellow-600 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
        <div className="absolute bottom-1/4 left-1/3 w-96 h-96 bg-indigo-600 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000"></div>
      </div>

      <div className="z-10 text-center max-w-4xl mx-auto space-y-8">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card text-sm font-medium text-amber-400 border-amber-500/30">
          <Sparkles className="w-4 h-4" />
          <span>프리미엄 성격 유형 분석</span>
        </div>

        <h1 className="text-5xl md:text-7xl font-bold tracking-tight">
          당신의 <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-amber-400">진짜 모습</span>을 발견하세요
        </h1>

        <p className="text-lg md:text-xl text-gray-300 max-w-2xl mx-auto leading-relaxed">
          고급 MBTI 분석을 통해 당신의 숨겨진 성향을 찾아보세요.<br className="hidden md:block"/>
          강점과 약점, 그리고 당신에게 꼭 맞는 커리어 로드맵을 제시해 드립니다.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mt-8">
          <Link 
            href="/auth" 
            className="group relative px-8 py-4 bg-gradient-to-r from-purple-600 to-indigo-600 rounded-full font-bold text-lg shadow-lg shadow-purple-500/30 hover:shadow-purple-500/50 transition-all hover:scale-105 active:scale-95 flex items-center gap-2"
          >
            지금 분석 시작하기
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Link>
          
          <Link
            href="/about" // Note: About page not implemented in request but keeping link consistent
            className="px-8 py-4 rounded-full border border-gray-700 bg-gray-800/50 hover:bg-gray-800 transition-colors font-medium text-gray-300"
          >
            더 알아보기
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16 text-left">
          {[
            { title: "심층 분석", desc: "단순한 4글자를 넘어선 상세한 성향 분석을 제공합니다.", icon: Star },
            { title: "커리어 매칭", desc: "당신의 인지 기능과 완벽하게 일치하는 직업을 찾아보세요.", icon: Sparkles },
            { title: "인간관계 궁합", desc: "타인과의 상호작용 방식을 이해하고 관계를 개선하세요.", icon: Heart }, 
          ].map((item, idx) => (
            <div key={idx} className="p-6 rounded-2xl bg-gray-900/40 border border-gray-800 hover:border-purple-500/30 transition-colors backdrop-blur-sm">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-purple-500/20 to-amber-500/20 flex items-center justify-center mb-4">
                <item.icon className="w-5 h-5 text-purple-400" />
              </div>
              <h3 className="text-xl font-semibold mb-2 text-white">{item.title}</h3>
              <p className="text-gray-400 text-sm break-keep">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
