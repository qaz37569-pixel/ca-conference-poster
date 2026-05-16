import { Button } from "@/components/ui/button";
import { RotateCw, X, ZoomIn, ZoomOut } from "lucide-react";
import { useCallback, useState } from "react";
import Cropper from "react-easy-crop";
import type { Area } from "react-easy-crop";

interface CropperModalProps {
  image: string;
  rotation: number;
  onRotationChange: (r: number) => void;
  onConfirm: (croppedArea: Area) => void;
  onCancel: () => void;
}

export default function CropperModal({
  image,
  rotation,
  onRotationChange,
  onConfirm,
  onCancel,
}: CropperModalProps) {
  const [crop, setCrop] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const [croppedAreaPixels, setCroppedAreaPixels] = useState<Area | null>(null);

  const onCropComplete = useCallback((_: Area, croppedPixels: Area) => {
    setCroppedAreaPixels(croppedPixels);
  }, []);

  const handleConfirm = () => {
    if (croppedAreaPixels) onConfirm(croppedAreaPixels);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col bg-background/95 backdrop-blur-sm"
      data-ocid="cropper.dialog"
    >
      {/* Header */}
      <div className="flex items-center justify-between border-b border-border bg-card px-4 py-3">
        <h2 className="font-display text-lg font-semibold text-foreground">
          Crop Your Photo
        </h2>
        <button
          type="button"
          onClick={onCancel}
          className="rounded-md p-1.5 text-muted-foreground transition-smooth hover:bg-muted hover:text-foreground"
          aria-label="Close cropper"
          data-ocid="cropper.close_button"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      {/* Crop area */}
      <div className="relative flex-1">
        <Cropper
          image={image}
          crop={crop}
          zoom={zoom}
          rotation={rotation}
          aspect={64 / 33}
          onCropChange={setCrop}
          onZoomChange={setZoom}
          onCropComplete={onCropComplete}
          style={{
            containerStyle: { background: "#1a1a2e" },
            cropAreaStyle: {
              border: "2px solid #d4a853",
              borderRadius: "8px",
            },
          }}
        />
      </div>

      {/* Controls */}
      <div className="border-t border-border bg-card px-4 py-4">
        <div className="mb-4 flex items-center gap-3">
          <ZoomOut className="h-4 w-4 shrink-0 text-muted-foreground" />
          <input
            type="range"
            min={1}
            max={3}
            step={0.05}
            value={zoom}
            onChange={(e) => setZoom(Number(e.target.value))}
            className="h-2 flex-1 cursor-pointer appearance-none rounded-full bg-muted accent-primary"
            aria-label="Zoom"
            data-ocid="cropper.zoom_input"
          />
          <ZoomIn className="h-4 w-4 shrink-0 text-muted-foreground" />
        </div>

        <div className="mb-4 flex items-center gap-3">
          <RotateCw className="h-4 w-4 shrink-0 text-muted-foreground" />
          <input
            type="range"
            min={-180}
            max={180}
            step={1}
            value={rotation}
            onChange={(e) => onRotationChange(Number(e.target.value))}
            className="h-2 flex-1 cursor-pointer appearance-none rounded-full bg-muted accent-primary"
            aria-label="Rotation"
            data-ocid="cropper.rotation_input"
          />
          <span className="w-10 text-right text-sm text-muted-foreground">
            {rotation}°
          </span>
        </div>

        <div className="flex gap-3">
          <Button
            type="button"
            variant="outline"
            className="flex-1"
            onClick={onCancel}
            data-ocid="cropper.cancel_button"
          >
            Cancel
          </Button>
          <Button
            type="button"
            className="flex-1 bg-primary text-primary-foreground hover:bg-primary/90"
            onClick={handleConfirm}
            data-ocid="cropper.confirm_button"
          >
            Apply Crop
          </Button>
        </div>
      </div>
    </div>
  );
}
