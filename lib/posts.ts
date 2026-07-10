import { supabase } from "./supabase";

export async function getPosts() {
  const { data, error } = await supabase
    .from("posts")
    .select(`
      *,
      students(username,student_id)
    `)
    .order("created_at", { ascending: false });

  if (error) throw error;

  return data;
}