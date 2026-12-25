import { useState } from "react";
import { RoundPicker } from "../components/RoundPicker";
import { MOCK_GAMES, MOCK_TEAMS } from "../data/mockGames";
import { TeamSelect } from "../components/TeamSelect";
import { GameRow } from "../components/GameRow";


export function GamesPage() {


    const [round, setRound] = useState(16)
    const [team, setTeam] = useState('')

    const games = MOCK_GAMES.filter((game) => game.round === round && (!team || game.home.code === team || game.away.code === team))

    return (
        <>
            <RoundPicker round={round} minRound={15} maxRound={17} onChange={setRound} />
            <TeamSelect teams={MOCK_TEAMS} value={team} onChange={setTeam} />
            <div className="games-list">
                {games.map((game) => (
                    <GameRow key={game.id} game={game} />
                ))}
            </div>

        </>

    )

}