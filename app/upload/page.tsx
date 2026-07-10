"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";

export default function UploadPage() {

  const router = useRouter();

  const [title, setTitle] = useState("");
  const [subject, setSubject] = useState("");
  const [description, setDescription] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [error, setError] = useState("");

  const [loading, setLoading] = useState(false);


  useEffect(() => {
    checkUser();
  }, []);


  async function checkUser() {

    const {
      data:{user}
    } = await supabase.auth.getUser();


    if(!user){
      router.push("/login");
    }

  }



  async function handleUpload(e:React.FormEvent){

    e.preventDefault();


    if(!file){
      alert("กรุณาเลือกไฟล์ PDF");
      return;
    }


    if(file.type !== "application/pdf"){
      alert("กรุณาอัปโหลดเฉพาะไฟล์ PDF");
      return;
    }


    const MAX_FILE_SIZE = 50 * 1024 * 1024; // 50 MB

    if (file.size > MAX_FILE_SIZE) {
     setError("ไฟล์มีขนาดใหญ่เกินไป (สูงสุด 50 MB)");
    return;
}


    setLoading(true);



    const {
      data:{user}
    } = await supabase.auth.getUser();



    if(!user){

      alert("กรุณาเข้าสู่ระบบ");
      router.push("/login");
      return;

    }



    const extension = file.name.split(".").pop();

    const fileName = `${crypto.randomUUID()}.${extension}`;



    const {error:uploadError}=await supabase.storage
      .from("summaries")
      .upload(fileName,file);



    if(uploadError){

      alert(uploadError.message);
      setLoading(false);
      return;

    }




    const {data}=supabase.storage
      .from("summaries")
      .getPublicUrl(fileName);



    const pdf_url=data.publicUrl;



    const {error}=await supabase
      .from("posts")
      .insert({

        user_id:user.id,
        title,
        subject,
        description,
        pdf_url,

      });



    if(error){

      alert(error.message);
      setLoading(false);
      return;

    }



    alert("🎀 อัปโหลดสรุปสำเร็จ");

    router.push("/dashboard");

  }



  return (

    <main
      className="
      min-h-screen
      bg-gradient-to-br
      from-pink-200
      via-purple-200
      to-blue-200
      flex
      items-center
      justify-center
      px-4
      py-10
      "
    >


      <form
        onSubmit={handleUpload}
        className="
        w-full
        max-w-xl
        rounded-[32px]
        bg-white/70
        backdrop-blur-xl
        border
        border-white/60
        shadow-2xl
        p-8
        "
      >



        <h1
          className="
          text-4xl
          font-bold
          text-center
          bg-gradient-to-r
          from-pink-500
          via-purple-500
          to-blue-500
          bg-clip-text
          text-transparent
          mb-3
          "
        >
          📄 Share Summary
        </h1>


        <p className="text-center text-gray-500 mb-8">
          แชร์สรุปบทเรียนให้เพื่อน ม.4 ✨
        </p>




        <input
          type="text"
          placeholder="ชื่อสรุป เช่น การเคลื่อนที่แนวตรง"
          value={title}
          onChange={(e)=>setTitle(e.target.value)}
          required
          className="
          w-full
          rounded-2xl
          border
          border-pink-200
          px-4
          py-3
          mb-4
          bg-white/80
          outline-none
          focus:ring-2
          focus:ring-pink-300
          "
        />




        <select
          value={subject}
          onChange={(e)=>setSubject(e.target.value)}
          required
          className="
          w-full
          rounded-2xl
          border
          border-purple-200
          px-4
          py-3
          mb-4
          bg-white/80
          outline-none
          focus:ring-2
          focus:ring-purple-300
          "
        >

          <option value="">
            เลือกวิชา
          </option>

          <option>คณิตศาสตร์</option>
          <option>ฟิสิกส์</option>
          <option>เคมี</option>
          <option>ชีววิทยา</option>
          <option>ภาษาไทย</option>
          <option>ภาษาอังกฤษ</option>
          <option>สังคมศึกษา</option>
          <option>คอมพิวเตอร์</option>

        </select>





        <textarea
          rows={5}
          placeholder="รายละเอียดเกี่ยวกับสรุปนี้..."
          value={description}
          onChange={(e)=>setDescription(e.target.value)}
          className="
          w-full
          rounded-2xl
          border
          border-blue-200
          px-4
          py-3
          mb-4
          bg-white/80
          outline-none
          focus:ring-2
          focus:ring-blue-300
          "
        />





        <label
          className="
          block
          rounded-2xl
          border-2
          border-dashed
          border-pink-300
          p-5
          text-center
          cursor-pointer
          bg-white/50
          mb-5
          "
        >

          📎 เลือกไฟล์ PDF

          <input
            type="file"
            accept="application/pdf"
            hidden
            onChange={(e)=>{

              if(e.target.files){

                setFile(e.target.files[0]);

              }

            }}
          />

        </label>




        {
          file && (

            <div
              className="
              mb-5
              rounded-xl
              bg-pink-50
              p-3
              text-sm
              text-pink-600
              "
            >

              📄 {file.name}

            </div>

          )
        }




        <button
          disabled={loading}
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
          hover:scale-[1.03]
          transition
          disabled:opacity-50
          "
        >

          {
            loading
            ? "✨ กำลังอัปโหลด..."
            : "🎀 อัปโหลดสรุป"
          }


        </button>



      </form>


    </main>

  );
}