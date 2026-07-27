import { motion } from "framer-motion";
import { Sparkles, Users, Award, Ticket } from "lucide-react";

export function Highlights() {
  const highlights = [
    {
      title: "President in REDRIBBON Club",
      desc: "Active member leading club initiatives, planning activities, and driving student engagement.",
      icon: <Users className="w-6 h-6" />
    },
    {
      title: "1st Year Treasurer",
      desc: "Managed club finances and budget handling for REDRIBBON club events and campaigns.",
      icon: <Award className="w-6 h-6" />
    },
    {
      title: "Event Coordination",
      desc: "Served as tele-caller for the New Year Event hosted by Heist Entertainment, managing client communication.",
      icon: <Ticket className="w-6 h-6" />
    },
    {
      title: "Dedicated Volunteer",
      desc: "Hands-on experience in event organization, on-ground management, and seamless execution.",
      icon: <Sparkles className="w-6 h-6" />
    }
  ];

  return (
    <section className="py-24 relative bg-primary/5">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <h2 className="text-sm font-display font-bold uppercase tracking-widest text-primary mb-2">04. Career Highlights</h2>
          <h3 className="text-4xl md:text-5xl font-display font-bold text-foreground">
            Leadership & Impact.
          </h3>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {highlights.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="bg-card border border-border p-8 rounded-3xl hover:-translate-y-2 transition-transform duration-300 box-glow"
            >
              <div className="w-14 h-14 rounded-2xl bg-secondary flex items-center justify-center text-primary mb-6">
                {item.icon}
              </div>
              <h4 className="text-xl font-display font-bold text-foreground mb-3">{item.title}</h4>
              <p className="text-muted-foreground leading-relaxed text-sm">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
