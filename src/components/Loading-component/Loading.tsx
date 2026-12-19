

interface LoadingProps {
  label?: string;
  fullScreen?: boolean;
  className?: string;
}

export default function Loading({
  label = "Loading...",
  fullScreen = false,
  className = "",
}: LoadingProps) {
  return (
    <div
      role="status"
      aria-live="polite"
      aria-busy="true"
      className={`flex flex-col items-center justify-center gap-3 ${
        fullScreen ? "min-h-screen w-full" : "py-10"
      } ${className}`}
    >
      <div
        className="h-8 w-8 animate-spin rounded-full border-4 border-current border-t-transparent opacity-80"
        aria-hidden="true"
      />
      {label && <span className="text-sm font-medium opacity-80">{label}</span>}
    </div>
  );
}