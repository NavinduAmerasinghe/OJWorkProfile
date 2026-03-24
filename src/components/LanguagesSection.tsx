import { Globe } from "lucide-react";

const languages = [
  { language: "English", level: "Fluent", filledSections: 5 },
  { language: "Finnish", level: "Basic / Learning", filledSections: 2
   },
];

const totalSections = 5;

const LanguagesSection = () => {
  return (
    <section id="languages" className="py-16 bg-background">
      <div className="container px-6">
        <div className="max-w-2xl mx-auto">
          <div className="flex items-center gap-3 mb-6">
            <Globe className="w-5 h-5 text-accent" />
            <h2 className="font-display font-bold text-xl text-foreground">
              Languages
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            {languages.map((lang) => (
              <div
                key={lang.language}
                className="bg-card rounded-xl p-4 border border-border/50 shadow-soft"
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="font-display font-bold text-foreground">
                    {lang.language}
                  </span>
                  <span className="px-2 py-0.5 bg-secondary text-secondary-foreground text-xs font-medium rounded-full">
                    {lang.level}
                  </span>
                </div>
                <div className="flex gap-1 mt-2">
                  {Array.from({ length: totalSections }).map((_, idx) => (
                    <div
                      key={idx}
                      className={`h-2 rounded-full flex-1 ${idx < lang.filledSections ? "bg-green-500" : "bg-muted"}`}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default LanguagesSection;