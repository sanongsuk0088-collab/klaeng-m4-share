"use client";

import { useEffect, useMemo, useState } from "react";
import { supabase } from "@/lib/supabase";
import PostCard from "@/components/PostCard";

export default function HomePage() {
  const [posts, setPosts] = useState<any[]>([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);


  useEffect(() => {
    loadPosts();
  }, []);


  async function loadPosts() {
    const { data, error } = await supabase
      .from("posts")
      .select(`
        *,
        students(username)
      `)
      .order("created_at", {
        ascending: false,
      });


    if (!error && data) {
      setPosts(data);
    }


    setLoading(false);
  }



  const filteredPosts = useMemo(() => {

    const keyword = search.toLowerCase();


    return posts.filter((post) => {

      return (
        post.title?.toLowerCase().includes(keyword) ||
        post.subject?.toLowerCase().includes(keyword) ||
        post.description?.toLowerCase().includes(keyword)
      );

    });


  }, [posts, search]);



  if (loading) {
    return (
      <main
        className="
        min-h-screen
        flex
        items-center
        justify-center
        text-pink-500
        text-lg
        "
      >
        กำลังโหลด... 🎀
      </main>
    );
  }



  return (
    <main
      className="
      min-h-screen
      max-w-6xl
      mx-auto
      px-4
      py-6
      sm:px-6
      lg:px-8
      "
    >


      <h1
        className="
        text-3xl
        sm:text-4xl
        font-bold
        text-center
        text-pink-500
        mb-6
        sm:mb-8
        "
      >
        🎀 Klaeng M.4 แชร์สรุป
      </h1>



      <div className="mb-6">

        <input
          type="text"
          placeholder="🔍 ค้นหาสรุป..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="
          w-full
          rounded-2xl
          border
          border-pink-300
          bg-white
          px-4
          py-3
          text-sm
          sm:text-base
          shadow-sm
          outline-none
          focus:ring-2
          focus:ring-pink-400
          "
        />

      </div>




      {
        filteredPosts.length === 0 ? (

          <div
            className="
            text-center
            text-gray-400
            py-10
            "
          >
            ไม่พบสรุปที่ค้นหา 🥺
          </div>


        ) : (


          <div
            className="
            grid
            grid-cols-1
            sm:grid-cols-2
            lg:grid-cols-3
            gap-5
            sm:gap-6
            "
          >

            {
              filteredPosts.map((post) => (

                <PostCard
                  key={post.id}
                  post={post}
                />

              ))
            }


          </div>


        )
      }



    </main>
  );
}