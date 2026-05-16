import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Crop, Download, ImageIcon, Loader2, Upload, User } from "lucide-react";
import { useRef, useState } from "react";

interface ControlPanelProps {
  name: string;
  onNameChange: (v: string) => void;
  croppedImage: string | null;
  rawImage: string | null;
  canDownload: boolean;
  isDownloading: boolean;
  onFileUpload: (file: File) => void;
  onReCrop: () => void;
  onDownload: () => void;
}

export default function ControlPanel({
  name,
  onNameChange,
  croppedImage,
  rawImage,
  canDownload,
  isDownloading,
  onFileUpload,
  onReCrop,
  onDownload,
}: ControlPanelProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);

  const handleDrop = (e: React.DragEvent<HTMLButtonElement>) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file) onFileUpload(file);
  };

  const handleDragOver = (e: React.DragEvent<HTMLButtonElement>) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => setIsDragging(false);

  return (
    <div className="flex w-full flex-col gap-6">
      {/* Name Input */}
      <div className="rounded-xl border border-border bg-card p-5 shadow-subtle">
        <div className="mb-3 flex items-center gap-2">
          <User className="h-4 w-4 text-primary" />
          <span className="font-display text-sm font-semibold uppercase tracking-widest text-muted-foreground">
            Your Name
          </span>
        </div>
        <Label
          htmlFor="poster-name"
          className="mb-1.5 block text-sm font-medium text-foreground"
        >
          Your Name
        </Label>
        <Input
          id="poster-name"
          type="text"
          placeholder="Enter your full name…"
          value={name}
          onChange={(e) => onNameChange(e.target.value)}
          maxLength={60}
          className="bg-background text-base font-body"
          autoComplete="name"
          data-ocid="poster.name_input"
        />
        <p className="mt-1.5 text-xs text-muted-foreground">
          Appears on the conference name banner
        </p>
      </div>

      {/* Photo Upload */}
      <div className="rounded-xl border border-border bg-card p-5 shadow-subtle">
        <div className="mb-3 flex items-center gap-2">
          <ImageIcon className="h-4 w-4 text-primary" />
          <span className="font-display text-sm font-semibold uppercase tracking-widest text-muted-foreground">
            Photo
          </span>
        </div>

        {/* Drop zone */}
        <button
          type="button"
          onDrop={handleDrop}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          className={`relative flex w-full cursor-pointer flex-col items-center justify-center gap-3 rounded-lg border-2 border-dashed px-4 py-8 transition-smooth ${
            isDragging
              ? "border-primary bg-primary/5"
              : "border-border hover:border-primary/50 hover:bg-muted/30"
          }`}
          onClick={() => fileInputRef.current?.click()}
          aria-label="Upload photo"
          data-ocid="poster.dropzone"
        >
          {croppedImage ? (
            <>
              <img
                src={croppedImage}
                alt="Cropped preview"
                className="h-24 w-[72px] rounded-md object-cover ring-2 ring-primary/30"
              />
              <span className="text-sm font-medium text-foreground">
                Photo selected
              </span>
              <span className="text-xs text-muted-foreground">
                Click to replace
              </span>
            </>
          ) : (
            <>
              <div className="rounded-full bg-primary/10 p-3">
                <Upload className="h-6 w-6 text-primary" />
              </div>
              <div className="text-center">
                <p className="font-medium text-foreground">
                  Click or drag to upload
                </p>
                <p className="mt-1 text-xs text-muted-foreground">
                  JPG, PNG, WEBP accepted
                </p>
              </div>
            </>
          )}
          <input
            ref={fileInputRef}
            type="file"
            accept="image/jpeg,image/png,image/webp"
            className="sr-only"
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) onFileUpload(file);
              e.target.value = "";
            }}
            data-ocid="poster.upload_button"
          />
        </button>
        {rawImage && (
          <Button
            type="button"
            variant="outline"
            size="sm"
            className="mt-3 w-full gap-2"
            onClick={onReCrop}
            data-ocid="poster.crop_button"
          >
            <Crop className="h-4 w-4" />
            Re-crop Photo
          </Button>
        )}
      </div>

      {/* Download */}
      <div className="rounded-xl border border-border bg-card p-5 shadow-subtle">
        <Button
          type="button"
          className="w-full gap-2 text-base font-semibold"
          size="lg"
          disabled={!canDownload || isDownloading}
          onClick={onDownload}
          data-ocid="poster.download_button"
        >
          {isDownloading ? (
            <>
              <Loader2 className="h-5 w-5 animate-spin" />
              Generating Poster…
            </>
          ) : (
            <>
              <Download className="h-5 w-5" />
              Download Poster
            </>
          )}
        </Button>
        {!canDownload && (
          <p
            className="mt-2 text-center text-xs text-muted-foreground"
            data-ocid="poster.error_state"
          >
            {!name.trim() && !croppedImage
              ? "Enter your name and upload a photo to continue"
              : !name.trim()
                ? "Enter your name to continue"
                : "Upload a photo to continue"}
          </p>
        )}
      </div>
    </div>
  );
}
