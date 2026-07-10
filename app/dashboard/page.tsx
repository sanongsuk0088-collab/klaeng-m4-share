"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";
import Link from "next/link";

export default function DashboardPage() {
  const router = useRouter();

  const [username, setUsername] = useState("");

  useEffect(() => {
    checkUser();
  }, []);

  async function checkUser() {
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      router.push("/login");
      return;
    }

    const { data } = await supabase
      .from("students")
      .select("username")
      .eq("id", user.id)
      .single();

    if (data) {
      setUsername(data.username);
    }
  }

  async function logout() {
    await supabase.auth.signOut();
    router.push("/login");
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-pink-100 via-purple-100 to-blue-100">

      <nav className="flex justify-between items-center px-8 py-5">
        <h1 className="text-2xl font-bold text-pink-600">
          🎀 Klaeng M.4 แชร์สรุป
        </h1>

        <button
          onClick={logout}
          className="rounded-full bg-pink-500 px-5 py-2 text-white hover:bg-pink-600"
        >
          ออกจากระบบ
        </button>
      </nav>

      <section className="max-w-5xl mx-auto mt-12 rounded-3xl bg-white/80 p-10 shadow-xl">

        <h2 className="text-3xl font-bold text-pink-600">
          ยินดีต้อนรับ 👋
        </h2>

        <p className="mt-4 text-lg">
          <span className="font-bold">{username}</span>
          {" "}เข้าสู่ระบบเรียบร้อยแล้ว
        </p>

       <div className="mt-8">
          <Link
            href="/upload"
            className="inline-block rounded-xl bg-pink-500 px-6 py-3 text-white font-semibold hover:bg-pink-600 transition"
        >
          📄 อัปโหลดสรุป
        </Link>
        </div>

      </section>

    </main>
  );
}