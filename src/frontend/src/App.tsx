import ControlPanel from "@/components/ControlPanel";
import CropperModal from "@/components/CropperModal";
import PosterCanvas from "@/components/PosterCanvas";
import { usePosterGenerator } from "@/hooks/usePosterGenerator";
import { useRef } from "react";
import { Toaster } from "sonner";

export default function App() {
  const posterRef = useRef<HTMLDivElement>(null);

  const {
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
  } = usePosterGenerator();

  return (
    <div className="min-h-svh bg-background font-body">
      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-border bg-card shadow-subtle">
        <div className="mx-auto flex max-w-6xl items-center gap-3 px-4 py-4">
          <div className="flex flex-col">
            <span className="font-display text-xl font-bold leading-tight text-foreground">
              NCCS 2026
            </span>
            <span className="text-xs font-medium tracking-widest text-muted-foreground uppercase">
              Poster Generator
            </span>
          </div>
          <div className="ml-auto hidden sm:block">
            <span className="rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
              National Conference of CA Students
            </span>
          </div>
        </div>
      </header>

      {/* Main content */}
      <main className="mx-auto max-w-6xl px-4 py-8" data-ocid="poster.page">
        <div className="mb-8 text-center">
          <h1 className="font-display text-3xl font-bold text-foreground sm:text-4xl">
            Create Your Conference Poster
          </h1>
          <p className="mt-2 text-muted-foreground">
            Upload your photo, enter your name, and download a personalized NCCS
            2026 poster ready for Instagram.
          </p>
        </div>

        <div className="flex flex-col gap-8 lg:flex-row lg:items-start">
          {/* Controls — left column on desktop */}
          <div className="w-full lg:w-80 lg:shrink-0" data-ocid="poster.panel">
            <ControlPanel
              name={name}
              onNameChange={setName}
              croppedImage={croppedImage}
              rawImage={rawImage}
              canDownload={canDownload}
              isDownloading={isDownloading}
              onFileUpload={handleFileUpload}
              onReCrop={handleReCrop}
              onDownload={() => handleDownload(posterRef.current)}
            />
          </div>

          {/* Poster preview — right column on desktop */}
          <div className="flex flex-1 flex-col items-center gap-4">
            <div
              className="w-full max-w-sm rounded-2xl border border-border bg-card p-4 shadow-subtle sm:max-w-md"
              data-ocid="poster.card"
            >
              <PosterCanvas
                ref={posterRef}
                name={name}
                croppedImage={croppedImage}
              />
            </div>
            <p className="text-center text-xs text-muted-foreground">
              Live preview — what you see is what gets downloaded
            </p>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="mt-12 border-t border-border bg-muted/40 px-4 py-6">
        <p className="text-center text-xs text-muted-foreground">
          © {new Date().getFullYear()}. Built with love using{" "}
          <a
            href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary underline-offset-2 hover:underline"
          >
            caffeine.ai
          </a>
        </p>
      </footer>

      {/* Cropper modal */}
      {isCropperOpen && rawImage && (
        <CropperModal
          image={rawImage}
          rotation={rotation}
          onRotationChange={setRotation}
          onConfirm={handleCropConfirm}
          onCancel={handleCropCancel}
        />
      )}

      <Toaster richColors position="top-center" />
    </div>
  );
}
