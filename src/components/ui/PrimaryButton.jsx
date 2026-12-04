import { ArrowUpRight } from "lucide-react";

// Green call-to-action. A white fill sweeps in from the left on hover.
export default function PrimaryButton({ children, href, onClick, type = "button", className = "", ...rest }) {
  const Comp = href ? "a" : "button";
  return (
    <Comp
      href={href}
      type={href ? undefined : type}
      onClick={onClick}
      className={`btn-sweep group cut tracked-label text-xs inline-flex items-center gap-2 bg-era-green text-ink px-6 py-3.5 font-semibold ${className}`}
      {...rest}
    >
      <span className="relative">{children}</span>
      <ArrowUpRight
        size={14}
        strokeWidth={2.5}
        className="relative transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
      />
    </Comp>
  );
}
