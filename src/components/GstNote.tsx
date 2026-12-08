export function GstNote({ className = "" }: { className?: string }) {
  return <p className={`text-sm text-stone ${className}`}>All prices are in Australian dollars and include GST.</p>;
}
