type RoundPickerProps = {
    round: number
    minRound: number
    maxRound: number
    onChange: (nextRound: number) => void
}

export function RoundPicker({ round, minRound, maxRound, onChange }: RoundPickerProps) {
    return (
        <div className="round-picker">
            <h1 className="round-title">{round}. kolo</h1>
            <div className="round-buttons">
                <button type="button" className="icon-button" aria-label="Prethodno kolo" onClick={() => onChange(round - 1)} disabled={round <= minRound}>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M15 5l-7 7 7 7" />
                    </svg>
                </button>
                <button type="button" className="icon-button" aria-label="Sledeće kolo" onClick={() => onChange(round + 1)} disabled={round >= maxRound}>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M9 5l7 7-7 7" />
                    </svg>
                </button>
            </div>

        </div>
    )
}