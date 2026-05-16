import { getCroppedImg } from "@/utils/cropImage";
import { downloadPosterAsImage } from "@/utils/downloadPoster";
import { useCallback, useState } from "react";
import type { Area } from "react-easy-crop";

export interface PosterState {
  name: string;
  rawImage: string | null;
  croppedImage: string | null;
  isCropperOpen: boolean;
  isDownloading: boolean;
  rotation: number;
}

export function usePosterGenerator() {
  const [name, setName] = useState("");
  const [rawImage, setRawImage] = useState<string | null>(null);
  const [croppedImage, setCroppedImage] = useState<string | null>(null);
  const [isCropperOpen, setIsCropperOpen] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);
  const [rotation, setRotation] = useState(0);

  const handleFileUpload = useCallback((file: File) => {
    if (!file) return;
    const allowedTypes = ["image/jpeg", "image/png", "image/webp"];
    if (!allowedTypes.includes(file.type)) {
      alert("Please upload a JPG, PNG, or WEBP image.");
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      setRawImage(reader.result as string);
      setIsCropperOpen(true);
    };
    reader.readAsDataURL(file);
  }, []);

  const handleCropConfirm = useCallback(
    async (croppedArea: Area) => {
      if (!rawImage) return;
      try {
        const cropped = await getCroppedImg(rawImage, croppedArea, rotation);
        setCroppedImage(cropped);
        setIsCropperOpen(false);
      } catch {
        console.error("Crop failed");
      }
    },
    [rawImage, rotation],
  );

  const handleCropCancel = useCallback(() => {
    setIsCropperOpen(false);
  }, []);

  const handleDownload = useCallback(
    async (posterElement: HTMLElement | null) => {
      if (!posterElement || !name.trim() || !croppedImage) return;
      setIsDownloading(true);
      try {
        await downloadPosterAsImage(posterElement, name);
      } finally {
        setIsDownloading(false);
      }
    },
    [name, croppedImage],
  );

  const canDownload = Boolean(name.trim()) && Boolean(croppedImage);

  const handleReCrop = useCallback(() => {
    if (rawImage) setIsCropperOpen(true);
  }, [rawImage]);

  return {
    name,
    setName,
    rawImage,
    croppedImage,
    isCropperOpen,
    isDownloading,
    rotation,
    setRotation,
    handleFileUpload,
    handleCropConfirm,
    handleCropCancel,
    handleReCrop,
    handleDownload,
    canDownload,
  };
}
