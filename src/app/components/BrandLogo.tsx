import { useId } from "react";
import calligraphy from "../../imports/chuyuan-calligraphy.jpg";

// Preserve the original strokes, remove the paper, and make the ink solid white.
function BrushCharacter({ second = false }: { second?: boolean }) {
  const filterId = useId().replace(/:/g, "");
  return (
    <svg aria-hidden="true" width="1.925em" height="1.4em"
      viewBox={second ? "302 1316 670 484" : "285 463 670 537"}
      style={{ display: "block", overflow: "hidden" }}>
      <defs>
        <filter id={filterId} colorInterpolationFilters="sRGB">
          <feColorMatrix type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  -0.2126 -0.7152 -0.0722 0 1" />
          <feComponentTransfer>
            <feFuncA type="linear" slope="6" intercept="-1" />
          </feComponentTransfer>
        </filter>
      </defs>
      <image href={calligraphy} width="1280" height="2372" filter={"url(#" + filterId + ")"} />
    </svg>
  );
}

export function BrandLogo() {
  return (
    <div className="flex items-center gap-3 whitespace-nowrap" aria-label="初源 · Brooklet Advisory"
      style={{ fontSize: "clamp(18px, 2.5vw, 20px)" }}>
      <div aria-hidden="true" style={{ display: "grid", fontSize: "0.7em", gridTemplateRows: "1.4em 1.4em", gap: "0.1em", flexShrink: 0 }}>
        <div className="flex items-center"><BrushCharacter /></div>
        <div className="flex items-center"><BrushCharacter second /></div>
      </div>
      <div lang="en" className="flex flex-col items-start" style={{ fontFamily: "Candara, 'Trebuchet MS', Arial, sans-serif", fontWeight: 700, letterSpacing: "0.06em", lineHeight: "0.9em", gap: "0.12em" }}>
        <span style={{ color: "#fff" }}>BROOKLET</span>
        <span style={{ color: "#7DBFA4" }}>ADVISORY</span>
      </div>
    </div>
  );
}
