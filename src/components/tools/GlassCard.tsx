export default function GlassCard({
  children,
  className = "",
  style = {},
}: {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <div
      className={`relative rounded-xl overflow-hidden ${className}
      shadow-[0_12px_40px_-10px_rgba(0,0,0,0.45)]
      `}
      style={style}
    >
      {/* Blur layer */}
      <div
        className="
          absolute inset-0 rounded-xl
          backdrop-blur-md saturate-100
          bg-[rgba(17,25,40,0)]
        "
      />

      {/* Very subtle glass rim */}
      <div className="absolute inset-0 rounded-xl pointer-events-none border border-white/6" style={{ borderColor: `var(--color-glassBorder)` }} />

      {/* Thin inner refracted edge (keeps thickness but not whiteness) */}
      <div className="absolute inset-0 rounded-xl pointer-events-none shadow-[inset_0_1px_0_rgba(255,255,255,0.12)]" />

      <div className="relative z-10">
        {children}
      </div>
    </div>
  );
}
