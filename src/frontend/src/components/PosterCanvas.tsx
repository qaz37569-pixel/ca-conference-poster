import { forwardRef } from "react";

interface PosterCanvasProps {
  name: string;
  croppedImage: string | null;
}

/**
 * Renders the poster with overlaid photo and name.
 * Percentage-based positioning against the actual template image.
 *
 * Frame coordinates (% of poster width/height):
 *   Photo: top=21%, left=19%, width=62%, height=46%
 *   Banner: top=68.5%, left=15%, width=70%, height=9%
 */
const PosterCanvas = forwardRef<HTMLDivElement, PosterCanvasProps>(
  ({ name, croppedImage }, ref) => {
    return (
      <div
        ref={ref}
        className="relative w-full overflow-hidden"
        style={{
          aspectRatio: "3 / 4",
          containerType: "inline-size",
        }}
        data-ocid="poster.canvas_target"
      >
        {/* Template background */}
        <img
          src="/assets/poster-template.jpg"
          alt="Conference poster template"
          className="absolute inset-0 h-full w-full object-cover select-none"
          crossOrigin="anonymous"
          draggable={false}
        />

        {/* Photo frame overlay — strictly clipped via overflow:hidden */}
        <div
          className="absolute"
          style={{
            top: "42%",
            left: "18%",
            width: "64%",
            height: "33%",
            borderRadius: "8px",
            overflow: "hidden",
          }}
        >
          {croppedImage ? (
            <img
              src={croppedImage}
              alt="Your uploaded headshot"
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                display: "block",
              }}
              draggable={false}
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-white/10">
              <svg
                viewBox="0 0 24 24"
                className="h-10 w-10 text-white/40"
                fill="none"
                stroke="currentColor"
                strokeWidth={1.5}
                role="img"
                aria-label="Photo placeholder"
              >
                <rect x="3" y="3" width="18" height="18" rx="2" />
                <circle cx="8.5" cy="8.5" r="1.5" />
                <path d="m21 15-5-5L5 21" />
              </svg>
              <span
                className="text-center text-xs font-body"
                style={{ color: "rgba(255,255,255,0.4)" }}
              >
                Upload your photo
              </span>
            </div>
          )}
        </div>

        {/* Name banner overlay */}
        <div
          className="absolute flex items-center justify-center"
          style={{
            top: "76.5%",
            left: "8%",
            width: "84%",
            height: "7.5%",
            overflow: "hidden",
            containerType: "inline-size",
          }}
        >
          {name ? (
            <span
              style={{
                fontFamily: "Lora, Georgia, serif",
                fontWeight: 700,
                color: "#7a5c00",
                fontSize: "clamp(0.65rem, 1.8cqw, 1.3rem)",
                textAlign: "center",
                padding: "0 4%",
                display: "block",
                width: "100%",
                wordBreak: "break-word",
                lineHeight: 1.2,
              }}
            >
              {name}
            </span>
          ) : (
            <span
              style={{
                fontFamily: "Lora, Georgia, serif",
                fontWeight: 700,
                color: "rgba(122,92,0,0.35)",
                fontSize: "clamp(0.65rem, 1.8cqw, 1.3rem)",
                textAlign: "center",
                padding: "0 4%",
                display: "block",
                width: "100%",
              }}
            >
              Your Name Here
            </span>
          )}
        </div>
      </div>
    );
  },
);

PosterCanvas.displayName = "PosterCanvas";
export default PosterCanvas;
