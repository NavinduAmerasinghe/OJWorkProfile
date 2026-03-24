import { Award, Coffee, ShieldCheck, FileCheck } from "lucide-react";

const certificates = [
  {
    icon: Coffee,
    title: "Certificate in Barista Skills",
    issuer: "Professional Coffee Training",
    year: "2025",
    status: "Verified",
    tags: ["Hospitality", "Customer Service"],
  },
  {
    icon: ShieldCheck,
    title: "Finnish Hygiene Passport (Hygieniapassi)",
    issuer: "Finnish Food Safety Authority",
    year: "2025",
    status: "Verified",
    tags: ["Hospitality", "Cleaning", "Kitchen"],
  },
  {
    icon: FileCheck,
    title: "Food Safety Certificate",
    issuer: "HACCP / ISO 22000 Based Training",
    year: "2025",
    status: "Verified",
    tags: ["Hospitality", "Cleaning", "Service Work"],
  },
];

const CertificatesSection = () => {
  return (
    <section id="certifications" className="py-20 bg-muted/30">
      <div className="container px-6">
        <div className="max-w-3xl mx-auto text-center mb-10">
          <span className="text-accent font-medium text-sm uppercase tracking-wider">
            Verified Credentials
          </span>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mt-3 mb-4">
            Certifications & Readiness
          </h2>
          <p className="text-muted-foreground">
            Verified qualifications for professional work in Finland.
          </p>
        </div>

        <div className="max-w-4xl mx-auto grid md:grid-cols-3 gap-5">
          {certificates.map((cert) => (
            <div
              key={cert.title}
              className="group bg-card rounded-xl p-5 shadow-soft hover:shadow-card transition-all duration-300 border border-border/50"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="w-11 h-11 bg-secondary rounded-lg flex items-center justify-center group-hover:bg-accent transition-colors duration-300">
                  <cert.icon className="w-5 h-5 text-muted-foreground group-hover:text-accent-foreground transition-colors duration-300" />
                </div>
                <span className="px-2 py-1 bg-accent/10 text-accent text-[11px] font-bold rounded-md uppercase tracking-wider">
                  {cert.status}
                </span>
              </div>
              <h3 className="font-display font-bold text-foreground text-sm mb-1 leading-snug">
                {cert.title}
              </h3>
              <p className="text-muted-foreground text-xs mb-1">{cert.issuer}</p>
              <p className="text-accent text-xs font-medium mb-3">{cert.year}</p>
              <div className="flex flex-wrap gap-1.5">
                {cert.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2 py-0.5 bg-muted text-muted-foreground text-[10px] rounded font-medium"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CertificatesSection;
