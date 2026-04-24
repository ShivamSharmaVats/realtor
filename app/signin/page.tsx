import type { Metadata } from "next";
import { SigninForm } from "@/components/auth/signin-form";

export const metadata: Metadata = {
  title: "Sign In | Relatora",
  description: "Sign in to your Relatora account.",
};

interface SigninPageProps {
  searchParams: Promise<{ callbackUrl?: string }>;
}

export default async function SigninPage({
  searchParams,
}: SigninPageProps): Promise<React.JSX.Element> {
  const { callbackUrl } = await searchParams;
  const safeCallbackUrl =
    callbackUrl && callbackUrl.startsWith("/") ? callbackUrl : "/";

  return <SigninForm callbackUrl={safeCallbackUrl} />;
}
