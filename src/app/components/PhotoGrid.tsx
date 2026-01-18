import { useState } from "react";
import { Star, MoreVertical, Download, Trash2, Upload, ImageIcon } from "lucide-react";
import { Photo } from "./PhotoModal";
import { Button } from "@/app/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/app/components/ui/dropdown-menu";

interface PhotoGridProps {
  photos: Photo[];
  onPhotoClick: (photo: Photo) => void;
  onToggleFavorite: (id: string) => void;
  onDeletePhoto: (id: string) => void;
  onUpload?: () => void;
}

export function PhotoGrid({
  photos,
  onPhotoClick,
  onToggleFavorite,
  onDeletePhoto,
  onUpload,
}: PhotoGridProps) {
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  // Empty state
  if (photos.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 md:py-24 px-4">
        <div className="bg-gray-100 rounded-full p-6 md:p-8 mb-6">
          <ImageIcon className="size-12 md:size-16 text-gray-400" />
        </div>
        <h3 className="text-lg md:text-xl font-semibold text-gray-900 mb-2">
          No photos yet
        </h3>
        <p className="text-sm md:text-base text-gray-500 mb-6 text-center max-w-sm">
          Start building your collection by uploading your first photos
        </p>
        {onUpload && (
          <Button
            onClick={onUpload}
            size="lg"
            className="bg-purple-600 hover:bg-purple-700 gap-2"
          >
            <Upload className="size-5" />
            Upload Photos
          </Button>
        )}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 md:gap-4 pb-20 md:pb-6">
      {photos.map((photo) => (
        <div
          key={photo.id}
          className="group relative bg-white rounded-lg shadow-sm hover:shadow-lg transition-all duration-200 overflow-hidden border border-gray-200"
          onMouseEnter={() => setHoveredId(photo.id)}
          onMouseLeave={() => setHoveredId(null)}
        >
          <div
            className="aspect-square md:aspect-[4/3] cursor-pointer overflow-hidden"
            onClick={() => onPhotoClick(photo)}
          >
            <img
              src={photo.url}
              alt={photo.title}
              className="size-full object-cover group-hover:scale-105 transition-transform duration-200"
              loading="lazy"
            />
          </div>

          {/* Favorite button - always visible */}
          <button
            className="absolute top-2 right-2 p-2 md:p-1.5 rounded-full bg-black/50 hover:bg-black/70 active:scale-90 transition-all backdrop-blur-sm"
            onClick={(e) => {
              e.stopPropagation();
              onToggleFavorite(photo.id);
            }}
          >
            <Star
              className={`size-4 text-white ${
                photo.favorite ? "fill-yellow-400 text-yellow-400" : ""
              }`}
            />
          </button>

          {/* Photo info */}
          <div className="p-2 md:p-3">
            <h4 className="text-xs md:text-sm font-medium text-gray-900 truncate mb-1">
              {photo.title}
            </h4>
            <div className="flex items-center justify-between">
              <div className="text-[10px] md:text-xs text-gray-500 truncate flex-1">
                <span className="inline-block">{photo.album}</span>
                <span className="mx-1 hidden md:inline">•</span>
                <span className="hidden md:inline">{photo.date}</span>
              </div>
              
              {/* More options - desktop only */}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="hidden md:flex size-6 opacity-0 group-hover:opacity-100 transition-opacity"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <MoreVertical className="size-3.5" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem onClick={() => onPhotoClick(photo)}>
                    <Download className="size-4 mr-2" />
                    Download
                  </DropdownMenuItem>
                  <DropdownMenuItem
                    variant="destructive"
                    onClick={() => onDeletePhoto(photo.id)}
                  >
                    <Trash2 className="size-4 mr-2" />
                    Delete
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}