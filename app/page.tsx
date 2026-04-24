import type { Metadata } from "next";
import { HomePageSectionOne } from "@/components/home-page-section-1/home-page-section-one";

export const metadata: Metadata = {
  title: "Relatora Hero",
  description: "Pixel-aligned homepage section components.",
};

export const dynamic = "force-dynamic";

export default function Page(): React.JSX.Element {
  return <HomePageSectionOne />;
}
