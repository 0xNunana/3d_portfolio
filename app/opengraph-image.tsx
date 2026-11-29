import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const alt = "Paul Yao Kudaya: Software Engineer, Applied AI and Computer Vision";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  const photo = await readFile(join(process.cwd(), "public/me.jpg"));
  const photoSrc = `data:image/jpeg;base64,${photo.toString("base64")}`;

  // A faint 28 × 28 lattice echoes the hero object.
  const dots = [];
  for (let j = 0; j < 14; j++)
    for (let i = 0; i < 14; i++)
      dots.push(
        <div
          key={`${i}-${j}`}
          style={{
            position: "absolute",
            left: 760 + i * 30,
            top: 60 + j * 36,
            width: 4,
            height: 4,
            borderRadius: 4,
            background: j > 8 && i < 6 ? "#c9f53b" : "#f1eee8",
            opacity: 0.12 + (j / 14) * 0.25,
          }}
        />,
      );

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#0b0b0c", color: "#f1eee8", padding: 72, position: "relative", fontFamily: "sans-serif" }}>
        {dots}
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", width: "100%" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 20, letterSpacing: 2, color: "#9a968f" }}>
            <div style={{ width: 10, height: 10, borderRadius: 10, background: "#c9f53b" }} />
            SOFTWARE ENGINEER · APPLIED AI · COMPUTER VISION
          </div>
          <div style={{ display: "flex", alignItems: "flex-end", gap: 40 }}>
            <img src={photoSrc} alt="" width={180} height={225} style={{ objectFit: "cover", filter: "grayscale(1)", border: "1px solid rgba(255,255,255,0.18)" }} />
            <div style={{ display: "flex", flexDirection: "column" }}>
              <div style={{ fontSize: 104, lineHeight: 0.9, letterSpacing: -5, display: "flex" }}>Paul Yao</div>
              <div style={{ fontSize: 104, lineHeight: 0.9, letterSpacing: -5, display: "flex" }}>
                Kudaya<span style={{ color: "#c9f53b" }}>.</span>
              </div>
            </div>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: 22, color: "#9a968f", borderTop: "1px solid rgba(255,255,255,0.12)", paddingTop: 20 }}>
            <span>Efficient, trustworthy computer vision · MSc CS, UEL</span>
            <span>Accra, Ghana</span>
          </div>
        </div>
      </div>
    ),
    size,
  );
}
