import type { Entry } from "../types"
import { useState } from "react"
import { RatingInput } from "./RatingInput"
import type { FormEvent } from "react"

export type EntryFormValues = {
    rating: 1 | 2 | 3 | 4 | 5
    mvp: string | null
    note: string
}

type EntryFormProps = {
    playerList: string[]
    initialEntry: Entry | null
    onSubmit: (submit: EntryFormValues) => void
    onDelete?: () => void
}



export function EntryForm({ playerList, initialEntry, onSubmit, onDelete }: EntryFormProps) {
    const [rating, setRating] = useState(initialEntry?.rating ?? null)
    const [mvp, setMvp] = useState(initialEntry?.mvp ?? '')
    const [note, setNote] = useState(initialEntry?.note ?? '')
    const [ratingError, setRatingError] = useState<string | undefined>(undefined)

    function handleSubmit(e: FormEvent) {
        e.preventDefault()
        if (rating === null) {
            setRatingError("Izaberi ocenu od 1 do 5.")
            return
        } else {
            setRatingError(undefined)
            onSubmit({ rating, mvp: mvp || null, note: note.trim() })
        }
    }

    return (
        <form className="entry-form" noValidate onSubmit={handleSubmit}>
            <RatingInput value={rating} onChange={(next) => {
                setRating(next)
                setRatingError(undefined)
            }} error={ratingError} />
            <div className="form-field">
                <label htmlFor="mvp" className="field-label">Igrac utakmice</label>
                <select id="mvp" value={mvp} onChange={(e) => setMvp(e.target.value)} className="form-select">
                    <option value="">Izaberi igraca</option>
                    {playerList.map((player) => (
                        <option key={player} value={player}>{player}</option>
                    ))}
                </select>
            </div>
            <div className="form-field">
                <div className="form-label-row">
                    <label htmlFor="note" className="field-label">Utisak</label>
                    <span className="char-count">{note.length} / 500</span>
                </div>
                <textarea id="note" className="form-textarea" rows={5} maxLength={500} value={note} onChange={(e) => setNote(e.target.value)}></textarea>
            </div>
            <div className="form-actions">
                <button type="submit" className="primary-button">{initialEntry ? "Sacuvaj izmene" : "Sacuvaj utisak"}</button>
                {initialEntry && onDelete && <button type="button" className="danger-link-button" onClick={onDelete}>Obrisi iz dnevnika</button>}
            </div>
        </form>
    )
}