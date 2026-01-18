import { Upload } from "lucide-react";
import { Button } from "@/app/components/ui/button";
import { useRef } from "react";

interface PhotoUploadProps {
  onUpload: (files: FileList) => void;
  currentAlbum: string;
}

export function PhotoUpload({ onUpload, currentAlbum }: PhotoUploadProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      onUpload(e.target.files);
      // Reset input
      if (inputRef.current) {
        inputRef.current.value = "";
      }
    }
  };

  return (
    <div>
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        multiple
        onChange={handleFileChange}
        className="hidden"
        id="photo-upload"
      />
      <Button onClick={() => inputRef.current?.click()}>
        <Upload className="size-4 mr-2" />
        Upload Photos
      </Button>
    </div>
  );
}
