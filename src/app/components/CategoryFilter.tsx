import { useState } from "react";
import { ChevronDown, ChevronRight, Folder, Star, Plus, Image, Video, Shapes, FileImage, Palette } from "lucide-react";
import { Checkbox } from "@/app/components/ui/checkbox";
import { Button } from "@/app/components/ui/button";
import { Input } from "@/app/components/ui/input";

interface Album {
  name: string;
  count: number;
}

interface CategoryFilterProps {
  albums: Album[];
  selectedAlbums: string[];
  onAlbumToggle: (album: string) => void;
  onAddAlbum: (albumName: string) => void;
  showFavorites: boolean;
  onToggleFavorites: () => void;
  favoritesCount: number;
  currentView: string;
  onViewChange: (view: string) => void;
  totalPhotos: number;
}

export function CategoryFilter({
  albums,
  selectedAlbums,
  onAlbumToggle,
  onAddAlbum,
  showFavorites,
  onToggleFavorites,
  favoritesCount,
  currentView,
  onViewChange,
  totalPhotos,
}: CategoryFilterProps) {
  const [isAlbumsExpanded, setIsAlbumsExpanded] = useState(true);
  const [isAddingAlbum, setIsAddingAlbum] = useState(false);
  const [newAlbumName, setNewAlbumName] = useState("");

  const handleAddAlbum = () => {
    if (newAlbumName.trim()) {
      onAddAlbum(newAlbumName.trim());
      setNewAlbumName("");
      setIsAddingAlbum(false);
    }
  };

  const categories = [
    { id: "photos", icon: Image, label: "Photos", color: "blue" },
    { id: "videos", icon: Video, label: "Videos", color: "purple" },
    { id: "logos", icon: Shapes, label: "Logos", color: "green" },
    { id: "icons", icon: FileImage, label: "Icons", color: "orange" },
    { id: "artwork", icon: Palette, label: "Artwork", color: "pink" },
  ];

  return (
    <div className="w-full md:w-64 bg-white border-r border-gray-200 p-4 overflow-y-auto">
      {/* Mobile Category Switcher */}
      <div className="md:hidden mb-6">
        <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-3">
          Categories
        </h3>
        <div className="grid grid-cols-2 gap-2">
          {categories.map((category) => {
            const Icon = category.icon;
            const isActive = currentView === category.id;
            const colorClasses = {
              blue: "bg-blue-50 text-blue-700 border-blue-200",
              purple: "bg-purple-50 text-purple-700 border-purple-200",
              green: "bg-green-50 text-green-700 border-green-200",
              orange: "bg-orange-50 text-orange-700 border-orange-200",
              pink: "bg-pink-50 text-pink-700 border-pink-200",
            };
            
            return (
              <button
                key={category.id}
                onClick={() => onViewChange(category.id)}
                className={`flex items-center gap-2 px-3 py-3 rounded-lg border-2 transition-all active:scale-95 ${
                  isActive
                    ? colorClasses[category.color as keyof typeof colorClasses]
                    : "bg-gray-50 text-gray-700 border-gray-200 hover:bg-gray-100"
                }`}
              >
                <Icon className={`size-5 ${isActive ? "" : "text-gray-500"}`} />
                <span className="text-sm font-medium">{category.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="mb-6">
        <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-3">
          Filters
        </h3>
        
        {/* Favorites */}
        <button
          onClick={onToggleFavorites}
          className={`w-full flex items-center gap-3 px-3 py-3 md:py-2.5 rounded-lg transition-all mb-2 active:scale-95 ${
            showFavorites
              ? "bg-blue-50 text-blue-700"
              : "hover:bg-gray-50"
          }`}
        >
          <Star className={`size-5 md:size-4 ${showFavorites ? "fill-blue-700" : ""}`} />
          <span className="flex-1 text-sm font-medium text-left">Favorites</span>
          <span className="text-xs text-gray-500 bg-gray-100 px-2 py-0.5 rounded-full">
            {favoritesCount}
          </span>
        </button>
      </div>

      {/* Albums */}
      <div className="mb-4">
        <button
          onClick={() => setIsAlbumsExpanded(!isAlbumsExpanded)}
          className="w-full flex items-center gap-2 mb-3 text-sm font-semibold text-gray-700 hover:text-gray-900 active:scale-95"
        >
          {isAlbumsExpanded ? (
            <ChevronDown className="size-4" />
          ) : (
            <ChevronRight className="size-4" />
          )}
          ALBUMS
        </button>

        {isAlbumsExpanded && (
          <div className="space-y-1 ml-2">
            {albums.length === 0 && (
              <p className="text-sm text-gray-400 px-3 py-2">No albums yet</p>
            )}
            
            {albums.map((album) => (
              <label
                key={album.name}
                className="flex items-center gap-3 px-3 py-3 md:py-2 rounded-lg hover:bg-gray-50 cursor-pointer transition-colors active:bg-gray-100"
              >
                <Checkbox
                  checked={selectedAlbums.includes(album.name)}
                  onCheckedChange={() => onAlbumToggle(album.name)}
                />
                <Folder className="size-5 md:size-4 text-gray-400" />
                <span className="flex-1 text-sm">{album.name}</span>
                <span className="text-xs text-gray-500">{album.count}</span>
              </label>
            ))}

            {isAddingAlbum ? (
              <div className="flex gap-2 mt-2 px-3">
                <Input
                  placeholder="Album name"
                  value={newAlbumName}
                  onChange={(e) => setNewAlbumName(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") handleAddAlbum();
                    if (e.key === "Escape") setIsAddingAlbum(false);
                  }}
                  autoFocus
                  className="h-8 text-sm"
                />
                <Button size="sm" onClick={handleAddAlbum} className="h-8 px-3">
                  Add
                </Button>
              </div>
            ) : (
              <Button
                variant="ghost"
                size="sm"
                className="w-full mt-2 justify-start text-blue-600 hover:text-blue-700 hover:bg-blue-50"
                onClick={() => setIsAddingAlbum(true)}
              >
                <Plus className="size-4 mr-2" />
                New Album
              </Button>
            )}
          </div>
        )}
      </div>

      {/* View Options */}
      <div className="mb-4">
        <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-3">
          View
        </h3>
        <div className="space-y-1">
          <button
            onClick={() => onViewChange("grid")}
            className={`w-full flex items-center gap-3 px-3 py-3 md:py-2.5 rounded-lg transition-all mb-2 active:scale-95 ${
              currentView === "grid"
                ? "bg-blue-50 text-blue-700"
                : "hover:bg-gray-50"
            }`}
          >
            <Image className={`size-5 md:size-4 ${currentView === "grid" ? "fill-blue-700" : ""}`} />
            <span className="flex-1 text-sm font-medium text-left">Grid</span>
          </button>
          <button
            onClick={() => onViewChange("list")}
            className={`w-full flex items-center gap-3 px-3 py-3 md:py-2.5 rounded-lg transition-all mb-2 active:scale-95 ${
              currentView === "list"
                ? "bg-blue-50 text-blue-700"
                : "hover:bg-gray-50"
            }`}
          >
            <FileImage className={`size-5 md:size-4 ${currentView === "list" ? "fill-blue-700" : ""}`} />
            <span className="flex-1 text-sm font-medium text-left">List</span>
          </button>
          <button
            onClick={() => onViewChange("thumbnails")}
            className={`w-full flex items-center gap-3 px-3 py-3 md:py-2.5 rounded-lg transition-all mb-2 active:scale-95 ${
              currentView === "thumbnails"
                ? "bg-blue-50 text-blue-700"
                : "hover:bg-gray-50"
            }`}
          >
            <Shapes className={`size-5 md:size-4 ${currentView === "thumbnails" ? "fill-blue-700" : ""}`} />
            <span className="flex-1 text-sm font-medium text-left">Thumbnails</span>
          </button>
          <button
            onClick={() => onViewChange("videos")}
            className={`w-full flex items-center gap-3 px-3 py-3 md:py-2.5 rounded-lg transition-all mb-2 active:scale-95 ${
              currentView === "videos"
                ? "bg-blue-50 text-blue-700"
                : "hover:bg-gray-50"
            }`}
          >
            <Video className={`size-5 md:size-4 ${currentView === "videos" ? "fill-blue-700" : ""}`} />
            <span className="flex-1 text-sm font-medium text-left">Videos</span>
          </button>
          <button
            onClick={() => onViewChange("colors")}
            className={`w-full flex items-center gap-3 px-3 py-3 md:py-2.5 rounded-lg transition-all mb-2 active:scale-95 ${
              currentView === "colors"
                ? "bg-blue-50 text-blue-700"
                : "hover:bg-gray-50"
            }`}
          >
            <Palette className={`size-5 md:size-4 ${currentView === "colors" ? "fill-blue-700" : ""}`} />
            <span className="flex-1 text-sm font-medium text-left">Colors</span>
          </button>
        </div>
      </div>

      {/* Total Photos */}
      <div className="mb-4">
        <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-3">
          Total Photos
        </h3>
        <p className="text-sm text-gray-500 px-3 py-2">{totalPhotos}</p>
      </div>
    </div>
  );
}