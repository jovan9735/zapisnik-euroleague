const RATINGS = [1, 2, 3, 4, 5] as const

type RatingInputProps = {
    value: number | null
    onChange: (nextRating: 1 | 2 | 3 | 4 | 5) => void
    error?: string
}

export function RatingInput({ value, onChange, error }: RatingInputProps) {
    return (
        <fieldset className="rating-fieldset">
            <legend className="field-label">Tvoja ocena</legend>
            <div className={error ? 'rating-options rating-options--error' : 'rating-options'}>
                {RATINGS.map((rating) => (
                    <label key={rating} className="rating-option">
                        <span className="rating-option-value">{rating}</span>
                        <input type="radio" name="rating" className="rating-radio" value={rating} checked={value === rating}
                            onChange={() => onChange(rating)} />
                        {value === rating && <svg className="rating-option-circle" width="54" height="54" viewBox="0 0 44 44" fill="none" stroke="var(--pencil)" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
                            <path d="M31 7C20 2 8 7 6 19c-2 12 8 20 19 19 11-1 17-12 13-22C36 9 29 6 21 6" />
                        </svg>}
                    </label>
                ))}
            </div>
            {error && <p className="field-error" role="alert">{error}</p>}
        </fieldset>
    )
}