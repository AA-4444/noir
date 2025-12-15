import { motion, AnimatePresence } from "framer-motion";
import { X, ArrowLeft, ArrowRight } from "lucide-react";

interface PhotoModalProps {
  photo: {
    id: number;
    src: string;
    title: string;
    category: string;
  } | null;
  onClose: () => void;
  onNext: () => void;
  onPrev: () => void;
}

const swipeConfidenceThreshold = 80;
const swipePower = (offset: number, velocity: number) =>
  Math.abs(offset) * velocity;

const PhotoModal = ({ photo, onClose, onNext, onPrev }: PhotoModalProps) => {
  return (
    <AnimatePresence>
      {photo && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          className="fixed inset-0 z-[60] bg-obsidian flex items-center justify-center"
          onClick={onClose}
        >
          {/* Close */}
          <motion.button
            initial={{ opacity: 0, rotate: -90 }}
            animate={{ opacity: 1, rotate: 0 }}
            exit={{ opacity: 0, rotate: 90 }}
            transition={{ delay: 0.3 }}
            onClick={(e) => {
              e.stopPropagation();
              onClose();
            }}
            className="absolute top-6 right-6 z-20 w-12 h-12 flex items-center justify-center text-foreground hover:text-primary transition-colors"
          >
            <X size={28} />
          </motion.button>

          {/* ← ПК ONLY */}
          <motion.button
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ delay: 0.4 }}
            onClick={(e) => {
              e.stopPropagation();
              onPrev();
            }}
            className="hidden md:flex absolute left-8 top-1/2 -translate-y-1/2 w-12 h-12 items-center justify-center text-foreground hover:text-primary transition-colors z-10"
          >
            <ArrowLeft size={28} />
          </motion.button>

          {/* → ПК ONLY */}
          <motion.button
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            transition={{ delay: 0.4 }}
            onClick={(e) => {
              e.stopPropagation();
              onNext();
            }}
            className="hidden md:flex absolute right-8 top-1/2 -translate-y-1/2 w-12 h-12 items-center justify-center text-foreground hover:text-primary transition-colors z-10"
          >
            <ArrowRight size={28} />
          </motion.button>

          {/* IMAGE + SWIPE */}
          <motion.div
            onClick={(e) => e.stopPropagation()}
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.25}
            style={{ touchAction: "pan-y" }}
            onDragEnd={(_, info) => {
              const swipe = swipePower(info.offset.x, info.velocity.x);
              if (swipe < -swipeConfidenceThreshold) onNext();
              if (swipe > swipeConfidenceThreshold) onPrev();
            }}
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0 }}
            transition={{ duration: 0.5, ease: [0.25, 0.4, 0.25, 1] }}
            className="relative max-w-[90vw] max-h-[80vh] flex flex-col items-center"
          >
            {/* SWIPE HINT — MOBILE ONLY */}
            <div className="md:hidden absolute -top-10 flex items-center gap-2 text-blue-500 text-xs tracking-[0.35em] uppercase">
              <span className="opacity-70">Swipe</span>
              <span className="opacity-70">← →</span>
            </div>

            <img
              src={photo.src}
              alt={photo.title}
              className="max-w-full max-h-[80vh] object-contain select-none"
              draggable={false}
            />

            {/* Caption */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="absolute -bottom-16 left-0 right-0 text-center"
            >
              <span className="font-body text-xs tracking-[0.2em] uppercase text-blue-500 block mb-2">
                {photo.category}
              </span>
              <h2 className="font-display text-3xl md:text-4xl text-foreground">
                {photo.title}
              </h2>
            </motion.div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default PhotoModal;