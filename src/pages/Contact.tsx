import { useCallback, useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import NavigationOverlay from "@/components/NavigationOverlay";

const Contact = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navigate = useNavigate();

  const navigateHome = useCallback(() => {
    navigate("/");
  }, [navigate]);

  const navigateToWork = useCallback(() => {
    navigate("/", { state: { openWork: true } });
  }, [navigate]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
  };

  return (
    <main className="relative h-screen w-full overflow-hidden bg-[#E8E4DC]">
      <NavigationOverlay
        isMenuOpen={isMenuOpen}
        setIsMenuOpen={setIsMenuOpen}
        onNavigateHome={navigateHome}
        onNavigateToWork={navigateToWork}
      />

      {/* CONTENT */}
      <section className="h-screen w-full flex items-end">
        <div className="w-full px-6 sm:px-8 md:px-16 pb-12 md:pb-16">
          <div className="grid gap-14 md:grid-cols-2 items-end">

            {/* LEFT — CONTACT INFO */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.25, 0.4, 0.25, 1] }}
            >
              <p className="font-body text-xs tracking-[0.35em] uppercase text-blue-600 mb-6">
                Contact
              </p>

              <a
                href="mailto:hello@noir.studio"
                className="block font-display text-3xl md:text-4xl lg:text-5xl text-neutral-900 hover:text-blue-600 transition-colors"
              >
                hello@noir.studio
              </a>

              <div className="mt-8 flex flex-col gap-3">
                {["Instagram", "Behance", "Dribbble"].map((s) => (
                  <a
                    key={s}
                    href="#"
                    className="font-body text-sm tracking-wide text-neutral-600 hover:text-blue-600 transition-colors"
                  >
                    {s}
                  </a>
                ))}
              </div>
            </motion.div>

            {/* RIGHT — TEXT + FORM */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1, ease: [0.25, 0.4, 0.25, 1] }}
              className="w-full"
            >
              <p
                className="
                  font-display uppercase tracking-wide text-neutral-900
                  text-[16px] leading-[1.25]
                  sm:text-[18px]
                  md:text-[22px]
                  lg:text-[28px] lg:leading-[1.15]
                  max-w-xl
                "
              >
                I’M OPEN TO SELECTED PROJECTS, COLLABORATIONS,
                AND COMMISSIONS. IF YOU HAVE A CLEAR VISION —
                OR JUST A STRONG FEELING — LET’S TALK.
              </p>

              {/* FORM */}
              <form
                onSubmit={handleSubmit}
                className="mt-10 max-w-xl flex flex-col gap-6"
              >
                <input
                  type="text"
                  placeholder="Your name"
                  className="
                    bg-transparent border-b border-neutral-400
                    pb-2 text-sm tracking-wide
                    placeholder:text-neutral-500
                    focus:outline-none focus:border-blue-600
                  "
                />

                <input
                  type="email"
                  placeholder="Your email"
                  className="
                    bg-transparent border-b border-neutral-400
                    pb-2 text-sm tracking-wide
                    placeholder:text-neutral-500
                    focus:outline-none focus:border-blue-600
                  "
                />

                <textarea
                  rows={3}
                  placeholder="Tell me about your project"
                  className="
                    bg-transparent border-b border-neutral-400
                    pb-2 text-sm tracking-wide resize-none
                    placeholder:text-neutral-500
                    focus:outline-none focus:border-blue-600
                  "
                />

                <button
                  type="submit"
                  className="
                    mt-4 self-start
                    font-body text-xs tracking-[0.35em] uppercase
                    text-blue-600 hover:text-blue-800 transition-colors
                  "
                >
                  Send message →
                </button>
              </form>

              <div className="mt-8 flex items-center gap-4">
                <span className="h-px w-16 bg-blue-600/70" />
                <p className="font-body text-[10px] tracking-[0.35em] uppercase text-blue-600/80">
                  Available worldwide
                </p>
              </div>
            </motion.div>

          </div>
        </div>
      </section>
    </main>
  );
};

export default Contact;