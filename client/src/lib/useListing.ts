import { useEffect, useState } from 'react'
import type { Listing } from '../types'

interface State {
  data: Listing | null
  loading: boolean
  error: string | null
}

/** Loads the listing document from the Express API (Vite proxies /api in dev). */
export function useListing(): State {
  const [state, setState] = useState<State>({ data: null, loading: true, error: null })

  useEffect(() => {
    let live = true
    const apiBase = import.meta.env.VITE_API_URL || ''
    fetch(`${apiBase}/api/listing`)
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`)
        return res.json()
      })
      .then((data: Listing) => live && setState({ data, loading: false, error: null }))
      .catch((err: Error) => live && setState({ data: null, loading: false, error: err.message }))
    return () => {
      live = false
    }
  }, [])

  return state
}
