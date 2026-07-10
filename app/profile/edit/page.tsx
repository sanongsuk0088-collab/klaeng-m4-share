"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { useRouter } from "next/navigation";

export default function EditProfilePage() {
  const router = useRouter();

  const [username, setUsername] = useState("");
  const [studentId, setStudentId] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    loadProfile();
  }, []);

  async function loadProfile() {
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      router.push("/login");
      return;
    }

    const { data, error } = await supabase
      .from("students")
      .select("username, student_id")
      .eq("id", user.id)
      .single();

    if (error) {
      setError("ไม่สามารถโหลดข้อมูลโปรไฟล์ได้");
    }

    if (data) {
      setUsername(data.username);
      setStudentId(data.student_id);
    }

    setLoading(false);
  }

  async function saveProfile() {
    if (!username.trim()) {
      setError("กรุณากรอก Username");
      return;
    }

    setSaving(true);
    setError("");

    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      router.push("/login");
      return;
    }

    const { error } = await supabase
      .from("students")
      .update({
        username: username.trim(),
      })
      .eq("id", user.id);

    if (error) {
      setError("บันทึกไม่สำเร็จ กรุณาลองใหม่");
      setSaving(false);
      return;
    }

    router.push("/profile");
  }

  if (loading) {
    return (
      <main className="min-h-screen flex items-center justify-center bg-gradient-to-b from-pink-100 via-purple-100 to-blue-100">
        <p className="text-pink-500 font-semibold">
          กำลังโหลดโปรไฟล์ ✨
        </p>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gradient-to-b from-pink-100 via-purple-100 to-blue-100 px-4 py-8">

      <div className="max-w-xl mx-auto">

        <button
          onClick={() => router.push("/profile")}
          className="mb-5 text-purple-600 font-semibold"
        >
          ← กลับไปหน้าโปรไฟล์
        </button>

        <div className="
          bg-white/70
          backdrop-blur-xl
          rounded-3xl
          shadow-xl
          p-6
          sm:p-8
          border
          border-white
        ">

          <h1 className="
            text-2xl
            sm:text-3xl
            font-bold
            text-pink-600
            mb-6
          ">
            🎀 แก้ไขโปรไฟล์
          </h1>


          {error && (
            <div className="
              mb-5
              rounded-2xl
              bg-red-100
              text-red-600
              px-4
              py-3
              text-sm
            ">
              {error}
            </div>
          )}


          <label className="block mb-2 font-semibold text-purple-700">
            Username
          </label>

          <input
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="ใส่ชื่อที่ต้องการแสดง"
            className="
              w-full
              rounded-2xl
              border
              border-pink-300
              px-4
              py-3
              mb-6
              outline-none
              focus:ring-2
              focus:ring-pink-300
            "
          />


          <label className="block mb-2 font-semibold text-purple-700">
            Student ID
          </label>

          <input
            value={studentId}
            disabled
            className="
              w-full
              rounded-2xl
              border
              border-gray-300
              px-4
              py-3
              bg-gray-100
              text-gray-500
            "
          />


          <button
            onClick={saveProfile}
            disabled={saving}
            className="
              mt-6
              w-full
              rounded-2xl
              bg-gradient-to-r
              from-pink-400
              via-purple-400
              to-blue-400
              text-white
              py-3
              font-bold
              disabled:opacity-60
            "
          >
            {saving ? "กำลังบันทึก..." : "บันทึกโปรไฟล์ ✨"}
          </button>

        </div>

      </div>

    </main>
  );
}