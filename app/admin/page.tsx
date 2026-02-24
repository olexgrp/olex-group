import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export default async function AdminPage() {
  const cookieStore = await cookies();
  const token = cookieStore.get("admin_token");

  if (!token) {
    redirect("/admin/login");
  }

  return (
    <div className="min-h-screen bg-black text-white flex items-center justify-center">
      <div className="bg-white text-black p-8 rounded-xl w-[500px]">
        <h1 className="text-2xl font-bold mb-6">Panel Admina</h1>
        <p>✅ Jesteś zalogowany</p>
      </div>
    </div>
  );
}