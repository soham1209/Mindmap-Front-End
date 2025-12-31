import { toPng } from "html-to-image";

export async function downloadMindmap(svgElement) {
  if (!svgElement) return;

  try {
    const dataUrl = await toPng(svgElement, {
      backgroundColor: "white",
      pixelRatio: 2, 
    });

    const link = document.createElement("a");
    link.download = "mindmap.png";
    link.href = dataUrl;
    link.click();
  } catch (err) {
    console.error("Failed to download mindmap", err);
  }
}
