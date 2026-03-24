import { Mail, Phone, MapPin, Send, Download } from "lucide-react";

const ContactSection = () => {
  return (
    <section id="contact" className="py-20 bg-muted/30">
      <div className="container px-6">
        <div className="max-w-3xl mx-auto text-center mb-10">
          <span className="text-accent font-medium text-sm uppercase tracking-wider">
            Get in Touch
          </span>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mt-3 mb-4">
            Contact Me
          </h2>
          <p className="text-muted-foreground">
            I am open to hospitality, cleaning, delivery, customer support, warehouse, and other practical work opportunities in Finland.
          </p>
        </div>

        <div className="max-w-3xl mx-auto">
          <div className="grid sm:grid-cols-3 gap-4 mb-8">
            <a
              href="mailto:hello@example.com"
              className="group flex flex-col items-center p-5 bg-card rounded-xl shadow-soft hover:shadow-card transition-all border border-border/50"
            >
              <div className="w-11 h-11 bg-secondary rounded-lg flex items-center justify-center mb-3 group-hover:bg-accent transition-colors duration-300">
                <Mail className="w-5 h-5 text-muted-foreground group-hover:text-accent-foreground transition-colors duration-300" />
              </div>
              <p className="font-display font-bold text-sm text-foreground">Email</p>
              <p className="text-muted-foreground text-xs">hello@example.com</p>
            </a>
            <a
              href="tel:+358401234567"
              className="group flex flex-col items-center p-5 bg-card rounded-xl shadow-soft hover:shadow-card transition-all border border-border/50"
            >
              <div className="w-11 h-11 bg-secondary rounded-lg flex items-center justify-center mb-3 group-hover:bg-accent transition-colors duration-300">
                <Phone className="w-5 h-5 text-muted-foreground group-hover:text-accent-foreground transition-colors duration-300" />
              </div>
              <p className="font-display font-bold text-sm text-foreground">Phone</p>
              <p className="text-muted-foreground text-xs">+358 40 123 4567</p>
            </a>
            <div className="flex flex-col items-center p-5 bg-card rounded-xl shadow-soft border border-border/50">
              <div className="w-11 h-11 bg-secondary rounded-lg flex items-center justify-center mb-3">
                <MapPin className="w-5 h-5 text-muted-foreground" />
              </div>
              <p className="font-display font-bold text-sm text-foreground">Location</p>
              <p className="text-muted-foreground text-xs">Helsinki, Finland</p>
            </div>
          </div>

          {/* CTA */}
          <div className="bg-primary text-primary-foreground rounded-2xl p-8 text-center">
            <h3 className="font-display font-bold text-xl mb-2">
              Let's Work Together
            </h3>
            <p className="text-primary-foreground/80 text-sm mb-6 max-w-md mx-auto">
              Available for summer jobs, part-time, full-time, and flexible shift work. Ready to start immediately.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <a
                href="mailto:hello@example.com"
                className="inline-flex items-center gap-2 px-6 py-3 bg-primary-foreground text-primary font-medium rounded-lg hover:opacity-90 transition-all"
              >
                <Send className="w-4 h-4" />
                Send a Message
              </a>
              <a
                href="#"
                className="inline-flex items-center gap-2 px-6 py-3 bg-primary-foreground/10 text-primary-foreground font-medium rounded-lg border border-primary-foreground/20 hover:bg-primary-foreground/20 transition-all"
              >
                <Download className="w-4 h-4" />
                Download CV
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
