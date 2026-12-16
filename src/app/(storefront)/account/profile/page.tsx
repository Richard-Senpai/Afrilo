import { authGuard } from "@/lib/auth";
import { supabaseUserRepository } from "@/lib/db";
import { ProfileForm } from "@/components/account/ProfileForm";

export const metadata = { title: "Edit Profile" };

export default async function AccountProfilePage() {
  const session = await authGuard.requireCustomer();
  const profile =
    (await supabaseUserRepository.getProfile(session.userId)) ?? {
      id: session.userId,
      email: session.email,
      fullName: "",
      role: session.role,
      createdAt: new Date().toISOString(),
    };

  return <ProfileForm profile={profile} />;
}
