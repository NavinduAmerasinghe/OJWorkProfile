import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { jobCategories, type JobCategory } from "@/data/jobCategories";
import CategoryModal from "./CategoryModal";

const JobCategoryGrid = () => {
  const [selectedCategory, setSelectedCategory] = useState<JobCategory | null>(null);

  return (
    <section id="categories" className="py-20 bg-background">
      <div className="container px-6">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <span className="text-accent font-medium text-sm uppercase tracking-wider">
            Explore My Profile
          </span>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mt-3 mb-4">
            Job Categories
          </h2>
          <p className="text-muted-foreground">
            Click any category to see relevant skills, experience, and certifications.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 max-w-5xl mx-auto">
          {jobCategories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat)}
              className="group text-left p-6 bg-card rounded-xl shadow-soft hover:shadow-card transition-all duration-300 border border-border/50 hover:border-accent/30"
            >
              <div className="w-11 h-11 bg-secondary rounded-lg flex items-center justify-center mb-4 group-hover:bg-accent transition-colors duration-300">
                <cat.icon className="w-5 h-5 text-muted-foreground group-hover:text-accent-foreground transition-colors duration-300" />
              </div>
              <h3 className="font-display font-bold text-foreground mb-2">
                {cat.shortTitle}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed mb-4 line-clamp-2">
                {cat.summary}
              </p>
              <div className="flex items-center gap-1 text-accent text-sm font-medium">
                View Details
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </button>
          ))}
        </div>
      </div>

      <CategoryModal
        category={selectedCategory!}
        isOpen={!!selectedCategory}
        onClose={() => setSelectedCategory(null)}
      />
    </section>
  );
};

export default JobCategoryGrid;
