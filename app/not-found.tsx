import Link from "next/link";

export default function NotFound() {
  return (
    <section className="mx-auto flex min-h-[80svh] max-w-[90rem] flex-col justify-center px-5 sm:px-8 lg:px-12">
      <p className="label text-accent">404</p>
      <h1 className="display mt-6 text-[clamp(3rem,10vw,8rem)]">
        Nothing <span className="serif-accent">here</span>.
      </h1>
      <Link href="/" className="mt-10 text-lg underline decoration-line-strong hover:decoration-accent">
        Back to the homepage →
      </Link>
    </section>
  );
}
