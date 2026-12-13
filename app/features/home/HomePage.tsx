import { CtaBanner } from "~/shared/components/CtaBanner";
import { AboutPreview } from "./AboutPreview";
import { ActivitiesPreview } from "./ActivitiesPreview";
import { HeroSection } from "./HeroSection";
import { PresentationVideo } from "./PresentationVideo";
import { ValuesPreview } from "./ValuesPreview";

export function HomePage() {
  return (
    <>
      <HeroSection />
      <PresentationVideo />
      <AboutPreview />
      <ActivitiesPreview />
      <ValuesPreview />
      <CtaBanner />
    </>
  );
}
