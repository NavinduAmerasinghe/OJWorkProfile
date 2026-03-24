import { Shield, Smile, Wrench, Zap, Users, Heart } from "lucide-react";

const reasons = [
  {
    icon: Shield,
    title: "Reliable & Punctual",
    desc: "Consistent attendance, always on time, dependable under any condition.",
  },
  {
    icon: Smile,
    title: "Friendly & Respectful",
    desc: "Warm interactions with customers and colleagues, positive workplace energy.",
  },
  {
    icon: Wrench,
    title: "Practical Work Comfort",
    desc: "Comfortable with physical tasks, cleaning, moving, and hands-on work.",
  },
  {
    icon: Zap,
    title: "Quick to Adapt & Learn",
    desc: "Fast to pick up new systems, environments, and responsibilities.",
  },
  {
    icon: Users,
    title: "Team & Independent Work",
    desc: "Effective alone or in groups, flexible across work styles.",
  },
  {
    icon: Heart,
    title: "Strong Work Ethic",
    desc: "Deep sense of responsibility, pride in doing things well.",
  },
];

const WhyHireMeSection = () => {
  return (
    <section id="why-hire" className="py-20 bg-background">
      <div className="container px-6">
        <div className="max-w-3xl mx-auto text-center mb-10">
          <span className="text-accent font-medium text-sm uppercase tracking-wider">
            Why Recruiters Consider Me
          </span>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mt-3 mb-4">
            What I Bring to Work
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 max-w-5xl mx-auto">
          {reasons.map((r) => (
            <div
              key={r.title}
              className="group p-5 bg-card rounded-xl shadow-soft border border-border/50 hover:shadow-card hover:border-accent/20 transition-all duration-300"
            >
              <div className="w-10 h-10 bg-secondary rounded-lg flex items-center justify-center mb-3 group-hover:bg-accent transition-colors duration-300">
                <r.icon className="w-5 h-5 text-muted-foreground group-hover:text-accent-foreground transition-colors duration-300" />
              </div>
              <h3 className="font-display font-bold text-foreground mb-1">
                {r.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {r.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyHireMeSection;
