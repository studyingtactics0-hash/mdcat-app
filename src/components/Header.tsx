"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { FunctionsHttpError, type User } from "@supabase/supabase-js";

export default function Header() {
  const router = useRouter();
  const supabase = createClient();

  const [menuOpen, setMenuOpen] = useState(false);
  const [testsOpen, setTestsOpen] = useState(false);
  const [lecturesOpen, setLecturesOpen] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
const [deleteConfirmation, setDeleteConfirmation] = useState("");
const [deleting, setDeleting] = useState(false);
const [deleteError, setDeleteError] = useState("");

  useEffect(() => {
    const client = createClient();

    async function getUser() {
      const {
        data: { user: currentUser },
      } = await client.auth.getUser();

      setUser(currentUser);
    }

    getUser();

    const {
      data: { subscription },
    } = client.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });

    return () => {
      subscription.unsubscribe();
    };
  }, []);

  async function handleLogout() {
    await supabase.auth.signOut();
    setUser(null);
    setMenuOpen(false);
    router.refresh();
  }
  async function handleDeleteAccount() {
    if (deleteConfirmation !== "DELETE" || deleting) return;
  
    setDeleting(true);
    setDeleteError("");
  
    try {
      // Get the current authenticated session
      const {
        data: { session },
        error: sessionError,
      } = await supabase.auth.getSession();
  
      if (sessionError || !session) {
        throw new Error("Your session has expired. Please log in again.");
      }
  
      // Call the Supabase Edge Function
      const { data, error } = await supabase.functions.invoke(
        "delete-account",
        {
          body: {},
          headers: {
            Authorization: `Bearer ${session.access_token}`,
          },
        }
      );
  
      if (error) {
        console.error("Account deletion failed:", error);
      
        if (error instanceof FunctionsHttpError) {
          const response = error.context;
      
          const errorBody = await response.text();
      
          console.error("HTTP Status:", response.status);
          console.error("Server response:", errorBody);
      
          throw new Error(
            `Server error (${response.status}): ${errorBody}`
          );
        }
      
        throw new Error(error.message || "Account deletion failed.");
      }
  
      if (!data?.success) {
        throw new Error(data?.error || "Account deletion failed.");
      }
  
      // Clear the local authentication session
      await supabase.auth.signOut({ scope: "local" });
  
      setUser(null);
      setDeleteModalOpen(false);
      setMenuOpen(false);
  
      // Redirect to homepage
      router.replace("/");
      router.refresh();
  
    } catch (error) {
      console.error("Account deletion error:", error);
  
      setDeleteError(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again."
      );
    } finally {
      setDeleting(false);
    }
  }

  function handleLogin() {
    setMenuOpen(false);
    router.push("/login");
  }

  return (
    <header className="bg-[#0b1e39] border-b border-[#172d4f] text-white fixed top-0 left-0 right-0 z-50">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        {/* LOGO */}
        <a href="/" className="text-2xl font-black tracking-tight">
          STUDYING <span className="text-[#ff9800]">TACTICS</span>
        </a>

        {/* DESKTOP NAVIGATION */}
        <nav className="hidden md:flex items-center gap-7">
          {/* TESTS DROPDOWN */}
          <div
            className="relative"
            onMouseEnter={() => setTestsOpen(true)}
            onMouseLeave={() => setTestsOpen(false)}
          >
            <button
              onClick={() => setTestsOpen(!testsOpen)}
              className="flex items-center gap-1 font-semibold text-[#cdd6e6] hover:text-[#ff9800] transition"
            >
              Tests
              <span className="text-xs">▼</span>
            </button>

            {testsOpen && (
              <div className="absolute left-0 top-full pt-3">
                <div className="w-[560px] bg-white text-[#0b1e39] rounded-2xl shadow-2xl border border-gray-200 p-6">
                  <div className="grid grid-cols-2 gap-6">
                    {/* SUBJECTS */}
                    <div>
                      <h3 className="text-[#ff9800] font-black text-sm uppercase tracking-wide mb-3">
                        📚 Subjects
                      </h3>

                      <div className="space-y-1">
                        <a
                          href="/tests/Biology"
                          className="block px-3 py-2 rounded-lg hover:bg-[#fff3e0] font-semibold transition"
                        >
                          🧬 Biology
                        </a>

                        <a
                          href="/tests/Chemistry"
                          className="block px-3 py-2 rounded-lg hover:bg-[#fff3e0] font-semibold transition"
                        >
                          ⚗️ Chemistry
                        </a>

                        <a
                          href="/tests/Physics"
                          className="block px-3 py-2 rounded-lg hover:bg-[#fff3e0] font-semibold transition"
                        >
                          ⚡ Physics
                        </a>

                        <a
                          href="/tests/English"
                          className="block px-3 py-2 rounded-lg hover:bg-[#fff3e0] font-semibold transition"
                        >
                          📖 English
                        </a>

                        <a
                          href="/tests/Logical-Reasoning"
                          className="block px-3 py-2 rounded-lg hover:bg-[#fff3e0] font-semibold transition"
                        >
                          🧠 Logical Reasoning
                        </a>
                      </div>
                    </div>

                    {/* MOCK TESTS */}
                    <div>
                      <h3 className="text-[#ff9800] font-black text-sm uppercase tracking-wide mb-3">
                        📝 Mock Tests
                      </h3>

                      <div className="space-y-1">
                        <a
                          href="/tests/mock-tests"
                          className="block px-3 py-2 rounded-lg hover:bg-[#fff3e0] font-semibold transition"
                        >
                          🎯 Full MDCAT + NUMS
                        </a>

                        <a
                          href="/tests/mock-tests/half-syllabus"
                          className="block px-3 py-2 rounded-lg hover:bg-[#fff3e0] font-semibold transition"
                        >
                          📚 Half Syllabus
                        </a>

                        <a
                          href="/tests/mock-tests/full-book"
                          className="block px-3 py-2 rounded-lg hover:bg-[#fff3e0] font-semibold transition"
                        >
                          📖 Full Book Mock
                        </a>

                        <a
                          href="/tests/mock-tests/subject-wise"
                          className="block px-3 py-2 rounded-lg hover:bg-[#fff3e0] font-semibold transition"
                        >
                          🧪 Subject-wise Mock
                        </a>

                        <a
                          href="/tests/mock-tests/nums"
                          className="block px-3 py-2 rounded-lg hover:bg-[#fff3e0] font-semibold transition"
                        >
                          🏆 NUMS
                        </a>
                      </div>
                    </div>
                  </div>

                  {/* PAST PAPERS */}
                  <div className="mt-6 pt-5 border-t border-gray-200">
                    <div className="bg-gradient-to-r from-[#fff3e0] to-[#fff8ef] border-2 border-[#ff9800] rounded-xl p-4 shadow-md">
                      <div className="flex items-center justify-between mb-3">
                        <h3 className="text-[#0b1e39] font-black text-sm uppercase tracking-wide">
                          📄 Past Papers
                        </h3>

                        <span className="bg-[#ff9800] text-[#0b1e39] text-[10px] font-black px-2 py-1 rounded-full uppercase">
                          ⭐ Important
                        </span>
                      </div>

                      <p className="text-xs text-zinc-600 mb-3">
                        Practice previous MDCAT papers from major examination
                        boards.
                      </p>

                      <div className="grid grid-cols-2 md:grid-cols-5 gap-2">
                        <a
                          href="/tests/mock-tests/past-papers/siba"
                          className="px-3 py-2.5 rounded-lg bg-white border border-[#ffd08a] hover:bg-[#ff9800] hover:text-[#0b1e39] text-sm font-bold text-center transition shadow-sm"
                        >
                          SIBA
                        </a>

                        <a
                          href="/tests/mock-tests/past-papers/kmu"
                          className="px-3 py-2.5 rounded-lg bg-white border border-[#ffd08a] hover:bg-[#ff9800] hover:text-[#0b1e39] text-sm font-bold text-center transition shadow-sm"
                        >
                          KMU
                        </a>

                        <a
                          href="/tests/mock-tests/past-papers/uhs"
                          className="px-3 py-2.5 rounded-lg bg-white border border-[#ffd08a] hover:bg-[#ff9800] hover:text-[#0b1e39] text-sm font-bold text-center transition shadow-sm"
                        >
                          UHS
                        </a>

                        <a
                          href="/tests/mock-tests/past-papers/szambu"
                          className="px-3 py-2.5 rounded-lg bg-white border border-[#ffd08a] hover:bg-[#ff9800] hover:text-[#0b1e39] text-sm font-bold text-center transition shadow-sm"
                        >
                          SZABMU
                        </a>

                        <a
                          href="/tests/mock-tests/past-papers/bumhs"
                          className="px-3 py-2.5 rounded-lg bg-white border border-[#ffd08a] hover:bg-[#ff9800] hover:text-[#0b1e39] text-sm font-bold text-center transition shadow-sm"
                        >
                          BUMHS
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* LECTURES DROPDOWN */}
          <div
            className="relative"
            onMouseEnter={() => setLecturesOpen(true)}
            onMouseLeave={() => setLecturesOpen(false)}
          >
            <button
              type="button"
              onClick={() => setLecturesOpen((prev) => !prev)}
              className="flex items-center gap-1 font-semibold text-[#cdd6e6] hover:text-[#ff9800] transition"
            >
              Lectures
              <span className="text-xs">▼</span>
            </button>

            {lecturesOpen && (
              <div className="absolute right-[-30px] top-full pt-3 z-50">
                <div className="w-[320px] max-w-[calc(100vw-24px)] bg-white text-[#0b1e39] rounded-2xl shadow-2xl border border-gray-200 p-5">
                  <h3 className="text-[#ff9800] font-black text-sm uppercase tracking-wide mb-3">
                    🎓 Choose Your Subject
                  </h3>

                  <div className="space-y-1">

                    <a
                      href="/lectures/Biology"
                      className="block px-3 py-3 rounded-lg hover:bg-[#fff3e0] font-semibold transition"
                    >
                      🧬 Biology
                    </a>

                    <a
                      href="/lectures/Physics"
                      className="block px-3 py-3 rounded-lg hover:bg-[#fff3e0] font-semibold transition"
                    >
                      ⚡ Physics
                    </a>

                    <a
                      href="/lectures/Chemistry"
                      className="block px-3 py-3 rounded-lg hover:bg-[#fff3e0] font-semibold transition"
                    >
                      ⚗️ Chemistry
                    </a>

                    <a
                      href="/lectures/English"
                      className="block px-3 py-3 rounded-lg hover:bg-[#fff3e0] font-semibold transition"
                    >
                      📖 English
                    </a>

                    <a
                      href="/lectures/Logical-Reasoning"
                      className="block px-3 py-3 rounded-lg hover:bg-[#fff3e0] font-semibold transition"
                    >
                      🧠 Logical Reasoning
                    </a>

                  </div>
                </div>
              </div>
            )}
          </div>

          <a
            href="/analytics"
            className="font-semibold text-[#cdd6e6] hover:text-[#ff9800] transition"
          >
            Analytics
          </a>

          <a
            href="/#score-predictor"
            className="font-semibold text-[#cdd6e6] hover:text-[#ff9800] transition"
          >
            Score Predictor
          </a>

          <a
            href="/mdcat-updates"
            className="font-semibold text-[#cdd6e6] hover:text-[#ff9800] transition"
          >
            MDCAT Updates
          </a>

          <a
            href="https://chat.whatsapp.com/Dpv8KqPnCps0Q9mRiflBzr"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[#25D366] hover:bg-[#1ebe5d] text-white font-bold px-5 py-2 rounded-full shadow transition flex items-center gap-2"
          >
            <span>☎️</span>
            WhatsApp Group
          </a>

          {user ? (
            <div className="flex items-center gap-3">
              <span className="text-white font-semibold">
                👋 Welcome,{" "}
                <span className="text-[#ff9800]">
                  {user.user_metadata?.full_name || "Student"}
                </span>
              </span>

              <div className="flex items-center gap-2">
  <button
    onClick={handleLogout}
    className="bg-[#ff9800] hover:bg-[#e38000] text-[#0b1e39] transition-colors font-semibold px-5 py-2 rounded-full shadow"
  >
    Logout
  </button>

  <button
    onClick={() => {
      setDeleteConfirmation("");
      setDeleteError("");
      setDeleteModalOpen(true);
    }}
    className="bg-red-600 hover:bg-red-700 text-white transition-colors font-semibold px-4 py-2 rounded-full shadow"
  >
    Delete Account
  </button>
</div>
            </div>
          ) : (
            <button
              onClick={handleLogin}
              className="bg-[#ff9800] hover:bg-[#e38000] text-[#0b1e39] transition-colors font-semibold px-5 py-2 rounded-full shadow"
            >
              Login
            </button>
          )}
        </nav>

        {/* MOBILE HAMBURGER */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden w-11 h-11 rounded-xl bg-[#ff9800] text-[#0b1e39] flex items-center justify-center text-2xl font-black shadow-lg"
          aria-label="Open menu"
        >
          {menuOpen ? "✕" : "☰"}
        </button>
      </div>

      {/* MOBILE MENU */}
      {menuOpen && (
        <div className="md:hidden bg-[#102747] border-t border-[#294363] shadow-2xl">
          <div className="px-4 py-5 space-y-2">
            {/* HOME */}
            <a
              href="/"
              onClick={() => setMenuOpen(false)}
              className="block bg-[#173355] px-4 py-3 rounded-xl font-semibold hover:bg-[#214466] transition"
            >
              🏠 Home
            </a>

            {/* TESTS */}
            <div>
              <button
                onClick={() => setTestsOpen(!testsOpen)}
                className="w-full flex items-center justify-between bg-[#173355] px-4 py-3 rounded-xl font-bold hover:bg-[#214466] transition"
              >
                <span>📝 Tests</span>
                <span
                  className={`transition-transform ${testsOpen ? "rotate-180" : ""
                    }`}
                >
                  ▼
                </span>
              </button>

              {testsOpen && (
                <div className="mt-2 ml-2 border-l-2 border-[#ff9800] pl-3 space-y-4">
                  {/* SUBJECTS */}
                  <div>
                    <p className="text-[#ff9800] font-black text-xs uppercase tracking-wide mb-2">
                      📚 Subjects
                    </p>

                    <div className="grid grid-cols-2 gap-2">
                      <a
                        href="/tests/Biology"
                        onClick={() => setMenuOpen(false)}
                        className="bg-[#1b3b60] p-3 rounded-lg font-semibold"
                      >
                        🧬 Biology
                      </a>

                      <a
                        href="/tests/Chemistry"
                        onClick={() => setMenuOpen(false)}
                        className="bg-[#1b3b60] p-3 rounded-lg font-semibold"
                      >
                        ⚗️ Chemistry
                      </a>

                      <a
                        href="/tests/Physics"
                        onClick={() => setMenuOpen(false)}
                        className="bg-[#1b3b60] p-3 rounded-lg font-semibold"
                      >
                        ⚡ Physics
                      </a>

                      <a
                        href="/tests/English"
                        onClick={() => setMenuOpen(false)}
                        className="bg-[#1b3b60] p-3 rounded-lg font-semibold"
                      >
                        📖 English
                      </a>

                      <a
                        href="/tests/Logical-Reasoning"
                        onClick={() => setMenuOpen(false)}
                        className="col-span-2 bg-[#1b3b60] p-3 rounded-lg font-semibold"
                      >
                        🧠 Logical Reasoning
                      </a>
                    </div>
                  </div>

                  {/* MOCK TESTS */}
                  <div>
                    <p className="text-[#ff9800] font-black text-xs uppercase tracking-wide mb-2">
                      📝 Mock Tests
                    </p>

                    <div className="space-y-2">
                      <a
                        href="/tests/mock-tests"
                        onClick={() => setMenuOpen(false)}
                        className="block bg-[#1b3b60] p-3 rounded-lg font-semibold"
                      >
                        🎯 Full MDCAT + NUMS
                      </a>

                      <a
                        href="/tests/mock-tests/half-syllabus"
                        onClick={() => setMenuOpen(false)}
                        className="block bg-[#1b3b60] p-3 rounded-lg font-semibold"
                      >
                        📚 Half Syllabus
                      </a>

                      <a
                        href="/tests/mock-tests/full-book"
                        onClick={() => setMenuOpen(false)}
                        className="block bg-[#1b3b60] p-3 rounded-lg font-semibold"
                      >
                        📖 Full Book Mock
                      </a>

                      <a
                        href="/tests/mock-tests/subject-wise"
                        onClick={() => setMenuOpen(false)}
                        className="block bg-[#1b3b60] p-3 rounded-lg font-semibold"
                      >
                        🧪 Subject-wise Mock
                      </a>

                      <a
                        href="/tests/mock-tests/nums"
                        onClick={() => setMenuOpen(false)}
                        className="block bg-[#1b3b60] p-3 rounded-lg font-semibold"
                      >
                        🏆 NUMS
                      </a>
                    </div>
                  </div>

                  {/* PAST PAPERS */}
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <p className="text-[#ff9800] font-black text-xs uppercase tracking-wide">
                        📄 Past Papers
                      </p>

                      <span className="text-[9px] bg-[#ff9800] text-[#0b1e39] px-2 py-1 rounded-full font-black">
                        IMPORTANT
                      </span>
                    </div>

                    <p className="text-xs text-[#b9c7da] mb-2">
                      Previous MDCAT papers from major examination boards.
                    </p>

                    <div className="grid grid-cols-2 gap-2">
                      <a
                        href="/tests/mock-tests/past-papers/siba"
                        onClick={() => setMenuOpen(false)}
                        className="bg-[#ff9800] text-[#0b1e39] p-3 rounded-lg font-black text-center"
                      >
                        SIBA
                      </a>

                      <a
                        href="/tests/mock-tests/past-papers/kmu"
                        onClick={() => setMenuOpen(false)}
                        className="bg-[#ff9800] text-[#0b1e39] p-3 rounded-lg font-black text-center"
                      >
                        KMU
                      </a>

                      <a
                        href="/tests/mock-tests/past-papers/uhs"
                        onClick={() => setMenuOpen(false)}
                        className="bg-[#ff9800] text-[#0b1e39] p-3 rounded-lg font-black text-center"
                      >
                        UHS
                      </a>

                      <a
                        href="/tests/mock-tests/past-papers/szambu"
                        onClick={() => setMenuOpen(false)}
                        className="bg-[#ff9800] text-[#0b1e39] p-3 rounded-lg font-black text-center"
                      >
                        SZABMU
                      </a>

                      <a
                        href="/tests/mock-tests/past-papers/bumhs"
                        onClick={() => setMenuOpen(false)}
                        className="col-span-2 bg-[#ff9800] text-[#0b1e39] p-3 rounded-lg font-black text-center"
                      >
                        BUMHS
                      </a>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* MOBILE LECTURES DROPDOWN */}
            <div className="rounded-xl overflow-hidden">
              <button
                type="button"
                onClick={() => setLecturesOpen((prev) => !prev)}
                className="w-full flex items-center justify-between bg-[#173355] px-4 py-3 rounded-xl font-semibold hover:bg-[#214466] transition"
              >
                <span>🎥 Lectures</span>
                <span className="text-xs">
                  {lecturesOpen ? "▲" : "▼"}
                </span>
              </button>

              {lecturesOpen && (
                <div className="mt-2 ml-2 space-y-1">

                  <a
                    href="/lectures/Biology"
                    onClick={() => setMenuOpen(false)}
                    className="block bg-[#214466] px-4 py-3 rounded-lg font-semibold hover:bg-[#2b5278] transition"
                  >
                    🧬 Biology
                  </a>

                  <a
                    href="/lectures/Physics"
                    onClick={() => setMenuOpen(false)}
                    className="block bg-[#214466] px-4 py-3 rounded-lg font-semibold hover:bg-[#2b5278] transition"
                  >
                    ⚡ Physics
                  </a>

                  <a
                    href="/lectures/Chemistry"
                    onClick={() => setMenuOpen(false)}
                    className="block bg-[#214466] px-4 py-3 rounded-lg font-semibold hover:bg-[#2b5278] transition"
                  >
                    ⚗️ Chemistry
                  </a>

                  <a
                    href="/lectures/English"
                    onClick={() => setMenuOpen(false)}
                    className="block bg-[#214466] px-4 py-3 rounded-lg font-semibold hover:bg-[#2b5278] transition"
                  >
                    📖 English
                  </a>

                  <a
                    href="/lectures/Logical-Reasoning"
                    onClick={() => setMenuOpen(false)}
                    className="block bg-[#214466] px-4 py-3 rounded-lg font-semibold hover:bg-[#2b5278] transition"
                  >
                    🧠 Logical Reasoning
                  </a>

                </div>
              )}
            </div>

            {/* OTHER MOBILE NAV ITEMS */}
            <a
              href="/analytics"
              onClick={() => setMenuOpen(false)}
              className="block bg-[#173355] px-4 py-3 rounded-xl font-semibold hover:bg-[#214466] transition"
            >
              📈 Analytics
            </a>

            <a
              href="/#score-predictor"
              onClick={() => setMenuOpen(false)}
              className="block bg-[#173355] px-4 py-3 rounded-xl font-semibold hover:bg-[#214466] transition"
            >
              📊 Score Predictor
            </a>

            <a
              href="/mdcat-updates"
              onClick={() => setMenuOpen(false)}
              className="block bg-[#173355] px-4 py-3 rounded-xl font-semibold hover:bg-[#214466] transition"
            >
              📰 MDCAT Updates
            </a>

            <a
              href="https://chat.whatsapp.com/Dpv8KqPnCps0Q9mRiflBzr"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#25D366] hover:bg-[#1ebe5d] text-white font-bold px-5 py-2 rounded-full shadow transition flex items-center gap-2"
            >
              <span>💬</span>
              WhatsApp Group
            </a>

            {user ? (
              <div className="space-y-2 pt-2">
                <p className="px-4 text-sm font-semibold text-[#cdd6e6]">
                  👋 Welcome,{" "}
                  <span className="text-[#ff9800]">
                    {user.user_metadata?.full_name || "Student"}
                  </span>
                </p>

                <div className="flex gap-2">
  <button
    onClick={handleLogout}
    className="flex-1 bg-[#ff9800] hover:bg-[#e38000] text-[#0b1e39] font-semibold py-3 rounded-xl shadow"
  >
    Logout
  </button>

  <button
    onClick={() => {
      setDeleteConfirmation("");
      setDeleteError("");
      setDeleteModalOpen(true);
    }}
    className="flex-1 bg-red-600 hover:bg-red-700 text-white font-semibold py-3 rounded-xl shadow"
  >
    Delete Account
  </button>
</div>
              </div>
            ) : (
              <button
                onClick={handleLogin}
                className="w-full bg-[#ff9800] hover:bg-[#e38000] text-[#0b1e39] font-semibold py-3 rounded-xl shadow"
              >
                Login
              </button>
            )}
          </div>
        </div>
            )}

            {/* DELETE ACCOUNT CONFIRMATION MODAL */}
            {deleteModalOpen && (
              <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 px-4">
                <div className="w-full max-w-md bg-white text-[#0b1e39] rounded-2xl shadow-2xl p-6">
      
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-12 h-12 bg-red-100 text-red-600 rounded-full flex items-center justify-center text-2xl">
                      ⚠️
                    </div>
      
                    <div>
                      <h2 className="text-xl font-black">
                        Delete Account
                      </h2>
                      <p className="text-sm text-red-600 font-semibold">
                        Permanent action
                      </p>
                    </div>
                  </div>
      
                  <p className="text-sm text-gray-600 leading-relaxed mb-4">
                    Are you sure you want to permanently delete your
                    Studying Tactics account?
                  </p>
      
                  <div className="bg-red-50 border border-red-200 rounded-xl p-4 mb-4">
                    <p className="text-sm text-red-800 font-semibold mb-2">
                      The following data will be deleted:
                    </p>
      
                    <ul className="text-sm text-red-700 list-disc pl-5 space-y-1">
                      <li>Your student profile</li>
                      <li>Your test results and attempts</li>
                      <li>Your daily question history</li>
                      <li>Your question reports</li>
                      <li>Your login account</li>
                    </ul>
      
                    <p className="text-xs text-red-700 mt-3 font-semibold">
                      This action cannot be undone.
                    </p>
                  </div>
      
                  <label className="block text-sm font-bold mb-2">
                    Type DELETE to confirm:
                  </label>
      
                  <input
                    type="text"
                    value={deleteConfirmation}
                    onChange={(e) => setDeleteConfirmation(e.target.value)}
                    placeholder="Type DELETE"
                    disabled={deleting}
                    className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:border-red-500 mb-3"
                  />
      
                  {deleteError && (
                    <p className="text-sm text-red-600 mb-3">
                      {deleteError}
                    </p>
                  )}
      
                  <div className="flex gap-3 mt-4">
                    <button
                      onClick={() => {
                        setDeleteModalOpen(false);
                        setDeleteConfirmation("");
                        setDeleteError("");
                      }}
                      disabled={deleting}
                      className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-800 font-bold py-3 rounded-xl disabled:opacity-50"
                    >
                      Cancel
                    </button>
      
                    <button
                      onClick={handleDeleteAccount}
                      disabled={deleteConfirmation !== "DELETE" || deleting}
                      className="flex-1 bg-red-600 hover:bg-red-700 text-white font-bold py-3 rounded-xl disabled:opacity-40 disabled:cursor-not-allowed"
                    >
                      {deleting ? "Deleting..." : "Delete Account"}
                    </button>
                  </div>
      
                </div>
              </div>
            )}
      
          </header>
        );
      }