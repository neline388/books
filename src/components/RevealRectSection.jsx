import { useEffect, useId, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import "./RevealRectSection.css";

function useMediaQuery(query) {
  const [matches, setMatches] = useState(false);

  useEffect(() => {
    const mql = window.matchMedia(query);
    const onChange = () => setMatches(mql.matches);

    onChange();
    if (mql.addEventListener) mql.addEventListener("change", onChange);
    else mql.addListener(onChange);

    return () => {
      if (mql.removeEventListener) mql.removeEventListener("change", onChange);
      else mql.removeListener(onChange);
    };
  }, [query]);

  return matches;
}

export default function MultiBarRevealSection() {
  const sectionRef = useRef(null);
  const maskId = useId();
  const inverseMaskId = `${maskId}-inv`;

  const isMobile = useMediaQuery("(max-width: 640px)");
  const imagePAR = isMobile ? "xMidYMid slice" : "xMidYMid meet";
  const imageScale = isMobile ? 0.5 : 1;
  const imageOffset = (100 - 100 * imageScale) / 2;

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const start = 0.3;
  const end = 0.65;

  const t = useTransform(
    scrollYProgress,
    [start, (start + end) / 2, end],
    [0, 0.2, 1]
  );

  const bars = [
    { x: 29.5, y: 40, w: 3.5, h: 20 },
    { x: 37, y: 28, w: 6, h: 40 },
    { x: 46, y: 20, w: 10, h: 60 },
    { x: 59, y: 28, w: 6, h: 40 },
    { x: 69, y: 40, w: 3.5, h: 20 },
  ];

  // ✅ Hooks are called in a stable, top-level map (same length/order every render)
  const barMotion = bars.map((b) => ({
    x: useTransform(t, [0, 1], [b.x, 0]),
    y: useTransform(t, [0, 1], [b.y, 0]),
    width: useTransform(t, [0, 1], [b.w, 100]),
    height: useTransform(t, [0, 1], [b.h, 100]),
  }));

  const rx = useTransform(t, [0, 1], [1.5, 0]);

  const IMAGE_URL = "images/reveal-background.jpeg";

  return (
    <section ref={sectionRef} className="reveal">
      <div className="reveal_sticky">
        <svg
          className="reveal_svg"
          width="100%"
          height="100%"
          viewBox="0 0 100 100"
          preserveAspectRatio="xMidYMid slice"
        >
          <defs>
            <mask id={maskId}>
              <rect x="0" y="0" width="100" height="100" fill="black" />
              {bars.map((b, i) => (
                <motion.rect
                  key={i}
                  fill="white"
                  style={{
                    x: barMotion[i].x,
                    y: barMotion[i].y,
                    width: barMotion[i].width,
                    height: barMotion[i].height,
                    rx,
                    ry: rx,
                  }}
                />
              ))}
            </mask>

            <mask id={inverseMaskId}>
              <rect x="0" y="0" width="100" height="100" fill="white" />
              {bars.map((b, i) => (
                <motion.rect
                  key={i}
                  fill="black"
                  style={{
                    x: barMotion[i].x,
                    y: barMotion[i].y,
                    width: barMotion[i].width,
                    height: barMotion[i].height,
                    rx,
                    ry: rx,
                  }}
                />
              ))}
            </mask>
          </defs>

          <image
            href={IMAGE_URL}
            x={imageOffset}
            y={imageOffset}
            width={100 * imageScale}
            height={100 * imageScale}
            preserveAspectRatio={imagePAR}
            mask={`url(#${maskId})`}
          />
        </svg>

        <svg
          className="reveal_svg reveal_overlay"
          width="100%"
          height="100%"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
        >
          <g mask={`url(#${inverseMaskId})`}>
            <path
              d="M -5 28 C 8 22, 20 36, 33 28 S 58 24, 66 30 S 85 10, 105 18"
              fill="none"
              stroke="#93BD57"
              strokeWidth="0.10"
              strokeOpacity="0.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M -5 36 C 10 50, 24 56, 36 44 S 55 26, 66 42 S 86 68, 105 46"
              fill="none"
              stroke="#0D4715"
              strokeWidth="0.20"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M -5 30 C 10 26, 22 34, 34 30 S 56 26, 66 32 S 86 20, 105 24"
              fill="none"
              stroke="#658C58"
              strokeWidth="0.20"
              strokeOpacity={0.9}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M -5 42 C 12 48, 26 38, 38 42 S 58 50, 70 44 S 88 34, 105 38"
              fill="none"
              stroke="#F0E491"
              strokeWidth="0.05"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>
        </svg>
      </div>
    </section>
  );
}
