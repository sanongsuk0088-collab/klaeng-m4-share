export interface Student {
  id: string;
  username: string;
  student_id: string;
  created_at: string;
}

export interface Post {
  id: string;
  user_id: string;
  title: string;
  subject: string;
  description: string;
  pdf_url: string;
  created_at: string;

  students?: Student;
}