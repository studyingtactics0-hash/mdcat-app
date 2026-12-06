"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";

export default function Home() {
  const supabase = createClient();
  const [studentName, setStudentName] = useState("Student");
  const [averageScore, setAverageScore] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;

    async function loadHomeSummary() {
      const { data: { user }, error: userError } = await supabase.auth.getUser();

      if (userError || !user) {
        window.location.replace("/login");
        return;
      }

      if (!active) return;
      setStudentName(user.user_metadata?.full_name || "Student");

      const { data, error } = await supabase
        .from("test_results")
        .select("score_percentage")
        .eq("user_id", user.id);

      if (!active) return;

      if (!error && data && data.length > 0) {
        const average =
          data.reduce((sum, row) => sum + Number(row.score_percentage || 0), 0) /
          data.length;
        setAverageScore(Math.round(average));
      } else {
        setAverageScore(null);
      }

      setLoading(false);
    }

    loadHomeSummary();

    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        if (!session?.user) {
          window.location.replace("/login");
        } else if (active) {
          setStudentName(session.user.user_metadata?.full_name || "Student");
        }
      }
    );

    return () => {
      active = false;
      subscription.unsubscribe();
    };
  }, []);

  const subjects = [
    { name: "Biology", icon: "🧬", href: "/tests/Biology", description: "Practice chapters and subject tests" },
    { name: "Chemistry", icon: "⚗️", href: "/tests/Chemistry", description: "Strengthen concepts with MCQs" },
    { name: "Physics", icon: "⚡", href: "/tests/Physics", description: "Build accuracy and speed" },
    { name: "English", icon: "📖", href: "/tests/English", description: "Improve language skills" },
    { name: "Logical Reasoning", icon: "🧠", href: "/tests/Logical-Reasoning", description: "Sharpen your reasoning" },
  ];

  return (
    <main className="min-h-screen bg-[#0b1e39] pt-24">
      <section className="container mx-auto px-4 py-10 md:py-14">
        <div className="grid md:grid-cols-2 gap-10 items-center">
          <div>
            <p className="text-[#ff9800] font-bold tracking-wide uppercase text-sm mb-3">
              WHERE WE GROW TOGETHER
            </p>
            <h1 className="text-3xl md:text-5xl font-black text-white leading-tight">
              Welcome back, <span className="text-[#ff9800]">{studentName}</span>
            </h1>
            <p className="text-[#cdd6e6] text-base md:text-lg mt-5 max-w-xl">
              Make every study session count. Practice MDCAT questions, attempt mock tests and use your performance insights to prepare smarter.
            </p>
            <div className="flex flex-wrap gap-3 mt-8">
              <a href="/tests" className="bg-[#ff9800] hover:bg-[#e38000] text-[#0b1e39] font-bold px-7 py-3 rounded-full transition">
                Start Practicing →
              </a>
              <a href="/lectures" className="border border-[#ff9800] text-[#ff9800] hover:bg-[#13294b] font-semibold px-7 py-3 rounded-full transition">
                Explore Lectures
              </a>
            </div>
            <div className="mt-7 flex flex-wrap items-center gap-3 text-sm">
              <span className="text-lg md:text-xl font-bold text-white">Your average test score:</span>
              <span className="bg-white/10 border border-white/10 text-white rounded-full px-4 py-2 text-base font-semibold">
                {loading ? "Loading..." : averageScore === null ? "Start your first test" : `${averageScore}%`}
              </span>
              <a href="/analytics" className="text-base font-semibold hover:underline">
                View full analytics
              </a>
            </div>
          </div>

          <div className="flex justify-center">
            <img
              src="/images/hero-student.jpg"
              alt="Student preparing for MDCAT with Studying Tactics"
              className="w-full max-w-[560px] h-auto object-contain"
            />
          </div>
        </div>
      </section>

      <section className="container mx-auto px-4 py-8 md:py-12">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3 mb-6">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-white">Choose a subject</h2>
            <p className="text-[#cdd6e6] mt-2">Jump straight into the subject you want to practice.</p>
          </div>
          <a href="/tests" className="text-[#ff9800] font-semibold hover:underline">All tests →</a>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {subjects.map((subject) => (
            <a
              key={subject.name}
              href={subject.href}
              className="group bg-white rounded-2xl p-5 flex items-center gap-4 shadow-lg hover:-translate-y-1 hover:shadow-xl transition"
            >
              <span className="w-14 h-14 shrink-0 rounded-xl bg-[#f1f4f8] flex items-center justify-center text-3xl">
                {subject.icon}
              </span>
              <span className="min-w-0">
                <span className="block text-[#0b1e39] font-extrabold text-lg">{subject.name}</span>
                <span className="block text-zinc-600 text-sm mt-1">{subject.description}</span>
              </span>
              <span className="ml-auto text-[#ff9800] text-xl group-hover:translate-x-1 transition">→</span>
            </a>
          ))}
        </div>
      </section>

      <section className="container mx-auto px-4 py-8 md:py-12">
        <div className="bg-white rounded-2xl shadow-xl p-6 md:p-8 border-l-4 border-[#ff9800] flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div>
            <p className="text-[#ff9800] font-bold text-sm uppercase tracking-wide">Test your preparation</p>
            <h2 className="text-2xl md:text-3xl font-black text-[#0b1e39] mt-2">Full MDCAT & NUMS Mock Tests</h2>
            <p className="text-zinc-600 mt-2 max-w-2xl">
              Challenge yourself with complete exam-style tests and get familiar with the real testing experience.
            </p>
          </div>
          <a href="/tests/mock-tests" className="shrink-0 text-center bg-[#ff9800] hover:bg-[#e38000] text-[#0b1e39] font-bold px-7 py-3 rounded-full transition">
            Explore Mock Tests →
          </a>
        </div>
      </section>

      <section className="container mx-auto px-4 pt-2 pb-14">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <a href="/analytics" className="bg-[#142b4b] border border-[#294363] rounded-2xl p-6 hover:border-[#ff9800] transition">
            <div className="text-3xl mb-3">📊</div>
            <h3 className="text-white font-bold text-xl">Performance Analytics</h3>
            <p className="text-[#cdd6e6] text-sm mt-2">Track your progress, accuracy and subject-wise performance.</p>
            <span className="inline-block text-[#ff9800] font-semibold mt-4">View Analytics →</span>
          </a>
          <a href="/analytics" className="bg-[#142b4b] border border-[#294363] rounded-2xl p-6 hover:border-[#ff9800] transition">
            <div className="text-3xl mb-3">🎯</div>
            <h3 className="text-white font-bold text-xl">Score Predictor</h3>
            <p className="text-[#cdd6e6] text-sm mt-2">Estimate your MDCAT score based on your practice performance.</p>
            <span className="inline-block text-[#ff9800] font-semibold mt-4">Explore Predictor →</span>
          </a>
          <a href="/mdcat-updates" className="bg-[#142b4b] border border-[#294363] rounded-2xl p-6 hover:border-[#ff9800] transition">
            <div className="text-3xl mb-3">📢</div>
            <h3 className="text-white font-bold text-xl">MDCAT Updates</h3>
            <p className="text-[#cdd6e6] text-sm mt-2">Stay informed about important MDCAT and admission updates.</p>
            <span className="inline-block text-[#ff9800] font-semibold mt-4">View Updates →</span>
          </a>
        </div>
      </section>

      <footer className="bg-[#142542] py-7 border-t border-[#172d4f]">
        <div className="container mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-center sm:text-left">
            <div className="text-xl font-black text-white">STUDYING <span className="text-[#ff9800]">TACTICS</span></div>
            <p className="text-[#cdd6e6] text-sm mt-1">MDCAT Preparation Platform</p>
          </div>
          <div className="flex flex-wrap justify-center gap-5 text-[#cdd6e6] text-sm">
            <a href="/tests" className="hover:text-[#ff9800]">Tests</a>
            <a href="/lectures" className="hover:text-[#ff9800]">Lectures</a>
            <a href="/analytics" className="hover:text-[#ff9800]">Analytics</a>
            <a href="/mdcat-updates" className="hover:text-[#ff9800]">MDCAT Updates</a>
          </div>
        </div>
      </footer>
    </main>
  );
}