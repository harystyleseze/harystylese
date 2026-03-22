export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-[var(--border)] bg-[var(--bg)]/80 backdrop-blur-md">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">

        {/* Logo */}
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-[var(--accent)] flex items-center justify-center flex-shrink-0"
            style={{ boxShadow: '0 0 12px var(--glow)' }}>
            <span className="text-white text-sm font-bold font-mono">H</span>
          </div>
          <span className="text-base font-bold text-[var(--text-h)] tracking-tight">
            HarystylesToken
          </span>
          <span className="hidden sm:inline text-xs font-medium px-2 py-0.5 rounded-full bg-[var(--accent-bg)] text-[var(--accent)] border border-[var(--accent-border)]">
            Lisk Sepolia
          </span>
        </div>

        <appkit-button />
      </div>
    </header>
  )
}
