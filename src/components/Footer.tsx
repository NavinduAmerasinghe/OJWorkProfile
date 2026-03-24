import { Briefcase, Heart } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-10 bg-primary text-primary-foreground">
      <div className="container px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary-foreground/10 rounded-lg flex items-center justify-center">
              <Briefcase className="w-4 h-4" />
            </div>
            <span className="font-display font-bold text-sm">Work Profile</span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4 text-sm text-primary-foreground/70">
            <a href="#categories" className="hover:text-primary-foreground transition-colors">Categories</a>
            <a href="#skills" className="hover:text-primary-foreground transition-colors">Skills</a>
            <a href="#experience" className="hover:text-primary-foreground transition-colors">Experience</a>
            <a href="#certifications" className="hover:text-primary-foreground transition-colors">Certifications</a>
            <a href="#contact" className="hover:text-primary-foreground transition-colors">Contact</a>
          </div>

          <div className="flex items-center gap-1 text-sm text-primary-foreground/60">
            <span>Made with</span>
            <Heart className="w-3.5 h-3.5 fill-current text-accent" />
            <span>in Finland • {currentYear}</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
