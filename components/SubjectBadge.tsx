type Props = {
  subject: string;
};

const colors: Record<string, string> = {
  คณิตศาสตร์: "bg-pink-200 text-pink-700",
  ฟิสิกส์: "bg-blue-200 text-blue-700",
  เคมี: "bg-purple-200 text-purple-700",
  ชีววิทยา: "bg-green-200 text-green-700",
  ภาษาไทย: "bg-yellow-200 text-yellow-700",
  ภาษาอังกฤษ: "bg-indigo-200 text-indigo-700",
  สังคมศึกษา: "bg-orange-200 text-orange-700",
  คอมพิวเตอร์: "bg-cyan-200 text-cyan-700",
};

export default function SubjectBadge({ subject }: Props) {
  return (
    <span
      className={`inline-block px-3 py-1 rounded-full text-sm font-semibold ${
        colors[subject] ?? "bg-gray-200 text-gray-700"
      }`}
    >
      {subject}
    </span>
  );
}