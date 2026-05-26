import { Architects } from "@/components/sections/Architects";
import { AiVisualizer } from "@/components/sections/AiVisualizer";
import { Distributors } from "@/components/sections/Distributors";
import { FeaturedCollections } from "@/components/sections/FeaturedCollections";
import { Hero } from "@/components/sections/Hero";
import { Manifesto } from "@/components/sections/Manifesto";
import { Quality } from "@/components/sections/Quality";
import { Social } from "@/components/sections/Social";
import { Spaces } from "@/components/sections/Spaces";

export default function Home() {
  return (
    <main>
      <Hero />
      <Manifesto />
      <FeaturedCollections />
      <Spaces />
      <AiVisualizer />
      <Architects />
      <Quality />
      <Distributors />
      <Social />
    </main>
  );
}
