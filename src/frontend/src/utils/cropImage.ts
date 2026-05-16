import type { Area } from "react-easy-crop";

/**
 * Extracts a cropped portion of an image using canvas.
 * Returns a base64 PNG data URL.
 */
export async function getCroppedImg(
  imageSrc: string,
  pixelCrop: Area,
  rotation = 0,
): Promise<string> {
  const image = await createImage(imageSrc);

  // Step 1: draw the full image rotated onto a safe-area canvas
  const maxSize = Math.max(image.width, image.height);
  const safeArea = 2 * ((maxSize / 2) * Math.sqrt(2));

  const rotCanvas = document.createElement("canvas");
  rotCanvas.width = safeArea;
  rotCanvas.height = safeArea;
  const rotCtx = rotCanvas.getContext("2d");
  if (!rotCtx) throw new Error("Could not get canvas context");

  rotCtx.translate(safeArea / 2, safeArea / 2);
  rotCtx.rotate((rotation * Math.PI) / 180);
  rotCtx.translate(-safeArea / 2, -safeArea / 2);
  rotCtx.drawImage(
    image,
    safeArea / 2 - image.width / 2,
    safeArea / 2 - image.height / 2,
  );

  // Step 2: extract the cropped region using drawImage (respects transforms)
  const cropCanvas = document.createElement("canvas");
  cropCanvas.width = pixelCrop.width;
  cropCanvas.height = pixelCrop.height;
  const cropCtx = cropCanvas.getContext("2d");
  if (!cropCtx) throw new Error("Could not get crop canvas context");

  cropCtx.drawImage(
    rotCanvas,
    // source rect — offset by how far the image was shifted in the safe canvas
    safeArea / 2 - image.width / 2 + pixelCrop.x,
    safeArea / 2 - image.height / 2 + pixelCrop.y,
    pixelCrop.width,
    pixelCrop.height,
    // dest rect
    0,
    0,
    pixelCrop.width,
    pixelCrop.height,
  );

  return cropCanvas.toDataURL("image/png");
}

function createImage(url: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.addEventListener("load", () => resolve(image));
    image.addEventListener("error", (e) => reject(e));
    image.setAttribute("crossOrigin", "anonymous");
    image.src = url;
  });
}
