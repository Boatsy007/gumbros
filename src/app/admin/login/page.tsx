import { redirect } from "next/navigation";
import { adminEnabled } from "@/lib/server/config";
import { isAdmin } from "@/lib/server/admin-auth";
import { LoginForm } from "./LoginForm";

export const dynamic = "force-dynamic";

export default async function AdminLogin() {
  if (await isAdmin()) redirect("/admin");
  return (
    <main className="container-x grid min-h-screen place-items-center py-16">
      <div className="w-full max-w-sm rounded-2xl bg-white p-8">
        <h1 className="text-2xl font-extrabold tracking-tight">Gippsland Firewood admin</h1>
        {adminEnabled ? (
          <LoginForm />
        ) : (
          <p className="mt-4 text-stone">Admin is switched off. Set DATABASE_URL, ADMIN_PASSWORD and ADMIN_SESSION_SECRET (32+ characters) to turn it on.</p>
        )}
      </div>
    </main>
  );
}
