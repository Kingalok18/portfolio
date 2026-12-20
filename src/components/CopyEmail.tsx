import { Check, Copy } from 'lucide-react'
import { useState } from 'react'
import { profile } from '../data/profile'

export function CopyEmail() {
  const [state, setState] = useState<'idle' | 'done' | 'failed'>('idle')
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setState('done')
    } catch {
      setState('failed')
    }
    setTimeout(() => setState('idle'), 2500)
  }
  const Icon = state === 'done' ? Check : Copy
  return (
    <button
      type="button"
      onClick={copy}
      className="inline-flex items-center gap-2 rounded-md border border-line-strong px-4 py-2.5 font-medium transition-colors hover:border-paper"
    >
      <Icon size={17} aria-hidden="true" />
      <span aria-live="polite">{state === 'done' ? 'Address copied' : state === 'failed' ? 'Copy failed, select it above' : 'Copy address'}</span>
    </button>
  )
}
