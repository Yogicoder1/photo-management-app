import { useState, useMemo, useRef } from "react";
import { Sidebar } from "@/app/components/Sidebar";
import { CategoryFilter } from "@/app/components/CategoryFilter";
import { TopBar } from "@/app/components/TopBar";
import { PhotoGrid } from "@/app/components/PhotoGrid";
import { PhotoModal, Photo } from "@/app/components/PhotoModal";
import { toast } from "sonner";
import { Toaster } from "@/app/components/ui/sonner";

// Sample photos
const initialPhotos: Photo[] = [
  {
    id: "1",
    url: "https://images.unsplash.com/photo-1617634667039-8e4cb277ab46?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuYXR1cmUlMjBsYW5kc2NhcGV8ZW58MXx8fHwxNzY4NjcwMjM5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    title: "Mountain Landscape",
    album: "Nature",
    date: "Jan 15, 2026",
    favorite: true,
    category: "photos",
  },
  {
    id: "2",
    url: "https://images.unsplash.com/photo-1617381519460-d87050ddeb92?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaXR5JTIwYXJjaGl0ZWN0dXJlfGVufDF8fHx8MTc2ODY3NTgwN3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    title: "City Architecture",
    album: "Urban",
    date: "Jan 12, 2026",
    favorite: false,
    category: "photos",
  },
  {
    id: "3",
    url: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmb29kJTIwcGhvdG9ncmFwaHl8ZW58MXx8fHwxNzY4NjM4NDUxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    title: "Food Photography",
    album: "Food",
    date: "Jan 10, 2026",
    favorite: true,
    category: "photos",
  },
  {
    id: "4",
    url: "https://images.unsplash.com/photo-1591461283504-48919ae873f8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwb3J0cmFpdCUyMHBlcnNvbnxlbnwxfHx8fDE3Njg2Mzg2NTJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    title: "Portrait",
    album: "People",
    date: "Jan 8, 2026",
    favorite: false,
    category: "photos",
  },
  {
    id: "5",
    url: "https://images.unsplash.com/photo-1614088459293-5669fadc3448?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0cmF2ZWwlMjBkZXN0aW5hdGlvbnxlbnwxfHx8fDE3Njg3NDM3MjR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    title: "Travel Destination",
    album: "Travel",
    date: "Jan 5, 2026",
    favorite: true,
    category: "photos",
  },
  {
    id: "6",
    url: "https://images.unsplash.com/photo-1615184697985-c9bde1b07da7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhYnN0cmFjdCUyMGFydHxlbnwxfHx8fDE3Njg2OTAxMjZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    title: "Abstract Art",
    album: "Modern",
    date: "Jan 3, 2026",
    favorite: false,
    category: "artwork",
  },
  {
    id: "7",
    url: "https://images.unsplash.com/photo-1599456671475-da8c5b91e52c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3aWxkbGlmZSUyMGFuaW1hbHN8ZW58MXx8fHwxNzY4NjYzODY5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    title: "Wildlife",
    album: "Nature",
    date: "Dec 30, 2025",
    favorite: false,
    category: "photos",
  },
  {
    id: "8",
    url: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiZWFjaCUyMG9jZWFufGVufDF8fHx8MTc2ODY0MjM0OXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    title: "Beach Ocean",
    album: "Travel",
    date: "Dec 28, 2025",
    favorite: true,
    category: "photos",
  },
];

export default function App() {
  const [photos, setPhotos] = useState<Photo[]>(initialPhotos);
  const [currentView, setCurrentView] = useState("photos");
  const [selectedAlbums, setSelectedAlbums] = useState<string[]>([]);
  const [showFavorites, setShowFavorites] = useState(false);
  const [selectedPhoto, setSelectedPhoto] = useState<Photo | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState<"date" | "name">("date");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [showMobileFilters, setShowMobileFilters] = useState(false);
  const uploadInputRef = useRef<HTMLInputElement>(null);

  // Calculate albums from photos
  const albums = useMemo(() => {
    const albumMap = new Map<string, number>();
    photos.forEach((photo) => {
      albumMap.set(photo.album, (albumMap.get(photo.album) || 0) + 1);
    });
    return Array.from(albumMap.entries())
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => a.name.localeCompare(b.name));
  }, [photos]);

  // Calculate albums for the current category
  const currentCategoryAlbums = useMemo(() => {
    const validCategories = ["photos", "videos", "logos", "icons", "artwork"];
    if (!validCategories.includes(currentView)) {
      return [];
    }
    
    const albumMap = new Map<string, number>();
    photos
      .filter((photo) => photo.category === currentView)
      .forEach((photo) => {
        albumMap.set(photo.album, (albumMap.get(photo.album) || 0) + 1);
      });
    return Array.from(albumMap.entries())
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => a.name.localeCompare(b.name));
  }, [photos, currentView]);

  // Filter and sort photos
  const filteredPhotos = useMemo(() => {
    let result = photos;

    // Filter by category first (if not in special views)
    const validCategories = ["photos", "videos", "logos", "icons", "artwork"];
    if (validCategories.includes(currentView)) {
      result = result.filter((photo) => photo.category === currentView);
    } else if (currentView === "favorites") {
      // Show all favorites regardless of category
      result = result.filter((photo) => photo.favorite);
    } else if (currentView === "albums") {
      // Show all photos with albums view - could be customized
      result = photos;
    }

    // Filter by favorites (when favorites filter is on, within current category)
    if (showFavorites && validCategories.includes(currentView)) {
      result = result.filter((photo) => photo.favorite);
    }

    // Filter by selected albums
    if (selectedAlbums.length > 0) {
      result = result.filter((photo) => selectedAlbums.includes(photo.album));
    }

    // Filter by search
    if (searchQuery) {
      result = result.filter(
        (photo) =>
          photo.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          photo.album.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Sort
    result = [...result].sort((a, b) => {
      if (sortBy === "date") {
        return new Date(b.date).getTime() - new Date(a.date).getTime();
      }
      return a.title.localeCompare(b.title);
    });

    return result;
  }, [photos, currentView, showFavorites, selectedAlbums, searchQuery, sortBy]);

  const favoritesCount = useMemo(() => {
    const validCategories = ["photos", "videos", "logos", "icons", "artwork"];
    if (validCategories.includes(currentView)) {
      return photos.filter((photo) => photo.favorite && photo.category === currentView).length;
    }
    return photos.filter((photo) => photo.favorite).length;
  }, [photos, currentView]);

  const handlePhotoClick = (photo: Photo) => {
    setSelectedPhoto(photo);
    setIsModalOpen(true);
  };

  const handleNextPhoto = () => {
    const currentIndex = filteredPhotos.findIndex(
      (p) => p.id === selectedPhoto?.id
    );
    if (currentIndex < filteredPhotos.length - 1) {
      setSelectedPhoto(filteredPhotos[currentIndex + 1]);
    }
  };

  const handlePreviousPhoto = () => {
    const currentIndex = filteredPhotos.findIndex(
      (p) => p.id === selectedPhoto?.id
    );
    if (currentIndex > 0) {
      setSelectedPhoto(filteredPhotos[currentIndex - 1]);
    }
  };

  const handleDeletePhoto = (id: string) => {
    setPhotos((prev) => prev.filter((photo) => photo.id !== id));
    setIsModalOpen(false);
    setSelectedPhoto(null);
    toast.success("Photo deleted successfully");
  };

  const handleToggleFavorite = (id: string) => {
    setPhotos((prev) =>
      prev.map((photo) =>
        photo.id === id ? { ...photo, favorite: !photo.favorite } : photo
      )
    );
    const photo = photos.find((p) => p.id === id);
    if (photo) {
      toast.success(
        photo.favorite ? "Removed from favorites" : "Added to favorites"
      );
    }
  };

  const handleAlbumToggle = (albumName: string) => {
    setSelectedAlbums((prev) =>
      prev.includes(albumName)
        ? prev.filter((a) => a !== albumName)
        : [...prev, albumName]
    );
  };

  const handleToggleFavorites = () => {
    setShowFavorites(!showFavorites);
  };

  const handleAddAlbum = (albumName: string) => {
    if (!albums.some((a) => a.name === albumName)) {
      toast.success(`Album "${albumName}" created`);
    } else {
      toast.error("Album already exists");
    }
  };

  const handleUpload = (files: FileList) => {
    const newPhotos: Photo[] = [];
    const validCategories = ["photos", "videos", "logos", "icons", "artwork"];
    const category = validCategories.includes(currentView) ? currentView : "photos";
    
    Array.from(files).forEach((file, index) => {
      const url = URL.createObjectURL(file);
      newPhotos.push({
        id: `${Date.now()}-${index}`,
        url,
        title: file.name.replace(/\.[^/.]+$/, ""),
        album: selectedAlbums.length === 1 ? selectedAlbums[0] : "Uncategorized",
        date: new Date().toLocaleDateString("en-US", {
          month: "short",
          day: "numeric",
          year: "numeric",
        }),
        favorite: false,
        category: category as "photos" | "videos" | "logos" | "icons" | "artwork",
      });
    });
    setPhotos((prev) => [...newPhotos, ...prev]);
    toast.success(`${newPhotos.length} item(s) uploaded to ${category}`);
  };

  const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      handleUpload(e.target.files);
      // Reset input
      if (uploadInputRef.current) {
        uploadInputRef.current.value = "";
      }
    }
  };

  const currentPhotoIndex = filteredPhotos.findIndex(
    (p) => p.id === selectedPhoto?.id
  );

  // Get category display name
  const getCategoryDisplayName = () => {
    const categoryNames: Record<string, string> = {
      photos: "Photos",
      videos: "Videos",
      logos: "Logos",
      icons: "Icons",
      artwork: "Artwork",
      favorites: "Favorites",
      albums: "All Albums",
      upload: "Upload",
    };
    return categoryNames[currentView] || "Photos";
  };

  // Only show category filter for main category views
  const showCategoryFilter = ["photos", "videos", "logos", "icons", "artwork", "favorites"].includes(currentView);

  return (
    <div className="size-full flex bg-gray-50">
      <Toaster />
      
      {/* Hidden file input */}
      <input
        ref={uploadInputRef}
        type="file"
        accept="image/*"
        multiple
        onChange={handleFileInputChange}
        className="hidden"
      />

      {/* Left Sidebar Navigation */}
      <Sidebar currentView={currentView} onViewChange={setCurrentView} />

      {/* Category Filter - Desktop always visible, Mobile as overlay */}
      {showCategoryFilter && (
        <>
          {/* Mobile Overlay */}
          {showMobileFilters && (
            <div
              className="md:hidden fixed inset-0 bg-black/50 z-40"
              onClick={() => setShowMobileFilters(false)}
            />
          )}
          
          {/* Filter Panel */}
          <div
            className={`
              fixed md:relative
              left-0 top-0 bottom-0
              z-40 md:z-0
              transition-transform duration-300 ease-in-out
              ${showMobileFilters ? 'translate-x-0' : '-translate-x-full'}
              md:translate-x-0
            `}
          >
            <CategoryFilter
              albums={currentCategoryAlbums}
              selectedAlbums={selectedAlbums}
              onAlbumToggle={handleAlbumToggle}
              onAddAlbum={handleAddAlbum}
              showFavorites={showFavorites}
              onToggleFavorites={handleToggleFavorites}
              favoritesCount={favoritesCount}
              currentView={currentView}
              onViewChange={setCurrentView}
              totalPhotos={filteredPhotos.length}
            />
          </div>
        </>
      )}

      {/* Main content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        <TopBar
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          onUpload={() => uploadInputRef.current?.click()}
          viewMode={viewMode}
          onViewModeChange={setViewMode}
          sortBy={sortBy}
          onSortChange={setSortBy}
          totalPhotos={filteredPhotos.length}
          onToggleFilters={() => setShowMobileFilters(!showMobileFilters)}
          showFilters={showMobileFilters}
        />

        <main className="flex-1 overflow-y-auto px-4 md:px-6 py-4 md:py-6">
          <div className="mb-4 md:mb-6">
            <h1 className="text-xl md:text-2xl font-semibold text-gray-900 mb-1 md:mb-2">
              {getCategoryDisplayName()}
            </h1>
            <p className="text-xs md:text-sm text-gray-600">
              {selectedAlbums.length > 0
                ? `Filtered by: ${selectedAlbums.join(", ")}`
                : showFavorites
                ? "Showing favorite items"
                : `${filteredPhotos.length} ${filteredPhotos.length === 1 ? 'item' : 'items'}`}
            </p>
          </div>
          
          <PhotoGrid
            photos={filteredPhotos}
            onPhotoClick={handlePhotoClick}
            onToggleFavorite={handleToggleFavorite}
            onDeletePhoto={handleDeletePhoto}
            onUpload={() => uploadInputRef.current?.click()}
          />
        </main>
      </div>

      {/* Photo modal */}
      <PhotoModal
        photo={selectedPhoto}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onNext={handleNextPhoto}
        onPrevious={handlePreviousPhoto}
        onDelete={handleDeletePhoto}
        onToggleFavorite={handleToggleFavorite}
        hasNext={currentPhotoIndex < filteredPhotos.length - 1}
        hasPrevious={currentPhotoIndex > 0}
      />
    </div>
  );
}