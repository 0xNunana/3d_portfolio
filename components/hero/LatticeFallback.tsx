// Static stand-in for the WebGL lattice: shown before three.js loads, and permanently when
// WebGL is unavailable or only software-rendered. The same 28 × 28 grid, drawn with a single
// CSS background tilted in perspective, so it costs almost nothing to render or hydrate.
export default function LatticeFallback() {
  return (
    <div className="absolute inset-0 grid place-items-center [perspective:900px]">
      <div
        className="aspect-square w-[78%] opacity-70"
        style={{
          transform: "rotateX(58deg) rotateZ(-28deg)",
          backgroundImage: "radial-gradient(circle, rgb(241 238 232 / 0.85) 1.3px, transparent 1.8px)",
          backgroundSize: "calc(100% / 28) calc(100% / 28)",
          maskImage: "linear-gradient(to bottom, transparent, #000 35%)",
          WebkitMaskImage: "linear-gradient(to bottom, transparent, #000 35%)",
        }}
      />
    </div>
  );
}
