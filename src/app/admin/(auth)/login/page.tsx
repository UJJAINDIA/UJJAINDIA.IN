import { redirect } from "next/navigation";
import { getSession, adminConfigured } from "@/lib/admin/session";
import { LoginForm } from "@/components/admin/forms";

export const dynamic = "force-dynamic";
export const metadata = { title: "Sign in" };

export default async function LoginPage() {
  if (await getSession()) redirect("/admin");
  return (
    <div className="adm-login">
      <div className="adm-login__card">
        <img src="/brand/logo.png" alt="UJJAINDIA Technology" width={180} height={39} />
        <h1>Admin sign in</h1>
        <p>Manage blog posts, portfolio projects, categories and images.</p>
        {!adminConfigured() && (
          <p className="adm-alert adm-alert--warn">The admin panel is not configured on this server yet. Add DATABASE_URL, ADMIN_EMAIL, ADMIN_PASSWORD_HASH and ADMIN_SESSION_SECRET as described in README.md.</p>
        )}
        <LoginForm />
      </div>
    </div>
  );
}
