// Coded textures. The active theme sets `--show-<texture>: block`, so only its own layer renders.
// Colors come from --g0..--g3; noise is grayscale and blended on top.
export function Backdrop() {
  return (
    <div className="backdrop" aria-hidden>
      <div className="tx tx-liquid" style={{ display: "var(--show-liquid, none)" }}>
        <span className="swirl s1" />
        <span className="swirl s2" />
      </div>

      <svg className="tx tx-waves" style={{ display: "var(--show-waves, none)" }} preserveAspectRatio="none" viewBox="0 0 1440 400">
        {[
          { c: "var(--g0)", o: 0.35, y: 150, d: "26s" },
          { c: "var(--g1)", o: 0.45, y: 220, d: "19s" },
          { c: "#ffffff", o: 0.35, y: 290, d: "14s" },
        ].map((w, i) => (
          <g key={i} className="wave" style={{ animationDuration: w.d }}>
            <path
              fill={w.c}
              fillOpacity={w.o}
              d={`M0 ${w.y} C 240 ${w.y - 60}, 480 ${w.y + 60}, 720 ${w.y} S 1200 ${w.y - 60}, 1440 ${w.y} S 1920 ${w.y + 60}, 2160 ${w.y} S 2640 ${w.y - 60}, 2880 ${w.y} V 400 H 0 Z`}
            />
          </g>
        ))}
      </svg>

      <div className="tx tx-horizon" style={{ display: "var(--show-horizon, none)" }}>
        <span className="sun" />
        <span className="line" />
        <span className="grid" />
      </div>

      <div className="tx noise" />
    </div>
  );
}
