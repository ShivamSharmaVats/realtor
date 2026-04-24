import type { Metadata } from "next";
import { SignupForm } from "@/components/auth/signup-form";

export const metadata: Metadata = {
  title: "Create Account | Relatora",
  description: "Create your Relatora account.",
};

export default function SignupPage(): React.JSX.Element {
  return <SignupForm />;
}
