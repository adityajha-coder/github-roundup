export default function Brand({ className = "" }: { className?: string }) {
  return (
    <span className={`font-display font-extrabold tracking-tight ${className}`}>
      GitHub-Round<mark className="bg-lime px-[.08em] leading-none text-[#111]">Up</mark>
    </span>
  );
}
