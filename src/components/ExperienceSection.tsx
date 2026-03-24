import { useState } from "react";
import { Briefcase, ChevronDown, ChevronUp } from "lucide-react";
import { experiences, jobCategories } from "@/data/jobCategories";

const filters = [
  { id: "all", label: "All Experience" },
  ...jobCategories.map((c) => ({ id: c.id, label: c.shortTitle })),
];

const ExperienceSection = () => {
  const [activeFilter, setActiveFilter] = useState("all");
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const filtered =
    activeFilter === "all"
      ? experiences
      : experiences.filter((e) => e.categories.includes(activeFilter));

  return (
    <section id="experience" className="py-20 bg-background">
      <div className="container px-6">
        <div className="max-w-3xl mx-auto text-center mb-10">
          <span className="text-accent font-medium text-sm uppercase tracking-wider">
            Practical Experience
          </span>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mt-3 mb-4">
            Work Experience
          </h2>
          <p className="text-muted-foreground">
            Filter by role type to see relevant experience.
          </p>
        </div>

        {/* Filter chips */}
        <div className="flex flex-wrap justify-center gap-2 mb-10 max-w-4xl mx-auto">
          {filters.map((f) => (
            <button
              key={f.id}
              onClick={() => setActiveFilter(f.id)}
              className={`px-4 py-2 text-sm font-medium rounded-lg transition-all duration-200 ${
                activeFilter === f.id
                  ? "bg-primary text-primary-foreground shadow-soft"
                  : "bg-card text-muted-foreground hover:text-foreground border border-border/50"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        <div className="max-w-3xl mx-auto space-y-4">
          {filtered.map((exp) => {
            const isExpanded = expandedId === exp.id;
            return (
              <div
                key={exp.id}
                className="bg-card rounded-xl border border-border/50 shadow-soft overflow-hidden transition-all duration-300"
              >
                <button
                  onClick={() => setExpandedId(isExpanded ? null : exp.id)}
                  className="w-full p-5 flex items-start gap-4 text-left hover:bg-muted/30 transition-colors"
                >
                  <div className="w-10 h-10 bg-secondary rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Briefcase className="w-5 h-5 text-muted-foreground" />
                  </div>
                  <div className="flex-grow min-w-0">
                    <div className="flex items-center gap-2 flex-wrap mb-1">
                      <h3 className="font-display font-bold text-foreground">
                        {exp.title}
                      </h3>
                      <span className="text-[11px] px-2 py-0.5 bg-accent/10 text-accent rounded font-medium">
                        {exp.type}
                      </span>
                    </div>
                    <p className="text-sm text-muted-foreground line-clamp-1">
                      {exp.summary}
                    </p>
                  </div>
                  <div className="flex-shrink-0 mt-1">
                    {isExpanded ? (
                      <ChevronUp className="w-5 h-5 text-muted-foreground" />
                    ) : (
                      <ChevronDown className="w-5 h-5 text-muted-foreground" />
                    )}
                  </div>
                </button>

                {isExpanded && (
                  <div className="px-5 pb-5 pt-0 border-t border-border/50">
                    <div className="pt-4 space-y-4">
                      <div>
                        <h4 className="text-xs uppercase tracking-wider text-muted-foreground font-bold mb-2">
                          What I Did
                        </h4>
                        <ul className="space-y-1.5">
                          {exp.details.map((d) => (
                            <li key={d} className="text-sm text-foreground flex items-start gap-2">
                              <span className="w-1.5 h-1.5 rounded-full bg-accent mt-1.5 flex-shrink-0" />
                              {d}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div className="flex flex-wrap gap-4">
                        <div>
                          <h4 className="text-xs uppercase tracking-wider text-muted-foreground font-bold mb-2">
                            Strengths Demonstrated
                          </h4>
                          <div className="flex flex-wrap gap-1.5">
                            {exp.strengths.map((s) => (
                              <span key={s} className="px-2.5 py-1 bg-secondary text-secondary-foreground text-xs rounded-md font-medium">
                                {s}
                              </span>
                            ))}
                          </div>
                        </div>
                        <div>
                          <h4 className="text-xs uppercase tracking-wider text-muted-foreground font-bold mb-2">
                            Supports
                          </h4>
                          <div className="flex flex-wrap gap-1.5">
                            {exp.supports.map((s) => (
                              <span key={s} className="px-2.5 py-1 bg-accent/10 text-accent text-xs rounded-md font-medium">
                                {s}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}

          {filtered.length === 0 && (
            <p className="text-center text-muted-foreground py-8">
              No specific experience listed for this category yet — but I'm ready to learn!
            </p>
          )}
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
