import Image from "next/image";
import Link from "next/link";
import { BookOpen, PenLine, Search } from "lucide-react";
import HomeFeed from "@/components/HomeFeed";

export default function HomePage() {
  return (
    <main>
      <section className="relative min-h-[380px] overflow-hidden border-b border-stone-200">
        <Image
          src="https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=1800&q=80"
          alt="Notebook and pen on a desk"
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-paper via-paper/90 to-paper/30" />
        <div className="relative mx-auto flex min-h-[380px] max-w-6xl flex-col justify-center px-4 py-12 sm:px-6 lg:px-8">
          <p className="inline-flex w-fit items-center gap-2 rounded-lg bg-white/90 px-3 py-2 text-sm font-semibold text-moss">
            <BookOpen size={17} />
            Full-stack notes workspace
          </p>
          <h1 className="mt-5 max-w-3xl text-4xl font-bold text-ink sm:text-5xl">Mini Blog & Notes Manager</h1>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link href="/posts" className="primary-button">
              <Search size={18} />
              Browse Posts
            </Link>
            <Link href="/create-post" className="secondary-button">
              <PenLine size={18} />
              Write
            </Link>
          </div>
        </div>
      </section>
      <HomeFeed />
    </main>
  );
}
