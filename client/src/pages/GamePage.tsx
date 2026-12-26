import { useParams, Link } from "react-router-dom";
import { MOCK_GAMES } from "../data/mockGames";
import { MOCK_PLAYERS } from "../data/mockGames";
import { EntryForm } from "../components/EntryForm";

export function GamePage() {
    const { id } = useParams()
    const game = MOCK_GAMES.find((g) => g.id === Number(id))

    if (!game) return (<Link to="/" > Nazad na utakmice</Link >)

    const players = [
        ...(MOCK_PLAYERS[game.home.code] ?? []),
        ...(MOCK_PLAYERS[game.away.code] ?? []),
    ]

    const homeWon = game.home.score !== null && game.away.score !== null && game.home.score > game.away.score
    const awayWon = game.home.score !== null && game.away.score !== null && game.away.score > game.home.score

    return (
        <>
            <div className="back-bar">
                <Link to="/" className="back-link"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M15 5l-7 7 7 7" />
                </svg>Nazad na {game.round}. kolo</Link>
            </div>
            <section className="game-hero">
                <h1 className="game-hero-title">
                    <span className={homeWon ? 'game-hero-winner' : awayWon ? 'game-hero-loser' : undefined}>{game.home.name}</span>
                    <span className={`game-hero-score ${homeWon ? 'game-hero-winner' : awayWon ? 'game-hero-loser' : ''}`}>{game.home.score}</span>
                    <span className={awayWon ? 'game-hero-winner' : homeWon ? 'game-hero-loser' : undefined}>{game.away.name}</span>
                    <span className={`game-hero-score ${awayWon ? 'game-hero-winner' : homeWon ? 'game-hero-loser' : ''}`}>{game.away.score}</span>
                </h1>
            </section>
            <EntryForm
                playerList={players}
                initialEntry={game.myEntry}
                onSubmit={(values) => console.log('Sačuvano:', values)}
                onDelete={game.myEntry ? () => console.log('Obrisano') : undefined}
            />
        </>
    )
}

