"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";

export default function LoginPage() {
  const router = useRouter();

  const [studentId, setStudentId] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);


  const handleLogin = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {

    e.preventDefault();


    if (!studentId || !password) {
      alert("กรุณากรอกข้อมูลให้ครบ");
      return;
    }


    setLoading(true);


    const fakeEmail = `${studentId}@klaengm4.com`;


    const { error } =
      await supabase.auth.signInWithPassword({
        email: fakeEmail,
        password,
      });


    setLoading(false);


    if (error) {
      alert(error.message);
      return;
    }


    router.push("/dashboard");

  };



  return (

    <main className="
      min-h-screen
      flex
      items-center
      justify-center
      bg-gradient-to-br
      from-pink-100
      via-purple-100
      to-blue-100
      px-5
      relative
      overflow-hidden
    ">


      {/* Decoration */}

      <div className="
        absolute
        top-20
        left-10
        text-5xl
        opacity-40
      ">
        ✦
      </div>


      <div className="
        absolute
        bottom-20
        right-10
        text-5xl
        opacity-40
      ">
        🎀
      </div>




      <div className="
        w-full
        max-w-md
        rounded-[2rem]
        bg-white/70
        backdrop-blur-xl
        shadow-2xl
        border
        border-pink-200
        p-8
      ">


        <h1 className="
          text-3xl
          font-extrabold
          text-center
          bg-gradient-to-r
          from-pink-500
          via-purple-500
          to-blue-500
          bg-clip-text
          text-transparent
        ">
          🎀 เข้าสู่ระบบ
        </h1>


        <p className="
          text-center
          text-gray-500
          mt-3
          mb-8
        ">
          Klaeng M.4 Share ✦
        </p>



        <form
          onSubmit={handleLogin}
          className="space-y-5"
        >


          <div>

            <label className="
              block
              text-sm
              font-semibold
              text-purple-700
              mb-2
            ">
              🎓 เลขประจำตัวนักเรียน
            </label>


            <input
              type="text"
              inputMode="numeric"
              maxLength={10}
              value={studentId}
              onChange={(e)=>
                setStudentId(
                  e.target.value.replace(/\D/g,"")
                )
              }
              placeholder="เช่น 68123456"
              className="
                w-full
                rounded-2xl
                border
                border-pink-200
                bg-white
                px-4
                py-3
                focus:outline-none
                focus:ring-2
                focus:ring-pink-300
              "
            />

          </div>




          <div>

            <label className="
              block
              text-sm
              font-semibold
              text-purple-700
              mb-2
            ">
              🔒 รหัสผ่าน
            </label>


            <input
              type="password"
              value={password}
              onChange={(e)=>
                setPassword(e.target.value)
              }
              placeholder="********"
              className="
                w-full
                rounded-2xl
                border
                border-pink-200
                bg-white
                px-4
                py-3
                focus:outline-none
                focus:ring-2
                focus:ring-pink-300
              "
            />

          </div>




          <button
            type="submit"
            disabled={loading}
            className="
              w-full
              rounded-2xl
              bg-gradient-to-r
              from-pink-500
              via-purple-500
              to-blue-500
              py-3
              text-white
              font-bold
              shadow-lg
              hover:scale-105
              transition
              disabled:opacity-50
            "
          >

            {loading
              ? "กำลังเข้าสู่ระบบ..."
              : "✨ เข้าสู่ระบบ"}

          </button>


        </form>



        <p className="
          mt-7
          text-center
          text-sm
          text-gray-600
        ">

          ยังไม่มีบัญชี?{" "}

          <Link
            href="/register"
            className="
              font-bold
              text-pink-500
              hover:underline
            "
          >
            สมัครสมาชิก
          </Link>

        </p>


      </div>


    </main>

  );
}