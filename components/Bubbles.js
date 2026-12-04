// Decorative soap-bubble circles. Pure CSS, no JavaScript, hidden from screen readers.
const presets = {
  light: "border-white/60 bg-white/30",
  aqua: "border-cyan-300/50 bg-cyan-200/20",
  blue: "border-brand-500/25 bg-brand-100/40",
};

const spots = [
  "top-8 left-[4%] h-16 w-16",
  "top-[38%] left-[46%] h-6 w-6",
  "bottom-10 left-[10%] h-10 w-10",
  "top-12 right-[8%] h-12 w-12",
  "bottom-[20%] right-[3%] h-20 w-20",
  "top-[60%] left-[28%] h-4 w-4",
];

export default function Bubbles({ tone = "aqua", className = "" }) {
  return (
    <div aria-hidden="true" className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}>
      {spots.map((s) => (
        <span key={s} className={`absolute rounded-full border-2 ${presets[tone]} ${s}`} />
      ))}
    </div>
  );
}
