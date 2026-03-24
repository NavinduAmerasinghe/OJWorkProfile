import { MapPin, Award, Clock, Briefcase, ArrowRight, User } from "lucide-react";
import { jobCategories } from "@/data/jobCategories";
import profpic from "./profpic.jpeg";

const HeroSection = () => {
  return (
    <section className="relative pt-28 pb-16 md:pt-32 md:pb-20 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-background via-secondary/30 to-primary/5" />
      <div className="absolute top-20 left-10 w-40 h-40 bg-primary/10 rounded-full blur-3xl" />
      <div className="absolute bottom-10 right-10 w-56 h-56 bg-primary/5 rounded-full blur-3xl" />

      <div className="container relative z-10 px-6">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-5 gap-10 items-start">
          {/* Left — Main hero content */}
          <div className="lg:col-span-3">
            <div className="flex items-center gap-5 mb-6">
              {/* Photo placeholder */}
              <div className="w-20 h-20 md:w-24 md:h-24 rounded-2xl bg-card border-2 border-border shadow-card flex items-center justify-center overflow-hidden flex-shrink-0">
                <img
                  src={profpic}
                  alt="Profile"
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                {/* Status */}
                <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-primary/10 rounded-full mb-2">
                  <span className="w-2 h-2 bg-primary rounded-full animate-pulse" />
                  <span className="text-sm font-medium text-primary">
                    Available for Summer 2025
                  </span>
                </div>
                <h1 className="text-2xl md:text-4xl lg:text-[2.75rem] font-display font-bold text-foreground leading-tight">
                  Reliable Multi-Role Candidate
                </h1>
              </div>
            </div>

            <p className="text-lg font-display text-foreground/80 mb-2">
              for Service, Cleaning &amp; Practical Work
            </p>

            <p className="text-muted-foreground text-base max-w-xl mb-8 leading-relaxed font-body">
              Certified, punctual, and adaptable professional seeking hospitality, cleaning, delivery, customer service, and general support roles across Finland.
            </p>

            {/* Quick pills */}
            <div className="flex flex-wrap gap-3 mb-8">
              {[
                { icon: MapPin, label: "Finland" },
                { icon: Award, label: "Hygieniapassi 2025" },
                { icon: Clock, label: "Flexible Shifts" },
                { icon: Briefcase, label: "Multi-Sector" },
              ].map(({ icon: Icon, label }) => (
                <div key={label} className="flex items-center gap-2 px-3 py-2 bg-card rounded-lg shadow-soft border border-border text-sm text-foreground font-medium">
                  <Icon className="w-4 h-4 text-primary" />
                  {label}
                </div>
              ))}
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap gap-3">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-7 py-3.5 bg-primary text-primary-foreground font-medium rounded-lg hover:bg-primary/85 transition-all shadow-soft"
              >
                Contact Me
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="#categories"
                className="inline-flex items-center gap-2 px-7 py-3.5 bg-card text-foreground font-medium rounded-lg border border-border hover:bg-secondary transition-all"
              >
                Explore Categories
              </a>
            </div>
          </div>

          {/* Right — Recruiter snapshot card */}
          <div className="lg:col-span-2">
            <div className="bg-card rounded-2xl p-6 shadow-card border border-border">
              <h2 className="font-display font-bold text-sm uppercase tracking-wider text-foreground/60 mb-4">
                Quick Recruiter Snapshot
              </h2>
              <div className="space-y-3 mb-6">
                {[
                  "Based in Finland — ready to work locally",
                  "Open to part-time, full-time & seasonal roles",
                  "Available across multiple job sectors",
                  "Strong reliability & punctuality record",
                  "Practical work mindset & quick learner",
                  "Certified: Barista, Hygieniapassi, HACCP",
                ].map((item) => (
                  <div key={item} className="flex items-start gap-2.5 text-sm text-foreground">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 flex-shrink-0" />
                    {item}
                  </div>
                ))}
              </div>

              {/* Category shortcuts */}
              <h3 className="font-display font-bold text-xs uppercase tracking-wider text-foreground/60 mb-3">
                Quick Navigation
              </h3>
              <div className="grid grid-cols-2 gap-2">
                {jobCategories.slice(0, 4).map((cat) => (
                  <a
                    key={cat.id}
                    href="#categories"
                    className="flex items-center gap-2 px-3 py-2 bg-secondary rounded-lg text-xs font-medium text-foreground hover:bg-primary/10 hover:text-primary transition-colors"
                  >
                    <cat.icon className="w-3.5 h-3.5 text-primary" />
                    {cat.shortTitle}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
