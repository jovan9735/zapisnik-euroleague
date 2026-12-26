import { useState } from "react";
import { RoundPicker } from "../components/RoundPicker";
import { MOCK_GAMES, MOCK_TEAMS } from "../data/mockGames";
import { TeamSelect } from "../components/TeamSelect";
import { GameRow } from "../components/GameRow";
import type { Game } from "../types";




export function GamesPage() {


    const [round, setRound] = useState(16)
    const [team, setTeam] = useState('')

    const games = MOCK_GAMES.filter((game) => game.round === round && (!team || game.home.code === team || game.away.code === team))

    const gamesByDay = new Map<string, Game[]>()
    for (const game of games) {
        const label = formatDayLabel(game.startsAt)
        const dayGames = gamesByDay.get(label)
        if (dayGames) {
            dayGames.push(game)
        } else {
            gamesByDay.set(label, [game])
        }
    }

    const dayGroups = Array.from(gamesByDay.entries())

    return (
        <>
            <RoundPicker round={round} minRound={15} maxRound={17} onChange={setRound} />
            <TeamSelect teams={MOCK_TEAMS} value={team} onChange={setTeam} />

            {games.length === 0 ? (
                <p className="empty-message">Ovaj tim nema utakmicu u {round}. kolu.</p>
            ) : (
                dayGroups.map(([label, dayGames]) => (
                    <section key={label} className="day-group">
                        <h2 className="day-heading">{label}</h2>
                        <div className="games-list">
                            {dayGames.map((game) => (
                                <GameRow key={game.id} game={game} />
                            ))}
                        </div>
                    </section>
                ))
            )}

        </>

    )

}

function formatDayLabel(isoDate: string): string {
    const formatted = new Date(isoDate).toLocaleDateString('sr-Latn', {
        weekday: 'long',
        day: 'numeric',
        month: 'long',
    })
    return formatted.charAt(0).toUpperCase() + formatted.slice(1)
}
