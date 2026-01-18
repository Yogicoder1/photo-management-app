import { X, ChevronLeft, ChevronRight, Download, Trash2, Star } from "lucide-react";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/app/components/ui/dialog";
import { Button } from "@/app/components/ui/button";

export interface Photo {
  id: string;
  url: string;
  title: string;
  album: string;
  date: string;
  favorite: boolean;
  category: "photos" | "videos" | "logos" | "icons" | "artwork";
}

interface PhotoModalProps {
  photo: Photo | null;
  isOpen: boolean;
  onClose: () => void;
  onNext?: () => void;
  onPrevious?: () => void;
  onDelete?: (id: string) => void;
  onToggleFavorite?: (id: string) => void;
  hasNext?: boolean;
  hasPrevious?: boolean;
}

export function PhotoModal({
  photo,
  isOpen,
  onClose,
  onNext,
  onPrevious,
  onDelete,
  onToggleFavorite,
  hasNext = false,
  hasPrevious = false,
}: PhotoModalProps) {
  if (!photo) return null;

  const handleDownload = () => {
    // Simulate download
    const link = document.createElement("a");
    link.href = photo.url;
    link.download = `${photo.title}.jpg`;
    link.click();
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-[95vw] max-h-[95vh] p-0 overflow-hidden bg-black border-none">
        <DialogTitle className="sr-only">{photo.title}</DialogTitle>
        <DialogDescription className="sr-only">
          {photo.album} • {photo.date}
        </DialogDescription>
        <div className="relative size-full flex items-center justify-center">
          {/* Close button */}
          <Button
            variant="ghost"
            size="icon"
            className="absolute top-4 right-4 z-10 text-white hover:bg-white/20"
            onClick={onClose}
          >
            <X className="size-6" />
          </Button>

          {/* Navigation buttons */}
          {hasPrevious && onPrevious && (
            <Button
              variant="ghost"
              size="icon"
              className="absolute left-4 z-10 text-white hover:bg-white/20"
              onClick={onPrevious}
            >
              <ChevronLeft className="size-8" />
            </Button>
          )}

          {hasNext && onNext && (
            <Button
              variant="ghost"
              size="icon"
              className="absolute right-4 z-10 text-white hover:bg-white/20"
              onClick={onNext}
            >
              <ChevronRight className="size-8" />
            </Button>
          )}

          {/* Image */}
          <img
            src={photo.url}
            alt={photo.title}
            className="max-w-full max-h-[85vh] object-contain"
          />

          {/* Bottom info bar */}
          <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6">
            <div className="flex items-center justify-between text-white">
              <div>
                <h3 className="text-xl">{photo.title}</h3>
                <p className="text-sm text-white/70">
                  {photo.album} • {photo.date}
                </p>
              </div>
              <div className="flex gap-2">
                {onToggleFavorite && (
                  <Button
                    variant="ghost"
                    size="icon"
                    className="text-white hover:bg-white/20"
                    onClick={() => onToggleFavorite(photo.id)}
                  >
                    <Star
                      className={`size-5 ${
                        photo.favorite ? "fill-yellow-400 text-yellow-400" : ""
                      }`}
                    />
                  </Button>
                )}
                <Button
                  variant="ghost"
                  size="icon"
                  className="text-white hover:bg-white/20"
                  onClick={handleDownload}
                >
                  <Download className="size-5" />
                </Button>
                {onDelete && (
                  <Button
                    variant="ghost"
                    size="icon"
                    className="text-white hover:bg-white/20"
                    onClick={() => onDelete(photo.id)}
                  >
                    <Trash2 className="size-5" />
                  </Button>
                )}
              </div>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}