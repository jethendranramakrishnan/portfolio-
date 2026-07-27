import { motion } from "framer-motion";

export function Skills() {
  const technicalSkills = [
    { name: "Graphic Design", tools: "Adobe Photoshop, Illustrator, Premiere Pro, Canva" },
    { name: "Social Media", tools: "Content Creation, Promotion, Engagement" },
    { name: "Event Planning", tools: "Coordination, On-ground Management" },
    { name: "Operations", tools: "MS Office, Data Entry, Budget Handling" }
  ];

  const softSkills = [
    "Communication", "Teamwork", "Problem Solving", "Time Management", "Analytical Thinking"
  ];

  return (
    <section id="skills" className="py-24 relative overflow-hidden">
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-64 h-64 bg-primary/10 rounded-full blur-[100px] pointer-events-none"></div>
      
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-sm font-display font-bold uppercase tracking-widest text-primary mb-2">05. Toolkit</h2>
            <h3 className="text-4xl md:text-5xl font-display font-bold text-foreground mb-6">
              Skills that drive results.
            </h3>
            <p className="text-muted-foreground leading-relaxed mb-10">
              A balanced mix of technical proficiency and essential soft skills. From designing engaging visual content to managing budgets and leading teams, my skill set is built to tackle versatile challenges.
            </p>
            
            <div className="space-y-4">
              <h4 className="text-lg font-display font-semibold text-foreground border-b border-border/50 pb-2">Soft Skills</h4>
              <div className="flex flex-wrap gap-3">
                {softSkills.map((skill, index) => (
                  <span 
                    key={index}
                    className="px-4 py-2 bg-secondary border border-border rounded-xl text-sm font-medium text-foreground hover:border-primary/50 transition-colors"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
            
            <div className="mt-10 space-y-4">
              <h4 className="text-lg font-display font-semibold text-foreground border-b border-border/50 pb-2">Languages</h4>
              <div className="flex gap-4">
                <div className="px-4 py-2 bg-background border border-border rounded-xl text-sm font-medium text-foreground">
                  English <span className="text-muted-foreground text-xs ml-2">(Read, Write, Speak)</span>
                </div>
                <div className="px-4 py-2 bg-background border border-border rounded-xl text-sm font-medium text-foreground">
                  Tamil <span className="text-muted-foreground text-xs ml-2">(Read, Write, Speak)</span>
                </div>
              </div>
            </div>
          </motion.div>

          <div className="grid gap-6">
            {technicalSkills.map((skill, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group p-6 rounded-2xl bg-card border border-border relative overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <h4 className="text-xl font-display font-bold text-foreground mb-2 relative z-10">{skill.name}</h4>
                <p className="text-sm text-muted-foreground relative z-10">{skill.tools}</p>
              </motion.div>
            ))}
          </div>
          
        </div>
      </div>
    </section>
  );
}
