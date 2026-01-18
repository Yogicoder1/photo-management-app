import { Folder, FolderOpen, Plus, Image, Star } from "lucide-react";
import { Button } from "@/app/components/ui/button";
import { Input } from "@/app/components/ui/input";
import { useState } from "react";

interface Album {
  name: string;
  count: number;
}

interface AlbumSidebarProps {
  albums: Album[];
  selectedAlbum: string;
  onSelectAlbum: (album: string) => void;
  onAddAlbum: (albumName: string) => void;
  favoritesCount: number;
}

export function AlbumSidebar({
  albums,
  selectedAlbum,
  onSelectAlbum,
  onAddAlbum,
  favoritesCount,
}: AlbumSidebarProps) {
  const [isAddingAlbum, setIsAddingAlbum] = useState(false);
  const [newAlbumName, setNewAlbumName] = useState("");

  const handleAddAlbum = () => {
    if (newAlbumName.trim()) {
      onAddAlbum(newAlbumName.trim());
      setNewAlbumName("");
      setIsAddingAlbum(false);
    }
  };

  const totalPhotos = albums.reduce((sum, album) => sum + album.count, 0);

  return (
    <div className="w-64 border-r bg-gray-50 p-4 flex flex-col h-full">
      <div className="mb-6">
        <h2 className="text-lg font-semibold mb-2">Photo Library</h2>
        <p className="text-sm text-gray-600">{totalPhotos} photos</p>
      </div>

      <div className="flex-1 overflow-y-auto">
        <div className="mb-4">
          <h3 className="text-sm font-semibold text-gray-500 uppercase mb-2">
            Albums
          </h3>
          <div className="space-y-1">
            <button
              className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-left transition-colors ${
                selectedAlbum === "All Photos"
                  ? "bg-blue-100 text-blue-700"
                  : "hover:bg-gray-200"
              }`}
              onClick={() => onSelectAlbum("All Photos")}
            >
              <Image className="size-5" />
              <span className="flex-1">All Photos</span>
              <span className="text-sm text-gray-500">{totalPhotos}</span>
            </button>

            <button
              className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-left transition-colors ${
                selectedAlbum === "Favorites"
                  ? "bg-blue-100 text-blue-700"
                  : "hover:bg-gray-200"
              }`}
              onClick={() => onSelectAlbum("Favorites")}
            >
              <Star className={`size-5 ${selectedAlbum === "Favorites" ? "fill-yellow-400 text-yellow-400" : ""}`} />
              <span className="flex-1">Favorites</span>
              <span className="text-sm text-gray-500">{favoritesCount}</span>
            </button>

            {albums.map((album) => (
              <button
                key={album.name}
                className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-left transition-colors ${
                  selectedAlbum === album.name
                    ? "bg-blue-100 text-blue-700"
                    : "hover:bg-gray-200"
                }`}
                onClick={() => onSelectAlbum(album.name)}
              >
                {selectedAlbum === album.name ? (
                  <FolderOpen className="size-5" />
                ) : (
                  <Folder className="size-5" />
                )}
                <span className="flex-1">{album.name}</span>
                <span className="text-sm text-gray-500">{album.count}</span>
              </button>
            ))}
          </div>
        </div>

        {isAddingAlbum ? (
          <div className="flex gap-2 mt-2">
            <Input
              placeholder="Album name"
              value={newAlbumName}
              onChange={(e) => setNewAlbumName(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") handleAddAlbum();
                if (e.key === "Escape") setIsAddingAlbum(false);
              }}
              autoFocus
              className="h-8"
            />
            <Button size="sm" onClick={handleAddAlbum} className="h-8">
              Add
            </Button>
          </div>
        ) : (
          <Button
            variant="outline"
            size="sm"
            className="w-full mt-2"
            onClick={() => setIsAddingAlbum(true)}
          >
            <Plus className="size-4 mr-2" />
            New Album
          </Button>
        )}
      </div>
    </div>
  );
}