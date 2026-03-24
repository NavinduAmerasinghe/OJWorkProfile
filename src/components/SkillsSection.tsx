import { useState } from "react";
import { CheckCircle } from "lucide-react";
import { allSkills, jobCategories } from "@/data/jobCategories";

const filters = [
  { id: "all", label: "All Skills" },
  ...jobCategories.map((c) => ({ id: c.id, label: c.shortTitle })),
];

const SkillsSection = () => {
  const [activeFilter, setActiveFilter] = useState("all");

  const isVisible = (categories: string[]) =>
    activeFilter === "all" || categories.includes(activeFilter);

  return (
    <section id="skills" className="py-20 bg-secondary/30">
      <div className="container px-6">
        <div className="max-w-3xl mx-auto text-center mb-10">
          <span className="text-accent font-medium text-sm uppercase tracking-wider">
            What I Bring
          </span>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mt-3 mb-4">
            Skills & Strengths
          </h2>
          <p className="text-muted-foreground">
            Filter by job category to see relevant skills.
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

        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-8">
          {/* Core Transferable Skills */}
          <div className="bg-card rounded-xl p-6 border border-border/50 shadow-soft">
            <h3 className="font-display font-bold text-lg text-foreground mb-4">
              Core Transferable Skills
            </h3>
            <div className="space-y-2.5">
              {allSkills.core.map((skill) => {
                const visible = isVisible(skill.categories);
                return (
                  <div
                    key={skill.name}
                    className={`flex items-center gap-3 transition-opacity duration-200 ${
                      visible ? "opacity-100" : "opacity-25"
                    }`}
                  >
                    <CheckCircle
                      className={`w-4 h-4 flex-shrink-0 ${
                        visible ? "text-accent" : "text-muted-foreground"
                      }`}
                    />
                    <span className="text-sm text-foreground">{skill.name}</span>
                    <div className="flex gap-1 ml-auto">
                      {skill.categories.slice(0, 3).map((catId) => {
                        const cat = jobCategories.find((c) => c.id === catId);
                        return (
                          <span
                            key={catId}
                            className="text-[10px] px-1.5 py-0.5 bg-muted text-muted-foreground rounded"
                          >
                            {cat?.shortTitle}
                          </span>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Role-Specific Skills */}
          <div className="bg-card rounded-xl p-6 border border-border/50 shadow-soft">
            <h3 className="font-display font-bold text-lg text-foreground mb-4">
              Role-Specific Skills
            </h3>
            <div className="space-y-2.5">
              {allSkills.roleSpecific.map((skill) => {
                const visible = isVisible(skill.categories);
                return (
                  <div
                    key={skill.name}
                    className={`flex items-center gap-3 transition-opacity duration-200 ${
                      visible ? "opacity-100" : "opacity-25"
                    }`}
                  >
                    <CheckCircle
                      className={`w-4 h-4 flex-shrink-0 ${
                        visible ? "text-accent" : "text-muted-foreground"
                      }`}
                    />
                    <span className="text-sm text-foreground">{skill.name}</span>
                    <div className="flex gap-1 ml-auto">
                      {skill.categories.map((catId) => {
                        const cat = jobCategories.find((c) => c.id === catId);
                        return (
                          <span
                            key={catId}
                            className="text-[10px] px-1.5 py-0.5 bg-muted text-muted-foreground rounded"
                          >
                            {cat?.shortTitle}
                          </span>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
