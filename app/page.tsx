import { site } from "@/content/site";
import { articles } from "@/content/articles";
import { AboutFollow, CasesVideo, Contact, Footer, Hero, ServicesTestimonials, SnapshotCarnets, StatsBand, Univers } from "@/components/Home";

export default function HomePage() {
  return (
    <main className="page">
      <Hero s={site} />
      <AboutFollow s={site} />
      <StatsBand s={site} />
      <Univers s={site} />
      <CasesVideo s={site} />
      <ServicesTestimonials s={site} />
      <SnapshotCarnets s={site} articles={articles} />
      <Contact s={site} />
      <Footer s={site} />
    </main>
  );
}
