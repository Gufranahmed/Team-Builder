import { Suspense, lazy } from "react";

const HeroBall3D = lazy(() => import("./HeroBall3D"));
const ParticleField = lazy(() => import("./ParticleField"));
const StadiumScene = lazy(() => import("./StadiumScene"));
const Card3DEffect = lazy(() => import("./Card3DEffect"));

/* Lazy wrappers with Suspense — render nothing while loading */
export function LazyHeroBall() {
  return (
    <Suspense fallback={null}>
      <HeroBall3D />
    </Suspense>
  );
}

export function LazyParticleField({ className }: { className?: string }) {
  return (
    <Suspense fallback={null}>
      <ParticleField className={className} />
    </Suspense>
  );
}

export function LazyStadiumScene() {
  return (
    <Suspense fallback={null}>
      <StadiumScene />
    </Suspense>
  );
}

export function LazyCard3D({
  children,
  style,
}: {
  children: React.ReactNode;
  style?: React.CSSProperties;
}) {
  return (
    <Suspense fallback={<div style={style}>{children}</div>}>
      <Card3DEffect style={style}>{children}</Card3DEffect>
    </Suspense>
  );
}
