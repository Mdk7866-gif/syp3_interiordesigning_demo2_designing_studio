import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto w-full max-w-6xl px-5 pt-32 pb-16">
      <h1 className="font-display text-5xl">Page not found</h1>
      <Link href="/home" className="mt-6 inline-block text-sm text-accent underline">
        Back home
      </Link>
    </div>
  );
}
