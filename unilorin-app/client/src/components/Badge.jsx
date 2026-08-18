const VARIANTS = {
  official: "bg-brand-100 text-brand-800",
  community: "bg-amber-100 text-amber-800",
  unverified: "bg-ink-100 text-ink-600",
  important: "bg-red-100 text-red-700",
  neutral: "bg-ink-100 text-ink-700",
};

const LABELS = {
  official: "OFFICIAL",
  community: "COMMUNITY",
  unverified: "UNVERIFIED",
  important: "IMPORTANT",
};

export default function Badge({ variant = "neutral", children }) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold tracking-wide ${VARIANTS[variant] || VARIANTS.neutral}`}
    >
      {children || LABELS[variant] || variant}
    </span>
  );
}
