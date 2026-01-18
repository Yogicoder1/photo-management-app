import { Search, Upload, Download, Grid3x3, List, SlidersHorizontal, Menu, X } from "lucide-react";
import { Input } from "@/app/components/ui/input";
import { Button } from "@/app/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/app/components/ui/dropdown-menu";

interface TopBarProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  onUpload: () => void;
  viewMode: "grid" | "list";
  onViewModeChange: (mode: "grid" | "list") => void;
  sortBy: "date" | "name";
  onSortChange: (sort: "date" | "name") => void;
  totalPhotos: number;
  onToggleFilters?: () => void;
  showFilters?: boolean;
}

export function TopBar({
  searchQuery,
  onSearchChange,
  onUpload,
  viewMode,
  onViewModeChange,
  sortBy,
  onSortChange,
  totalPhotos,
  onToggleFilters,
  showFilters,
}: TopBarProps) {
  return (
    <div className="bg-white border-b border-gray-200 px-4 md:px-6 py-3 md:py-4">
      <div className="flex items-center justify-between gap-2 md:gap-4">
        {/* Mobile Filter Toggle + Search */}
        <div className="flex items-center gap-2 flex-1">
          {onToggleFilters && (
            <Button
              variant="outline"
              size="icon"
              className="md:hidden shrink-0"
              onClick={onToggleFilters}
            >
              {showFilters ? <X className="size-4" /> : <Menu className="size-4" />}
            </Button>
          )}
          
          <div className="relative flex-1 max-w-xl">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-gray-400" />
            <Input
              type="text"
              placeholder="Search..."
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              className="pl-10 border-gray-300 focus:border-blue-500 focus:ring-blue-500 h-9 md:h-10"
            />
          </div>
        </div>

        <div className="flex items-center gap-2">
          {/* Desktop View mode toggle */}
          <div className="hidden md:flex items-center gap-1 border border-gray-300 rounded-lg p-1">
            <Button
              variant={viewMode === "grid" ? "default" : "ghost"}
              size="sm"
              className="h-7 px-2"
              onClick={() => onViewModeChange("grid")}
            >
              <Grid3x3 className="size-4" />
            </Button>
            <Button
              variant={viewMode === "list" ? "default" : "ghost"}
              size="sm"
              className="h-7 px-2"
              onClick={() => onViewModeChange("list")}
            >
              <List className="size-4" />
            </Button>
          </div>

          {/* Sorting */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="sm" className="gap-2 h-9 md:h-auto">
                <SlidersHorizontal className="size-4" />
                <span className="hidden md:inline">Sorting</span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={() => onSortChange("date")}>
                Sort by Date {sortBy === "date" && "✓"}
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => onSortChange("name")}>
                Sort by Name {sortBy === "name" && "✓"}
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          {/* Upload button */}
          <Button onClick={onUpload} className="bg-purple-600 hover:bg-purple-700 h-9 md:h-auto px-3 md:px-4">
            <Upload className="size-4 md:mr-2" />
            <span className="hidden md:inline">UPLOAD</span>
          </Button>
        </div>
      </div>

      {/* Result count - hidden on mobile */}
      <div className="hidden md:block mt-3 text-sm text-gray-600">
        Showing {totalPhotos} {totalPhotos === 1 ? "photo" : "photos"}
      </div>
    </div>
  );
}