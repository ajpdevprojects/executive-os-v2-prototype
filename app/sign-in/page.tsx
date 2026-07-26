export default function SignInPage() {
  return (
    <div className="flex min-h-dvh items-center justify-center bg-[var(--surface-base)] px-4">
      <div className="w-full max-w-[360px] flex flex-col items-center gap-6 animate-fade-in">
        <div className="flex h-11 w-11 items-center justify-center rounded-[var(--radius-lg)] bg-[var(--accent-500)] text-white text-[18px] font-bold">
          E
        </div>
        <div className="text-center">
          <h1 className="text-[18px] font-semibold text-[var(--text-primary)]">Executive OS</h1>
          <p className="text-[13px] text-[var(--text-tertiary)] mt-1">
            Nothing important falls through the cracks.
          </p>
        </div>
        <button className="flex w-full items-center justify-center gap-2.5 rounded-[var(--radius-md)] border border-[var(--border-default)] bg-[var(--surface-raised)] py-2.5 text-[13.5px] font-medium text-[var(--text-primary)] hover:bg-[var(--surface-hover)] transition-colors">
          <svg width="16" height="16" viewBox="0 0 48 48">
            <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3c-1.6 4.6-6 8-11.3 8-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.1 8 3l6-6C34.6 5.1 29.6 3 24 3 12.4 3 3 12.4 3 24s9.4 21 21 21 21-9.4 21-21c0-1.4-.1-2.7-.4-4z" />
            <path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.5 15.1 18.9 12 24 12c3.1 0 5.8 1.1 8 3l6-6C34.6 5.1 29.6 3 24 3 16.3 3 9.7 7.3 6.3 14.7z" />
            <path fill="#4CAF50" d="M24 45c5.5 0 10.4-1.9 14.3-5.1l-6.6-5.6C29.6 36 27 37 24 37c-5.3 0-9.7-3.4-11.3-8.1l-6.6 5.1C9.6 40.6 16.2 45 24 45z" />
            <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.3-2.2 4.3-4 5.7l6.6 5.6C41.4 36 44 30.6 44 24c0-1.4-.1-2.7-.4-3.5z" />
          </svg>
          Continue with Google
        </button>
        <p className="text-[10.5px] text-[var(--text-disabled)] text-center leading-relaxed">
          Design prototype — sign-in is illustrative only. Production auth is Google OAuth via Auth.js,
          unchanged from V1.
        </p>
      </div>
    </div>
  );
}
