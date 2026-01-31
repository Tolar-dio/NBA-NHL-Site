import { Game, NBABoxScore, NHLBoxScore, NBAPlayerGameStats, NHLSkaterGameStats, NHLGoalieGameStats, NBATeamGameStats, NHLTeamGameStats, PlayByPlayEvent } from '@/types';
import { nbaTeams } from './nba-teams';
import { nhlTeams } from './nhl-teams';

// Helper to get today's date string
function getDateStr(daysOffset = 0): string {
  const d = new Date();
  d.setDate(d.getDate() + daysOffset);
  return d.toISOString().split('T')[0];
}

function todayAt(hour: number, min: number): string {
  const d = new Date();
  d.setHours(hour, min, 0, 0);
  return d.toISOString();
}

const bos = nbaTeams.find(t => t.abbreviation === 'BOS')!;
const cle = nbaTeams.find(t => t.abbreviation === 'CLE')!;
const lal = nbaTeams.find(t => t.abbreviation === 'LAL')!;
const gsw = nbaTeams.find(t => t.abbreviation === 'GSW')!;
const okc = nbaTeams.find(t => t.abbreviation === 'OKC')!;
const den = nbaTeams.find(t => t.abbreviation === 'DEN')!;
const nyk = nbaTeams.find(t => t.abbreviation === 'NYK')!;
const mil = nbaTeams.find(t => t.abbreviation === 'MIL')!;
const mem = nbaTeams.find(t => t.abbreviation === 'MEM')!;
const hou = nbaTeams.find(t => t.abbreviation === 'HOU')!;

const wsh = nhlTeams.find(t => t.abbreviation === 'WSH')!;
const wpg = nhlTeams.find(t => t.abbreviation === 'WPG')!;
const tor = nhlTeams.find(t => t.abbreviation === 'TOR')!;
const edm = nhlTeams.find(t => t.abbreviation === 'EDM')!;
const car = nhlTeams.find(t => t.abbreviation === 'CAR')!;
const fla = nhlTeams.find(t => t.abbreviation === 'FLA')!;
const col = nhlTeams.find(t => t.abbreviation === 'COL')!;
const vgk = nhlTeams.find(t => t.abbreviation === 'VGK')!;
const dal = nhlTeams.find(t => t.abbreviation === 'DAL')!;
const minNHL = nhlTeams.find(t => t.abbreviation === 'MIN')!;

// ============================================================
// NBA GAMES
// ============================================================

export const nbaGames: Game[] = [
  {
    id: 'nba-1', sport: 'nba', status: 'live', statusDetail: '3rd Quarter - 4:32',
    startTime: todayAt(19, 30), homeTeam: cle, awayTeam: bos,
    score: { home: 78, away: 72 }, period: 3, periodLabel: '3rd', clock: '4:32',
    venue: 'Rocket Mortgage FieldHouse', broadcast: 'ESPN',
  },
  {
    id: 'nba-2', sport: 'nba', status: 'live', statusDetail: '2nd Quarter - 1:15',
    startTime: todayAt(20, 0), homeTeam: lal, awayTeam: gsw,
    score: { home: 52, away: 58 }, period: 2, periodLabel: '2nd', clock: '1:15',
    venue: 'Crypto.com Arena', broadcast: 'TNT',
  },
  {
    id: 'nba-3', sport: 'nba', status: 'final', statusDetail: 'Final',
    startTime: todayAt(17, 0), homeTeam: nyk, awayTeam: mil,
    score: { home: 112, away: 105 }, period: 4, periodLabel: 'Final', clock: '0:00',
    venue: 'Madison Square Garden', broadcast: 'NBA TV',
  },
  {
    id: 'nba-4', sport: 'nba', status: 'scheduled', statusDetail: '10:00 PM ET',
    startTime: todayAt(22, 0), homeTeam: den, awayTeam: okc,
    score: { home: 0, away: 0 }, period: 0, periodLabel: '', clock: '',
    venue: 'Ball Arena', broadcast: 'ESPN',
  },
  {
    id: 'nba-5', sport: 'nba', status: 'final', statusDetail: 'Final',
    startTime: todayAt(15, 0), homeTeam: hou, awayTeam: mem,
    score: { home: 121, away: 118 }, period: 4, periodLabel: 'Final', clock: '0:00',
    venue: 'Toyota Center', broadcast: 'League Pass',
  },
];

// ============================================================
// NHL GAMES
// ============================================================

export const nhlGames: Game[] = [
  {
    id: 'nhl-1', sport: 'nhl', status: 'live', statusDetail: '2nd Period - 8:45',
    startTime: todayAt(19, 0), homeTeam: wsh, awayTeam: car,
    score: { home: 2, away: 1 }, period: 2, periodLabel: '2nd', clock: '8:45',
    venue: 'Capital One Arena', broadcast: 'ESPN+',
  },
  {
    id: 'nhl-2', sport: 'nhl', status: 'live', statusDetail: '1st Period - 12:30',
    startTime: todayAt(19, 30), homeTeam: tor, awayTeam: fla,
    score: { home: 0, away: 1 }, period: 1, periodLabel: '1st', clock: '12:30',
    venue: 'Scotiabank Arena', broadcast: 'Sportsnet',
  },
  {
    id: 'nhl-3', sport: 'nhl', status: 'final', statusDetail: 'Final',
    startTime: todayAt(17, 0), homeTeam: wpg, awayTeam: col,
    score: { home: 4, away: 3 }, period: 3, periodLabel: 'Final', clock: '0:00',
    venue: 'Canada Life Centre', broadcast: 'NHL Network',
  },
  {
    id: 'nhl-4', sport: 'nhl', status: 'scheduled', statusDetail: '9:30 PM ET',
    startTime: todayAt(21, 30), homeTeam: vgk, awayTeam: edm,
    score: { home: 0, away: 0 }, period: 0, periodLabel: '', clock: '',
    venue: 'T-Mobile Arena', broadcast: 'ESPN',
  },
  {
    id: 'nhl-5', sport: 'nhl', status: 'final', statusDetail: 'Final (OT)',
    startTime: todayAt(14, 0), homeTeam: dal, awayTeam: minNHL,
    score: { home: 3, away: 2 }, period: 4, periodLabel: 'Final/OT', clock: '0:00',
    venue: 'American Airlines Center', broadcast: 'ESPN+',
  },
];

// ============================================================
// NBA BOX SCORE DATA
// ============================================================

function makeNBAPlayerStats(name: string, pos: string, overrides: Partial<NBAPlayerGameStats> = {}): NBAPlayerGameStats {
  const base: NBAPlayerGameStats = {
    playerId: name.toLowerCase().replace(/\s/g, '-'),
    playerName: name,
    position: pos,
    minutes: '32:00',
    points: 18,
    rebounds: 5,
    assists: 4,
    steals: 1,
    blocks: 0,
    turnovers: 2,
    personalFouls: 2,
    fieldGoalsMade: 7,
    fieldGoalsAttempted: 15,
    fieldGoalPct: 46.7,
    threePointersMade: 2,
    threePointersAttempted: 6,
    threePointPct: 33.3,
    freeThrowsMade: 2,
    freeThrowsAttempted: 3,
    freeThrowPct: 66.7,
    offensiveRebounds: 1,
    defensiveRebounds: 4,
    plusMinus: 5,
  };
  return { ...base, ...overrides };
}

function makeNBATeamStats(overrides: Partial<NBATeamGameStats> = {}): NBATeamGameStats {
  const base: NBATeamGameStats = {
    fieldGoalsMade: 40,
    fieldGoalsAttempted: 88,
    fieldGoalPct: 45.5,
    threePointersMade: 12,
    threePointersAttempted: 34,
    threePointPct: 35.3,
    freeThrowsMade: 18,
    freeThrowsAttempted: 22,
    freeThrowPct: 81.8,
    rebounds: 44,
    offensiveRebounds: 10,
    defensiveRebounds: 34,
    assists: 24,
    steals: 7,
    blocks: 4,
    turnovers: 13,
    personalFouls: 18,
    pointsInPaint: 48,
    fastBreakPoints: 14,
    secondChancePoints: 12,
    benchPoints: 36,
    largestLead: 15,
  };
  return { ...base, ...overrides };
}

export const nbaBoxScores: Record<string, NBABoxScore> = {
  'nba-1': {
    game: nbaGames[0],
    homeScoreByPeriod: [28, 24, 26, 0],
    awayScoreByPeriod: [22, 28, 22, 0],
    homePlayerStats: [
      makeNBAPlayerStats('Donovan Mitchell', 'SG', { points: 28, rebounds: 4, assists: 6, fieldGoalsMade: 10, fieldGoalsAttempted: 18, fieldGoalPct: 55.6, threePointersMade: 4, threePointersAttempted: 8, threePointPct: 50.0, minutes: '28:00', plusMinus: 8 }),
      makeNBAPlayerStats('Darius Garland', 'PG', { points: 22, rebounds: 3, assists: 8, fieldGoalsMade: 8, fieldGoalsAttempted: 16, fieldGoalPct: 50.0, threePointersMade: 3, threePointersAttempted: 7, threePointPct: 42.9, minutes: '26:00', plusMinus: 6 }),
      makeNBAPlayerStats('Evan Mobley', 'PF', { points: 16, rebounds: 9, assists: 3, blocks: 3, fieldGoalsMade: 7, fieldGoalsAttempted: 12, fieldGoalPct: 58.3, minutes: '28:00', plusMinus: 10 }),
      makeNBAPlayerStats('Jarrett Allen', 'C', { points: 12, rebounds: 11, assists: 2, blocks: 2, fieldGoalsMade: 6, fieldGoalsAttempted: 9, fieldGoalPct: 66.7, minutes: '24:00', plusMinus: 4 }),
      makeNBAPlayerStats('Max Strus', 'SF', { points: 8, rebounds: 3, assists: 1, threePointersMade: 2, threePointersAttempted: 5, threePointPct: 40.0, minutes: '22:00', plusMinus: 2 }),
    ],
    awayPlayerStats: [
      makeNBAPlayerStats('Jayson Tatum', 'SF', { points: 26, rebounds: 7, assists: 5, fieldGoalsMade: 10, fieldGoalsAttempted: 20, fieldGoalPct: 50.0, threePointersMade: 3, threePointersAttempted: 9, threePointPct: 33.3, minutes: '30:00', plusMinus: -4 }),
      makeNBAPlayerStats('Jaylen Brown', 'SG', { points: 20, rebounds: 5, assists: 3, steals: 2, fieldGoalsMade: 8, fieldGoalsAttempted: 17, fieldGoalPct: 47.1, minutes: '28:00', plusMinus: -6 }),
      makeNBAPlayerStats('Derrick White', 'PG', { points: 14, rebounds: 3, assists: 4, blocks: 2, fieldGoalsMade: 5, fieldGoalsAttempted: 11, fieldGoalPct: 45.5, minutes: '26:00', plusMinus: -2 }),
      makeNBAPlayerStats('Kristaps Porzingis', 'C', { points: 8, rebounds: 6, assists: 1, blocks: 1, fieldGoalsMade: 3, fieldGoalsAttempted: 8, fieldGoalPct: 37.5, minutes: '20:00', plusMinus: -8 }),
      makeNBAPlayerStats('Al Horford', 'PF', { points: 4, rebounds: 5, assists: 2, fieldGoalsMade: 2, fieldGoalsAttempted: 5, fieldGoalPct: 40.0, minutes: '18:00', plusMinus: -4 }),
    ],
    homeTeamStats: makeNBATeamStats({ fieldGoalPct: 52.3, threePointPct: 42.1, rebounds: 46, assists: 22 }),
    awayTeamStats: makeNBATeamStats({ fieldGoalPct: 44.8, threePointPct: 31.2, rebounds: 40, assists: 18 }),
  },
  'nba-3': {
    game: nbaGames[2],
    homeScoreByPeriod: [30, 26, 28, 28],
    awayScoreByPeriod: [28, 30, 24, 23],
    homePlayerStats: [
      makeNBAPlayerStats('Jalen Brunson', 'PG', { points: 34, rebounds: 4, assists: 9, fieldGoalsMade: 13, fieldGoalsAttempted: 24, fieldGoalPct: 54.2, threePointersMade: 4, threePointersAttempted: 8, threePointPct: 50.0, freeThrowsMade: 4, freeThrowsAttempted: 4, freeThrowPct: 100, minutes: '38:00', plusMinus: 12 }),
      makeNBAPlayerStats('Karl-Anthony Towns', 'C', { points: 24, rebounds: 13, assists: 3, blocks: 2, fieldGoalsMade: 10, fieldGoalsAttempted: 18, fieldGoalPct: 55.6, minutes: '36:00', plusMinus: 8 }),
      makeNBAPlayerStats('Mikal Bridges', 'SF', { points: 18, rebounds: 5, assists: 4, steals: 2, fieldGoalsMade: 7, fieldGoalsAttempted: 14, fieldGoalPct: 50.0, minutes: '34:00', plusMinus: 6 }),
      makeNBAPlayerStats('OG Anunoby', 'PF', { points: 16, rebounds: 6, assists: 2, steals: 3, blocks: 1, fieldGoalsMade: 6, fieldGoalsAttempted: 12, fieldGoalPct: 50.0, minutes: '32:00', plusMinus: 10 }),
      makeNBAPlayerStats('Josh Hart', 'SG', { points: 12, rebounds: 10, assists: 5, steals: 1, fieldGoalsMade: 5, fieldGoalsAttempted: 9, fieldGoalPct: 55.6, minutes: '30:00', plusMinus: 4 }),
    ],
    awayPlayerStats: [
      makeNBAPlayerStats('Giannis Antetokounmpo', 'PF', { points: 38, rebounds: 12, assists: 6, blocks: 2, fieldGoalsMade: 15, fieldGoalsAttempted: 26, fieldGoalPct: 57.7, freeThrowsMade: 8, freeThrowsAttempted: 14, freeThrowPct: 57.1, minutes: '38:00', plusMinus: -4 }),
      makeNBAPlayerStats('Damian Lillard', 'PG', { points: 28, rebounds: 4, assists: 8, fieldGoalsMade: 10, fieldGoalsAttempted: 22, fieldGoalPct: 45.5, threePointersMade: 5, threePointersAttempted: 12, threePointPct: 41.7, minutes: '36:00', plusMinus: -6 }),
      makeNBAPlayerStats('Khris Middleton', 'SF', { points: 16, rebounds: 5, assists: 4, fieldGoalsMade: 6, fieldGoalsAttempted: 14, fieldGoalPct: 42.9, minutes: '32:00', plusMinus: -8 }),
      makeNBAPlayerStats('Brook Lopez', 'C', { points: 12, rebounds: 6, assists: 1, blocks: 4, fieldGoalsMade: 5, fieldGoalsAttempted: 10, fieldGoalPct: 50.0, minutes: '28:00', plusMinus: -2 }),
      makeNBAPlayerStats('Bobby Portis', 'PF', { points: 11, rebounds: 8, assists: 2, fieldGoalsMade: 4, fieldGoalsAttempted: 10, fieldGoalPct: 40.0, minutes: '24:00', plusMinus: -10 }),
    ],
    homeTeamStats: makeNBATeamStats({ fieldGoalPct: 48.9, threePointPct: 38.5, assists: 28, steals: 9, pointsInPaint: 52 }),
    awayTeamStats: makeNBATeamStats({ fieldGoalPct: 45.2, threePointPct: 33.8, assists: 22, turnovers: 16, pointsInPaint: 56 }),
  },
};

// ============================================================
// NHL BOX SCORE DATA
// ============================================================

function makeNHLSkaterStats(name: string, pos: string, overrides: Partial<NHLSkaterGameStats> = {}): NHLSkaterGameStats {
  const base: NHLSkaterGameStats = {
    playerId: name.toLowerCase().replace(/\s/g, '-'),
    playerName: name,
    position: pos,
    timeOnIce: '16:30',
    goals: 0,
    assists: 0,
    points: 0,
    plusMinus: 0,
    penaltyMinutes: 0,
    shots: 2,
    hits: 2,
    blockedShots: 1,
    giveaways: 0,
    takeaways: 0,
    faceoffWins: 0,
    faceoffLosses: 0,
    faceoffPct: 0,
    powerPlayGoals: 0,
    powerPlayAssists: 0,
    shortHandedGoals: 0,
    shortHandedAssists: 0,
    shifts: 22,
  };
  return { ...base, ...overrides };
}

function makeNHLGoalieStats(name: string, overrides: Partial<NHLGoalieGameStats> = {}): NHLGoalieGameStats {
  const base: NHLGoalieGameStats = {
    playerId: name.toLowerCase().replace(/\s/g, '-'),
    playerName: name,
    timeOnIce: '40:00',
    saves: 18,
    shotsAgainst: 20,
    savePct: 0.900,
    goalsAgainst: 2,
    powerPlaySavePct: 1.000,
    shortHandedSavePct: 0,
    evenStrengthSavePct: 0.889,
  };
  return { ...base, ...overrides };
}

function makeNHLTeamStats(overrides: Partial<NHLTeamGameStats> = {}): NHLTeamGameStats {
  const base: NHLTeamGameStats = {
    goals: 2,
    shots: 28,
    powerPlayGoals: 1,
    powerPlayOpportunities: 3,
    powerPlayPct: 33.3,
    penaltyMinutes: 6,
    hits: 24,
    blockedShots: 14,
    giveaways: 8,
    takeaways: 6,
    faceoffWins: 28,
    faceoffLosses: 26,
    faceoffPct: 51.9,
  };
  return { ...base, ...overrides };
}

export const nhlBoxScores: Record<string, NHLBoxScore> = {
  'nhl-1': {
    game: nhlGames[0],
    homeScoreByPeriod: [1, 1, 0],
    awayScoreByPeriod: [0, 1, 0],
    homeSkaterStats: [
      makeNHLSkaterStats('Alex Ovechkin', 'LW', { goals: 1, assists: 1, points: 2, shots: 5, plusMinus: 2, timeOnIce: '18:45', hits: 3 }),
      makeNHLSkaterStats('Dylan Strome', 'C', { goals: 1, assists: 0, points: 1, shots: 3, plusMinus: 1, timeOnIce: '17:30', faceoffWins: 12, faceoffLosses: 8, faceoffPct: 60 }),
      makeNHLSkaterStats('Tom Wilson', 'RW', { goals: 0, assists: 1, points: 1, shots: 2, hits: 5, plusMinus: 1, timeOnIce: '16:00' }),
      makeNHLSkaterStats('John Carlson', 'D', { goals: 0, assists: 1, points: 1, shots: 3, blockedShots: 3, plusMinus: 1, timeOnIce: '22:30' }),
      makeNHLSkaterStats('Jakob Chychrun', 'D', { goals: 0, assists: 0, points: 0, shots: 2, blockedShots: 4, hits: 3, plusMinus: 0, timeOnIce: '21:00' }),
    ],
    awaySkaterStats: [
      makeNHLSkaterStats('Sebastian Aho', 'C', { goals: 1, assists: 0, points: 1, shots: 4, plusMinus: -1, timeOnIce: '19:00', faceoffWins: 10, faceoffLosses: 12, faceoffPct: 45.5 }),
      makeNHLSkaterStats('Andrei Svechnikov', 'RW', { goals: 0, assists: 1, points: 1, shots: 3, hits: 4, plusMinus: 0, timeOnIce: '17:15' }),
      makeNHLSkaterStats('Seth Jarvis', 'RW', { goals: 0, assists: 0, points: 0, shots: 2, plusMinus: -1, timeOnIce: '15:30' }),
      makeNHLSkaterStats('Jaccob Slavin', 'D', { goals: 0, assists: 0, points: 0, shots: 1, blockedShots: 5, plusMinus: 0, timeOnIce: '23:00' }),
      makeNHLSkaterStats('Brent Burns', 'D', { goals: 0, assists: 0, points: 0, shots: 3, blockedShots: 2, hits: 2, plusMinus: -1, timeOnIce: '22:00' }),
    ],
    homeGoalieStats: [makeNHLGoalieStats('Charlie Lindgren', { saves: 14, shotsAgainst: 15, savePct: 0.933, goalsAgainst: 1 })],
    awayGoalieStats: [makeNHLGoalieStats('Frederik Andersen', { saves: 16, shotsAgainst: 18, savePct: 0.889, goalsAgainst: 2 })],
    homeTeamStats: makeNHLTeamStats({ goals: 2, shots: 18, hits: 28, powerPlayGoals: 1, powerPlayOpportunities: 2, powerPlayPct: 50 }),
    awayTeamStats: makeNHLTeamStats({ goals: 1, shots: 15, hits: 22, powerPlayGoals: 0, powerPlayOpportunities: 2, powerPlayPct: 0 }),
  },
  'nhl-3': {
    game: nhlGames[2],
    homeScoreByPeriod: [1, 2, 1],
    awayScoreByPeriod: [2, 0, 1],
    homeSkaterStats: [
      makeNHLSkaterStats('Kyle Connor', 'LW', { goals: 2, assists: 1, points: 3, shots: 6, plusMinus: 2, timeOnIce: '20:15' }),
      makeNHLSkaterStats('Mark Scheifele', 'C', { goals: 1, assists: 1, points: 2, shots: 4, plusMinus: 1, timeOnIce: '19:30', faceoffWins: 14, faceoffLosses: 10, faceoffPct: 58.3 }),
      makeNHLSkaterStats('Nikolaj Ehlers', 'RW', { goals: 1, assists: 1, points: 2, shots: 3, plusMinus: 1, timeOnIce: '18:00' }),
      makeNHLSkaterStats('Josh Morrissey', 'D', { goals: 0, assists: 2, points: 2, shots: 3, blockedShots: 4, plusMinus: 2, timeOnIce: '24:30' }),
      makeNHLSkaterStats('Neal Pionk', 'D', { goals: 0, assists: 0, points: 0, shots: 1, blockedShots: 3, hits: 4, plusMinus: 0, timeOnIce: '20:00' }),
    ],
    awaySkaterStats: [
      makeNHLSkaterStats('Nathan MacKinnon', 'C', { goals: 1, assists: 2, points: 3, shots: 5, plusMinus: 0, timeOnIce: '22:00', faceoffWins: 12, faceoffLosses: 14, faceoffPct: 46.2 }),
      makeNHLSkaterStats('Mikko Rantanen', 'RW', { goals: 1, assists: 1, points: 2, shots: 4, plusMinus: -1, timeOnIce: '20:30' }),
      makeNHLSkaterStats('Cale Makar', 'D', { goals: 1, assists: 0, points: 1, shots: 6, blockedShots: 2, plusMinus: 0, timeOnIce: '26:00' }),
      makeNHLSkaterStats('Artturi Lehkonen', 'LW', { goals: 0, assists: 0, points: 0, shots: 2, plusMinus: -2, timeOnIce: '16:00' }),
      makeNHLSkaterStats('Devon Toews', 'D', { goals: 0, assists: 0, points: 0, shots: 1, blockedShots: 3, plusMinus: -1, timeOnIce: '23:00' }),
    ],
    homeGoalieStats: [makeNHLGoalieStats('Connor Hellebuyck', { saves: 30, shotsAgainst: 33, savePct: 0.909, goalsAgainst: 3 })],
    awayGoalieStats: [makeNHLGoalieStats('Alexandar Georgiev', { saves: 26, shotsAgainst: 30, savePct: 0.867, goalsAgainst: 4 })],
    homeTeamStats: makeNHLTeamStats({ goals: 4, shots: 30, hits: 26, faceoffPct: 54.2 }),
    awayTeamStats: makeNHLTeamStats({ goals: 3, shots: 33, hits: 20, faceoffPct: 45.8 }),
  },
};

// ============================================================
// PLAY-BY-PLAY DATA
// ============================================================

export const nbaPlayByPlay: Record<string, PlayByPlayEvent[]> = {
  'nba-1': [
    { id: 'p1', period: 3, time: '5:00', type: 'three_pointer', description: 'Donovan Mitchell makes 26-foot three pointer (Garland assist)', team: 'Cleveland Cavaliers', teamAbbr: 'CLE', scoreHome: 76, scoreAway: 72, isScoring: true, players: ['Donovan Mitchell', 'Darius Garland'] },
    { id: 'p2', period: 3, time: '4:45', type: 'miss', description: 'Jayson Tatum misses 18-foot pullup jumper', team: 'Boston Celtics', teamAbbr: 'BOS', isScoring: false, players: ['Jayson Tatum'] },
    { id: 'p3', period: 3, time: '4:38', type: 'rebound', description: 'Evan Mobley defensive rebound', team: 'Cleveland Cavaliers', teamAbbr: 'CLE', isScoring: false, players: ['Evan Mobley'] },
    { id: 'p4', period: 3, time: '4:32', type: 'layup', description: 'Evan Mobley makes driving layup (Mitchell assist)', team: 'Cleveland Cavaliers', teamAbbr: 'CLE', scoreHome: 78, scoreAway: 72, isScoring: true, players: ['Evan Mobley', 'Donovan Mitchell'] },
    { id: 'p5', period: 3, time: '4:20', type: 'timeout', description: 'Boston Celtics timeout', team: 'Boston Celtics', teamAbbr: 'BOS', isScoring: false },
    { id: 'p6', period: 2, time: '0:30', type: 'dunk', description: 'Jaylen Brown makes alley-oop dunk (White assist)', team: 'Boston Celtics', teamAbbr: 'BOS', scoreHome: 52, scoreAway: 50, isScoring: true, players: ['Jaylen Brown', 'Derrick White'] },
    { id: 'p7', period: 2, time: '0:05', type: 'three_pointer', description: 'Darius Garland makes 28-foot three pointer at buzzer', team: 'Cleveland Cavaliers', teamAbbr: 'CLE', scoreHome: 52, scoreAway: 50, isScoring: true, players: ['Darius Garland'] },
  ],
  'nba-3': [
    { id: 'f1', period: 4, time: '0:45', type: 'three_pointer', description: 'Jalen Brunson makes step-back three pointer', team: 'New York Knicks', teamAbbr: 'NYK', scoreHome: 110, scoreAway: 105, isScoring: true, players: ['Jalen Brunson'] },
    { id: 'f2', period: 4, time: '0:30', type: 'turnover', description: 'Damian Lillard bad pass turnover (Anunoby steal)', team: 'Milwaukee Bucks', teamAbbr: 'MIL', isScoring: false, players: ['Damian Lillard', 'OG Anunoby'] },
    { id: 'f3', period: 4, time: '0:12', type: 'free_throw', description: 'Jalen Brunson makes free throw 1 of 2', team: 'New York Knicks', teamAbbr: 'NYK', scoreHome: 111, scoreAway: 105, isScoring: true, players: ['Jalen Brunson'] },
    { id: 'f4', period: 4, time: '0:12', type: 'free_throw', description: 'Jalen Brunson makes free throw 2 of 2', team: 'New York Knicks', teamAbbr: 'NYK', scoreHome: 112, scoreAway: 105, isScoring: true, players: ['Jalen Brunson'] },
  ],
};

export const nhlPlayByPlay: Record<string, PlayByPlayEvent[]> = {
  'nhl-1': [
    { id: 'h1', period: 1, time: '6:32', type: 'goal', description: 'Alex Ovechkin (32) Wrist Shot, assists: Dylan Strome (28), John Carlson (22)', team: 'Washington Capitals', teamAbbr: 'WSH', scoreHome: 1, scoreAway: 0, isScoring: true, players: ['Alex Ovechkin', 'Dylan Strome', 'John Carlson'] },
    { id: 'h2', period: 2, time: '3:15', type: 'penalty', description: 'Tom Wilson Roughing against Sebastian Aho (2 min)', team: 'Washington Capitals', teamAbbr: 'WSH', isScoring: false, isPenalty: true, players: ['Tom Wilson'] },
    { id: 'h3', period: 2, time: '8:45', type: 'goal', description: 'Dylan Strome (18) Snap Shot, assists: Tom Wilson (14), Alex Ovechkin (20) - Power Play', team: 'Washington Capitals', teamAbbr: 'WSH', scoreHome: 2, scoreAway: 0, isScoring: true, players: ['Dylan Strome', 'Tom Wilson', 'Alex Ovechkin'] },
    { id: 'h4', period: 2, time: '12:10', type: 'goal', description: 'Sebastian Aho (22) Wrist Shot, assists: Andrei Svechnikov (30)', team: 'Carolina Hurricanes', teamAbbr: 'CAR', scoreHome: 2, scoreAway: 1, isScoring: true, players: ['Sebastian Aho', 'Andrei Svechnikov'] },
  ],
  'nhl-3': [
    { id: 'g1', period: 1, time: '4:20', type: 'goal', description: 'Nathan MacKinnon (28) Slap Shot, assists: Mikko Rantanen (42)', team: 'Colorado Avalanche', teamAbbr: 'COL', scoreHome: 0, scoreAway: 1, isScoring: true, players: ['Nathan MacKinnon', 'Mikko Rantanen'] },
    { id: 'g2', period: 1, time: '12:55', type: 'goal', description: 'Cale Makar (14) Wrist Shot, assists: Nathan MacKinnon (48)', team: 'Colorado Avalanche', teamAbbr: 'COL', scoreHome: 0, scoreAway: 2, isScoring: true, players: ['Cale Makar', 'Nathan MacKinnon'] },
    { id: 'g3', period: 1, time: '16:30', type: 'goal', description: 'Kyle Connor (30) Snap Shot, assists: Mark Scheifele (24), Josh Morrissey (38)', team: 'Winnipeg Jets', teamAbbr: 'WPG', scoreHome: 1, scoreAway: 2, isScoring: true, players: ['Kyle Connor', 'Mark Scheifele', 'Josh Morrissey'] },
    { id: 'g4', period: 2, time: '5:00', type: 'goal', description: 'Mark Scheifele (22) Tip-In, assists: Nikolaj Ehlers (20), Josh Morrissey (39)', team: 'Winnipeg Jets', teamAbbr: 'WPG', scoreHome: 2, scoreAway: 2, isScoring: true, players: ['Mark Scheifele', 'Nikolaj Ehlers', 'Josh Morrissey'] },
    { id: 'g5', period: 2, time: '14:22', type: 'goal', description: 'Kyle Connor (31) Power Play, assists: Mark Scheifele (25)', team: 'Winnipeg Jets', teamAbbr: 'WPG', scoreHome: 3, scoreAway: 2, isScoring: true, players: ['Kyle Connor', 'Mark Scheifele'] },
    { id: 'g6', period: 3, time: '8:45', type: 'goal', description: 'Mikko Rantanen (28) Wrist Shot, assists: Nathan MacKinnon (49)', team: 'Colorado Avalanche', teamAbbr: 'COL', scoreHome: 3, scoreAway: 3, isScoring: true, players: ['Mikko Rantanen', 'Nathan MacKinnon'] },
    { id: 'g7', period: 3, time: '17:55', type: 'goal', description: 'Nikolaj Ehlers (18) Snap Shot, assists: Kyle Connor (22)', team: 'Winnipeg Jets', teamAbbr: 'WPG', scoreHome: 4, scoreAway: 3, isScoring: true, players: ['Nikolaj Ehlers', 'Kyle Connor'] },
  ],
};
