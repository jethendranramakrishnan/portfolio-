import { motion } from "framer-motion";
import { GraduationCap } from "lucide-react";

export function Education() {
  const education = [
    {
      degree: "Bachelor of Business Administration (BBA)",
      school: "Bishop Heber College, Tiruchirappalli",
      year: "2024–2027",
      highlight: "Current"
    },
    {
      degree: "Higher Secondary Certificate (HSC)",
      school: "St. Antony's Hr. Sec. School",
      year: "2023–2024",
      highlight: "Completed"
    },
    {
      degree: "Secondary School Leaving Certificate (SSLC)",
      school: "St. Francis Hr. Sec. School",
      year: "2021–2022",
      highlight: "Completed"
    }
  ];

  return (
    <section id="education" className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="flex flex-col lg:flex-row gap-16 items-start">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:w-1/3"
          >
            <h2 className="text-sm font-display font-bold uppercase tracking-widest text-primary mb-2">03. Education</h2>
            <h3 className="text-4xl md:text-5xl font-display font-bold text-foreground mb-6">
              Academic Foundation.
            </h3>
            <p className="text-muted-foreground leading-relaxed">
              My academic journey has built a strong foundation in business management, analytical thinking, and effective communication. Currently pursuing my BBA to turn theoretical knowledge into practical business strategies.
            </p>
          </motion.div>

          <div className="lg:w-2/3 grid gap-6">
            {education.map((edu, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                className="relative bg-card border border-border p-8 rounded-3xl overflow-hidden group"
              >
                <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-20 transition-opacity duration-500 group-hover:scale-110 transform">
                  <GraduationCap className="w-32 h-32 text-primary" />
                </div>
                
                <div className="relative z-10">
                  <div className="flex flex-wrap items-center gap-3 mb-4">
                    <span className={`text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full ${
                      edu.highlight === 'Current' 
                        ? 'bg-primary/20 text-primary border border-primary/30' 
                        : 'bg-secondary text-muted-foreground'
                    }`}>
                      {edu.year}
                    </span>
                    <span className="text-sm font-medium text-muted-foreground bg-background px-3 py-1 rounded-full border border-border">
                      {edu.highlight}
                    </span>
                  </div>
                  
                  <h4 className="text-2xl font-display font-bold text-foreground mb-2">
                    {edu.degree}
                  </h4>
                  <p className="text-lg text-muted-foreground font-medium">
                    {edu.school}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
