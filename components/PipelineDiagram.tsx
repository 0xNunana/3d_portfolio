import { proposedPipeline } from '@/lib/caseStudies'

const PipelineDiagram = () => (
  <figure className="rounded-xl border border-dashed border-gray-400 dark:border-gray-600 p-5 sm:p-6">
    <figcaption className="mb-4">
      <h3 className="font-bold text-gray-900 dark:text-white">Conceptual diagram: proposed, not implemented</h3>
    </figcaption>
    <ol className="space-y-1">
      {proposedPipeline.map((s, i) => (
        <li key={s.stage}>
          <div className="rounded-lg bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 px-4 py-3 sm:flex gap-4">
            <span className="block sm:w-24 shrink-0 font-semibold text-gray-900 dark:text-white">{s.stage}</span>
            <span>{s.text}</span>
          </div>
          {i < proposedPipeline.length - 1 && <div aria-hidden="true" className="text-center leading-none py-1 text-gray-600">&darr;</div>}
        </li>
      ))}
    </ol>
  </figure>
)

export default PipelineDiagram
