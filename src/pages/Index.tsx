import { useState, useCallback, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import NavigationOverlay from "@/components/NavigationOverlay";
import PhotoGrid from "@/components/PhotoGrid";
import PhotoModal from "@/components/PhotoModal";
import About from "@/components/About";
import { useLocation } from "react-router-dom";
import gallery1 from "@/assets/gallery-1.jpg";
import gallery2 from "@/assets/gallery-2.jpg";
import gallery3 from "@/assets/gallery-3.jpg";
import gallery4 from "@/assets/gallery-4.jpg";
import gallery5 from "@/assets/gallery-5.jpg";
import gallery6 from "@/assets/gallery-6.jpg";
import grid7 from "@/assets/grid-7.jpg";
import grid8 from "@/assets/grid-8.jpg";

interface GridPhoto {
  id: number;
  src: string;
  title: string;
  category: string;
  span: string;
}

const photos: GridPhoto[] = [
  { id: 1, src: gallery1, title: "Luminance", category: "Portrait", span: "" },
  { id: 2, src: gallery2, title: "Geometry", category: "Architecture", span: "" },
  { id: 3, src: gallery3, title: "Movement", category: "Dance", span: "" },
  { id: 4, src: gallery5, title: "Silhouette", category: "Fashion", span: "" },
  { id: 5, src: gallery4, title: "Serenity", category: "Landscape", span: "" },
  { id: 6, src: gallery6, title: "Nocturne", category: "Street", span: "" },
  { id: 7, src: grid7, title: "Introspection", category: "Fine Art", span: "" },
  { id: 8, src: grid8, title: "Form", category: "Sculpture", span: "" },
];

const Index = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [selectedPhoto, setSelectedPhoto] = useState<GridPhoto | null>(null);
  const [showSections, setShowSections] = useState(false);

  const handlePhotoClick = useCallback((photo: GridPhoto) => {
    setSelectedPhoto(photo);
  }, []);

  const handleCloseModal = useCallback(() => {
    setSelectedPhoto(null);
  }, []);

  const handleNext = useCallback(() => {
    if (!selectedPhoto) return;
    const currentIndex = photos.findIndex((p) => p.id === selectedPhoto.id);
    const nextIndex = (currentIndex + 1) % photos.length;
    setSelectedPhoto(photos[nextIndex]);
  }, [selectedPhoto]);

  const handlePrev = useCallback(() => {
    if (!selectedPhoto) return;
    const currentIndex = photos.findIndex((p) => p.id === selectedPhoto.id);
    const prevIndex = (currentIndex - 1 + photos.length) % photos.length;
    setSelectedPhoto(photos[prevIndex]);
  }, [selectedPhoto]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!selectedPhoto) return;
      if (e.key === "Escape") handleCloseModal();
      if (e.key === "ArrowRight") handleNext();
      if (e.key === "ArrowLeft") handlePrev();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedPhoto, handleCloseModal, handleNext, handlePrev]);

  const navigateHome = useCallback(() => {
    setShowSections(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const navigateToWork = useCallback(() => {
    setShowSections(true);
  }, []);


const location = useLocation();
  
  useEffect(() => {
    const state = location.state as { openWork?: boolean } | null;
    if (state?.openWork) {
      setShowSections(true);
    }
  }, [location.state]);
  
  return (
    <main className="relative bg-obsidian min-h-screen overflow-hidden">
      <NavigationOverlay
        isMenuOpen={isMenuOpen}
        setIsMenuOpen={setIsMenuOpen}
        onNavigateHome={navigateHome}
        onNavigateToWork={navigateToWork}
      />

      {/* Main Grid View */}
      <AnimatePresence mode="wait">
        {!showSections && (
          <motion.div
            key="grid"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
          >
            <PhotoGrid photos={photos} onPhotoClick={handlePhotoClick} />

         
          </motion.div>
        )}
      </AnimatePresence>

      {/* Sections View */}
      <AnimatePresence mode="wait">
        {showSections && (
          <motion.div
            key="sections"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="min-h-screen"
          >
            <About />
          </motion.div>
        )}
      </AnimatePresence>

      <PhotoModal photo={selectedPhoto} onClose={handleCloseModal} onNext={handleNext} onPrev={handlePrev} />
    </main>
  );
};

export default Index;