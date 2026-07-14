import { useListing } from './lib/useListing'
import { ListingView } from './components/ListingView'

export default function App() {
  const { data, loading, error } = useListing()

  if (loading) {
    return <div className="grid min-h-screen place-items-center text-ink-soft">Loading…</div>
  }
  if (error || !data) {
    return (
      <div className="grid min-h-screen place-items-center text-ink-soft">
        Couldn’t load the listing{error ? ` (${error})` : ''}.
      </div>
    )
  }
  return <ListingView listing={data} />
}
