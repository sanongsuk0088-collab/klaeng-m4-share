"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";

export default function Navbar() {
  const router = useRouter();


  async function handleLogout() {
    await supabase.auth.signOut();
    router.push("/login");
  }


  return (
    <nav
      className="
      sticky
      top-0
      z-50
      border-b
      border-pink-200
      bg-white/70
      backdrop-blur-xl
      shadow-lg
      "
    >

      <div
        className="
        mx-auto
        max-w-7xl
        px-4
        py-3
        sm:px-6
        sm:py-4
        "
      >


        <div
          className="
          flex
          flex-col
          gap-3
          md:flex-row
          md:items-center
          md:justify-between
          "
        >


          {/* Logo */}

          <Link
            href="/"
            className="
            text-xl
            sm:text-2xl
            font-extrabold
            text-center
            bg-gradient-to-r
            from-pink-500
            via-purple-500
            to-blue-500
            bg-clip-text
            text-transparent
            "
          >
            🎀 Klaeng M.4 Share ✦
          </Link>




          {/* Menu */}

          <div
            className="
            grid
            grid-cols-2
            gap-2
            w-full
            sm:flex
            sm:flex-wrap
            sm:justify-center
            md:w-auto
            "
          >


            <Link
              href="/"
              className="
              rounded-full
              bg-pink-50
              px-3
              py-2
              text-center
              text-sm
              text-pink-600
              hover:bg-pink-200
              "
            >
              🏠 หน้าแรก
            </Link>




            <Link
              href="/upload"
              className="
              rounded-full
              bg-purple-50
              px-3
              py-2
              text-center
              text-sm
              text-purple-600
              hover:bg-purple-200
              "
            >
              📄 แชร์สรุป
            </Link>




            <Link
              href="/profile"
              className="
              rounded-full
              bg-blue-50
              px-3
              py-2
              text-center
              text-sm
              text-blue-600
              hover:bg-blue-200
              "
            >
              👤 โปรไฟล์
            </Link>




            <button
              onClick={handleLogout}
              className="
              rounded-full
              bg-gradient-to-r
              from-pink-500
              via-purple-500
              to-blue-500
              px-3
              py-2
              text-sm
              text-white
              shadow-md
              "
            >
              🚪 ออก
            </button>


          </div>


        </div>


      </div>


    </nav>
  );
}