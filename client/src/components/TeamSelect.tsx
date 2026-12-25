type TeamOption = {
    code: string
    name: string
}

type TeamSelectProps = {
    teams: readonly TeamOption[]
    value: string
    onChange: (next: string) => void
}

export function TeamSelect({ teams, value, onChange }: TeamSelectProps) {
    return (
        <div className="team-filter">
            <label htmlFor="team-select" className="team-filter-label">Tim</label>
            <select className="team-filter-select" id="team-select" value={value} onChange={(e) => onChange(e.target.value)}>
                <option value="">Svi timovi</option>
                {teams.map(team => (
                    <option key={team.code} value={team.code}>{team.name}</option>
                ))}
            </select>
        </div>
    )
}