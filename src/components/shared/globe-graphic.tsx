export function GlobeGraphic({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 640 640"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <circle cx="320" cy="320" r="210" stroke="#14B8A6" strokeOpacity="0.35" strokeWidth="1.2" />
      <circle cx="320" cy="320" r="150" stroke="#EAB308" strokeOpacity="0.25" strokeWidth="1" />
      <ellipse cx="320" cy="320" rx="210" ry="70" stroke="#14B8A6" strokeOpacity="0.25" />
      <ellipse cx="320" cy="320" rx="70" ry="210" stroke="#14B8A6" strokeOpacity="0.2" />
      <path
        d="M110 320h420M320 110v420"
        stroke="#14B8A6"
        strokeOpacity="0.2"
      />
      {[
        [220, 180],
        [400, 200],
        [460, 320],
        [380, 430],
        [240, 420],
        [180, 300],
        [320, 250],
        [300, 360],
      ].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="4" fill="#14B8A6" fillOpacity="0.85" />
      ))}
      <path
        d="M220 180 L320 250 L400 200 L460 320 L380 430 L300 360 L240 420 L180 300 Z"
        stroke="#EAB308"
        strokeOpacity="0.35"
        strokeWidth="1"
      />
    </svg>
  );
}
