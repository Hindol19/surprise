import Balloon from "../Balloon";

export default function BalloonExample() {
  return (
    <div className="flex gap-4 items-end">
      <Balloon color="#FF6B6B" size="sm" delay={0} />
      <Balloon color="#4ECDC4" size="md" delay={0.2} />
      <Balloon color="#FFE66D" size="lg" delay={0.4} />
      <Balloon color="#95E1D3" size="md" delay={0.6} />
      <Balloon color="#F38181" size="sm" delay={0.8} />
    </div>
  );
}
