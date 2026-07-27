import { motion } from "framer-motion";
import { Briefcase, Calendar } from "lucide-react";

export function Experience() {
  const experiences = [
    {
      title: "Store Manager Intern",
      company: "Pantaloons – Aditya Birla Group",
      date: "12/05/2025 – 12/06/2025",
      description: "Interned as a Store Manager at Pantaloons, one of India's leading fashion retail brands under the Aditya Birla Group. Gained hands-on exposure to retail store operations, team coordination, customer service management, inventory oversight, and visual merchandising.",
      tags: ["Retail Management", "Store Operations", "Aditya Birla Group", "Customer Service"]
    },
    {
      title: "HR Internship",
      company: "Kavery Hospital, Tiruchirappalli",
      date: "10/04/2025 – 10/05/2025",
      description: "Gained practical exposure to hospital HR operations and administration. Assisted in recruitment support, employee records management, and attendance coordination.",
      tags: ["HR Operations", "Recruitment", "Records Management"]
    },
    {
      title: "Intern",
      company: "The Heist Entertainment, Tiruchirappalli",
      date: "Event Management",
      description: "Worked in an event management company, assisted tele calling by creating content and posting on social media to engage with customers.",
      tags: ["Tele Calling", "Social Media", "Content Creation"]
    }
  ];

  return (
    <section id="experience" className="py-24 relative bg-secondary/20">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <h2 className="text-sm font-display font-bold uppercase tracking-widest text-primary mb-2">02. Experience</h2>
          <h3 className="text-4xl md:text-5xl font-display font-bold text-foreground">
            Where I've applied my skills.
          </h3>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          <div className="relative border-l border-border/50 ml-4 md:ml-0 md:pl-8 space-y-12">
            {experiences.map((exp, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className="relative pl-8 md:pl-0"
              >
                {/* Timeline dot */}
                <div className="absolute left-[-41px] md:left-[-41px] top-1 w-6 h-6 rounded-full bg-background border-2 border-primary flex items-center justify-center z-10">
                  <div className="w-2 h-2 rounded-full bg-primary" />
                </div>
                
                <div className="bg-card border border-border p-8 rounded-3xl hover-elevate transition-all duration-300 group">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
                    <div>
                      <h4 className="text-2xl font-display font-bold text-foreground group-hover:text-primary transition-colors">{exp.title}</h4>
                      <div className="flex items-center gap-2 text-muted-foreground mt-2">
                        <Briefcase className="w-4 h-4" />
                        <span className="font-medium">{exp.company}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 text-sm font-medium px-4 py-2 bg-secondary rounded-full text-secondary-foreground shrink-0 w-fit">
                      <Calendar className="w-4 h-4 text-primary" />
                      {exp.date}
                    </div>
                  </div>
                  
                  <p className="text-muted-foreground leading-relaxed mb-6">
                    {exp.description}
                  </p>
                  
                  <div className="flex flex-wrap gap-2">
                    {exp.tags.map((tag, i) => (
                      <span key={i} className="text-xs font-medium px-3 py-1 bg-background border border-border rounded-full text-foreground/80">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
