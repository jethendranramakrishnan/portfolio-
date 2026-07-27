import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import nyePoster from "@assets/WhatsApp_Image_2026-07-22_at_12.21.25_PM_1785134054771.jpeg";
import birthdayInvite from "@assets/WhatsApp_Image_2026-02-20_at_9.51.48_PM_1785136178405.jpeg";
import productAd from "@assets/WhatsApp_Image_2026-02-20_at_9.54.52_PM_1785136188498.jpeg";
import techloraIdCard from "@assets/ChatGPT_Image_Jul_27,_2026,_12_48_25_PM_1785136758958.png";
import techloraPoster from "@assets/WhatsApp_Image_2026-07-27_at_12.41.07_PM_1785136806159.jpeg";

const projects = [
  {
    title: "Beach Front Party – NYE 2026",
    category: "Event Poster Design",
    description:
      "Official event poster for The Heist Entertainment's New Year Eve beach party at Tamil Nadu Hotel Beach Resort, Mahabalipuram. Designed for TTDC Tamil Nadu Tourism.",
    image: nyePoster,
    tags: ["Event Design", "Poster", "The Heist Entertainment"],
    aspect: "portrait",
  },
  {
    title: "S.Harish Birthday Invitation",
    category: "Invitation Design",
    description:
      "Luxury black-and-gold ornate birthday invitation card with intricate filigree borders and elegant typography.",
    image: birthdayInvite,
    tags: ["Invitation", "Print Design", "Typography"],
    aspect: "portrait",
  },
  {
    title: "Product Launch Banner",
    category: "Social Media / Ad Banner",
    description:
      "Bold red-and-white product advertisement banner showcasing a sneaker launch with a promotional discount call-to-action.",
    image: productAd,
    tags: ["Ad Banner", "Product Design", "Social Media"],
    aspect: "landscape",
  },
  {
    title: "Techlora Institution – ID Card",
    category: "ID Card Design",
    description:
      "Professional dual-sided ID card design for Techlora Institution featuring photo slot, employee details, QR codes, and branded wave patterns in corporate blue.",
    image: techloraIdCard,
    tags: ["ID Card", "Corporate Design", "Techlora"],
    aspect: "landscape",
  },
  {
    title: "Techlora – Graphic Design Course Poster",
    category: "Promotional Poster",
    description:
      "High-energy course promotion poster for Techlora's Graphic Design program in Trichy. Features course highlights, tool callouts (Photoshop, Illustrator), and a bold call-to-action.",
    image: techloraPoster,
    tags: ["Promotional Design", "Education", "Techlora"],
    aspect: "portrait",
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
};

export function Work() {
  return (
    <section id="work" className="py-24 md:py-32 relative bg-secondary/20 border-t border-border/30">
      {/* Accent glow */}
      <div className="absolute top-0 right-0 w-[40%] h-[40%] rounded-full bg-accent/10 blur-[120px] pointer-events-none"></div>

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <h2 className="text-sm font-display font-bold uppercase tracking-widest text-primary mb-2">
            03. My Work
          </h2>
          <h3 className="text-4xl md:text-5xl font-display font-bold text-foreground mb-4">
            Designs that made an impact.
          </h3>
          <p className="text-muted-foreground max-w-xl text-lg font-light">
            A selection of graphic design work — from high-energy event posters to elegant invitations and bold ad campaigns.
          </p>
        </motion.div>

        {/* Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {projects.map((project, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              className={`group relative rounded-3xl overflow-hidden border border-border bg-card flex flex-col ${
                project.aspect === "landscape" ? "md:col-span-2 lg:col-span-1" : ""
              }`}
            >
              {/* Image */}
              <div
                className={`relative overflow-hidden bg-background/50 ${
                  project.aspect === "landscape" ? "aspect-video" : "aspect-[3/4]"
                }`}
              >
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                />
                {/* Hover overlay */}
                <div className="absolute inset-0 bg-background/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center shadow-lg">
                    <ExternalLink className="w-5 h-5 text-primary-foreground" />
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="p-6 flex flex-col gap-3 flex-1">
                <div>
                  <span className="text-xs font-bold uppercase tracking-widest text-primary">
                    {project.category}
                  </span>
                  <h4 className="text-xl font-display font-bold text-foreground mt-1 leading-tight group-hover:text-primary transition-colors duration-300">
                    {project.title}
                  </h4>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed flex-1">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2 pt-1">
                  {project.tags.map((tag, i) => (
                    <span
                      key={i}
                      className="text-xs font-medium px-3 py-1 bg-background border border-border rounded-full text-foreground/70"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
