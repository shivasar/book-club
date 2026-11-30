import type { Metadata } from "next";
import { MembershipPreview } from "@/components/membership-preview";

export const metadata: Metadata = {
  title: "Log in",
  description: "Preview Book Club sign-in.",
};

export default function LoginPage() {
  return <MembershipPreview mode="login" />;
}
