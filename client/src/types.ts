export type GameTeam = {
    code: string
    name: string
    score: number | null
}

export type Entry = {
    id: number
    rating: 1 | 2 | 3 | 4 | 5
    mvp: string | null
    note: string
}

export type Game = {
    id: number
    round: number
    startsAt: string
    home: GameTeam
    away: GameTeam
    myEntry: Entry | null
}