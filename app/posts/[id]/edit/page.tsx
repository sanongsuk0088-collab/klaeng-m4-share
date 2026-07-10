"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";

export default function EditPostPage() {

  const router = useRouter();
  const params = useParams();

  const id = params.id as string;


  const [title, setTitle] = useState("");
  const [subject, setSubject] = useState("");
  const [description, setDescription] = useState("");

  const [loading, setLoading] = useState(true);



  useEffect(() => {
    loadPost();
  }, []);



  async function loadPost() {

    const {
      data: { user },
    } = await supabase.auth.getUser();


    if (!user) {
      router.push("/login");
      return;
    }



    const { data: post } = await supabase
      .from("posts")
      .select("*")
      .eq("id", id)
      .single();



    if (!post) {
      router.push("/");
      return;
    }



    if (post.user_id !== user.id) {
      router.push("/");
      return;
    }



    setTitle(post.title);
    setSubject(post.subject);
    setDescription(post.description);

    setLoading(false);

  }





  async function updatePost() {


    const { error } = await supabase
      .from("posts")
      .update({
        title,
        subject,
        description,
      })
      .eq("id", id);



    if (!error) {
      router.push("/profile");
    }

  }





  if (loading) {

    return (
      <div className="min-h-screen flex items-center justify-center">
        กำลังโหลด...
      </div>
    );

  }




  return (

    <main className="
      min-h-screen
      bg-gradient-to-b
      from-pink-100
      via-purple-100
      to-blue-100
      p-6
    ">


      <div className="
        max-w-xl
        mx-auto
        bg-white/80
        rounded-3xl
        shadow-xl
        p-8
      ">


        <h1 className="
          text-3xl
          font-bold
          text-purple-700
          mb-6
          text-center
        ">
          ✏️ แก้ไขสรุปบทเรียน
        </h1>



        <input
          value={title}
          onChange={(e)=>setTitle(e.target.value)}
          className="
            w-full
            rounded-2xl
            border
            p-3
            mb-4
          "
          placeholder="ชื่อสรุป"
        />



        <input
          value={subject}
          onChange={(e)=>setSubject(e.target.value)}
          className="
            w-full
            rounded-2xl
            border
            p-3
            mb-4
          "
          placeholder="วิชา"
        />



        <textarea
          value={description}
          onChange={(e)=>setDescription(e.target.value)}
          className="
            w-full
            rounded-2xl
            border
            p-3
            h-32
            mb-5
          "
          placeholder="รายละเอียด"
        />



        <button
          onClick={updatePost}
          className="
            w-full
            rounded-2xl
            bg-gradient-to-r
            from-pink-500
            via-purple-500
            to-blue-500
            py-3
            text-white
            font-semibold
          "
        >
          💾 บันทึกการแก้ไข
        </button>


      </div>


    </main>

  );

}