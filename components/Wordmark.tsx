export function Wordmark({ className = "" }: { className?: string }) {
  return (
    <img
      src="/images/logo.png"
      alt="VIP Service"
      className={`h-8 w-auto object-contain ${className}`}
    />
  );
}