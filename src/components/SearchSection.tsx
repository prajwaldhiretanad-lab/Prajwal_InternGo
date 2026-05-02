import { useState } from "react";
import { motion } from "framer-motion";
import { Search, MapPin, Briefcase, Wallet, Building2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const filters = [
  {
    icon: MapPin,
    label: "Location",
    placeholder: "Any Location",
    options: ["All Locations", "Bangalore", "Pune", "Chennai", "Hyderabad", "Remote"],
  },
  {
    icon: Briefcase,
    label: "Role",
    placeholder: "Any Role",
    options: ["All Roles", "Engineering", "Design", "Data Analyst", "Marketing", "Mobile"],
  },
  {
    icon: Building2,
    label: "Work Type",
    placeholder: "Any Type",
    options: ["All Types", "Hybrid", "Onsite", "Remote"],
  },
  {
    icon: Wallet,
    label: "Stipend",
    placeholder: "Any Stipend",
    options: ["All Stipends", "Unpaid", "Paid"],
  },
];

interface SearchSectionProps {
  onSearch?: (query: string, activeFilters: Record<string, string>) => void;
}

export function SearchSection({ onSearch }: SearchSectionProps) {
  const [query, setQuery] = useState("");
  const [activeFilters, setActiveFilters] = useState<Record<string, string>>({});

  const handleSearch = () => {
    if (onSearch) {
      onSearch(query, activeFilters);
    }
    toast.promise(
      new Promise((resolve) => setTimeout(resolve, 800)),
      {
        loading: "Searching for internships...",
        success: () => {
          document.getElementById("internships")?.scrollIntoView({ behavior: "smooth" });
          return "Found matching internships for you!";
        },
        error: "Search failed.",
      }
    );
  };

  const updateFilter = (label: string, value: string) => {
    setActiveFilters(prev => ({
      ...prev,
      [label]: value
    }));
  };

  const clearFilters = () => {
    setQuery("");
    setActiveFilters({});
    if (onSearch) {
      onSearch("", {});
    }
    toast.info("Filters cleared!");
  };

  return (
    <section id="search" className="py-20 sm:py-28 relative">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            Discover internships <span className="gradient-text">tailored to you</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Filter by location, role, and stipend to find the perfect match for your goals.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="glass rounded-3xl p-4 sm:p-6 shadow-elegant"
        >
          <div className="flex flex-col lg:flex-row gap-3 items-stretch">
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 size-5 text-muted-foreground" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                placeholder="Search role, company, or skills..."
                className="w-full h-14 pl-12 pr-4 rounded-2xl bg-background/60 border border-border focus:border-primary focus:outline-none focus:ring-2 focus:ring-ring/30 transition-all text-sm"
              />
            </div>
            <Button variant="ghost" size="xl" className="lg:px-6" onClick={clearFilters}>
              Clear
            </Button>
            <Button variant="hero" size="xl" className="lg:px-10" onClick={handleSearch}>
              Search
            </Button>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-4">
            {filters.map((f) => (
              <Select key={f.label} value={activeFilters[f.label] || undefined} onValueChange={(val) => updateFilter(f.label, val)}>
                <SelectTrigger className="flex h-auto items-center gap-3 p-3 rounded-2xl bg-background/40 border border-border hover:border-primary/50 hover:bg-background/70 transition-all text-left group w-full outline-none ring-0 focus:ring-0 focus:ring-offset-0">
                  <div className="size-10 shrink-0 rounded-xl bg-gradient-primary/10 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <f.icon className="size-4 text-primary" />
                  </div>
                  <div className="min-w-0 flex-1 flex flex-col items-start overflow-hidden">
                    <div className="text-xs text-muted-foreground">{f.label}</div>
                    <div className="text-sm font-medium truncate w-full text-left">
                      <SelectValue placeholder={f.placeholder} />
                    </div>
                  </div>
                </SelectTrigger>
                <SelectContent>
                  {f.options.map((opt) => (
                    <SelectItem key={opt} value={opt}>
                      {opt}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
