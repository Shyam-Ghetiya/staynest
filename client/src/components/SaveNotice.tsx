/** A small transient confirmation shown when Save is toggled. */
export function SaveNotice({ visible, message }: { visible: boolean; message: string }) {
  return (
    <div
      role="status"
      aria-live="polite"
      className={`pointer-events-none fixed inset-x-0 bottom-6 z-[200] flex justify-center transition-[opacity,translate] duration-300 ease-abnb ${
        visible ? 'translate-y-0 opacity-100' : 'translate-y-2 opacity-0'
      }`}
    >
      <div className="rounded-xl bg-ink px-6 py-3.5 text-[14px] font-medium text-white shadow-[0_6px_16px_rgba(0,0,0,0.3)] font-sans">
        {message}
      </div>
    </div>
  )
}
