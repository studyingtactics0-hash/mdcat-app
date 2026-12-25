
import "server-only";

import { createAdminClient } from "@/lib/supabase/admin";
import {
  questionBanks,
  subjectRotation,
  type DailyQuestionSubject,
} from "@/lib/daily-question-bank";

const TIME_ZONE = "Asia/Karachi";
const MINIMUM_STUDENTS = 15;

const WEEKDAY_SUBJECTS: Record<string, DailyQuestionSubject> = {
  Mon: "Biology",
  Tue: "Chemistry",
  Wed: "Physics",
  Thu: "English",
  Fri: "Logical Reasoning",
  Sat: "Biology",
  Sun: "Chemistry",
};

function getPakistanDate() {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: TIME_ZONE,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(new Date());

  const get = (type: string) =>
    parts.find((part) => part.type === type)?.value;

  return `${get("year")}-${get("month")}-${get("day")}`;
}

function getTodaySubject(): DailyQuestionSubject {
  const weekday = new Intl.DateTimeFormat("en-US", {
    timeZone: TIME_ZONE,
    weekday: "short",
  }).format(new Date());

  return WEEKDAY_SUBJECTS[weekday] ?? subjectRotation[0];
}

export async function getOrCreateDailyQuestion() {
  const supabase = createAdminClient();
  const today = getPakistanDate();

  // Return today's question if it has already been generated.
  const { data: existing, error: existingError } = await supabase
    .from("daily_questions")
    .select("*")
    .eq("question_date", today)
    .maybeSingle();

  if (existingError) throw existingError;

  if (existing) return existing;

  const subject = getTodaySubject();
  const bank = questionBanks[subject];

  if (!bank || bank.length === 0) {
    throw new Error(`No questions found for ${subject}`);
  }

  // Get the history of previously selected questions.
  const { data: previousQuestions, error: historyError } =
    await supabase
      .from("daily_questions")
      .select("question_index, source_question_id")
      .eq("subject", subject);

  if (historyError) throw historyError;

  const usedIds = new Set(
    (previousQuestions ?? [])
      .map((item) => item.source_question_id)
      .filter((id): id is string => typeof id === "string")
  );

  // Also account for older daily questions created before source_question_id.
  const usedLegacyIndices = new Set(
    (previousQuestions ?? [])
      .filter((item) => !item.source_question_id)
      .map((item) => item.question_index)
  );

  // First, consider questions that have never been selected.
  const unusedQuestions = bank
    .map((question, index) => ({ question, index }))
    .filter(
      ({ question, index }) =>
        !usedIds.has(question.id) &&
        !usedLegacyIndices.has(index)
    );

  // Get student difficulty statistics for today's subject.
  const { data: difficultyData, error: difficultyError } =
    await supabase.rpc("get_question_difficulty", {
      p_subject: subject,
    });

  if (difficultyError) throw difficultyError;

  const difficultyMap = new Map<
    string,
    { totalStudents: number; incorrectPercentage: number }
  >();

  for (const item of difficultyData ?? []) {
    difficultyMap.set(item.question_id, {
      totalStudents: Number(item.total_students),
      incorrectPercentage: Number(item.incorrect_percentage),
    });
  }

  // Only questions attempted by at least 15 students qualify
  // for difficulty-based selection.
  const eligibleUnused = unusedQuestions
    .map(({ question, index }) => {
      const stats = difficultyMap.get(question.id);

      return {
        question,
        index,
        totalStudents: stats?.totalStudents ?? 0,
        incorrectPercentage: stats?.incorrectPercentage ?? 0,
      };
    })
    .filter(
      (item) => item.totalStudents >= MINIMUM_STUDENTS
    )
    .sort(
      (a, b) =>
        b.incorrectPercentage - a.incorrectPercentage
    );

  let selectedQuestion: (typeof bank)[number];
  let questionIndex: number;

  if (eligibleUnused.length > 0) {
    // Choose the unused question with the highest incorrect percentage.
    const hardest = eligibleUnused[0];

    selectedQuestion = hardest.question;
    questionIndex = hardest.index;
  } else if (unusedQuestions.length > 0) {
    // If no unused question has enough student data,
    // choose an unused question randomly.
    const random =
      unusedQuestions[
        Math.floor(Math.random() * unusedQuestions.length)
      ];

    selectedQuestion = random.question;
    questionIndex = random.index;
  } else {
    // The entire subject bank has been used.
    // Repeats are now allowed. Prefer the hardest eligible question.
    const eligibleAll = bank
      .map((question, index) => {
        const stats = difficultyMap.get(question.id);

        return {
          question,
          index,
          totalStudents: stats?.totalStudents ?? 0,
          incorrectPercentage: stats?.incorrectPercentage ?? 0,
        };
      })
      .filter(
        (item) => item.totalStudents >= MINIMUM_STUDENTS
      )
      .sort(
        (a, b) =>
          b.incorrectPercentage - a.incorrectPercentage
      );

    if (eligibleAll.length > 0) {
      selectedQuestion = eligibleAll[0].question;
      questionIndex = eligibleAll[0].index;
    } else {
      const randomIndex = Math.floor(Math.random() * bank.length);

      selectedQuestion = bank[randomIndex];
      questionIndex = randomIndex;
    }
  }

  if (!selectedQuestion.id) {
    throw new Error(
      `Question at index ${questionIndex} has no stable ID`
    );
  }

  // Save today's question, including its original bank ID.
  const { data: created, error: insertError } = await supabase
    .from("daily_questions")
    .insert({
      question_date: today,
      subject,
      question_index: questionIndex,
      source_question_id: selectedQuestion.id,
      question_text: selectedQuestion.question,
      options: selectedQuestion.options,
      correct_answer: selectedQuestion.answer,
      explanation: selectedQuestion.explanation ?? null,
    })
    .select()
    .single();

  if (insertError) {
    // Another student may have generated today's question simultaneously.
    const { data: concurrentQuestion, error: retryError } =
      await supabase
        .from("daily_questions")
        .select("*")
        .eq("question_date", today)
        .maybeSingle();

    if (retryError) throw retryError;

    if (concurrentQuestion) return concurrentQuestion;

    throw insertError;
  }

  return created;
}
