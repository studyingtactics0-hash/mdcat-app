
import { createClient } from "npm:@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  if (req.method !== "POST") {
    return Response.json(
      { error: "Method not allowed" },
      { status: 405, headers: corsHeaders }
    );
  }

  try {
    const supabaseUrl = Deno.env.get("SUPABASE_URL");

    // Use a server-side administrative key.
    const secretKey = Deno.env.get("MY_SERVICE_ROLE_KEY");

    if (!supabaseUrl || !secretKey) {
      console.error("Missing Supabase server credentials.");

      throw new Error("Server configuration is incomplete.");
    }

    // Verify authentication.
    const authHeader = req.headers.get("Authorization");

    if (!authHeader?.startsWith("Bearer ")) {
      return Response.json(
        { error: "Authentication required." },
        { status: 401, headers: corsHeaders }
      );
    }

    const token = authHeader.substring(7);

    const supabaseAdmin = createClient(
      supabaseUrl,
      secretKey,
      {
        auth: {
          autoRefreshToken: false,
          persistSession: false,
        },
      }
    );

    const {
      data: { user },
      error: authError,
    } = await supabaseAdmin.auth.getUser(token);

    if (authError || !user) {
      return Response.json(
        { error: "Invalid or expired session. Please log in again." },
        { status: 401, headers: corsHeaders }
      );
    }

    const userId = user.id;

    // Delete only records belonging to this user.
    const deletions = [
      { table: "test_results", column: "user_id" },
      { table: "test_attempts", column: "user_id" },
      { table: "daily_question_attempts", column: "user_id" },
      { table: "question_reports", column: "user_id" },
      { table: "profiles", column: "id" },
    ];

    for (const item of deletions) {
      const { error } = await supabaseAdmin
        .from(item.table)
        .delete()
        .eq(item.column, userId);

      if (error) {
        console.error(
          `Deletion failed in ${item.table}:`,
          error
        );

        throw new Error(
          `Database deletion failed in ${item.table}: ${error.message}`
        );
      }
    }

    // Delete authentication account last.
    const { error: deleteAuthError } =
      await supabaseAdmin.auth.admin.deleteUser(userId);

    if (deleteAuthError) {
      console.error(
        "Authentication deletion failed:",
        deleteAuthError
      );

      throw new Error("Could not delete authentication account.");
    }

    return Response.json(
      {
        success: true,
        message: "Account deleted successfully.",
      },
      {
        status: 200,
        headers: corsHeaders,
      }
    );

  } catch (error) {
    console.error("Delete account error:", error);

    return Response.json(
      {
        error:
          error instanceof Error
            ? error.message
            : "An unexpected error occurred.",
      },
      {
        status: 500,
        headers: corsHeaders,
      }
    );
  }
});
