/**
 * Fine film grain over the whole page. Unifies the photography into one
 * art-directed surface and adds a faint "zari dust" shimmer to the Vault.
 * Sits below the header and modals; never intercepts pointer events.
 */
export default function GrainOverlay() {
  const svg =
    "<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>";
  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-[1] opacity-[0.05] mix-blend-soft-light"
      style={{
        backgroundImage: `url("data:image/svg+xml,${encodeURIComponent(svg)}")`,
        backgroundSize: "160px 160px",
      }}
    />
  );
}
