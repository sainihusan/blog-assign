export default function Footer() {
  return (
    <footer className="border-t border-stone-200 bg-white">
      <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-5 text-sm text-stone-600 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
        <p>Mini Blog & Notes Manager</p>
        <p>Next.js frontend connected to an Express JSON-file API.</p>
      </div>
    </footer>
  );
}
