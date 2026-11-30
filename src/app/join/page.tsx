import type { Metadata } from "next";
import { MembershipPreview } from "@/components/membership-preview";

export const metadata: Metadata = {
  title: "Join",
  description: "Preview Book Club membership.",
};

export default function JoinPage() {
  return <MembershipPreview mode="join" />;
}
