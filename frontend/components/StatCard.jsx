export default function StatCard({ label, value, icon: Icon, accent = "moss" }) {
  const accentClasses = {
    moss: "bg-skyglass text-moss",
    coral: "bg-red-50 text-coral",
    gold: "bg-amber-50 text-gold",
    ink: "bg-stone-100 text-ink"
  };

  return (
    <section className="surface p-5">
      <div className="flex items-center justify-between gap-3">
        <p className="text-sm font-semibold text-stone-600">{label}</p>
        <span className={`flex h-10 w-10 items-center justify-center rounded-lg ${accentClasses[accent]}`}>
          <Icon size={19} />
        </span>
      </div>
      <p className="mt-3 text-3xl font-bold text-ink">{value}</p>
    </section>
  );
}
