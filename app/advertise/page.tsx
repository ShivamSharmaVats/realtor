import type { Metadata } from "next";
import { SimpleActionPage } from "@/components/pages/simple-action-page";

export const metadata: Metadata = {
  title: "Advertise",
  description: "Promote listings to more buyers and renters.",
};

export default function AdvertisePage(): React.JSX.Element {
  return (
    <SimpleActionPage
      activeHref="/advertise"
      heroTitle="Advertising"
      bodyText="Promote listings to more buyers and renters."
      footerText="Advertising options"
    />
  );
}
