import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const alt = "OrionTrustLabs";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpenGraphImage() {
  const logo = await readFile(join(process.cwd(), "public/brand/mark.png"));
  return new ImageResponse(
    <div style={{
      width: "100%", height: "100%", display: "flex",
      alignItems: "center", justifyContent: "center",
      backgroundColor: "#070e19",
      backgroundImage: "radial-gradient(ellipse at center, #142945 0%, #070e19 78%)",
    }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img alt="" src={`data:image/png;base64,${logo.toString("base64")}`} width={740} height={844} style={{ marginRight: 20 }} />
    </div>,
    size,
  );
}
