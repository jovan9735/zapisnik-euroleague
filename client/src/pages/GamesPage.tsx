import { useState } from "react";
import { RoundPicker } from "../components/RoundPicker";
import { MOCK_GAMES, MOCK_TEAMS } from "../data/mockGames";
import { TeamSelect } from "../components/TeamSelect";


export function GamesPage() {


    const [round, setRound] = useState(16)
    const [team, setTeam] = useState('')

    const games = MOCK_GAMES.filter((game) => game.round === round && (!team || game.home.code === team || game.away.code === team))

    return (
        <>
            <RoundPicker round={round} minRound={15} maxRound={17} onChange={setRound} />
            <TeamSelect teams={MOCK_TEAMS} value={team} onChange={setTeam} />
            {games.map((game) => (
                <p key={game.id}>{game.home.name} - {game.away.name}</p>
            ))}

        </>

    )

}