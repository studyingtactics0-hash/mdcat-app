"use client";



import { useEffect, useState } from "react";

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



export default function Home() {

  const router = useRouter();

  const supabase = createClient();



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

  const [weeklyActivity, setWeeklyActivity] = useState<WeeklyActivityDay[]>([]);
  type LeaderboardStats = {
    student_name: string | null;
    average_score: number;
    student_rank: number;
    tests_attempted: number;
  };
  
  const [myLeaderboard, setMyLeaderboard] =
    useState<LeaderboardStats | null>(null);


  
useEffect(() => {
  async function getStatistics(userId: string) {
    const { data, error } = await supabase
      .from("test_results")
      .select(
        "total_questions, correct_answers, score_percentage, completed_at, subject"
      )
      .eq("user_id", userId)
      .order("completed_at", { ascending: false });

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
        .select("student_name, average_score, student_rank")
        .order("student_rank", { ascending: true })
        .limit(5),

      supabase
        .from("student_leaderboard")
        .select(
          "student_name, average_score, student_rank, tests_attempted"
        )
        .eq("user_id", userId)
        .maybeSingle(),
    ]);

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
  }

  // GET CURRENT USER

  async function getUser() {
    const {
      data: { user },
      error,
    } = await supabase.auth.getUser();

    if (error) {
      console.error("Error getting user:", error);
      return;
    }

    setUser(user);

    if (user) {
      getStatistics(user.id);
      getLeaderboardData(user.id);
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
    }
  });

  return () => {
    subscription.unsubscribe();
  };
}, []);




  // --------------------------------

  // STRONGEST / WEAKEST SUBJECT

  // --------------------------------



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



  // --------------------------------

  // SCORE PREDICTOR

  // --------------------------------



  const predictedMarks = Math.max(

    0,

    Math.min(180, (stats.averageScore / 100) * 180 - 5)

  );



  const predictedPercentage = (predictedMarks / 180) * 100;



  const needleAngle = -90 + predictedPercentage * 1.8;



  return (

    <div className="min-h-screen flex flex-col bg-[#0b1e39] font-sans">



      {/* HERO SECTION */}



      <main

        id="home"

        className="flex-1 w-full bg-[#0b1e39] flex flex-col"

      >



        <section className="container mx-auto flex flex-col-reverse md:flex-row items-center justify-between px-4 py-12 md:py-20 gap-10">



          {/* Hero Left */}



          <div className="flex-1 flex flex-col md:items-start items-center">



            <h1 className="text-3xl md:text-5xl font-black text-white mb-5 text-center md:text-left leading-tight drop-shadow-md">

              Prepare{" "}

              <span className="text-[#ff9800]">

                Smarter

              </span>{" "}

              for MDCAT

            </h1>



            <p className="text-[#cdd6e6] text-base md:text-lg mb-8 text-center md:text-left max-w-xl">

              Practice with high-quality MDCAT tests, track your performance,

              identify your weaknesses and stay updated with everything that

              matters.

            </p>



            <div className="flex gap-4 justify-center md:justify-start">



              <a

                href="/tests"

                className="bg-[#ff9800] hover:bg-[#e38000] text-[#0b1e39] font-semibold px-7 py-3 rounded-full text-lg shadow transition duration-150"

              >

                Start Practicing

              </a>



              <a

                href="/lectures"

                className="border border-[#ff9800] hover:bg-[#13294b] text-[#ff9800] font-semibold px-7 py-3 rounded-full text-lg shadow transition duration-150"

              >

                Explore Lectures

              </a>



            </div>

          </div>





{/* Hero Right */}

<div className="flex-1 flex items-center justify-center mb-6 md:mb-0 w-full">

  <div className="relative w-full max-w-[680px]">

    <div

      className="pointer-events-none absolute -inset-4 rounded-3xl bg-[#ff9800]/10 blur-3xl"

      aria-hidden="true"

    />



    <img

      src="/images/hero-student.jpg"

      alt="Student preparing for MDCAT with Studying Tactics"

      className="relative z-10 block h-auto w-full object-contain"

    />

  </div>

</div>

</section>



{/* FEATURES */}





        <section

          id="features"

          className="container mx-auto px-4 py-10 md:py-16"

        >



          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-7">



            <button

              onClick={() => (window.location.href = "/tests")}

              className="bg-white rounded-2xl shadow-lg p-7 border-t-4 border-[#0b1e39] hover:border-[#ff9800] hover:shadow-xl transition-all flex flex-col items-center text-center w-full cursor-pointer"

            >

              <div className="bg-[#e9ecef] text-[#0b1e39] w-14 h-14 rounded-full flex items-center justify-center mb-3 text-2xl">

                📝

              </div>



              <h3 className="font-bold text-lg text-[#0b1e39] mb-2">

                MDCAT Tests

              </h3>



              <p className="text-zinc-700 text-sm">

                Practice chapter-wise, subject-wise and full-syllabus tests.

              </p>

            </button>



            <button

              onClick={() => {

                const element = document.getElementById("subject-analytics");

                if (element) {

                  element.scrollIntoView({ behavior: "auto", block: "start" });

                }

              }}

              className="bg-white rounded-2xl shadow-lg p-7 border-t-4 border-[#0b1e39] hover:border-[#ff9800] hover:shadow-xl transition-all flex flex-col items-center text-center w-full cursor-pointer"

            >

              <div className="bg-[#e9ecef] text-[#0b1e39] w-14 h-14 rounded-full flex items-center justify-center mb-3 text-2xl">

                📊

              </div>



              <h3 className="font-bold text-lg text-[#0b1e39] mb-2">

                Performance Analytics

              </h3>



              <p className="text-zinc-700 text-sm">

                Track your accuracy, scores and weak topics.

              </p>

            </button>



            <div

              id="score-predictor"

              className="bg-white rounded-2xl shadow-lg p-5 border-t-4 border-[#0b1e39] hover:border-[#ff9800] transition-all flex flex-col items-center text-center"

            >

              <h3 className="font-bold text-lg text-[#0b1e39] mb-1">

                Score Predictor

              </h3>



              <p className="text-zinc-600 text-xs mb-3">

                Predicted MDCAT performance

              </p>



              {/* SPEEDOMETER */}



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



            <div className="bg-white rounded-2xl shadow-lg p-7 border-t-4 border-[#0b1e39] hover:border-[#ff9800] transition-all flex flex-col items-center text-center">



              <div className="bg-[#e9ecef] text-[#0b1e39] w-14 h-14 rounded-full flex items-center justify-center mb-3 text-2xl">

                📢

              </div>



              <h3 className="font-bold text-lg text-[#0b1e39] mb-2">

                MDCAT Updates

              </h3>



              <p className="text-zinc-700 text-sm">

                Stay informed about important MDCAT and admission updates.

              </p>



            </div>

          </div>

        </section>



        {/* MOCK TESTS */}



        <section className="container mx-auto px-4 py-10 md:py-14">



          <h2 className="text-2xl md:text-3xl font-bold text-white mb-7 text-center md:text-left">

            Mock Tests

          </h2>



          <div className="max-w-lg mx-auto bg-white rounded-2xl shadow-lg p-7 border-l-4 border-[#ff9800]">



            <div className="flex items-center gap-3 mb-3">



              <div className="bg-[#e9ecef] text-[#0b1e39] w-12 h-12 rounded-full flex items-center justify-center text-2xl">

                📝

              </div>



              <div>

                <h3 className="text-xl font-bold text-[#0b1e39]">

                  Full MDCAT Mock Tests

                </h3>



                <p className="text-zinc-600 text-sm">

                  Practice complete MDCAT-style mock tests

                </p>

              </div>



            </div>



            <p className="text-zinc-600 text-sm mb-5">

              Test your preparation with full-length mock tests covering the

              MDCAT syllabus.

            </p>



            <button

              onClick={() => router.push("/tests/mock-tests")}

              className="w-full bg-[#ff9800] hover:bg-[#e38000] text-[#0b1e39] font-semibold px-7 py-3 rounded-full shadow transition duration-150"

            >

              View Mock Tests

            </button>



          </div>

        </section>



        {/* OVERALL PERFORMANCE */}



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

{/* PERSONAL LEADERBOARD PERFORMANCE */}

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
          You haven't been ranked yet.
        </p>

        <p className="text-sm text-[#576a89] mt-2">
          Complete a test to appear on the leaderboard.
        </p>

      </div>

    )}

  </div>

</section>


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
                weeklySubjects.reduce((total, subject) => total + day[subject.name], 0)
              );
              const maxDailyTotal = Math.max(...dailyTotals, 1);
              const weeklyTotal = dailyTotals.reduce((total, value) => total + value, 0);

              return (
                <>
                  <div className="flex items-end justify-between gap-2 sm:gap-4 h-52 border-b border-gray-200 pb-3">
                    {weeklyActivity.map((day) => {
                      const dayTotal = weeklySubjects.reduce(
                        (total, subject) => total + day[subject.name],
                        0
                      );

                      return (
                        <div key={day.date} className="flex-1 h-full flex flex-col items-center justify-end min-w-0">
                          <span className="text-xs font-semibold text-[#0b1e39] mb-2">
                            {dayTotal > 0 ? dayTotal : ""}
                          </span>
                          <div className="w-full max-w-12 h-36 flex flex-col-reverse justify-start rounded-t-md overflow-hidden bg-gray-100">
                            {weeklySubjects.map((subject) => {
                              const count = day[subject.name];
                              if (count === 0 || weeklyTotal === 0) return null;

                              return (
                                <div
                                  key={subject.name}
                                  title={`${subject.name}: ${count} MCQs`}
                                  style={{
                                    height: `${(count / maxDailyTotal) * 100}%`,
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
                      <div key={subject.name} className="flex items-center gap-2 text-xs text-[#576a89]">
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



            {/* Strongest Subject */}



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



            {/* Weakest Subject */}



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



              <div className="text-4xl mb-1">

                🏆

              </div>



              <h3 className="text-xl font-extrabold text-[#0b1e39]">

                TOP 5 SCORERS

              </h3>



              <p className="text-sm text-[#0b1e39]/70 mt-1">

                Highest performing students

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

                  No test results yet.

                </p>



              )}



            </div>

          </div>

        </section>



      </main>



      {/* FOOTER */}



      <footer className="w-full bg-[#142542] py-8 mt-auto border-t border-[#172d4f]">



        <div className="container mx-auto flex flex-col md:flex-row items-center justify-between px-4 gap-6">



          <div className="flex flex-col items-center md:items-start text-center md:text-left">



            <div className="text-xl font-black tracking-tight text-white">

              STUDYING{" "}

              <span className="text-[#ff9800]">

                TACTICS

              </span>

            </div>



            <div className="text-[#cdd6e6] text-sm mt-1">

              MDCAT Preparation Platform

            </div>



          </div>



          <ul className="flex flex-wrap gap-6 mt-4 md:mt-0 text-[#cdd6e6] text-sm font-medium">



            <li>

              <a

                href="/tests"

                className="hover:text-[#ff9800] transition"

              >

                Tests

              </a>

            </li>



            <li>

              <a

                href="/lectures"

                className="hover:text-[#ff9800] transition"

              >

                Lectures

              </a>

            </li>



            <li>

            <a

  href="#score-predictor"

  onClick={(e) => {

    e.preventDefault();

    document.getElementById("score-predictor")?.scrollIntoView({

      behavior: "auto",

      block: "start",

    });

  }}

>

  Score Predictor

</a>

            </li>



            <li>

              <a

                href="#mdcat-updates"

                className="hover:text-[#ff9800] transition"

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