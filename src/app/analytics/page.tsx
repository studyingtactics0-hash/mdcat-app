
"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

type SubjectStats = {
  tests: number;
  questions: number;
  correct: number;
  incorrect: number;
  accuracy: number;
  averageScore: number;
};

type WeeklyActivityDay = {
  date: string;
  label: string;
  dayNumber: number;
  Biology: number;
  Chemistry: number;
  Physics: number;
  English: number;
  "Logical Reasoning": number;
};

type LeaderboardStats = {
  student_name: string | null;
  average_score: number;
  student_rank: number;
  tests_attempted: number;
};

const REQUIRED_TESTS = 5;

const weeklySubjects = [
  { name: "Biology", color: "#22c55e" },
  { name: "Chemistry", color: "#ff9800" },
  { name: "Physics", color: "#3b82f6" },
  { name: "English", color: "#a78bfa" },
  { name: "Logical Reasoning", color: "#ec4899" },
] as const;

const defaultSubjectStats: Record<string, SubjectStats> = {
  Biology: {
    tests: 0,
    questions: 0,
    correct: 0,
    incorrect: 0,
    accuracy: 0,
    averageScore: 0,
  },
  Chemistry: {
    tests: 0,
    questions: 0,
    correct: 0,
    incorrect: 0,
    accuracy: 0,
    averageScore: 0,
  },
  Physics: {
    tests: 0,
    questions: 0,
    correct: 0,
    incorrect: 0,
    accuracy: 0,
    averageScore: 0,
  },
  English: {
    tests: 0,
    questions: 0,
    correct: 0,
    incorrect: 0,
    accuracy: 0,
    averageScore: 0,
  },
  "Logical Reasoning": {
    tests: 0,
    questions: 0,
    correct: 0,
    incorrect: 0,
    accuracy: 0,
    averageScore: 0,
  },
};

const subjectIcons: Record<string, string> = {
  Biology: "🧬",
  Chemistry: "🧪",
  Physics: "⚡",
  English: "📖",
  "Logical Reasoning": "🧠",
};

export default function AnalyticsPage() {
    const router = useRouter();
    const [supabase] = useState(() => createClient());

  const [user, setUser] = useState<any>(null);

  const [topScorers, setTopScorers] = useState<
    {
      student_name: string;
      score_percentage: number;
      student_rank: number;
    }[]
  >([]);

  const [stats, setStats] = useState({
    testsAttempted: 0,
    averageScore: 0,
    questionsSolved: 0,
    currentStreak: 0,
  });

  const [subjectStats, setSubjectStats] =
    useState<Record<string, SubjectStats>>(defaultSubjectStats);

  const [weeklyActivity, setWeeklyActivity] =
    useState<WeeklyActivityDay[]>([]);

  const [myLeaderboard, setMyLeaderboard] =
    useState<LeaderboardStats | null>(null);

  const [unlockAnimation, setUnlockAnimation] = useState(false);
  const animationStartedRef = useRef(false);

  const testsRemaining = Math.max(
    0,
    REQUIRED_TESTS - stats.testsAttempted
  );

  const isLeaderboardEligible =
    stats.testsAttempted >= REQUIRED_TESTS;

  useEffect(() => {
    let isMounted = true;

    async function getStatistics(userId: string) {
      const { data, error } = await supabase
        .from("test_results")
        .select(
          "total_questions, correct_answers, score_percentage, completed_at, subject"
        )
        .eq("user_id", userId)
        .order("completed_at", { ascending: false });

      if (!isMounted) return;

      if (error) {
        console.error("Error fetching statistics:", error);
        return;
      }

      if (!data || data.length === 0) {
        setStats({
          testsAttempted: 0,
          averageScore: 0,
          questionsSolved: 0,
          currentStreak: 0,
        });

        setSubjectStats(defaultSubjectStats);
        setWeeklyActivity([]);
        return;
      }

      // WEEKLY ACTIVITY (MONDAY-SUNDAY)

      const weekStart = new Date();
      weekStart.setHours(0, 0, 0, 0);
      weekStart.setDate(
        weekStart.getDate() - ((weekStart.getDay() + 6) % 7)
      );

      const getLocalDateKey = (date: Date) => {
        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, "0");
        const day = String(date.getDate()).padStart(2, "0");
        return `${year}-${month}-${day}`;
      };

      const weeklyActivityData: WeeklyActivityDay[] = Array.from(
        { length: 7 },
        (_, index) => {
          const date = new Date(weekStart);
          date.setDate(weekStart.getDate() + index);

          return {
            date: getLocalDateKey(date),
            label: date.toLocaleDateString("en-US", {
              weekday: "short",
            }),
            dayNumber: date.getDate(),
            Biology: 0,
            Chemistry: 0,
            Physics: 0,
            English: 0,
            "Logical Reasoning": 0,
          };
        }
      );

      data.forEach((test) => {
        if (!test.completed_at || !test.subject) return;

        const completedDate = new Date(test.completed_at);
        if (Number.isNaN(completedDate.getTime())) return;

        const dateKey = getLocalDateKey(completedDate);
        const day = weeklyActivityData.find(
          (item) => item.date === dateKey
        );

        if (!day) return;

        const totalQuestions = Number(test.total_questions || 0);

        switch (test.subject) {
          case "Biology":
            day.Biology += totalQuestions;
            break;
          case "Chemistry":
            day.Chemistry += totalQuestions;
            break;
          case "Physics":
            day.Physics += totalQuestions;
            break;
          case "English":
            day.English += totalQuestions;
            break;
          case "Logical Reasoning":
            day["Logical Reasoning"] += totalQuestions;
            break;
        }
      });

      setWeeklyActivity(weeklyActivityData);

      // OVERALL STATISTICS

      const testsAttempted = data.length;

      const questionsSolved = data.reduce(
        (total, test) =>
          total + Number(test.total_questions || 0),
        0
      );

      const averageScore =
        data.reduce(
          (total, test) =>
            total + Number(test.score_percentage || 0),
          0
        ) / testsAttempted;

                       // LEADERBOARD TREASURE UNLOCK ANIMATION

if (testsAttempted >= REQUIRED_TESTS) {
    const animationKey = `st_leaderboard_treasure_unlocked_v1_${userId}`;
    const alreadyShown = localStorage.getItem(animationKey);
  
    if (!alreadyShown && !animationStartedRef.current) {
      animationStartedRef.current = true;
      setUnlockAnimation(true);
      localStorage.setItem(animationKey, "true");
    }
  }

      // CURRENT STREAK

      const dates = Array.from(
        new Set(
          data
            .filter((test) => test.completed_at)
            .map((test) => {
              const date = new Date(test.completed_at);
              return getLocalDateKey(date);
            })
        )
      );

      let currentStreak = 0;

      const today = new Date();
      today.setHours(0, 0, 0, 0);

      for (let i = 0; i < dates.length; i++) {
        const expectedDate = new Date(today);
        expectedDate.setDate(today.getDate() - i);

        const expectedDateString =
          getLocalDateKey(expectedDate);

        if (dates.includes(expectedDateString)) {
          currentStreak++;
        } else {
          break;
        }
      }

      setStats({
        testsAttempted,
        averageScore: Math.round(averageScore),
        questionsSolved,
        currentStreak,
      });

      // SUBJECT-WISE STATISTICS

      const calculatedSubjectStats: Record<string, SubjectStats> = {
        Biology: { ...defaultSubjectStats.Biology },
        Chemistry: { ...defaultSubjectStats.Chemistry },
        Physics: { ...defaultSubjectStats.Physics },
        English: { ...defaultSubjectStats.English },
        "Logical Reasoning": {
          ...defaultSubjectStats["Logical Reasoning"],
        },
      };

      data.forEach((test) => {
        const subject = test.subject;

        if (!subject || !calculatedSubjectStats[subject]) {
          return;
        }

        const totalQuestions = Number(test.total_questions || 0);
        const correctAnswers = Number(test.correct_answers || 0);
        const score = Number(test.score_percentage || 0);

        calculatedSubjectStats[subject].tests += 1;
        calculatedSubjectStats[subject].questions += totalQuestions;
        calculatedSubjectStats[subject].correct += correctAnswers;

        calculatedSubjectStats[subject].incorrect += Math.max(
          totalQuestions - correctAnswers,
          0
        );

        calculatedSubjectStats[subject].averageScore += score;
      });

      Object.keys(calculatedSubjectStats).forEach((subject) => {
        const subjectData = calculatedSubjectStats[subject];

        if (subjectData.tests > 0) {
          subjectData.averageScore = Math.round(
            subjectData.averageScore / subjectData.tests
          );
        } else {
          subjectData.averageScore = 0;
        }

        if (subjectData.questions > 0) {
          subjectData.accuracy = Math.round(
            (subjectData.correct / subjectData.questions) * 100
          );
        } else {
          subjectData.accuracy = 0;
        }
      });

      setSubjectStats(calculatedSubjectStats);
    }

    // LEADERBOARD DATA

    async function getLeaderboardData(userId: string) {
      const [topResult, personalResult] = await Promise.all([
        supabase
          .from("student_leaderboard")
          .select("student_name, average_score, student_rank, tests_attempted")
          .gte("tests_attempted", REQUIRED_TESTS)
          .order("student_rank", { ascending: true })
          .limit(5),

        supabase
          .from("student_leaderboard")
          .select(
            "student_name, average_score, student_rank, tests_attempted"
          )
          .eq("user_id", userId)
          .gte("tests_attempted", REQUIRED_TESTS)
          .maybeSingle(),
      ]);

      if (!isMounted) return;

      if (topResult.error) {
        console.error("Leaderboard error:", topResult.error);
        setTopScorers([]);
      } else {
        setTopScorers(
          (topResult.data || []).map((student) => ({
            student_name: student.student_name || "Student",
            score_percentage: Number(student.average_score || 0),
            student_rank: Number(student.student_rank),
          }))
        );
      }

      if (personalResult.error) {
        console.error(
          "Personal leaderboard error:",
          personalResult.error
        );
        setMyLeaderboard(null);
      } else if (personalResult.data) {
        setMyLeaderboard({
          student_name: personalResult.data.student_name,
          average_score: Number(personalResult.data.average_score),
          student_rank: Number(personalResult.data.student_rank),
          tests_attempted: Number(
            personalResult.data.tests_attempted
          ),
        });
      } else {
        setMyLeaderboard(null);
      }
    }

    // RESET USER DATA

    function resetUserData() {
      setStats({
        testsAttempted: 0,
        averageScore: 0,
        questionsSolved: 0,
        currentStreak: 0,
      });

      setSubjectStats(defaultSubjectStats);
      setWeeklyActivity([]);
      setMyLeaderboard(null);
      setTopScorers([]);
      setUnlockAnimation(false);
    }

    // GET CURRENT USER

    async function getUser() {
      const {
        data: { user: currentUser },
        error,
      } = await supabase.auth.getUser();

      if (!isMounted) return;

      if (error) {
        console.error("Error getting user:", error);
        return;
      }

      setUser(currentUser);

      if (currentUser) {
        getStatistics(currentUser.id);
        getLeaderboardData(currentUser.id);
      } else {
        resetUserData();
        router.push("/login");
      }
    }

    getUser();

    // AUTHENTICATION LISTENER

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      if (session?.user) {
        setUser(session.user);
        getStatistics(session.user.id);
        getLeaderboardData(session.user.id);
      } else {
        setUser(null);
        resetUserData();
        router.push("/login");
      }
    });

    return () => {
      isMounted = false;
      subscription.unsubscribe();
    };
  }, [router, supabase]);

  // STRONGEST / WEAKEST SUBJECT

  const attemptedSubjects = Object.entries(subjectStats).filter(
    ([, subject]) => subject.tests > 0
  );

  const strongestSubject =
    attemptedSubjects.length > 0
      ? attemptedSubjects.reduce((best, current) =>
          current[1].accuracy > best[1].accuracy ? current : best
        )
      : null;

  const weakestSubject =
    attemptedSubjects.length > 0
      ? attemptedSubjects.reduce((weakest, current) =>
          current[1].accuracy < weakest[1].accuracy
            ? current
            : weakest
        )
      : null;

  // SCORE PREDICTOR

  const predictedMarks = Math.max(
    0,
    Math.min(180, (stats.averageScore / 100) * 180 - 5)
  );

  const predictedPercentage = (predictedMarks / 180) * 100;
  const needleAngle = -90 + predictedPercentage * 1.8;

  return (
    <div className="min-h-screen flex flex-col bg-[#0b1e39] font-sans">
      
      {/* FULL-SCREEN TREASURE UNLOCK */}

      {unlockAnimation && (
        <div
          className="treasure-overlay"
          onAnimationEnd={(event) => {
            if (event.target === event.currentTarget) {
              setUnlockAnimation(false);
            }
          }}
        >
          <div className="treasure-light" />

          {/* GOLDEN PARTICLES */}

          {Array.from({ length: 24 }, (_, index) => (
            <span
              key={index}
              className="treasure-spark"
              style={{
                left: `${8 + ((index * 37) % 84)}%`,
                top: `${12 + ((index * 53) % 72)}%`,
                animationDelay: `${4.1 + (index % 6) * 0.12}s`,
                ["--spark-x" as any]: `${((index % 2 === 0) ? 1 : -1) * (35 + (index % 5) * 25)}px`,
                ["--spark-y" as any]: `${-50 - (index % 6) * 24}px`,
              }}
            >
              {index % 3 === 0 ? "✦" : index % 3 === 1 ? "✨" : "✧"}
            </span>
          ))}

          <div className="treasure-content">
            <div className="text-[#ffcf55] text-sm md:text-base font-bold tracking-[5px] mb-2">
              STUDYING TACTICS
            </div>

            <div className="treasure-chest">
              <div className="treasure-flash" />

              <div className="treasure-base" />

              <div className="treasure-lid" />

              <div className="treasure-lock">
                🔒
              </div>
            </div>

            <h2 className="treasure-title">
              TREASURE UNLOCKED!
            </h2>

            <p className="treasure-subtitle">
              You've completed 5 tests!

              <br />

              Your journey to the Studying Tactics leaderboard begins now.
            </p>

            <div className="text-[#ffca45] text-2xl mt-5 tracking-[8px]">
              ✦ ✧ ✦
            </div>
          </div>
        </div>
      )}

<style jsx>{`
  @keyframes lockFloat {
    0%, 100% {
      transform: translateY(0) scale(1);
    }
    50% {
      transform: translateY(-7px) scale(1.04);
    }
  }

  @keyframes lockShake {
    0%, 85%, 100% {
      transform: rotate(0deg);
    }
    88% {
      transform: rotate(-12deg);
    }
    91% {
      transform: rotate(12deg);
    }
    94% {
      transform: rotate(-7deg);
    }
    97% {
      transform: rotate(7deg);
    }
  }

  @keyframes lockAura {
    0%, 100% {
      box-shadow: 0 0 0 0 rgba(255, 152, 0, 0.15),
                  0 0 15px rgba(255, 152, 0, 0.1);
    }
    50% {
      box-shadow: 0 0 0 12px rgba(255, 152, 0, 0.08),
                  0 0 30px rgba(255, 152, 0, 0.35);
    }
  }

  @keyframes sparkle {
    0%, 100% {
      opacity: 0.2;
      transform: scale(0.6) rotate(0deg);
    }
    50% {
      opacity: 1;
      transform: scale(1.3) rotate(90deg);
    }
  }

  .lock-orb {
    animation: lockFloat 2.8s ease-in-out infinite,
               lockAura 2.5s ease-in-out infinite;
  }

  .lock-icon {
    display: inline-block;
    animation: lockShake 3.5s ease-in-out infinite;
  }

  .lock-sparkle {
    position: absolute;
    color: #ff9800;
    font-size: 19px;
    animation: sparkle 1.8s ease-in-out infinite;
  }

  .lock-sparkle-one {
    top: 3px;
    right: 5px;
  }

  .lock-sparkle-two {
    bottom: 5px;
    left: 3px;
    animation-delay: 0.8s;
  }

  @keyframes unlockAnimation {
    0% {
      transform: scale(0.5) rotate(-25deg);
      opacity: 0;
      filter: drop-shadow(0 0 0 rgba(255, 152, 0, 0));
    }
    40% {
      transform: scale(1.35) rotate(15deg);
      opacity: 1;
      filter: drop-shadow(0 0 20px rgba(255, 152, 0, 0.9));
    }
    65% {
      transform: scale(0.9) rotate(-8deg);
    }
    85% {
      transform: scale(1.12) rotate(5deg);
    }
    100% {
      transform: scale(1) rotate(0deg);
      opacity: 1;
      filter: drop-shadow(0 0 8px rgba(255, 152, 0, 0.5));
    }
  }

  .unlock-animation {
    animation: unlockAnimation 1.3s cubic-bezier(0.2, 0.8, 0.2, 1);
  }

  @keyframes progressGlow {
    0%, 100% {
      box-shadow: 0 0 0 rgba(255, 152, 0, 0);
    }
    50% {
      box-shadow: 0 0 15px rgba(255, 152, 0, 0.7);
    }
  }

  .progress-glow {
    animation: progressGlow 2s ease-in-out infinite;
  }

  @media (prefers-reduced-motion: reduce) {
    .lock-orb,
    .lock-icon,
    .lock-sparkle,
    .unlock-animation,
    .progress-glow {
      animation: none !important;
    }
  }

  /* FULL-SCREEN TREASURE UNLOCK ANIMATION */

  @keyframes treasureFade {
    0%, 88% {
      opacity: 1;
      visibility: visible;
    }
    100% {
      opacity: 0;
      visibility: hidden;
    }
  }

  @keyframes treasureRise {
    0% {
      opacity: 0;
      transform: translateY(65px) scale(0.65);
    }
    25% {
      opacity: 1;
      transform: translateY(0) scale(1);
    }
    100% {
      opacity: 1;
      transform: translateY(0) scale(1);
    }
  }

  @keyframes treasureLidOpen {
    0%, 55% {
      transform: rotate(0deg);
    }
    75% {
      transform: rotate(-35deg) translateY(-12px);
    }
    100% {
      transform: rotate(-48deg) translateY(-20px);
    }
  }

  @keyframes treasureLockBreak {
    0%, 40% {
      opacity: 1;
      transform: scale(1) rotate(0);
    }
    65% {
      opacity: 1;
      transform: scale(1.5) rotate(-20deg);
    }
    100% {
      opacity: 0;
      transform: scale(2.5) rotate(35deg);
    }
  }

  @keyframes treasureFlash {
    0%, 48% {
      opacity: 0;
      transform: scale(0.2);
    }
    60% {
      opacity: 1;
      transform: scale(1.5);
    }
    75% {
      opacity: 0.75;
      transform: scale(2.5);
    }
    100% {
      opacity: 0;
      transform: scale(4);
    }
  }

  @keyframes treasureTitle {
    0%, 60% {
      opacity: 0;
      transform: translateY(25px) scale(0.8);
    }
    78% {
      opacity: 1;
      transform: translateY(0) scale(1.08);
    }
    88%, 100% {
      opacity: 1;
      transform: translateY(0) scale(1);
    }
  }

  @keyframes treasureSparkle {
    0% {
      opacity: 0;
      transform: translate(0, 0) scale(0);
    }
    20% {
      opacity: 1;
    }
    100% {
      opacity: 0;
      transform: translate(var(--spark-x), var(--spark-y)) scale(1.5) rotate(180deg);
    }
  }

  @keyframes treasureGlow {
    0%, 45% {
      opacity: 0.15;
    }
    60% {
      opacity: 1;
    }
    100% {
      opacity: 0.65;
    }
  }

  .treasure-overlay {
    position: fixed;
    inset: 0;
    z-index: 99999;
    background:
      radial-gradient(ellipse at center, #352000 0%, #100b03 38%, #000000 78%);
    display: flex;
    align-items: center;
    justify-content: center;
    overflow: hidden;
    animation: treasureFade 7.8s ease-in-out forwards;
  }

  .treasure-content {
    position: relative;
    z-index: 2;
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
    padding: 24px;
    width: 100%;
    animation: treasureRise 7.8s ease-out forwards;
  }

  .treasure-light {
    position: absolute;
    width: 220px;
    height: 220px;
    border-radius: 50%;
    background: #ffb300;
    filter: blur(65px);
    opacity: 0;
    animation: treasureGlow 7.8s ease-in-out forwards;
  }

  .treasure-chest {
    position: relative;
    width: 220px;
    height: 175px;
    margin-top: 70px;
    filter: drop-shadow(0 0 22px rgba(255, 174, 0, 0.65));
  }

  .treasure-base {
    position: absolute;
    bottom: 0;
    left: 0;
    width: 220px;
    height: 105px;
    border: 6px solid #ffca45;
    border-radius: 8px 8px 22px 22px;
    background: linear-gradient(135deg, #a44b00, #e58a00 45%, #713000);
    box-shadow: inset 0 0 18px #4b2100;
  }

  .treasure-base::before {
    content: "";
    position: absolute;
    top: 10px;
    left: 12px;
    right: 12px;
    height: 9px;
    background: #ffdb70;
    border-radius: 5px;
  }

  .treasure-base::after {
    content: "";
    position: absolute;
    top: 0;
    left: 50%;
    transform: translateX(-50%);
    height: 100%;
    width: 17px;
    background: linear-gradient(to right, #b87916, #ffe28a, #a45d00);
  }

  .treasure-lid {
    position: absolute;
    top: 0;
    left: 0;
    width: 220px;
    height: 85px;
    border: 7px solid #ffca45;
    border-radius: 65px 65px 8px 8px;
    background: linear-gradient(135deg, #a34b00, #f2a000 50%, #783400);
    transform-origin: bottom left;
    z-index: 3;
    animation: treasureLidOpen 1.2s ease-in-out 3.6s forwards;
    box-shadow: inset 0 0 18px #542400;
  }

  .treasure-lid::after {
    content: "";
    position: absolute;
    left: 50%;
    top: 0;
    transform: translateX(-50%);
    width: 17px;
    height: 100%;
    background: linear-gradient(to right, #b87916, #ffe28a, #a45d00);
  }

  .treasure-lock {
    position: absolute;
    z-index: 5;
    top: 54px;
    left: 50%;
    transform: translateX(-50%);
    font-size: 48px;
    filter: drop-shadow(0 0 12px #ffd700);
    animation: treasureLockBreak 1s ease-in 2.9s forwards;
  }

  .treasure-flash {
    position: absolute;
    width: 180px;
    height: 180px;
    top: 30px;
    border-radius: 50%;
    background: radial-gradient(circle, #fffde7 0%, #ffd700 22%, #ff9800 48%, transparent 72%);
    filter: blur(8px);
    opacity: 0;
    animation: treasureFlash 2s ease-out 4.1s forwards;
    pointer-events: none;
  }

  .treasure-spark {
    position: absolute;
    color: #ffda55;
    font-size: 24px;
    text-shadow: 0 0 12px #ffb300, 0 0 25px #ff9800;
    animation: treasureSparkle 2.4s ease-out 4.1s forwards;
  }

  .treasure-title {
    margin-top: 52px;
    color: #ffd45c;
    font-size: clamp(27px, 6vw, 48px);
    font-weight: 1000;
    letter-spacing: 2px;
    text-shadow: 0 0 12px #ff9800, 0 0 30px #d68b00;
    animation: treasureTitle 7.8s ease-out forwards;
  }

  .treasure-subtitle {
    color: #fff3cf;
    font-size: 15px;
    max-width: 340px;
    line-height: 1.7;
    margin-top: 12px;
    animation: treasureTitle 7.8s ease-out forwards;
  }

    }
  }

`}</style>


      <main className="flex-1 w-full bg-[#0b1e39] pt-24">
        {/* PAGE HEADER */}

        <section className="container mx-auto px-4 pt-8 pb-6">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
            <div>
              <p className="text-[#ff9800] text-sm font-bold uppercase tracking-wider">
                Student Dashboard
              </p>

              <h1 className="text-3xl md:text-4xl font-black text-white mt-2">
                Your Analytics
              </h1>

              <p className="text-[#cdd6e6] mt-2 max-w-2xl">
                Understand your progress, identify areas to improve and
                keep your MDCAT preparation on track.
              </p>
            </div>

            <a
              href="/tests"
              className="inline-flex items-center justify-center bg-[#ff9800] hover:bg-[#e38000] text-[#0b1e39] font-bold px-6 py-3 rounded-xl transition"
            >
              Start Practicing →
            </a>
          </div>
        </section>

        {/* OVERALL STATISTICS */}

        <section className="container mx-auto px-4 py-10 md:py-14">
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-6 text-center md:text-left">
            Your Statistics
          </h2>

          <div className="w-full max-w-4xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-5">
            <div className="bg-white rounded-2xl shadow p-6 flex flex-col items-center">
              <span className="text-2xl font-bold text-[#0b1e39] mb-1">
                {stats.testsAttempted}
              </span>
              <span className="text-[#576a89] text-sm text-center">
                Tests Attempted
              </span>
            </div>

            <div className="bg-white rounded-2xl shadow p-6 flex flex-col items-center">
              <span className="text-2xl font-bold text-[#0b1e39] mb-1">
                {stats.averageScore}%
              </span>
              <span className="text-[#576a89] text-sm text-center">
                Average Score
              </span>
            </div>

            <div className="bg-white rounded-2xl shadow p-6 flex flex-col items-center">
              <span className="text-2xl font-bold text-[#0b1e39] mb-1">
                {stats.questionsSolved.toLocaleString()}
              </span>
              <span className="text-[#576a89] text-sm text-center">
                Questions Solved
              </span>
            </div>

            <div className="bg-white rounded-2xl shadow p-6 flex flex-col items-center">
              <span className="text-2xl font-bold text-[#0b1e39] mb-1">
                {stats.currentStreak} Days
              </span>
              <span className="text-[#576a89] text-sm text-center">
                Current Streak
              </span>
            </div>
          </div>
        </section>

        {/* SCORE PREDICTOR */}

        <section className="container mx-auto px-4 pb-10 md:pb-14">
          <div
            id="score-predictor"
            className="max-w-sm mx-auto bg-white rounded-2xl shadow-lg p-5 border-t-4 border-[#0b1e39] hover:border-[#ff9800] transition-all flex flex-col items-center text-center"
          >
            <h3 className="font-bold text-lg text-[#0b1e39] mb-1">
              Score Predictor
            </h3>

            <p className="text-zinc-600 text-xs mb-3">
              Predicted MDCAT performance
            </p>

            <div className="relative w-[250px] h-[135px] overflow-hidden">
              <div
                className="absolute left-0 top-0 w-[250px] h-[250px] rounded-full"
                style={{
                  background:
                    "conic-gradient(from 270deg, #ff4d00 0deg 36deg, #ff9800 36deg 72deg, #ffe066 72deg 108deg, #9acd32 108deg 144deg, #65c900 144deg 180deg, transparent 180deg 360deg)",
                }}
              />

              <div className="absolute left-[35px] top-[35px] w-[180px] h-[180px] rounded-full bg-white" />

              <div
                className="absolute left-1/2 bottom-[8px] w-[4px] h-[100px] bg-[#333] rounded-full origin-bottom"
                style={{
                  transform: `translateX(-50%) rotate(${needleAngle}deg)`,
                }}
              />

              <div className="absolute left-1/2 bottom-[-2px] -translate-x-1/2 w-12 h-12 rounded-full bg-[#333] flex items-center justify-center">
                <div className="w-5 h-5 rounded-full bg-zinc-200 border-2 border-white" />
              </div>

              <span className="absolute left-1 bottom-[-12px] text-[10px] font-bold text-zinc-500">
                0%
              </span>

              <span className="absolute right-1 bottom-[-12px] text-[10px] font-bold text-zinc-500">
                100%
              </span>
            </div>

            <div className="-mt-1">
              <p className="text-4xl font-extrabold text-[#0b1e39]">
                {Math.round(predictedMarks)}
              </p>

              <p className="text-sm font-semibold text-zinc-600">
                Expected MDCAT Score
              </p>

              <p className="text-base font-bold text-[#ff9800]">
                out of 180
              </p>
            </div>
          </div>
        </section>

        {/* PERSONAL LEADERBOARD PERFORMANCE / LOCK */}

        <section className="container mx-auto px-4 pb-10 md:pb-14">
          <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-xl p-6 md:p-8 border-t-4 border-[#ff9800]">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-full bg-[#fff3e0] flex items-center justify-center text-2xl">
                🏆
              </div>

              <div>
                <h2 className="text-xl md:text-2xl font-black text-[#0b1e39]">
                  Your Leaderboard Position
                </h2>

                <p className="text-sm text-[#576a89]">
                  Your overall standing among Studying Tactics students
                </p>
              </div>
            </div>

            {!isLeaderboardEligible ? (
              <div className="bg-[#f4f6f9] rounded-2xl p-6 md:p-8 text-center">
                
<div className="flex justify-center mb-6">
  <div className="relative w-24 h-24 rounded-full bg-gradient-to-br from-[#fff3e0] to-[#ffe0b2] flex items-center justify-center border-4 border-[#ff9800]/40 lock-orb">

    <span className="text-5xl lock-icon">
      🔒
    </span>

    <span className="lock-sparkle lock-sparkle-one">
      ✦
    </span>

    <span className="lock-sparkle lock-sparkle-two">
      ✧
    </span>

  </div>
</div>


                <h3 className="text-xl md:text-2xl font-black text-[#0b1e39]">
                  Your Leaderboard Is Locked
                </h3>

                <p className="text-sm text-[#576a89] mt-2 max-w-lg mx-auto">
                  Complete at least 5 tests to qualify for the
                  Studying Tactics leaderboard. Keep practicing
                  to earn your position!
                </p>

                <div className="max-w-md mx-auto mt-7">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-bold text-[#0b1e39]">
                      Eligibility Progress
                    </span>

                    <span className="text-sm font-black text-[#ff9800]">
                      {stats.testsAttempted}/{REQUIRED_TESTS}
                    </span>
                  </div>

                  <div className="w-full h-4 rounded-full bg-[#dce3ec] overflow-hidden">
                    <div
                      className="h-full rounded-full bg-[#ff9800] transition-all duration-700 progress-glow"
                      style={{
                        width: `${Math.min(
                          (stats.testsAttempted / REQUIRED_TESTS) * 100,
                          100
                        )}%`,
                      }}
                    />
                  </div>

                  <div className="flex justify-between mt-2">
                    {Array.from(
                      { length: REQUIRED_TESTS },
                      (_, index) => (
                        <div
                          key={index}
                          className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold ${
                            index < stats.testsAttempted
                              ? "bg-[#ff9800] text-[#0b1e39]"
                              : "bg-[#dce3ec] text-[#576a89]"
                          }`}
                        >
                          {index < stats.testsAttempted ? "✓" : index + 1}
                        </div>
                      )
                    )}
                  </div>
                </div>

                <div className="inline-flex flex-col sm:flex-row items-center gap-2 mt-7 bg-[#fff3e0] border border-[#ffcc80] rounded-xl px-6 py-4">
                  <span className="text-3xl font-black text-[#ff9800]">
                    {testsRemaining}
                  </span>

                  <span className="text-sm font-bold text-[#0b1e39]">
                    {testsRemaining === 1
                      ? "more test to unlock your leaderboard position"
                      : "more tests to unlock your leaderboard position"}
                  </span>
                </div>

                <div className="mt-6">
                  <a
                    href="/tests"
                    className="inline-flex items-center justify-center bg-[#0b1e39] hover:bg-[#172d4f] text-white font-bold px-7 py-3 rounded-xl transition"
                  >
                    Attempt Your Next Test →
                  </a>
                </div>
              </div>
            ) : (
              <div>
                <div className="bg-[#fff8ed] border border-[#ffcc80] rounded-2xl p-5 mb-6 text-center">
                  <div
                    className={`text-5xl mb-3 ${
                      unlockAnimation ? "unlock-animation" : ""
                    }`}
                  >
                    🔓
                  </div>

                  <h3 className="text-xl font-black text-[#0b1e39]">
                    Congratulations! Leaderboard Unlocked
                  </h3>

                  <p className="text-sm text-[#576a89] mt-2">
                    You've completed the required 5 tests.
                    You're now eligible to compete for a leaderboard position!
                  </p>
                </div>

                {myLeaderboard ? (
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="bg-[#f4f6f9] rounded-xl p-5 text-center">
                      <p className="text-sm text-[#576a89] mb-2">
                        Average Score
                      </p>

                      <p className="text-3xl font-black text-[#0b1e39]">
                        {myLeaderboard.average_score.toFixed(2)}%
                      </p>
                    </div>

                    <div className="bg-[#fff3e0] rounded-xl p-5 text-center">
                      <p className="text-sm text-[#576a89] mb-2">
                        Leaderboard Position
                      </p>

                      <p className="text-3xl font-black text-[#ff9800]">
                        #{myLeaderboard.student_rank}
                      </p>
                    </div>

                    <div className="bg-[#f4f6f9] rounded-xl p-5 text-center">
                      <p className="text-sm text-[#576a89] mb-2">
                        Tests Attempted
                      </p>

                      <p className="text-3xl font-black text-[#0b1e39]">
                        {myLeaderboard.tests_attempted}
                      </p>
                    </div>
                  </div>
                ) : (
                  <div className="bg-[#f4f6f9] rounded-xl p-6 text-center">
                    <p className="font-semibold text-[#0b1e39]">
                      Your leaderboard position is being updated.
                    </p>

                    <p className="text-sm text-[#576a89] mt-2">
                      Your eligibility is confirmed. Your position
                      will appear once the leaderboard refreshes.
                    </p>
                  </div>
                )}
              </div>
            )}
          </div>
        </section>

        {/* WEEKLY ACTIVITY */}

        <section className="container mx-auto px-4 pb-10 md:pb-14">
          <div className="bg-white rounded-2xl shadow-xl p-5 md:p-7">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-6">
              <div>
                <h2 className="text-xl md:text-2xl font-bold text-[#0b1e39]">
                  📈 Weekly Activity
                </h2>

                <p className="text-sm text-[#576a89] mt-1">
                  Completed MCQs each day, divided by subject
                </p>
              </div>

              <p className="text-sm font-semibold text-[#576a89]">
                This week
              </p>
            </div>

            {(() => {
              const dailyTotals = weeklyActivity.map((day) =>
                weeklySubjects.reduce(
                  (total, subject) => total + day[subject.name],
                  0
                )
              );

              const maxDailyTotal = Math.max(...dailyTotals, 1);

              const weeklyTotal = dailyTotals.reduce(
                (total, value) => total + value,
                0
              );

              return (
                <>
                  <div className="flex items-end justify-between gap-2 sm:gap-4 h-52 border-b border-gray-200 pb-3">
                    {weeklyActivity.map((day) => {
                      const dayTotal = weeklySubjects.reduce(
                        (total, subject) =>
                          total + day[subject.name],
                        0
                      );

                      return (
                        <div
                          key={day.date}
                          className="flex-1 h-full flex flex-col items-center justify-end min-w-0"
                        >
                          <span className="text-xs font-semibold text-[#0b1e39] mb-2">
                            {dayTotal > 0 ? dayTotal : ""}
                          </span>

                          <div className="w-full max-w-12 h-36 flex flex-col-reverse justify-start rounded-t-md overflow-hidden bg-gray-100">
                            {weeklySubjects.map((subject) => {
                              const count = day[subject.name];

                              if (count === 0 || weeklyTotal === 0) {
                                return null;
                              }

                              return (
                                <div
                                  key={subject.name}
                                  title={`${subject.name}: ${count} MCQs`}
                                  style={{
                                    height: `${
                                      (count / maxDailyTotal) * 100
                                    }%`,
                                    backgroundColor: subject.color,
                                    minHeight: "2px",
                                    flexShrink: 0,
                                  }}
                                />
                              );
                            })}
                          </div>

                          <span className="text-xs font-semibold text-[#0b1e39] mt-2">
                            {day.label}
                          </span>

                          <span className="text-[10px] text-[#576a89]">
                            {day.dayNumber}
                          </span>
                        </div>
                      );
                    })}
                  </div>

                  <div className="flex flex-wrap gap-x-4 gap-y-2 mt-5">
                    {weeklySubjects.map((subject) => (
                      <div
                        key={subject.name}
                        className="flex items-center gap-2 text-xs text-[#576a89]"
                      >
                        <span
                          className="w-2.5 h-2.5 rounded-sm"
                          style={{ backgroundColor: subject.color }}
                        />
                        {subject.name}
                      </div>
                    ))}
                  </div>

                  <p className="text-sm text-[#576a89] text-right mt-4">
                    Total this week:{" "}
                    <span className="font-bold text-[#0b1e39]">
                      {weeklyTotal.toLocaleString()} MCQs
                    </span>
                  </p>
                </>
              );
            })()}
          </div>
        </section>

        {/* SUBJECT-WISE STATISTICS */}

        <section
          id="subject-analytics"
          className="container mx-auto px-4 py-10 md:py-14"
        >
          <div className="mb-8">
            <h2 className="text-2xl md:text-3xl font-bold text-white text-center md:text-left">
              📊 Subject-wise Performance
            </h2>

            <p className="text-[#cdd6e6] text-sm md:text-base mt-2 text-center md:text-left">
              See exactly how you are performing in each MDCAT subject.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {Object.entries(subjectStats).map(([subject, data]) => (
              <div
                key={subject}
                className="bg-white rounded-2xl shadow-xl overflow-hidden border-t-4 border-[#ff9800] hover:shadow-2xl transition-all"
              >
                <div className="bg-[#f4f6f9] px-6 py-5 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-[#e9ecef] flex items-center justify-center text-2xl">
                      {subjectIcons[subject]}
                    </div>

                    <div>
                      <h3 className="text-lg font-black text-[#0b1e39]">
                        {subject}
                      </h3>

                      <p className="text-xs text-[#576a89]">
                        {data.tests}{" "}
                        {data.tests === 1 ? "test" : "tests"} attempted
                      </p>
                    </div>
                  </div>

                  <div className="text-right">
                    <div className="text-2xl font-black text-[#0b1e39]">
                      {data.accuracy}%
                    </div>

                    <div className="text-xs text-[#576a89]">
                      Accuracy
                    </div>
                  </div>
                </div>

                <div className="px-6 pt-5">
                  <div className="flex justify-between text-xs mb-2">
                    <span className="text-[#576a89]">
                      Performance
                    </span>

                    <span className="font-semibold text-[#0b1e39]">
                      {data.accuracy}%
                    </span>
                  </div>

                  <div className="w-full h-3 bg-[#e9ecef] rounded-full overflow-hidden">
                    <div
                      className="h-full bg-[#ff9800] rounded-full transition-all duration-500"
                      style={{
                        width: `${Math.min(data.accuracy, 100)}%`,
                      }}
                    />
                  </div>
                </div>

                <div className="p-6 grid grid-cols-2 gap-3">
                  <div className="bg-[#f4f6f9] rounded-xl p-4">
                    <div className="text-lg font-bold text-[#0b1e39]">
                      {data.questions.toLocaleString()}
                    </div>

                    <div className="text-xs text-[#576a89]">
                      Questions
                    </div>
                  </div>

                  <div className="bg-[#f4f6f9] rounded-xl p-4">
                    <div className="text-lg font-bold text-[#0b1e39]">
                      {data.correct.toLocaleString()}
                    </div>

                    <div className="text-xs text-[#576a89]">
                      Correct
                    </div>
                  </div>

                  <div className="bg-[#f4f6f9] rounded-xl p-4">
                    <div className="text-lg font-bold text-[#0b1e39]">
                      {data.incorrect.toLocaleString()}
                    </div>

                    <div className="text-xs text-[#576a89]">
                      Incorrect
                    </div>
                  </div>

                  <div className="bg-[#f4f6f9] rounded-xl p-4">
                    <div className="text-lg font-bold text-[#0b1e39]">
                      {data.averageScore}%
                    </div>

                    <div className="text-xs text-[#576a89]">
                      Avg. Score
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* PERFORMANCE HIGHLIGHTS */}

        <section className="container mx-auto px-4 py-10 md:py-14">
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-7 text-center md:text-left">
            🎯 Performance Highlights
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {/* STRONGEST SUBJECT */}

            <div className="bg-white rounded-2xl shadow-xl p-7 border-l-4 border-[#ff9800]">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-full bg-[#fff3e0] flex items-center justify-center text-3xl">
                  🏆
                </div>

                <div>
                  <p className="text-sm text-[#576a89] font-medium">
                    Strongest Subject
                  </p>

                  {strongestSubject ? (
                    <>
                      <h3 className="text-2xl font-black text-[#0b1e39]">
                        {subjectIcons[strongestSubject[0]]}{" "}
                        {strongestSubject[0]}
                      </h3>

                      <p className="text-sm text-[#576a89] mt-1">
                        {strongestSubject[1].accuracy}% accuracy
                      </p>
                    </>
                  ) : (
                    <h3 className="text-xl font-bold text-[#0b1e39]">
                      No data yet
                    </h3>
                  )}
                </div>
              </div>
            </div>

            {/* WEAKEST SUBJECT */}

            <div className="bg-white rounded-2xl shadow-xl p-7 border-l-4 border-[#0b1e39]">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-full bg-[#e9ecef] flex items-center justify-center text-3xl">
                  🎯
                </div>

                <div>
                  <p className="text-sm text-[#576a89] font-medium">
                    Needs Improvement
                  </p>

                  {weakestSubject ? (
                    <>
                      <h3 className="text-2xl font-black text-[#0b1e39]">
                        {subjectIcons[weakestSubject[0]]}{" "}
                        {weakestSubject[0]}
                      </h3>

                      <p className="text-sm text-[#576a89] mt-1">
                        {weakestSubject[1].accuracy}% accuracy
                      </p>
                    </>
                  ) : (
                    <h3 className="text-xl font-bold text-[#0b1e39]">
                      No data yet
                    </h3>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>

        
        {/* TOP 5 LEADERBOARD */}

        <section className="container mx-auto px-4 py-10 md:py-14">
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-6 text-center md:text-left">
            🏆 Leaderboard
          </h2>

          <div className="max-w-2xl mx-auto bg-white rounded-2xl shadow-xl overflow-hidden border-t-4 border-[#ff9800]">
            <div className="bg-[#ff9800] px-6 py-5 text-center">
              <div className="text-4xl mb-1">🏆</div>

              <h3 className="text-xl font-extrabold text-[#0b1e39]">
                TOP 5 SCORERS
              </h3>

              <p className="text-sm text-[#0b1e39]/70 mt-1">
                Highest performing eligible students
              </p>
            </div>

            <div className="p-5 md:p-7">
              {topScorers.length > 0 ? (
                <div className="space-y-3">
                  {topScorers.map((student, index) => (
                    <div
                      key={`${student.student_name}-${index}`}
                      className={`flex items-center justify-between rounded-xl px-4 py-4 border ${
                        index === 0
                          ? "bg-[#fff3e0] border-2 border-[#ff9800]"
                          : "bg-[#e8edf3] border-[#cbd5e1]"
                      }`}
                    >
                      <div className="flex items-center gap-4">
                        <div className="w-10 text-center text-xl font-black text-[#0b1e39]">
                          {student.student_rank === 1
                            ? "🥇"
                            : student.student_rank === 2
                            ? "🥈"
                            : student.student_rank === 3
                            ? "🥉"
                            : `#${student.student_rank}`}
                        </div>

                        <div>
                          <p className="font-bold text-[#0b1e39]">
                            {student.student_name}
                          </p>

                          {index === 0 && (
                            <p className="text-xs text-[#ff9800] font-semibold">
                              🏆 Top Scorer
                            </p>
                          )}
                        </div>
                      </div>

                      <div className="rounded-full bg-[#0b1e39] px-4 py-2">
                        <span className="text-lg font-black text-[#ff9800]">
                          {student.score_percentage}%
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-center text-gray-500 py-6">
                  No eligible students on the leaderboard yet.
                </p>
              )}
            </div>
          </div>
        </section>
      </main>


      {/* FOOTER */}

      <footer
        className="w-full py-8 mt-auto border-t border-[#172d4f] text-[#cdd6e6]"
        style={{
          backgroundColor: "#142542",
          color: "#cdd6e6",
        }}
      >
        <div className="container mx-auto flex flex-col md:flex-row items-center justify-between px-4 gap-6">
          <div className="flex flex-col items-center md:items-start text-center md:text-left">
            <div className="text-xl font-black tracking-tight text-white">
              STUDYING{" "}
              <span className="text-[#ff9800]">TACTICS</span>
            </div>

            <div className="text-[#cdd6e6] text-sm mt-1">
              MDCAT Preparation Platform
            </div>
          </div>

          <ul className="flex flex-wrap justify-center gap-6 mt-4 md:mt-0 text-sm font-medium">
            <li>
              <a
                href="/tests"
                className="text-[#cdd6e6] hover:text-[#ff9800] transition-colors"
              >
                Tests
              </a>
            </li>

            <li>
              <a
                href="/lectures"
                className="text-[#cdd6e6] hover:text-[#ff9800] transition-colors"
              >
                Lectures
              </a>
            </li>

            <li>
              <a
                href="#score-predictor"
                className="text-[#cdd6e6] hover:text-[#ff9800] transition-colors"
              >
                Score Predictor
              </a>
            </li>

            <li>
              <a
                href="#mdcat-updates"
                className="text-[#cdd6e6] hover:text-[#ff9800] transition-colors"
              >
                MDCAT Updates
              </a>
            </li>
          </ul>
        </div>
      </footer>
    </div>
  );
}