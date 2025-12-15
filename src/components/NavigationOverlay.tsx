import { motion, AnimatePresence } from "framer-motion";
import type { MouseEvent } from "react";

interface NavigationOverlayProps {
  isMenuOpen: boolean;
  setIsMenuOpen: (open: boolean) => void;

  onNavigateHome: () => void;
  onNavigateToWork: () => void;
}

const NavigationOverlay = ({
  isMenuOpen,
  setIsMenuOpen,
  onNavigateHome,
  onNavigateToWork,
}: NavigationOverlayProps) => {
  const navItems = [
    { label: "Home", href: "/", number: "01" },
    { label: "Work", href: "#about", number: "02" },
    { label: "About", href: "/author", number: "03" },
    { label: "Contact", href: "/contact", number: "04" },
  ];

  const panelVariants = {
    hidden: (i: number) => ({ scaleY: 0, originY: i % 2 === 0 ? 0 : 1 }),
    visible: (i: number) => ({
      scaleY: 1,
      transition: { duration: 0.6, delay: i * 0.08, ease: [0.76, 0, 0.24, 1] as const },
    }),
    exit: (i: number) => ({
      scaleY: 0,
      originY: i % 2 === 0 ? 1 : 0,
      transition: { duration: 0.4, delay: (3 - i) * 0.05, ease: [0.76, 0, 0.24, 1] as const },
    }),
  };

  const contentVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { delay: 0.5, duration: 0.3 } },
    exit: { opacity: 0, transition: { duration: 0.2 } },
  };

  const linkVariants = {
    hidden: { opacity: 0, x: -80, skewX: 10 },
    visible: (i: number) => ({
      opacity: 1,
      x: 0,
      skewX: 0,
      transition: { duration: 0.8, delay: 0.6 + i * 0.12, ease: [0.25, 1, 0.5, 1] as const },
    }),
    exit: { opacity: 0, x: 40, transition: { duration: 0.3 } },
  };

  const handleNavClick =
    (itemLabel: string, href: string) =>
    (e: MouseEvent<HTMLAnchorElement>) => {
      if (itemLabel === "Home") {
        e.preventDefault();
        setIsMenuOpen(false);
        onNavigateHome();
        return;
      }

      if (itemLabel === "Work") {
        e.preventDefault();
        setIsMenuOpen(false);
        onNavigateToWork();

        requestAnimationFrame(() => {
          document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
        });

        return;
      }

      setIsMenuOpen(false);
    };

  return (
    <>
      <motion.header
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.5 }}
        className="fixed top-0 left-0 right-0 z-50 px-6 md:px-8 py-6 flex items-center justify-between mix-blend-difference"
      >
        <motion.a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            onNavigateHome();
          }}
          className="font-display text-xl md:text-2xl tracking-[0.3em] uppercase text-foreground"
          whileHover={{ scale: 1.02 }}
        >
          NOIR
        </motion.a>

       
        <motion.button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="relative w-10 h-10 flex items-center justify-center"
          whileTap={{ scale: 0.95 }}
          aria-label={isMenuOpen ? "Close menu" : "Open menu"}
        >
          {/* top line */}
          <motion.span
            className="absolute left-1/2 top-1/2 h-0.5 bg-foreground origin-center"
            style={{ width: 32, translateX: "-50%", translateY: "-50%" }}
            animate={
              isMenuOpen
                ? { rotate: 45, y: 0, width: 28 }
                : { rotate: 0, y: -8, width: 32 }
            }
            transition={{ duration: 0.3, ease: [0.76, 0, 0.24, 1] }}
          />
          {/* middle line */}
          <motion.span
            className="absolute left-1/2 top-1/2 h-0.5 bg-foreground origin-center"
            style={{ width: 32, translateX: "-50%", translateY: "-50%" }}
            animate={isMenuOpen ? { opacity: 0, scaleX: 0 } : { opacity: 1, scaleX: 1 }}
            transition={{ duration: 0.2 }}
          />
          {/* bottom line */}
          <motion.span
            className="absolute left-1/2 top-1/2 h-0.5 bg-foreground origin-center"
            style={{ width: 32, translateX: "-50%", translateY: "-50%" }}
            animate={
              isMenuOpen
                ? { rotate: -45, y: 0, width: 28 }
                : { rotate: 0, y: 8, width: 32 }
            }
            transition={{ duration: 0.3, ease: [0.76, 0, 0.24, 1] }}
          />
        </motion.button>
      </motion.header>

      <AnimatePresence>
        {isMenuOpen && (
          <>
            <div
              className="fixed inset-0 z-40 flex overflow-hidden"
              style={{ backgroundColor: "hsl(var(--charcoal))" }}
            >
              {[0, 1, 2, 3].map((i) => (
                <motion.div
                  key={i}
                  custom={i}
                  variants={panelVariants}
                  initial="hidden"
                  animate="visible"
                  exit="exit"
                  className={`flex-1 h-full will-change-transform ${i !== 0 ? "-ml-px" : ""}`}
                  style={{
                    backgroundColor: i % 2 === 0 ? "hsl(var(--charcoal))" : "hsl(var(--card))",
                  }}
                />
              ))}
            </div>

            <motion.div
              variants={contentVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="fixed inset-0 z-40 overflow-y-auto"
            >
              <div className="min-h-screen w-full max-w-7xl mx-auto px-6 md:px-16">
                <div className="grid md:grid-cols-2 gap-12 md:gap-16 pt-28 pb-16 md:pt-0 md:pb-0 md:min-h-screen md:items-center">
                  <nav className="flex flex-col gap-6">
                    {navItems.map((item, i) => (
                      <motion.a
                        key={item.label}
                        href={item.href}
                        custom={i}
                        variants={linkVariants}
                        initial="hidden"
                        animate="visible"
                        exit="exit"
                        onClick={handleNavClick(item.label, item.href)}
                        className="group flex items-center gap-6"
                      >
                        <span className="text-blue-500 text-sm leading-none">{item.number}</span>
                        <span className="font-display text-4xl md:text-6xl leading-none text-foreground group-hover:text-blue-500 transition-colors">
                          {item.label}
                        </span>
                      </motion.a>
                    ))}
                  </nav>

                  <div className="flex flex-col justify-end pb-8 space-y-8 mt-12 md:mt-0">
                    <div>
                      <p className="text-blue-500 text-xs uppercase mb-3">Get in Touch</p>
                      <a
                        href="mailto:hello@noir.studio"
                        className="text-foreground hover:text-blue-500 transition-colors"
                      >
                        hello@noir.studio
                      </a>
                    </div>

                    <div>
                      <p className="text-blue-500 text-xs uppercase mb-3">Follow</p>
                      <div className="flex flex-wrap gap-x-6 gap-y-3">
                        {["Instagram", "Behance", "Dribbble"].map((s) => (
                          <a key={s} href="#" className="text-blue-500 hover:underline">
                            {s}
                          </a>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default NavigationOverlay;