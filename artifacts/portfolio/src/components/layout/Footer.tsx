import { Mail, Phone, MapPin } from "lucide-react";

export function Footer() {
  return (
    <footer id="contact" className="relative py-20 border-t border-border/50 bg-card overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent"></div>
      
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="lg:col-span-2">
            <h2 className="text-3xl font-display font-bold mb-4">Let's build something.</h2>
            <p className="text-muted-foreground max-w-sm mb-8">
              Enthusiastic and motivated BBA student ready to bring energy, creativity, and organization to your team.
            </p>
            <div className="flex gap-4">
              <a href="mailto:jethendaran@gmail.com" className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center text-foreground hover:bg-primary hover:text-primary-foreground transition-all">
                <Mail className="w-5 h-5" />
              </a>
              <a href="tel:+918148869024" className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center text-foreground hover:bg-primary hover:text-primary-foreground transition-all">
                <Phone className="w-5 h-5" />
              </a>
            </div>
          </div>
          
          <div>
            <h3 className="font-display font-semibold text-lg mb-4 text-foreground">Contact Info</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-muted-foreground">
                <Mail className="w-5 h-5 mt-0.5 text-primary" />
                <a href="mailto:jethendaran@gmail.com" className="hover:text-primary transition-colors">
                  jethendaran@gmail.com
                </a>
              </li>
              <li className="flex items-start gap-3 text-muted-foreground">
                <Phone className="w-5 h-5 mt-0.5 text-primary" />
                <a href="tel:+918148869024" className="hover:text-primary transition-colors">
                  +91 8148869024
                </a>
              </li>
              <li className="flex items-start gap-3 text-muted-foreground">
                <MapPin className="w-5 h-5 mt-0.5 text-primary" />
                <span>
                  Tiruchirappalli<br />
                  Tamil Nadu, 620102
                </span>
              </li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-display font-semibold text-lg mb-4 text-foreground">Quick Links</h3>
            <ul className="space-y-2 text-muted-foreground">
              <li><a href="#about" className="hover:text-primary transition-colors">About</a></li>
              <li><a href="#experience" className="hover:text-primary transition-colors">Experience</a></li>
              <li><a href="#education" className="hover:text-primary transition-colors">Education</a></li>
              <li><a href="#skills" className="hover:text-primary transition-colors">Skills</a></li>
            </ul>
          </div>
        </div>
        
        <div className="pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
          <p>© {new Date().getFullYear()} R. Jethendran. All rights reserved.</p>
          <p className="flex items-center gap-1">
            Built with ambition and <span className="text-primary">passion</span>.
          </p>
        </div>
      </div>
    </footer>
  );
}
