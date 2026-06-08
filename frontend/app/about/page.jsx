import { Layers, LockKeyhole, Route, Server } from "lucide-react";

const sections = [
  {
    title: "Frontend",
    icon: Layers,
    text: "Next.js App Router pages call a small Axios service layer and share login state through Context API."
  },
  {
    title: "Backend",
    icon: Server,
    text: "Express routes delegate work to controllers, services, middleware, and JSON file helpers."
  },
  {
    title: "Auth",
    icon: LockKeyhole,
    text: "JWT tokens identify users, bcrypt hashes passwords, and protected routes check ownership or admin role."
  },
  {
    title: "Flow",
    icon: Route,
    text: "Page to service to Axios to Express route to controller to service to JSON data to response to UI."
  }
];

export default function AboutPage() {
  return (
    <main className="page-shell">
      <section className="mb-6">
        <p className="text-sm font-semibold uppercase text-gold">About</p>
        <h1 className="mt-2 text-3xl font-bold text-ink">A compact full-stack learning project</h1>
      </section>

      <div className="grid gap-5 md:grid-cols-2">
        {sections.map((section) => {
          const Icon = section.icon;
          return (
            <section key={section.title} className="surface p-5">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-skyglass text-moss">
                  <Icon size={20} />
                </span>
                <h2 className="text-xl font-bold text-ink">{section.title}</h2>
              </div>
              <p className="mt-3 text-sm leading-6 text-stone-600">{section.text}</p>
            </section>
          );
        })}
      </div>
    </main>
  );
}
