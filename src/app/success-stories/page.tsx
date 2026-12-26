import type { Metadata } from "next";
import { PageHero } from "@/components/sections/product";
import { StoryCard } from "@/components/sections/pages";
import { STORIES } from "@/content/pages";

export const metadata: Metadata = { title: "Success Stories", description: "How Saudi clinics grow with Clinicy." };

export default function SuccessStoriesPage() {
  return (
    <>
      <PageHero title="Success Stories" />
      {STORIES.map((s, i) => (
        <StoryCard key={s.id} story={s} first={i === 0} />
      ))}
    </>
  );
}
