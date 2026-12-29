import type { StatusKind } from '@/lib/caseStudies'

const styles: Record<StatusKind, string> = {
  released: 'bg-blue-100 text-blue-800 dark:bg-blue-900/50 dark:text-blue-200',
  completed: 'bg-gray-200 text-gray-800 dark:bg-gray-700 dark:text-gray-100',
  production: 'bg-emerald-100 text-emerald-900 dark:bg-emerald-900/50 dark:text-emerald-200',
  'in-progress': 'bg-purple-100 text-purple-800 dark:bg-purple-900/50 dark:text-purple-200',
  planned: 'border border-dashed border-gray-400 text-gray-700 dark:border-gray-500 dark:text-gray-300',
}

const StatusBadge = ({ kind, children }: { kind: StatusKind; children: React.ReactNode }) => (
  <span className={`inline-block px-3 py-1 text-xs font-semibold rounded-full ${styles[kind]}`}>{children}</span>
)

export default StatusBadge
