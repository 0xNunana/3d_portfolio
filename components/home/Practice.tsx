// Bridge between hero and research: the three threads, each tied to concrete evidence.
const threads = [
  {
    n: "I",
    title: "Software engineering",
    text: "Six years of production web and mobile software, from quality systems to AI-enabled products shipped to clients.",
    proof: "BoxPower · EnvisoLive · Smatpet",
  },
  {
    n: "II",
    title: "Applied AI & computer vision",
    text: "Multimodal LLMs in production, and medical image classification evaluated with metrics that survive class imbalance.",
    proof: "GPT-4o vision · DermaMNIST",
  },
  {
    n: "III",
    title: "Efficient & trustworthy ML",
    text: "Measuring what quantization costs on real hardware, and whether a model's explanations are grounded in the image.",
    proof: "MSc dissertation · VLM grounding study",
  },
];

export default function Practice() {
  return (
    <section aria-label="Practice" className="mx-auto max-w-[90rem] px-5 py-24 sm:px-8 sm:py-32 lg:px-12">
      <h2 className="display max-w-5xl text-[clamp(1.9rem,4.2vw,3.6rem)] leading-[1.02]" data-reveal>
        An engineer who ships production systems, now doing the{" "}
        <span className="serif-accent text-accent">research</span> that makes vision models efficient and trustworthy
        enough to deploy.
      </h2>
      <ol className="mt-16 grid border-t border-line md:grid-cols-3">
        {threads.map((t, i) => (
          <li
            key={t.n}
            className="border-b border-line py-8 md:border-b-0 md:px-8 md:first:pl-0 md:[&:not(:last-child)]:border-r"
            data-reveal
            style={{ "--d": i } as React.CSSProperties}
          >
            <span className="font-serif text-3xl italic text-accent">{t.n}</span>
            <h3 className="mt-4 text-xl font-medium tracking-[-0.02em]">{t.title}</h3>
            <p className="mt-3 text-muted">{t.text}</p>
            <p className="label mt-6">{t.proof}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
