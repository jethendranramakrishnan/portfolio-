import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import profilePhoto from "@assets/WhatsApp_Image_2026-07-22_at_11.44.22_AM_1785133760959.jpeg";

export function Hero() {
  return (
    <section className="relative min-h-[100dvh] flex items-center justify-center pt-20 overflow-hidden">
      {/* Gradient background blobs */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-[10%] right-[10%] w-[40%] h-[40%] rounded-full bg-primary/20 blur-[100px] pointer-events-none"></div>
        <div className="absolute bottom-[10%] left-[5%] w-[35%] h-[35%] rounded-full bg-accent/15 blur-[100px] pointer-events-none"></div>
      </div>

      <div className="container relative z-20 mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center min-h-[80vh]">
          
          {/* Left: Text */}
          <div className="flex flex-col justify-center order-2 lg:order-1">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-primary/30 bg-primary/10 text-primary text-sm font-medium mb-8 w-fit"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
              </span>
              Available for Opportunities
            </motion.div>

            <motion.h1 
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-display font-bold text-foreground leading-[1.05] tracking-tight mb-6"
            >
              Hi, I'm <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent text-glow-accent inline-block pb-2">
                Jethendran.
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="text-lg md:text-xl text-muted-foreground max-w-lg font-light mb-12"
            >
              A BBA student bridging the worlds of business, creativity, and people management. Let's build something exceptional.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.7 }}
              className="flex flex-col sm:flex-row items-start gap-4"
            >
              <a 
                href="#about"
                className="group relative px-8 py-4 bg-primary text-primary-foreground font-semibold rounded-full overflow-hidden flex items-center justify-center gap-2 transition-all hover:scale-105 active:scale-95"
              >
                <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out"></div>
                <span className="relative z-10">Explore My Work</span>
                <ArrowRight className="w-5 h-5 relative z-10 group-hover:translate-x-1 transition-transform" />
              </a>
              <a 
                href="#contact"
                className="px-8 py-4 bg-secondary text-secondary-foreground font-semibold rounded-full border border-border hover:bg-secondary/80 transition-all text-center"
              >
                Contact Me
              </a>
            </motion.div>
          </div>

          {/* Right: Profile Photo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.85, x: 60 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="flex items-center justify-center order-1 lg:order-2"
          >
            <div className="relative">
              {/* Glowing ring behind photo */}
              <div className="absolute inset-[-8px] rounded-[2rem] bg-gradient-to-br from-primary via-accent to-primary/0 blur-sm opacity-60 animate-pulse"></div>
              {/* Subtle grid overlay decoration */}
              <div className="absolute -bottom-6 -right-6 w-32 h-32 border border-primary/20 rounded-2xl rotate-12 z-0"></div>
              <div className="absolute -top-4 -left-4 w-20 h-20 border border-accent/20 rounded-xl -rotate-6 z-0"></div>
              {/* Photo */}
              <div className="relative z-10 w-72 h-80 md:w-80 md:h-96 lg:w-96 lg:h-[460px] rounded-[2rem] overflow-hidden border-2 border-border shadow-2xl">
                <img
                  src={profilePhoto}
                  alt="R. Jethendran"
                  className="w-full h-full object-cover object-top"
                />
                {/* Subtle gradient at the bottom */}
                <div className="absolute bottom-0 left-0 right-0 h-1/4 bg-gradient-to-t from-background/60 to-transparent"></div>
              </div>
              {/* Floating badge */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1, duration: 0.6 }}
                className="absolute -bottom-4 left-6 z-20 bg-card border border-border rounded-2xl px-4 py-3 shadow-lg backdrop-blur-sm"
              >
                <p className="text-xs text-muted-foreground font-medium">Currently studying</p>
                <p className="text-sm font-display font-bold text-foreground">BBA @ Bishop Heber College</p>
              </motion.div>
            </div>
          </motion.div>

        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-20"
      >
        <span className="text-xs text-muted-foreground uppercase tracking-widest font-medium">Scroll</span>
        <div className="w-[1px] h-12 bg-border relative overflow-hidden">
          <motion.div 
            animate={{ y: [-20, 48] }} 
            transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
            className="absolute top-0 left-0 w-full h-1/2 bg-primary"
          />
        </div>
      </motion.div>
    </section>
  );
}
