
import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";

const VALID_SUBJECTS = [
  "Biology",
  "Chemistry",
  "Physics",
  "English",
  "Logical Reasoning",
];

export async function POST(request: Request) {
  try {
    const supabase = await createClient();

    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      return NextResponse.json(
        { error: "Not logged in." },
        { status: 401 }
      );
    }

    const body = await request.json();

    const {
      questionId,
      subject,
      selectedAnswer,
      correctAnswer,
      testTitle,
    } = body;

    if (
      typeof questionId !== "string" ||
      !questionId.trim() ||
      !VALID_SUBJECTS.includes(subject) ||
      !Number.isInteger(selectedAnswer) ||
      !Number.isInteger(correctAnswer) ||
      selectedAnswer < 0 ||
      correctAnswer < 0
    ) {
      return NextResponse.json(
        { error: "Invalid question attempt data." },
        { status: 400 }
      );
    }

    const admin = createAdminClient();

    const { error } = await admin
      .from("question_attempts")
      .upsert(
        {
          user_id: user.id,
          question_id: questionId,
          subject,
          test_title:
            typeof testTitle === "string"
              ? testTitle
              : null,
          selected_answer: selectedAnswer,
          correct_answer: correctAnswer,
          is_correct: selectedAnswer === correctAnswer,
        },
        {
          onConflict: "user_id,question_id",
          ignoreDuplicates: true,
        }
      );

    if (error) throw error;

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Question tracking error:", error);

    return NextResponse.json(
      { error: "Unable to record question attempt." },
      { status: 500 }
    );
  }
}
