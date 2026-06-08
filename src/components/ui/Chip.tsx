type ChipProps = {
  children: React.ReactNode;
  variant?: "violet" | "outline" | "ghost";
};

export default function Chip({ children, variant = "outline" }: ChipProps) {
  const styles = {
    violet: "bg-violet/25 text-violet-soft border border-violet/45",
    outline: "border border-snow-2/30 text-snow-2/75",
    ghost: "text-snow-muted",
  };
  return (
    <span
      className={`inline-block font-body text-[0.62rem] tracking-[0.18em] uppercase px-3 py-1.5 rounded-full ${styles[variant]}`}
    >
      {children}
    </span>
  );
}
