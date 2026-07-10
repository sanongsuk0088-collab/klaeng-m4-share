"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";

export default function RegisterPage() {
  const router = useRouter();

  const [username, setUsername] = useState("");
  const [studentId, setStudentId] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);


  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!username || !studentId || !password) {
      alert("กรุณากรอกข้อมูลให้ครบ");
      return;
    }

    if (studentId.length !== 5) {
      alert("เลขประจำตัวนักเรียนต้องมี 5 หลัก");
      return;
    }

    if (password !== confirmPassword) {
      alert("รหัสผ่านไม่ตรงกัน");
      return;
    }

    setLoading(true);

    const fakeEmail = `${studentId}@klaengm4.com`;

    const { data, error } = await supabase.auth.signUp({
      email: fakeEmail,
      password,
    });


    if (error) {
      alert(error.message);
      setLoading(false);
      return;
    }


    const { error: insertError } = await supabase
      .from("students")
      .insert({
        id: data.user?.id,
        username,
        student_id: studentId,
      });


    if (insertError) {
      console.error(insertError);
      alert(insertError.message);
      setLoading(false);
      return;
    }


    alert("🎀 สมัครสมาชิกสำเร็จ");
    router.push("/login");

  };


  return (
    <main className="
      min-h-screen 
      bg-gradient-to-br 
      from-pink-200 
      via-purple-200 
      to-blue-200
      flex 
      items-center 
      justify-center 
      px-4
    ">


      <div className="
        w-full 
        max-w-md 
        rounded-[32px]
        bg-white/70
        backdrop-blur-xl
        shadow-2xl
        border
        border-white/60
        p-8
      ">


        <div className="text-center mb-8">

          <h1 className="
            text-4xl
            font-bold
            bg-gradient-to-r
            from-pink-500
            via-purple-500
            to-blue-500
            bg-clip-text
            text-transparent
          ">
            🎀 Join Klaeng M.4
          </h1>


          <p className="mt-3 text-gray-500">
            สร้างบัญชีเพื่อแชร์สรุปการเรียน ✨
          </p>

        </div>



        <form onSubmit={handleRegister} className="space-y-5">


          <div>
            <label className="text-sm font-semibold text-gray-700">
              Username
            </label>

            <input
              type="text"
              placeholder="ชื่อผู้ใช้"
              value={username}
              onChange={(e)=>setUsername(e.target.value)}
              className="
                mt-2
                w-full
                rounded-2xl
                border
                border-pink-200
                bg-white/80
                px-4
                py-3
                outline-none
                focus:ring-2
                focus:ring-pink-300
              "
            />
          </div>



          <div>
            <label className="text-sm font-semibold text-gray-700">
              Student ID
            </label>

            <input
              type="text"
              inputMode="numeric"
              maxLength={5}
              placeholder="เลขประจำตัวนักเรียน 5 หลัก"
              value={studentId}
              onChange={(e)=>
                setStudentId(
                  e.target.value.replace(/\D/g,"")
                )
              }
              className="
                mt-2
                w-full
                rounded-2xl
                border
                border-purple-200
                bg-white/80
                px-4
                py-3
                outline-none
                focus:ring-2
                focus:ring-purple-300
              "
            />
          </div>




          <div>
            <label className="text-sm font-semibold text-gray-700">
              Password
            </label>

            <input
              type="password"
              placeholder="รหัสผ่าน"
              value={password}
              onChange={(e)=>setPassword(e.target.value)}
              className="
                mt-2
                w-full
                rounded-2xl
                border
                border-blue-200
                bg-white/80
                px-4
                py-3
                outline-none
                focus:ring-2
                focus:ring-blue-300
              "
            />

          </div>




          <div>
            <label className="text-sm font-semibold text-gray-700">
              Confirm Password
            </label>

            <input
              type="password"
              placeholder="ยืนยันรหัสผ่าน"
              value={confirmPassword}
              onChange={(e)=>setConfirmPassword(e.target.value)}
              className="
                mt-2
                w-full
                rounded-2xl
                border
                border-pink-200
                bg-white/80
                px-4
                py-3
                outline-none
                focus:ring-2
                focus:ring-pink-300
              "
            />

          </div>




          <button
            disabled={loading}
            type="submit"
            className="
              w-full
              rounded-2xl
              py-3
              font-bold
              text-white
              bg-gradient-to-r
              from-pink-500
              via-purple-500
              to-blue-500
              shadow-lg
              transition
              hover:scale-[1.03]
              disabled:opacity-50
            "
          >

            {loading 
              ? "กำลังสมัคร..."
              : "✨ สมัครสมาชิก"
            }

          </button>


        </form>




        <p className="
          mt-6
          text-center
          text-sm
          text-gray-600
        ">

          มีบัญชีแล้ว?{" "}

          <Link
            href="/login"
            className="
              font-bold
              text-pink-500
              hover:underline
            "
          >
            เข้าสู่ระบบ
          </Link>

        </p>


      </div>


    </main>
  );
}