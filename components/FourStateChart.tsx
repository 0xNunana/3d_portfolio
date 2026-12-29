import { fourState } from '@/lib/caseStudies'

// Stacked bars built from the released counts, with the same numbers in a table below.
const series = [
  { key: 'kept', label: 'Box still on the defect', bar: 'bg-[#1d6bc6] text-white' },
  { key: 'moved', label: 'Box moved off the defect', bar: 'bg-[#f47230] dark:bg-[#e76624] text-gray-950' },
  { key: 'missed', label: 'Defect now missed', bar: 'bg-[#7a4fd0] dark:bg-[#9a70e8] text-white dark:text-gray-950' },
] as const

const FourStateChart = () => (
  <figure className="bg-white dark:bg-gray-900 rounded-xl p-5 sm:p-6 border border-gray-200 dark:border-gray-800">
    <h3 className="font-bold mb-1">What happens to defects the 16-bit model found and located</h3>
    <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
      Qwen3-VL-2B, evaluation split. Number of defects, as a share of those located correctly at 16-bit, not of all defective images.
    </p>
    <ul className="flex flex-wrap gap-x-5 gap-y-2 mb-5 text-sm text-gray-700 dark:text-gray-300" aria-hidden="true">
      {series.map((s) => (
        <li key={s.key} className="flex items-center gap-2"><span className={`h-3 w-3 rounded-sm ${s.bar}`} />{s.label}</li>
      ))}
    </ul>
    <div className="space-y-3" aria-hidden="true">
      {fourState.map((row) => (
        <div key={row.dataset + row.format} className="sm:flex items-center gap-4">
          <div className="sm:w-44 shrink-0 text-sm text-gray-700 dark:text-gray-300 mb-1 sm:mb-0">
            {row.dataset}, {row.format} <span className="text-gray-600 dark:text-gray-400">(n = {row.total})</span>
          </div>
          <div className="flex flex-1 gap-[2px] h-7">
            {series.map((s, i) => (
              <div
                key={s.key}
                title={`${row.dataset}, ${row.format}. ${s.label}: ${row[s.key]} of ${row.total} (${Math.round((100 * row[s.key]) / row.total)}%)`}
                style={{ flexGrow: row[s.key], flexBasis: 0 }}
                className={`flex items-center justify-center text-xs font-semibold tabular-nums hover:brightness-110 ${s.bar} ${i === series.length - 1 ? 'rounded-r' : ''}`}
              >
                {row[s.key] / row.total >= 0.045 ? row[s.key] : ''}
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
    <details className="mt-5 text-sm">
      <summary className="cursor-pointer text-gray-700 dark:text-gray-300">Show the numbers as a table</summary>
      <div className="overflow-x-auto mt-3">
        <table className="w-full text-left tabular-nums">
          <caption className="sr-only">Outcomes after quantisation for defects located correctly at 16-bit, Qwen3-VL-2B</caption>
          <thead>
            <tr className="border-b border-gray-200 dark:border-gray-700">
              <th scope="col" className="py-2 pr-4">Dataset, format</th>
              <th scope="col" className="py-2 pr-4">Located at 16-bit</th>
              {series.map((s) => <th key={s.key} scope="col" className="py-2 pr-4">{s.label}</th>)}
            </tr>
          </thead>
          <tbody>
            {fourState.map((row) => (
              <tr key={row.dataset + row.format} className="border-b border-gray-100 dark:border-gray-800">
                <th scope="row" className="py-2 pr-4 font-normal">{row.dataset}, {row.format}</th>
                <td className="py-2 pr-4">{row.total}</td>
                {series.map((s) => <td key={s.key} className="py-2 pr-4">{row[s.key]}</td>)}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </details>
    <figcaption className="mt-4 text-sm text-gray-600 dark:text-gray-400">
      Redrawn from the counts in the{' '}
      <a className="underline underline-offset-4" href="https://github.com/0xNunana/quantised-vlm-grounding/blob/v1.0.0/paper/quantised-vlm-grounding.pdf" target="_blank" rel="noopener noreferrer">
        v1.0.0 paper
      </a>
      . This analysis was added during revision and is exploratory. VisA counts are small.
    </figcaption>
  </figure>
)

export default FourStateChart
