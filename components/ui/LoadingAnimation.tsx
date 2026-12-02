export function LoadingAnimation() {
  return (
    // Reserve the same full viewport occupied by the loading cover in normal
    // document flow, so the shared footer cannot appear at y=0 while the page streams.
    <div style={{ minHeight: "100svh" }}>
      <div
        className="brand-loader"
        role="status"
        aria-busy="true"
        style={{
          position: "fixed",
          inset: 0,
          zIndex: 110,
          display: "grid",
          placeItems: "center",
          overflow: "hidden",
          backgroundColor: "#172B40",
          color: "#F5F1E9",
        }}
      >
      <span
        className="sr-only"
        style={{
          position: "absolute",
          width: "1px",
          height: "1px",
          padding: 0,
          margin: "-1px",
          overflow: "hidden",
          clip: "rect(0, 0, 0, 0)",
          whiteSpace: "nowrap",
          border: 0,
        }}
      >
        Loading page
      </span>
      <div
        className="brand-loader__composition"
        aria-hidden="true"
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          width: "min(calc(100vw - 2rem), 28rem)",
          boxSizing: "border-box",
          padding: "2rem 1rem",
          textAlign: "center",
        }}
      >
        {/* Exact monogram paths from logo-monogram.svg, inlined for CSS stroke drawing. */}
        <svg
          className="brand-loader__monogram"
          viewBox="0 0 100 100"
          style={{ display: "block", width: "clamp(5rem, 18vw, 6.5rem)", aspectRatio: "1" }}
        >
          <path
            className="brand-loader__monogram-shape"
            pathLength={1}
            fill="#F5F1E9"
            stroke="#B49A70"
            d="M81 12H41C21 12 11 22 11 42v16c0 20 10 30 30 30h40V73H42c-11 0-15-4-15-15V42c0-11 4-15 15-15h39z"
          />
          <path
            className="brand-loader__frame"
            pathLength={1}
            fill="none"
            stroke="#F5F1E9"
            d="M45 40h20v9m0 9v8H45v-8"
          />
        </svg>
        <div className="brand-loader__wordmark" style={{ marginTop: "1.15rem" }}>
          <p className="brand-loader__name font-display">CHITHRIKA</p>
          <p className="brand-loader__descriptor font-sans">DIGITAL STUDIO</p>
          <p className="brand-loader__tagline font-display">Life in Frames.</p>
        </div>
        <div
          className="brand-loader__track"
          style={{
            position: "relative",
            width: "9rem",
            height: "1px",
            marginTop: "1.8rem",
            overflow: "hidden",
            background: "rgb(245 241 233 / 22%)",
          }}
        >
          <span
            className="brand-loader__indicator"
            style={{
              position: "absolute",
              inset: "0 auto 0 0",
              width: "28%",
              background: "#B49A70",
              transform: "translateX(-120%)",
            }}
          />
        </div>
      </div>
      </div>
    </div>
  );
}
