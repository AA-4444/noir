import { useCallback, useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import NavigationOverlay from "@/components/NavigationOverlay";
import girlVideo from "@/assets/girl.mov";

const Author = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navigate = useNavigate();

  const navigateHome = useCallback(() => {
	navigate("/");
  }, [navigate]);

  const navigateToWork = useCallback(() => {
	navigate("/", { state: { openWork: true } });
  }, [navigate]);

  return (
	<main className="relative h-[100svh] w-full overflow-hidden bg-[#E8E4DC]">
	  <NavigationOverlay
		isMenuOpen={isMenuOpen}
		setIsMenuOpen={setIsMenuOpen}
		onNavigateHome={navigateHome}
		onNavigateToWork={navigateToWork}
	  />

	  <section className="h-[100svh] w-full">
		
		<div className="flex h-full w-full flex-col lg:hidden">
		  <div className="pt-[var(--header-h)]" />

		 
		  <div className="flex-1 px-4 pb-10 flex flex-col justify-end gap-6">
			<div className="w-full h-[62svh] overflow-hidden">
			  <video
				src={girlVideo}
				autoPlay
				loop
				muted
				playsInline
				controls={false}
				preload="auto"
				className="h-full w-full object-cover grayscale"
			  />
			</div>

			<div className="w-full">
			  <motion.p
				initial={{ opacity: 0, y: 18 }}
				animate={{ opacity: 1, y: 0 }}
				transition={{ duration: 0.8, ease: [0.25, 0.4, 0.25, 1] }}
				className="
				  font-display uppercase tracking-wide text-neutral-900
				  text-[15px] leading-[1.25]
				  sm:text-[17px]
				  md:text-[22px]
				  max-w-xl
				"
			  >
				I’M NOIR — A VISUAL STORYTELLER WORKING BETWEEN EDITORIAL PRECISION
				AND QUIET ACCIDENTS. THIS PORTFOLIO IS A COLLECTION OF FASHION,
				PORTRAITS, AND OBSERVATIONS — BUILT ON COMPOSITION, RESTRAINT,
				AND A SEARCH FOR REAL EMOTION.
			  </motion.p>

			  <motion.div
				initial={{ opacity: 0, y: 14 }}
				animate={{ opacity: 1, y: 0 }}
				transition={{ duration: 0.7, delay: 0.15 }}
				className="mt-5 flex items-center gap-4"
			  >
				<span className="h-px w-16 bg-blue-500/70" />
				<p className="font-body text-[10px] tracking-[0.35em] uppercase text-blue-600/80">
				  About the author
				</p>
			  </motion.div>
			</div>
		  </div>
		</div>

		
		<div className="hidden h-full w-full lg:flex">
		  <div className="h-full w-[42vw] min-w-[360px] max-w-[760px] overflow-hidden">
			<video
			  src={girlVideo}
			  autoPlay
			  loop
			  muted
			  playsInline
			  controls={false}
			  preload="auto"
			  className="h-full w-full object-cover grayscale"
			/>
		  </div>

		  <div className="h-full flex-1 flex items-end">
			<div className="w-full px-16 pb-14">
			  <motion.p
				initial={{ opacity: 0, y: 18 }}
				animate={{ opacity: 1, y: 0 }}
				transition={{ duration: 0.8, ease: [0.25, 0.4, 0.25, 1] }}
				className="
				  font-display uppercase tracking-wide text-neutral-900
				  text-[32px] leading-[1.1]
				  max-w-4xl
				"
			  >
				I’M NOIR — A VISUAL STORYTELLER WORKING BETWEEN EDITORIAL PRECISION
				AND QUIET ACCIDENTS. THIS PORTFOLIO IS A COLLECTION OF FASHION,
				PORTRAITS, AND OBSERVATIONS — BUILT ON COMPOSITION, RESTRAINT,
				AND A SEARCH FOR REAL EMOTION.
			  </motion.p>

			  <motion.div
				initial={{ opacity: 0, y: 14 }}
				animate={{ opacity: 1, y: 0 }}
				transition={{ duration: 0.7, delay: 0.15 }}
				className="mt-6 flex items-center gap-4"
			  >
				<span className="h-px w-16 bg-blue-500/70" />
				<p className="font-body text-xs tracking-[0.35em] uppercase text-blue-600/80">
				  About the author
				</p>
			  </motion.div>
			</div>
		  </div>
		</div>
	  </section>
	</main>
  );
};

export default Author;