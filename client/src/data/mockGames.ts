import type { Game } from '../types';

export const MOCK_ROUNDS = [15, 16, 17] as const;

export const MOCK_TEAMS = [
  { code: 'CZV', name: 'Crvena zvezda' },
  { code: 'DUB', name: 'Dubai' },
  { code: 'FNB', name: 'Fenerbahče' },
  { code: 'MAD', name: 'Real Madrid' },
  { code: 'OLY', name: 'Olympiacos' },
  { code: 'PAR', name: 'Partizan' },
  { code: 'PRS', name: 'Paris' },
  { code: 'VAL', name: 'Valencia' },
  { code: 'VIR', name: 'Virtus' },
  { code: 'ZAL', name: 'Žalgiris' },
] as const;

export const MOCK_GAMES: Game[] = [
  // 15. kolo
  {
    id: 1,
    round: 15,
    startsAt: '2026-12-09T19:45:00Z',
    home: { code: 'MAD', name: 'Real Madrid', score: 90 },
    away: { code: 'PAR', name: 'Partizan', score: 86 },
    myEntry: {
      id: 1,
      rating: 4,
      mvp: 'D. García',
      note: 'Tesno do kraja, odlučila su slobodna bacanja.',
    },
  },
  {
    id: 2,
    round: 15,
    startsAt: '2026-12-10T18:00:00Z',
    home: { code: 'ZAL', name: 'Žalgiris', score: 74 },
    away: { code: 'CZV', name: 'Crvena zvezda', score: 78 },
    myEntry: null,
  },

  // 16. kolo (sva tri stanja: ocenjena, neocenjena, neodigrana)
  {
    id: 3,
    round: 16,
    startsAt: '2026-12-15T19:00:00Z',
    home: { code: 'CZV', name: 'Crvena zvezda', score: 88 },
    away: { code: 'OLY', name: 'Olympiacos', score: 81 },
    myEntry: {
      id: 2,
      rating: 5,
      mvp: 'J. Walker',
      note: 'Najbolja utakmica sezone do sada.',
    },
  },
  {
    id: 4,
    round: 16,
    startsAt: '2026-12-15T19:30:00Z',
    home: { code: 'VAL', name: 'Valencia', score: 79 },
    away: { code: 'MAD', name: 'Real Madrid', score: 84 },
    myEntry: null,
  },
  {
    id: 5,
    round: 16,
    startsAt: '2026-12-16T19:30:00Z',
    home: { code: 'PAR', name: 'Partizan', score: 84 },
    away: { code: 'ZAL', name: 'Žalgiris', score: 79 },
    myEntry: {
      id: 3,
      rating: 4,
      mvp: 'M. Petrović',
      note: 'Preokret u poslednjoj četvrtini. Odbrana je rešila utakmicu.',
    },
  },
  {
    id: 6,
    round: 16,
    startsAt: '2026-12-16T17:45:00Z',
    home: { code: 'FNB', name: 'Fenerbahče', score: 91 },
    away: { code: 'PRS', name: 'Paris', score: 77 },
    myEntry: null,
  },
  {
    id: 7,
    round: 16,
    startsAt: '2026-12-17T19:30:00Z',
    home: { code: 'VIR', name: 'Virtus', score: null },
    away: { code: 'DUB', name: 'Dubai', score: null },
    myEntry: null,
  },

  // 17. kolo
  {
    id: 8,
    round: 17,
    startsAt: '2026-12-22T19:00:00Z',
    home: { code: 'OLY', name: 'Olympiacos', score: null },
    away: { code: 'PAR', name: 'Partizan', score: null },
    myEntry: null,
  },
  {
    id: 9,
    round: 17,
    startsAt: '2026-12-23T19:30:00Z',
    home: { code: 'MAD', name: 'Real Madrid', score: null },
    away: { code: 'FNB', name: 'Fenerbahče', score: null },
    myEntry: null,
  },
];

export const MOCK_PLAYERS: Record<string, string[]> = {
  CZV: ['J. Walker', 'N. Kalinić', 'F. Petrušev'],
  DUB: ['D. Davis', 'K. Prepelič'],
  FNB: ['N. Hayes-Davis', 'M. Gudurić'],
  MAD: ['D. García', 'F. Campazzo', 'W. Tavares'],
  OLY: ['S. Vezenkov', 'E. Fournier'],
  PAR: ['M. Petrović', 'N. Ilić', 'C. Jones'],
  PRS: ['T. J. Shorts', 'N. Hifi'],
  VAL: ['J. Montero', 'C. Ojeleye'],
  VIR: ['T. Shengelia', 'M. Belinelli'],
  ZAL: ['T. Kazlauskas', 'S. Francisco'],
};
