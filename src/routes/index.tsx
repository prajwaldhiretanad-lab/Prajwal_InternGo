import { createFileRoute } from "@tanstack/react-router";
import { useState, useMemo } from "react";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Stats } from "@/components/Stats";
import { SearchSection } from "@/components/SearchSection";
import { InternshipListings } from "@/components/InternshipListings";
import { AISkillMatch } from "@/components/AISkillMatch";
import { ResumeUpload } from "@/components/ResumeUpload";
import { WhyChooseUs } from "@/components/WhyChooseUs";
import { Testimonials } from "@/components/Testimonials";
import { CTA } from "@/components/CTA";
import { Footer } from "@/components/Footer";
import { ScrollToTop } from "@/components/ScrollToTop";
import { internships } from "@/data/internships";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "InternGo — Find the Best Internships Near You" },
      {
        name: "description",
        content:
          "Discover local internships, upload your resume, and get AI-matched to roles where you'll thrive. Built for students and freshers.",
      },
      { property: "og:title", content: "InternGo — Find Local Internships" },
      {
        property: "og:description",
        content: "AI-powered internship matching for students and freshers.",
      },
    ],
  }),
});

function Index() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeFilters, setActiveFilters] = useState<Record<string, string>>({});
  const [triggerSearch, setTriggerSearch] = useState(0);

  const filteredInternships = useMemo(() => {
    return internships.filter((internship) => {
      // Free text search
      if (searchQuery) {
        const query = searchQuery.toLowerCase();
        if (
          !internship.title.toLowerCase().includes(query) &&
          !internship.company.toLowerCase().includes(query) &&
          !internship.skills.some(s => s.toLowerCase().includes(query))
        ) {
          return false;
        }
      }

      // Filters
      if (activeFilters.Location && !activeFilters.Location.startsWith("All") && activeFilters.Location.toLowerCase() !== internship.location.toLowerCase()) {
        return false;
      }
      if (activeFilters["Work Type"] && !activeFilters["Work Type"].startsWith("All") && activeFilters["Work Type"].toLowerCase() !== internship.type.toLowerCase()) {
        return false;
      }
      if (activeFilters.Role && !activeFilters.Role.startsWith("All")) {
        const role = activeFilters.Role.toLowerCase();
        // Custom matching since mock data titles differ slightly from dropdown options
        const title = internship.title.toLowerCase();
        if (role === "engineering" && !title.includes("engineering")) return false;
        if (role === "design" && !title.includes("design")) return false;
        if (role === "data analyst" && !title.includes("data")) return false;
        if (role === "marketing" && !title.includes("marketing")) return false;
        if (role === "mobile" && !title.includes("mobile")) return false;
      }
      if (activeFilters.Stipend && !activeFilters.Stipend.startsWith("All")) {
        if (activeFilters.Stipend === "Unpaid" && internship.stipend !== "Unpaid") return false;
        if (activeFilters.Stipend === "Paid" && internship.stipend === "Unpaid") return false;
      }

      return true;
    });
  }, [searchQuery, activeFilters, triggerSearch]);

  const handleSearch = (query: string, filters: Record<string, string>) => {
    setSearchQuery(query);
    setActiveFilters(filters);
    setTriggerSearch(prev => prev + 1);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <Hero />
        <Stats />
        <SearchSection onSearch={handleSearch} />
        <InternshipListings internships={filteredInternships} />
        <AISkillMatch />
        <ResumeUpload />
        <WhyChooseUs />
        <Testimonials />
        <CTA />
      </main>
      <Footer />
      <ScrollToTop />
    </div>
  );
}
