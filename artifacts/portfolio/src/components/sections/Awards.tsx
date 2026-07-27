import { motion } from "framer-motion";
import { Trophy, Quote } from "lucide-react";

export function Awards() {
  const awards = [
    {
      title: "Best Volunteer Award – 2024",
      issuer: "President, REDRIBBON club"
    },
    {
      title: "Certificate of Appreciation",
      issuer: "District Level Yoga"
    },
    {
      title: "Certificate of Service",
      issuer: "President role in REDRIBBON club"
    }
  ];

  const references = [
    {
      name: "Mr. Roobesh Rehopson",
      title: "Assistant Professor",
      dept: "Department of Management Studies",
      school: "Bishop Heber College, Tiruchirappalli"
    },
    {
      name: "Dr. Shameem Banu S",
      title: "Assistant Professor",
      dept: "Department of Management Studies",
      school: "Bishop Heber College, Tiruchirappalli"
    }
  ];

  return (
    <section id="awards" className="py-24 relative bg-secondary/10 border-t border-border/50">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          {/* Awards */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-sm font-display font-bold uppercase tracking-widest text-primary mb-2">06. Recognition</h2>
            <h3 className="text-4xl font-display font-bold text-foreground mb-8">Awards & Honors</h3>
            
            <div className="space-y-6">
              {awards.map((award, index) => (
                <div key={index} className="flex gap-6 p-6 rounded-2xl bg-card border border-border">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                    <Trophy className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h4 className="text-lg font-display font-bold text-foreground mb-1">{award.title}</h4>
                    <p className="text-sm text-muted-foreground">{award.issuer}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* References */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h2 className="text-sm font-display font-bold uppercase tracking-widest text-accent mb-2">07. Testimonials</h2>
            <h3 className="text-4xl font-display font-bold text-foreground mb-8">References</h3>
            
            <div className="grid gap-6">
              {references.map((ref, index) => (
                <div key={index} className="p-8 rounded-3xl bg-secondary/30 border border-border relative overflow-hidden">
                  <Quote className="absolute top-6 right-6 w-16 h-16 text-background/50 z-0" />
                  <div className="relative z-10">
                    <h4 className="text-xl font-display font-bold text-foreground mb-1">{ref.name}</h4>
                    <p className="text-sm font-medium text-primary mb-3">{ref.title}</p>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {ref.dept}<br/>
                      {ref.school}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
