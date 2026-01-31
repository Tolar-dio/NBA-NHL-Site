// ============================================================
// SHARED TYPES
// ============================================================

export type Sport = 'nba' | 'nhl';

export type GameStatus = 'scheduled' | 'live' | 'final' | 'postponed' | 'delayed';

export interface Team {
  id: string;
  name: string;
  abbreviation: string;
  city: string;
  fullName: string;
  conference: string;
  division: string;
  logo: string;
  primaryColor: string;
  secondaryColor: string;
  wins: number;
  losses: number;
  otLosses?: number; // NHL only
  winPct?: number; // NBA
  points?: number; // NHL standings points
  streak?: string;
  lastTen?: string;
}

export interface Player {
  id: string;
  firstName: string;
  lastName: string;
  fullName: string;
  number: string;
  position: string;
  height: string;
  weight: string;
  age: number;
  birthDate: string;
  birthPlace: string;
  team: Team;
  headshot: string;
  experience: string;
  college?: string;
  draftInfo?: string;
  sport: Sport;
}

export interface GameScore {
  home: number;
  away: number;
}

export interface Game {
  id: string;
  sport: Sport;
  status: GameStatus;
  statusDetail: string;
  startTime: string;
  homeTeam: Team;
  awayTeam: Team;
  score: GameScore;
  period: number;
  periodLabel: string;
  clock: string;
  venue: string;
  broadcast: string;
  seriesInfo?: string;
}

// ============================================================
// NBA TYPES
// ============================================================

export interface NBAPlayerGameStats {
  playerId: string;
  playerName: string;
  position: string;
  minutes: string;
  points: number;
  rebounds: number;
  assists: number;
  steals: number;
  blocks: number;
  turnovers: number;
  personalFouls: number;
  fieldGoalsMade: number;
  fieldGoalsAttempted: number;
  fieldGoalPct: number;
  threePointersMade: number;
  threePointersAttempted: number;
  threePointPct: number;
  freeThrowsMade: number;
  freeThrowsAttempted: number;
  freeThrowPct: number;
  offensiveRebounds: number;
  defensiveRebounds: number;
  plusMinus: number;
}

export interface NBATeamGameStats {
  fieldGoalsMade: number;
  fieldGoalsAttempted: number;
  fieldGoalPct: number;
  threePointersMade: number;
  threePointersAttempted: number;
  threePointPct: number;
  freeThrowsMade: number;
  freeThrowsAttempted: number;
  freeThrowPct: number;
  rebounds: number;
  offensiveRebounds: number;
  defensiveRebounds: number;
  assists: number;
  steals: number;
  blocks: number;
  turnovers: number;
  personalFouls: number;
  pointsInPaint: number;
  fastBreakPoints: number;
  secondChancePoints: number;
  benchPoints: number;
  largestLead: number;
  timeOfPossession?: string;
}

export interface NBAPlayerSeasonStats {
  gamesPlayed: number;
  gamesStarted: number;
  minutesPerGame: number;
  pointsPerGame: number;
  reboundsPerGame: number;
  assistsPerGame: number;
  stealsPerGame: number;
  blocksPerGame: number;
  turnoversPerGame: number;
  fieldGoalPct: number;
  threePointPct: number;
  freeThrowPct: number;
  playerEfficiencyRating?: number;
  trueShootingPct?: number;
  usageRate?: number;
  offensiveRating?: number;
  defensiveRating?: number;
  winShares?: number;
  boxPlusMinus?: number;
}

// ============================================================
// NHL TYPES
// ============================================================

export interface NHLSkaterGameStats {
  playerId: string;
  playerName: string;
  position: string;
  timeOnIce: string;
  goals: number;
  assists: number;
  points: number;
  plusMinus: number;
  penaltyMinutes: number;
  shots: number;
  hits: number;
  blockedShots: number;
  giveaways: number;
  takeaways: number;
  faceoffWins: number;
  faceoffLosses: number;
  faceoffPct: number;
  powerPlayGoals: number;
  powerPlayAssists: number;
  shortHandedGoals: number;
  shortHandedAssists: number;
  shifts: number;
}

export interface NHLGoalieGameStats {
  playerId: string;
  playerName: string;
  timeOnIce: string;
  saves: number;
  shotsAgainst: number;
  savePct: number;
  goalsAgainst: number;
  powerPlaySavePct: number;
  shortHandedSavePct: number;
  evenStrengthSavePct: number;
}

export interface NHLTeamGameStats {
  goals: number;
  shots: number;
  powerPlayGoals: number;
  powerPlayOpportunities: number;
  powerPlayPct: number;
  penaltyMinutes: number;
  hits: number;
  blockedShots: number;
  giveaways: number;
  takeaways: number;
  faceoffWins: number;
  faceoffLosses: number;
  faceoffPct: number;
}

export interface NHLSkaterSeasonStats {
  gamesPlayed: number;
  goals: number;
  assists: number;
  points: number;
  plusMinus: number;
  penaltyMinutes: number;
  shots: number;
  shootingPct: number;
  timeOnIcePerGame: string;
  powerPlayGoals: number;
  powerPlayPoints: number;
  shortHandedGoals: number;
  shortHandedPoints: number;
  gameWinningGoals: number;
  overtimeGoals: number;
  hits: number;
  blockedShots: number;
  faceoffPct: number;
}

export interface NHLGoalieSeasonStats {
  gamesPlayed: number;
  gamesStarted: number;
  wins: number;
  losses: number;
  otLosses: number;
  savePct: number;
  goalsAgainstAvg: number;
  shutouts: number;
  saves: number;
  shotsAgainst: number;
  qualityStarts: number;
  qualityStartsPct: number;
}

// ============================================================
// PLAY-BY-PLAY
// ============================================================

export interface PlayByPlayEvent {
  id: string;
  period: number;
  time: string;
  type: string;
  description: string;
  team?: string;
  teamAbbr?: string;
  scoreHome?: number;
  scoreAway?: number;
  isScoring: boolean;
  isPenalty?: boolean;
  players?: string[];
}

// ============================================================
// BOX SCORE
// ============================================================

export interface NBABoxScore {
  game: Game;
  homePlayerStats: NBAPlayerGameStats[];
  awayPlayerStats: NBAPlayerGameStats[];
  homeTeamStats: NBATeamGameStats;
  awayTeamStats: NBATeamGameStats;
  homeScoreByPeriod: number[];
  awayScoreByPeriod: number[];
}

export interface NHLBoxScore {
  game: Game;
  homeSkaterStats: NHLSkaterGameStats[];
  awaySkaterStats: NHLSkaterGameStats[];
  homeGoalieStats: NHLGoalieGameStats[];
  awayGoalieStats: NHLGoalieGameStats[];
  homeTeamStats: NHLTeamGameStats;
  awayTeamStats: NHLTeamGameStats;
  homeScoreByPeriod: number[];
  awayScoreByPeriod: number[];
}

// ============================================================
// STAT INSIGHTS
// ============================================================

export type InsightType = 'historic' | 'above_average' | 'below_average' | 'milestone' | 'streak' | 'record' | 'unusual';
export type InsightSeverity = 'notable' | 'significant' | 'extraordinary';

export interface StatInsight {
  id: string;
  type: InsightType;
  severity: InsightSeverity;
  stat: string;
  value: number | string;
  context: string;
  comparison: string;
  writeup: string;
  playerName?: string;
  teamName?: string;
  sport: Sport;
}

// ============================================================
// STANDINGS
// ============================================================

export interface StandingsEntry {
  team: Team;
  gamesPlayed: number;
  wins: number;
  losses: number;
  otLosses?: number;
  points?: number;
  winPct?: number;
  homeRecord: string;
  awayRecord: string;
  last10: string;
  streak: string;
  divisionRank: number;
  conferenceRank: number;
  pointsFor?: number;
  pointsAgainst?: number;
  differential?: number;
}
