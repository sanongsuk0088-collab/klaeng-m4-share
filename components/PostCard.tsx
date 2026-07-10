"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";

import SubjectBadge from "./SubjectBadge";

type Props = {
  post: any;
};

type Comment = {
  id: string;
  content: string;
  created_at: string;
  user_id: string;
  username?: string;
};


export default function PostCard({ post }: Props) {

  const router = useRouter();

  const [likes, setLikes] = useState(0);
  const [liked, setLiked] = useState(false);

  const [userId, setUserId] = useState<string | null>(null);
  const [isOwner, setIsOwner] = useState(false);

  const [comments, setComments] = useState<Comment[]>([]);
  const [commentText, setCommentText] = useState("");



  const createdAt = new Date(post.created_at)
    .toLocaleDateString("th-TH", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });



  useEffect(() => {
    loadData();
  }, []);



  async function loadData() {

    const {
      data: { user },
    } = await supabase.auth.getUser();



    if (user) {

      setUserId(user.id);

      if (post.user_id === user.id) {
        setIsOwner(true);
      }

    }




    const { data: likeData } = await supabase
      .from("likes")
      .select("*")
      .eq("post_id", post.id);



    if (likeData) {

      setLikes(likeData.length);


      if (user) {

        setLiked(
          likeData.some(
            (like) =>
              like.user_id === user.id
          )
        );

      }

    }




    const { data: commentData } = await supabase
      .from("comments")
      .select("*")
      .eq("post_id", post.id)
      .order("created_at", {
        ascending: true,
      });



    if (commentData) {


      const userIds =
        commentData.map(
          (comment) =>
            comment.user_id
        );



      const { data: students } =
        await supabase
          .from("students")
          .select("id, username")
          .in("id", userIds);



      const result =
        commentData.map(
          (comment) => ({
            ...comment,
            username:
              students?.find(
                (student) =>
                  student.id === comment.user_id
              )?.username ?? "นักเรียน",
          })
        );



      setComments(result);

    }

  }





  async function toggleLike() {

    if (!userId) return;



    if (liked) {


      await supabase
        .from("likes")
        .delete()
        .eq("post_id", post.id)
        .eq("user_id", userId);



      setLikes(
        (prev) => prev - 1
      );

      setLiked(false);



    } else {



      await supabase
        .from("likes")
        .insert({
          post_id: post.id,
          user_id: userId,
        });



      setLikes(
        (prev) => prev + 1
      );

      setLiked(true);

    }

  }





  async function addComment() {

    if (!commentText.trim() || !userId)
      return;



    await supabase
      .from("comments")
      .insert({
        post_id: post.id,
        user_id: userId,
        content: commentText,
      });



    setCommentText("");

    loadData();

  }






  async function deletePost() {


    const confirmDelete =
      confirm(
        "ต้องการลบสรุปนี้ใช่ไหม?"
      );



    if (!confirmDelete)
      return;



    const { error } =
      await supabase
        .from("posts")
        .delete()
        .eq("id", post.id);



    if (!error) {

      window.location.reload();

    }

  }





  return (

    <div
      className="
      rounded-3xl
      border
      border-pink-200
      bg-white/80
      shadow-lg
      overflow-hidden
      "
    >


      <div
        className="
        h-2
        bg-gradient-to-r
        from-pink-300
        via-purple-300
        to-blue-300
        "
      />



      <div className="p-4 sm:p-5">



        <div
          className="
          flex
          flex-col
          gap-2
          sm:flex-row
          sm:justify-between
          sm:items-center
          mb-4
          "
        >

          <SubjectBadge
            subject={post.subject}
          />


          <span
            className="
            text-xs
            text-gray-500
            "
          >
            {createdAt}
          </span>


        </div>





        <h2
          className="
          text-xl
          sm:text-2xl
          font-bold
          text-pink-600
          mb-3
          "
        >
          {post.title}
        </h2>





        <p
          className="
          text-sm
          sm:text-base
          text-gray-600
          mb-5
          "
        >
          {post.description}
        </p>





        {isOwner && (

          <div
            className="
            flex
            flex-col
            sm:flex-row
            gap-2
            mb-5
            "
          >

            <button
              onClick={() =>
                router.push(
                  `/posts/${post.id}/edit`
                )
              }
              className="
              rounded-full
              bg-blue-100
              px-4
              py-2
              text-blue-600
              "
            >
              ✏️ แก้ไข
            </button>



            <button
              onClick={deletePost}
              className="
              rounded-full
              bg-red-100
              px-4
              py-2
              text-red-500
              "
            >
              🗑️ ลบ
            </button>


          </div>

        )}






        <div
          className="
          flex
          flex-col
          gap-3
          sm:flex-row
          sm:justify-between
          sm:items-center
          mb-5
          "
        >


          <span className="text-sm">
            👤 {post.students?.username ?? "Unknown"}
          </span>



          <button
            onClick={toggleLike}
            className="
            rounded-full
            bg-pink-100
            px-5
            py-2
            "
          >
            {liked ? "❤️" : "🤍"} {likes}
          </button>



        </div>






        <div className="border-t pt-5">


          <h3
            className="
            font-bold
            text-purple-600
            mb-3
            "
          >
            💬 ความคิดเห็น
          </h3>




          <div
            className="
            space-y-3
            mb-4
            "
          >

            {
              comments.map(
                (comment) => (

                  <div
                    key={comment.id}
                    className="
                    rounded-2xl
                    bg-purple-50
                    p-3
                    text-sm
                    "
                  >

                    <p
                      className="
                      font-semibold
                      text-pink-600
                      "
                    >
                      👤 {comment.username}
                    </p>


                    <p>
                      {comment.content}
                    </p>


                  </div>

                )
              )
            }


          </div>





          <div
            className="
            flex
            flex-col
            sm:flex-row
            gap-2
            "
          >

            <input
              value={commentText}
              onChange={(e) =>
                setCommentText(
                  e.target.value
                )
              }
              placeholder="พิมพ์ความคิดเห็น..."
              className="
              flex-1
              rounded-full
              border
              px-4
              py-2
              outline-none
              "
            />



            <button
              onClick={addComment}
              className="
              rounded-full
              bg-gradient-to-r
              from-pink-400
              to-purple-400
              px-5
              py-2
              text-white
              "
            >
              ส่ง
            </button>


          </div>



        </div>





        <a
          href={post.pdf_url}
          target="_blank"
          rel="noopener noreferrer"
          className="
          mt-5
          block
          w-full
          text-center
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
          📄 เปิด PDF
        </a>



      </div>


    </div>

  );

}