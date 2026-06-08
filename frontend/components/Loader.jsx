export default function Loader({ label = "Loading" }) {
  return (
    <div className="flex min-h-40 items-center justify-center gap-3 text-sm font-semibold text-stone-600">
      <span className="h-4 w-4 animate-spin rounded-full border-2 border-moss border-t-transparent" aria-hidden="true" />
      <span>{label}</span>
    </div>
  );
}
