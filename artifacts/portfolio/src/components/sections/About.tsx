import { motion } from "framer-motion";
import { User, MapPin, Mail, Phone, ExternalLink } from "lucide-react";

export function About() {
  return (
    <section id="about" className="py-24 md:py-32 relative">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-start">
          
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-5 relative"
          >
            <div className="sticky top-32">
              <h2 className="text-sm font-display font-bold uppercase tracking-widest text-primary mb-2">01. About Me</h2>
              <h3 className="text-4xl md:text-5xl font-display font-bold text-foreground mb-6">
                More than just a student.
              </h3>
              
              <div className="p-8 rounded-3xl bg-secondary/50 border border-border/50 backdrop-blur-sm box-glow">
                <ul className="space-y-6">
                  <li className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-background flex items-center justify-center shrink-0 border border-border">
                      <User className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground font-medium">Name</p>
                      <p className="text-lg font-display font-medium text-foreground">R. Jethendran</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-background flex items-center justify-center shrink-0 border border-border">
                      <MapPin className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground font-medium">Location</p>
                      <p className="text-lg font-display font-medium text-foreground">Tiruchirappalli - 620102</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-background flex items-center justify-center shrink-0 border border-border">
                      <Mail className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground font-medium">Email</p>
                      <a href="mailto:jethendaran@gmail.com" className="text-lg font-display font-medium text-foreground hover:text-primary transition-colors flex items-center gap-2">
                        jethendaran@gmail.com
                        <ExternalLink className="w-4 h-4 opacity-50" />
                      </a>
                    </div>
                  </li>
                  <li className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-background flex items-center justify-center shrink-0 border border-border">
                      <Phone className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground font-medium">Phone</p>
                      <a href="tel:+918148869024" className="text-lg font-display font-medium text-foreground hover:text-primary transition-colors flex items-center gap-2">
                        +91 8148869024
                        <ExternalLink className="w-4 h-4 opacity-50" />
                      </a>
                    </div>
                  </li>
                </ul>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-7 lg:col-start-6 flex flex-col justify-center pt-8 lg:pt-20"
          >
            <div className="prose prose-lg prose-invert max-w-none">
              <p className="text-2xl font-light leading-relaxed text-foreground/90">
                I am an enthusiastic and motivated Bachelor of Business Administration student with a passion for understanding how organizations thrive.
              </p>
              <p className="text-muted-foreground leading-relaxed mt-6">
                My approach is hands-on. I don't just study business concepts—I apply them. Whether it's through managing employee records in a hospital HR department, coordinating tele-calling campaigns for entertainment events, or leading the REDRIBBON club as its President, I look for opportunities to build real-world skills.
              </p>
              <p className="text-muted-foreground leading-relaxed mt-4">
                I pride myself on effective communication, data entry precision, and customer support excellence. But more importantly, I bridge the gap between administration and creativity. With skills spanning Adobe Creative Suite to budgeting and event planning, I bring a holistic, generalist perspective to every project I touch.
              </p>
              <div className="mt-12 grid grid-cols-2 gap-6">
                <div className="p-6 rounded-2xl bg-secondary/30 border border-border">
                  <h4 className="text-3xl font-display font-bold text-primary mb-2">100%</h4>
                  <p className="text-sm text-muted-foreground font-medium">Commitment to Growth</p>
                </div>
                <div className="p-6 rounded-2xl bg-secondary/30 border border-border">
                  <h4 className="text-3xl font-display font-bold text-accent mb-2">3+</h4>
                  <p className="text-sm text-muted-foreground font-medium">Years Active Volunteering</p>
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
