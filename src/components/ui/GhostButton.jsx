// Outline button for secondary actions.
export default function GhostButton({ children, href, className = "", ...rest }) {
  return (
    <a
      href={href}
      className={`cut tracked-label text-xs inline-flex items-center gap-2 border border-white/25 text-white px-6 py-3.5 hover:border-era-green hover:text-era-green transition-colors duration-200 ${className}`}
      {...rest}
    >
      {children}
    </a>
  );
}
