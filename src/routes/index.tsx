import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Spotlight } from "@/components/Spotlight";
import { Projects } from "@/components/Projects";
import { Artifact } from "@/components/Artifact";
import { Testimonials } from "@/components/Testimonials";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { publicAsset } from "@/lib/utils";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Zakariya Arale" },
      { name: "description", content: "Android & mobile engineer building accessible, reliable apps." },
      { property: "og:title", content: "Zakariya Arale" },
      { property: "og:description", content: "Android & mobile engineer building accessible, reliable apps." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="grain relative min-h-screen overflow-x-clip">
      <Spotlight />
      <Navbar />
      <main className="relative z-10">
        <Hero />
        <Projects />
        <Artifact
          before={{ src: publicAsset("video/Accessbility(Before).mp4"), poster: "" }}
          after={{ src: publicAsset("video/Accessbility(After).mp4"), poster: "" }}
        />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
