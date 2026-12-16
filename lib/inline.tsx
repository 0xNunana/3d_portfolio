import React from 'react'

// Renders the inline markup used in lib/content.ts: **bold** -> <strong>, *italic* -> <em>.
// Deliberately tiny: no nesting, no links. Anything else is left as text.
export function inline(text: string): React.ReactNode[] {
  return text
    .split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g)
    .filter(Boolean)
    .map((part, i) => {
      if (part.startsWith('**') && part.endsWith('**')) return <strong key={i}>{part.slice(2, -2)}</strong>
      if (part.startsWith('*') && part.endsWith('*') && part.length > 2) return <em key={i}>{part.slice(1, -1)}</em>
      return part
    })
}
