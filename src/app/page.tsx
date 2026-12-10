import { Hero } from "@/components/features/home/Hero";
import { About } from "@/components/features/home/About";
import { FeaturedProjects } from "@/components/features/home/FeaturedProjects";
import { Now } from "@/components/features/home/Now";
import { Contact } from "@/components/features/home/Contact";
import { HeroActivity } from "@/components/features/home/HeroActivity";

export default function Home() {
  return (
    <div className="flex flex-col">
      <Hero activity={<HeroActivity />} />
      <About />
      <FeaturedProjects />
      <Now />
      <Contact />
    </div>
  );
}
