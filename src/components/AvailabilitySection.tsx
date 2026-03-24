import { Calendar, Sun, Moon, Clock, MapPin, Briefcase } from "lucide-react";

const items = [
  { icon: Sun, label: "Summer 2025", detail: "May – Sep" },
  { icon: Calendar, label: "Part-time", detail: "Year-round" },
  { icon: Briefcase, label: "Full-time", detail: "Open" },
  { icon: Clock, label: "Shift Work", detail: "Any pattern" },
  { icon: Moon, label: "Evenings & Weekends", detail: "Flexible" },
  { icon: MapPin, label: "Location", detail: "Finland" },
];

const AvailabilitySection = () => {
  return (
    <section id="availability" className="py-20 bg-secondary/30">
      <div className="container px-6">
        <div className="max-w-3xl mx-auto text-center mb-10">
          <span className="text-accent font-medium text-sm uppercase tracking-wider">
            When & Where
          </span>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mt-3 mb-4">
            Availability
          </h2>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 max-w-5xl mx-auto mb-8">
          {items.map((item) => (
            <div
              key={item.label}
              className="bg-card rounded-xl p-4 text-center shadow-soft border border-border/50 hover:shadow-card transition-all duration-300"
            >
              <div className="w-10 h-10 bg-secondary rounded-lg flex items-center justify-center mx-auto mb-3">
                <item.icon className="w-5 h-5 text-accent" />
              </div>
              <p className="font-display font-bold text-sm text-foreground mb-0.5">
                {item.label}
              </p>
              <p className="text-xs text-muted-foreground">{item.detail}</p>
            </div>
          ))}
        </div>

        <div className="max-w-lg mx-auto">
          <div className="bg-primary text-primary-foreground rounded-xl p-5 text-center">
            <p className="font-display font-bold">Ready to Start Immediately</p>
            <p className="text-primary-foreground/80 text-sm mt-1">
              Open to café, restaurant, cleaning, delivery, warehouse, and support roles.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AvailabilitySection;
