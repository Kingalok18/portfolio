import { Link } from 'react-router'
import { usePageTitle } from '../lib/usePageTitle'

export default function NotFound() {
  usePageTitle('Page not found')
  return (
    <div className="wrap flex min-h-[70vh] flex-col items-start justify-center">
      <h1 className="text-4xl sm:text-6xl">This page does not exist.</h1>
      <p className="mt-5 text-lg text-soft">The link may be old or mistyped.</p>
      <p className="mt-8 flex flex-wrap gap-3">
        <Link to="/" className="rounded-md bg-paper px-5 py-2.5 font-medium text-ink transition-colors hover:bg-bright">Go to the home page</Link>
        <Link to={{ pathname: '/', hash: 'projects' }} className="rounded-md border border-line-strong px-5 py-2.5 font-medium transition-colors hover:border-paper">See projects</Link>
      </p>
    </div>
  )
}
