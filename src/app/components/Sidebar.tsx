import { Image, Folder, Star, Upload, Grid3x3, Settings, Video, FileImage, Shapes, Palette } from "lucide-react";

interface SidebarProps {
  currentView: string;
  onViewChange: (view: string) => void;
}

export function Sidebar({ currentView, onViewChange }: SidebarProps) {
  const navItems = [
    { id: "photos", icon: Image, label: "Photos" },
    { id: "videos", icon: Video, label: "Videos" },
    { id: "logos", icon: Shapes, label: "Logos" },
    { id: "icons", icon: FileImage, label: "Icons" },
    { id: "artwork", icon: Palette, label: "Artwork" },
  ];

  return (
    <>
      {/* Desktop Sidebar */}
      <div className="hidden md:flex w-20 bg-gradient-to-b from-blue-600 to-blue-700 flex-col items-center py-6 gap-6">
        <div className="size-10 bg-white/20 rounded-lg flex items-center justify-center mb-4">
          <Grid3x3 className="size-6 text-white" />
        </div>
        
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentView === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onViewChange(item.id)}
              className={`flex flex-col items-center gap-1 w-full px-2 py-3 transition-all ${
                isActive
                  ? "bg-white/20 border-l-4 border-white"
                  : "hover:bg-white/10"
              }`}
            >
              <Icon className={`size-6 ${isActive ? "text-white" : "text-white/70"}`} />
              <span className={`text-xs ${isActive ? "text-white font-medium" : "text-white/70"}`}>
                {item.label}
              </span>
            </button>
          );
        })}
        
        <div className="mt-auto">
          <button
            onClick={() => onViewChange("favorites")}
            className={`flex flex-col items-center gap-1 w-full px-2 py-3 transition-all ${
              currentView === "favorites"
                ? "bg-white/20 border-l-4 border-white"
                : "hover:bg-white/10"
            }`}
          >
            <Star className={`size-6 ${currentView === "favorites" ? "text-white" : "text-white/70"}`} />
            <span className={`text-xs ${currentView === "favorites" ? "text-white font-medium" : "text-white/70"}`}>
              Favorites
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Bottom Navigation */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 z-50 safe-area-inset-bottom">
        <div className="flex items-center justify-around px-2 py-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentView === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onViewChange(item.id)}
                className={`flex flex-col items-center gap-1 px-3 py-2 rounded-lg transition-all min-w-[60px] ${
                  isActive
                    ? "bg-blue-50 text-blue-600"
                    : "text-gray-600"
                }`}
              >
                <Icon className={`size-5 ${isActive ? "text-blue-600" : "text-gray-500"}`} />
                <span className={`text-[10px] ${isActive ? "font-semibold" : ""}`}>
                  {item.label}
                </span>
              </button>
            );
          })}
          <button
            onClick={() => onViewChange("favorites")}
            className={`flex flex-col items-center gap-1 px-3 py-2 rounded-lg transition-all min-w-[60px] ${
              currentView === "favorites"
                ? "bg-blue-50 text-blue-600"
                : "text-gray-600"
            }`}
          >
            <Star className={`size-5 ${currentView === "favorites" ? "text-blue-600 fill-blue-600" : "text-gray-500"}`} />
            <span className={`text-[10px] ${currentView === "favorites" ? "font-semibold" : ""}`}>
              Favorites
            </span>
          </button>
        </div>
      </div>
    </>
  );
}