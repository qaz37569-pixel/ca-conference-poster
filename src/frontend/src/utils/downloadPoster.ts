import html2canvas from "html2canvas";

/**
 * Captures a DOM element as a high-resolution PNG and triggers download.
 */
export async function downloadPosterAsImage(
  element: HTMLElement,
  username: string,
): Promise<void> {
  const canvas = await html2canvas(element, {
    scale: 2,
    useCORS: true,
    allowTaint: true,
    backgroundColor: null,
    logging: false,
  });

  const dataUrl = canvas.toDataURL("image/png", 1.0);
  const link = document.createElement("a");
  const safeName = username.trim().replace(/\s+/g, "-").toLowerCase() || "user";
  link.download = `conference-poster-${safeName}.png`;
  link.href = dataUrl;
  link.click();
}
