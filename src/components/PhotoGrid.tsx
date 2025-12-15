import { motion, useMotionValue, useSpring } from 'framer-motion';
import { useState } from 'react';

interface GridPhoto {
  id: number;
  src: string;
  title: string;
  category: string;
  span: string;
}

interface PhotoGridProps {
  photos: GridPhoto[];
  onPhotoClick: (photo: GridPhoto) => void;
}

const PhotoGrid = ({ photos, onPhotoClick }: PhotoGridProps) => {
  const [hoveredId, setHoveredId] = useState<number | null>(null);

  return (
    <div className="fixed inset-0 grid grid-cols-2 md:grid-cols-4 grid-rows-4 md:grid-rows-2">
      {photos.map((photo, index) => (
        <GridCell
          key={photo.id}
          photo={photo}
          index={index}
          isHovered={hoveredId === photo.id}
          isAnyHovered={hoveredId !== null}
          onHover={() => setHoveredId(photo.id)}
          onLeave={() => setHoveredId(null)}
          onClick={() => onPhotoClick(photo)}
        />
      ))}
    </div>
  );
};

interface GridCellProps {
  photo: GridPhoto;
  index: number;
  isHovered: boolean;
  isAnyHovered: boolean;
  onHover: () => void;
  onLeave: () => void;
  onClick: () => void;
}

const GridCell = ({ photo, index, isHovered, isAnyHovered, onHover, onLeave, onClick }: GridCellProps) => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  
  const springX = useSpring(x, { stiffness: 150, damping: 15 });
  const springY = useSpring(y, { stiffness: 150, damping: 15 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    x.set((e.clientX - centerX) * 0.08);
    y.set((e.clientY - centerY) * 0.08);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
    onLeave();
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 1.1 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.8, delay: index * 0.08, ease: [0.25, 0.4, 0.25, 1] }}
      className={`relative overflow-hidden cursor-pointer ${photo.span}`}
      onMouseEnter={onHover}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
    >
      {/* Image */}
      <motion.div
        style={{ x: springX, y: springY }}
        animate={{
          scale: isHovered ? 1.12 : isAnyHovered ? 0.98 : 1.02,
          filter: isAnyHovered && !isHovered ? 'grayscale(80%) brightness(0.3)' : 'grayscale(0%) brightness(0.85)',
        }}
        transition={{ duration: 0.5, ease: [0.25, 0.4, 0.25, 1] }}
        className="absolute inset-[-10px]"
      >
        <img
          src={photo.src}
          alt={photo.title}
          className="w-full h-full object-cover"
        />
      </motion.div>

      {/* Vignette Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-obsidian/60 via-transparent to-obsidian/20 pointer-events-none" />

      {/* Hover Overlay */}
      <motion.div
        animate={{ opacity: isHovered ? 1 : 0 }}
        transition={{ duration: 0.3 }}
        className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/50 to-transparent"
      />

      {/* Content */}
      <div className="absolute inset-0 flex flex-col justify-end p-4 md:p-6 lg:p-8">
        <motion.div
          initial={{ opacity: 0 }}
          animate={isHovered ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="mb-2"
        >
          <span className="font-body text-[10px] md:text-xs tracking-[0.25em] uppercase text-blue-500">
            {photo.category}
          </span>
        </motion.div>
        <motion.h3
          initial={{ opacity: 0, y: 20 }}
          animate={isHovered ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.4, delay: 0.05 }}
          className="font-display text-2xl md:text-3xl lg:text-4xl text-foreground leading-tight"
        >
          {photo.title}
        </motion.h3>
        
        {/* View indicator */}
        <motion.div
          initial={{ opacity: 0, x: -10 }}
          animate={isHovered ? { opacity: 1, x: 0 } : { opacity: 0, x: -10 }}
          transition={{ duration: 0.3, delay: 0.1 }}
          className="mt-4 flex items-center gap-2"
        >
          <span className="font-body text-[10px] tracking-[0.2em] uppercase text-blue-500">
            View Project
          </span>
          <motion.span
            animate={isHovered ? { x: [0, 5, 0] } : { x: 0 }}
            transition={{ repeat: Infinity, duration: 1.5 }}
            className="text-blue-500"
          >
            →
          </motion.span>
        </motion.div>
      </div>

      {/* Grid lines on hover */}
      <motion.div
        animate={{ opacity: isHovered ? 1 : 0 }}
        className="absolute inset-0 border border-primary/40 pointer-events-none"
      />
      
      {/* Corner accents */}
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        animate={isHovered ? { scale: 1, opacity: 1 } : { scale: 0, opacity: 0 }}
        transition={{ duration: 0.25 }}
        className="absolute top-4 left-4 w-6 h-6 border-t-2 border-l-2 border-primary"
      />
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        animate={isHovered ? { scale: 1, opacity: 1 } : { scale: 0, opacity: 0 }}
        transition={{ duration: 0.25, delay: 0.05 }}
        className="absolute bottom-4 right-4 w-6 h-6 border-b-2 border-r-2 border-primary"
      />
    </motion.div>
  );
};

export default PhotoGrid;
