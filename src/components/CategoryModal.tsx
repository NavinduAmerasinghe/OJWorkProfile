import { X, CheckCircle, Award, Briefcase, ArrowRight } from "lucide-react";
import { type JobCategory } from "@/data/jobCategories";

interface CategoryModalProps {
  category: JobCategory;
  isOpen: boolean;
  onClose: () => void;
}

const CategoryModal = ({ category, isOpen, onClose }: CategoryModalProps) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-foreground/40 backdrop-blur-sm animate-fade-in"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="relative bg-card rounded-2xl shadow-card max-w-2xl w-full max-h-[85vh] overflow-y-auto animate-scale-in border border-border/50">
        {/* Header */}
        <div className="sticky top-0 bg-card/95 backdrop-blur-sm border-b border-border/50 p-6 flex items-start justify-between rounded-t-2xl z-10">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-secondary rounded-xl flex items-center justify-center">
              <category.icon className="w-6 h-6 text-accent" />
            </div>
            <div>
              <h2 className="font-display font-bold text-xl text-foreground">
                {category.title}
              </h2>
              <p className="text-sm text-muted-foreground mt-0.5">
                {category.summary}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-10 h-10 flex items-center justify-center rounded-lg hover:bg-muted transition-colors flex-shrink-0"
          >
            <X className="w-5 h-5 text-muted-foreground" />
          </button>
        </div>

        <div className="p-6 space-y-8">
          {/* Sub-categories */}
          <div>
            <h3 className="font-display font-bold text-sm uppercase tracking-wider text-muted-foreground mb-3">
              Job Types
            </h3>
            <div className="flex flex-wrap gap-2">
              {category.subCategories.map((sub) => (
                <span
                  key={sub}
                  className="px-3 py-1.5 bg-secondary text-secondary-foreground text-sm rounded-lg font-medium"
                >
                  {sub}
                </span>
              ))}
            </div>
          </div>

          {/* Skills */}
          <div>
            <h3 className="font-display font-bold text-sm uppercase tracking-wider text-muted-foreground mb-3">
              Key Skills
            </h3>
            <div className="grid grid-cols-2 gap-2">
              {category.skills.map((skill) => (
                <div key={skill} className="flex items-center gap-2 text-sm text-foreground">
                  <CheckCircle className="w-4 h-4 text-accent flex-shrink-0" />
                  {skill}
                </div>
              ))}
            </div>
          </div>

          {/* Experience */}
          <div>
            <h3 className="font-display font-bold text-sm uppercase tracking-wider text-muted-foreground mb-3">
              Relevant Experience
            </h3>
            <div className="space-y-2">
              {category.experience.map((exp) => (
                <div key={exp} className="flex items-start gap-2 text-sm text-foreground">
                  <Briefcase className="w-4 h-4 text-muted-foreground mt-0.5 flex-shrink-0" />
                  {exp}
                </div>
              ))}
            </div>
          </div>

          {/* Certifications */}
          {category.certifications.length > 0 && (
            <div>
              <h3 className="font-display font-bold text-sm uppercase tracking-wider text-muted-foreground mb-3">
                Certifications
              </h3>
              <div className="space-y-2">
                {category.certifications.map((cert) => (
                  <div key={cert} className="flex items-center gap-2 text-sm text-foreground">
                    <Award className="w-4 h-4 text-accent flex-shrink-0" />
                    {cert}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Why I Fit */}
          <div className="bg-muted/50 rounded-xl p-5 border border-border/50">
            <h3 className="font-display font-bold text-sm uppercase tracking-wider text-muted-foreground mb-2">
              Why I Fit This Role
            </h3>
            <p className="text-foreground text-sm leading-relaxed">
              {category.whyFit}
            </p>
          </div>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-3">
            <a
              href="#contact"
              onClick={onClose}
              className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3 bg-primary text-primary-foreground font-medium rounded-lg hover:opacity-90 transition-all"
            >
              Contact Me
              <ArrowRight className="w-4 h-4" />
            </a>
            <a
              href="#experience"
              onClick={onClose}
              className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3 bg-secondary text-secondary-foreground font-medium rounded-lg hover:bg-secondary/80 transition-all"
            >
              View Experience
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CategoryModal;
