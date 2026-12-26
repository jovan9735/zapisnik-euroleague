import type { Game } from "../types";
import { Link } from "react-router-dom";

type GameRowProps = {
    game: Game
}

export function GameRow({ game }: GameRowProps) {

    const isPlayed = game.home.score !== null && game.away.score !== null
    const homeWon = game.home.score !== null && game.away.score !== null && game.home.score > game.away.score
    const awayWon = game.home.score !== null && game.away.score !== null && game.away.score > game.home.score

    const time = new Date(game.startsAt).toLocaleTimeString("sr-Latn",
        {
            hour: '2-digit',
            minute: '2-digit',
            hour12: false,
        })

    return (
        <Link to={`/games/${game.id}`} className="game-row">
            <span className="game-teams">
                <span className={homeWon ? 'game-winner' : undefined}>{game.home.name}</span>
                <span className={awayWon ? 'game-winner' : undefined}>{game.away.name}</span>
            </span>
            <span className="game-scores">
                <span className={homeWon ? 'game-winner' : undefined}>{game.home.score}</span>
                <span className={awayWon ? 'game-winner' : undefined}>{game.away.score}</span>
            </span>
            <span className="game-status">
                {game.myEntry ?
                    <span className="rating-badge">
                        <svg className="rating-circle" width="48" height="48" viewBox="0 0 44 44" fill="none" stroke="var(--pencil)" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
                            <path d="M31 7C20 2 8 7 6 19c-2 12 8 20 19 19 11-1 17-12 13-22C36 9 29 6 21 6" />
                        </svg>
                        <span className="rating-value">{game.myEntry.rating}</span>
                    </span> : isPlayed ?
                        <span className="game-log-link">Upiši</span>
                        : <span className="game-time">{time}</span>}
            </span>
        </Link >
    )
}