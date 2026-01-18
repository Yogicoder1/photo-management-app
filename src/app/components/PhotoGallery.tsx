import { useState } from "react";
import Masonry, { ResponsiveMasonry } from "react-responsive-masonry";
import { motion } from "motion/react";
import { Star } from "lucide-react";
import { Photo } from "./PhotoModal";

interface PhotoGalleryProps {
  photos: Photo[];
  onPhotoClick: (photo: Photo) => void;
  onToggleFavorite: (id: string) => void;
}

export function PhotoGallery({ photos, onPhotoClick, onToggleFavorite }: PhotoGalleryProps) {
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  if (photos.length === 0) {
    return (
      <div className="flex items-center justify-center h-96 text-gray-400">
        <p>No photos to display. Upload some photos to get started!</p>
      </div>
    );
  }

  return (
    <ResponsiveMasonry columnsCountBreakPoints={{ 350: 1, 750: 2, 900: 3, 1200: 4 }}>
      <Masonry gutter="16px">
        {photos.map((photo) => (
          <motion.div
            key={photo.id}
            className="relative cursor-pointer overflow-hidden rounded-lg group"
            onHoverStart={() => setHoveredId(photo.id)}
            onHoverEnd={() => setHoveredId(null)}
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.2 }}
          >
            <img
              src={photo.url}
              alt={photo.title}
              className="w-full h-auto block"
              loading="lazy"
              onClick={() => onPhotoClick(photo)}
            />
            {/* Favorite icon - always visible */}
            <button
              className="absolute top-2 right-2 p-2 rounded-full bg-black/50 hover:bg-black/70 transition-colors z-10"
              onClick={(e) => {
                e.stopPropagation();
                onToggleFavorite(photo.id);
              }}
            >
              <Star
                className={`size-5 text-white ${
                  photo.favorite ? "fill-yellow-400 text-yellow-400" : ""
                }`}
              />
            </button>
            {hoveredId === photo.id && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="absolute inset-0 bg-black/50 flex items-end p-4"
              >
                <div className="text-white">
                  <h4 className="font-semibold">{photo.title}</h4>
                  <p className="text-sm text-white/80">{photo.date}</p>
                </div>
                <button
                  className="absolute top-4 right-4 bg-white/80 rounded-full p-1"
                  onClick={(e) => {
                    e.stopPropagation();
                    onToggleFavorite(photo.id);
                  }}
                >
                  <Star
                    className={`w-5 h-5 ${
                      photo.isFavorite ? "text-yellow-500" : "text-gray-500"
                    }`}
                  />
                </button>
              </motion.div>
            )}
          </motion.div>
        ))}
      </Masonry>
    </ResponsiveMasonry>
  );
}