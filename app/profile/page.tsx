"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";

import Loading from "@/components/Loading";
import EmptyState from "@/components/EmptyState";
import PostCard from "@/components/PostCard";

type ProfileUser = {
  username: string;
  student_id: string;
  created_at: string;
};

type Post = {
  id: string;
  title: string;
  subject: string;
  description: string;
  file_url: string;
  created_at: string;
};

export default function ProfilePage() {
  const router = useRouter();

  const [user, setUser] = useState<ProfileUser | null>(null);
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadProfile();
  }, []);

  async function loadProfile() {
    setLoading(true);

    const {
      data: { user: authUser },
    } = await supabase.auth.getUser();

    if (!authUser) {
      router.push("/login");
      return;
    }

    const { data: student } = await supabase
      .from("students")
      .select("username, student_id, created_at")
      .eq("id", authUser.id)
      .single();

    if (student) {
      setUser(student);
    }


    const { data: userPosts } = await supabase
      .from("posts")
      .select("*")
      .eq("user_id", authUser.id)
      .order("created_at", {
        ascending: false,
      });


    if (userPosts) {
      setPosts(userPosts);
    }

    setLoading(false);
  }


  async function logout() {
    await supabase.auth.signOut();
    router.push("/login");
  }


  if (loading) {
    return <Loading />;
  }


  return (
    <main className="
      min-h-screen
      bg-gradient-to-b
      from-pink-100
      via-purple-100
      to-blue-100
      px-4
      py-8
      sm:px-6
    ">

      <section className="mx-auto max-w-4xl">


        <div className="
          rounded-3xl
          bg-white/70
          backdrop-blur-xl
          border
          border-white
          shadow-xl
          p-5
          sm:p-8
        ">


          <div className="text-center">


            <div className="
              mx-auto
              flex
              h-24
              w-24
              items-center
              justify-center
              rounded-full
              bg-gradient-to-r
              from-pink-400
              via-purple-400
              to-blue-400
              text-4xl
            ">
              🎀
            </div>


            <h1 className="
              mt-5
              text-2xl
              sm:text-3xl
              font-bold
              text-purple-700
            ">
              {user?.username}
            </h1>


            <p className="mt-2 text-gray-600">
              🎓 รหัสนักเรียน : {user?.student_id}
            </p>


            <p className="text-sm text-gray-500">
              สมัครเมื่อ :{" "}
              {user &&
                new Date(user.created_at).toLocaleDateString("th-TH")}
            </p>



            <div className="
              mt-6
              flex
              flex-col
              sm:flex-row
              justify-center
              gap-3
            ">


              <button
                onClick={() => router.push("/profile/edit")}
                className="
                  rounded-full
                  bg-gradient-to-r
                  from-pink-400
                  to-purple-400
                  px-6
                  py-3
                  text-white
                  font-semibold
                "
              >
                ✏️ แก้ไขโปรไฟล์
              </button>



              <button
                onClick={logout}
                className="
                  rounded-full
                  bg-white
                  border
                  border-pink-300
                  px-6
                  py-3
                  text-pink-600
                  font-semibold
                "
              >
                ออกจากระบบ
              </button>


            </div>


          </div>


        </div>




        <div className="
          mt-6
          grid
          grid-cols-1
          sm:grid-cols-3
          gap-4
        ">


          <StatCard
            icon="📚"
            title="สรุปที่โพสต์"
            value={posts.length}
          />


          <StatCard
            icon="❤️"
            title="ไลก์ที่ได้รับ"
            value="-"
          />


          <StatCard
            icon="⬇️"
            title="ดาวน์โหลด"
            value="-"
          />


        </div>




        <div className="mt-8">


          <h2 className="
            mb-5
            text-xl
            sm:text-2xl
            font-bold
            text-purple-700
          ">
            ✨ สรุปบทเรียนของฉัน
          </h2>



          {
            posts.length === 0 ? (
              <EmptyState />
            ) : (

              <div className="space-y-5">

                {posts.map((post)=>(
                  <PostCard
                    key={post.id}
                    post={post}
                  />
                ))}

              </div>

            )
          }


        </div>


      </section>


    </main>
  );
}



function StatCard({
  icon,
  title,
  value,
}: {
  icon:string;
  title:string;
  value:string | number;
}) {

  return (
    <div className="
      rounded-3xl
      bg-white/80
      p-5
      text-center
      shadow-md
    ">

      <p className="text-3xl">
        {icon}
      </p>

      <h3 className="
        mt-2
        text-2xl
        font-bold
        text-purple-700
      ">
        {value}
      </h3>

      <p className="text-gray-600">
        {title}
      </p>

    </div>
  );
}