import { StatInsight, NBAPlayerGameStats, NHLSkaterGameStats, NBABoxScore, NHLBoxScore, Sport } from '@/types';

// ============================================================
// NBA LEAGUE AVERAGES (per game)
// ============================================================
const NBA_AVG = {
  points: 15.2,
  rebounds: 5.8,
  assists: 3.8,
  steals: 0.9,
  blocks: 0.5,
  turnovers: 1.6,
  fieldGoalPct: 47.2,
  threePointPct: 36.8,
  freeThrowPct: 78.5,
  threePointersMade: 1.8,
  plusMinus: 0,
  minutes: 28,
  // Team averages
  teamPoints: 112.5,
  teamRebounds: 43.8,
  teamAssists: 25.2,
  teamSteals: 7.6,
  teamBlocks: 4.8,
  teamTurnovers: 14.2,
  teamFieldGoalPct: 47.2,
  teamThreePointPct: 36.8,
  teamPointsInPaint: 48.0,
  teamFastBreakPoints: 13.0,
};

// ============================================================
// NHL LEAGUE AVERAGES (per game)
// ============================================================
const NHL_AVG = {
  goals: 0.34,
  assists: 0.56,
  points: 0.90,
  shots: 2.1,
  hits: 1.8,
  blockedShots: 1.2,
  plusMinus: 0,
  timeOnIce: 16.5, // minutes
  faceoffPct: 50.0,
  // Team averages
  teamGoals: 3.1,
  teamShots: 29.5,
  teamHits: 22.0,
  teamBlockedShots: 14.0,
  teamPowerPlayPct: 22.0,
  teamFaceoffPct: 50.0,
  teamPenaltyMinutes: 8.0,
  // Goalie averages
  savePct: 0.907,
  goalsAgainstAvg: 2.85,
};

// ============================================================
// HISTORICAL THRESHOLDS
// ============================================================
const NBA_HISTORIC = {
  tripleDouble: { points: 10, rebounds: 10, assists: 10 },
  doubleDouble: { categories: 2, threshold: 10 },
  thirtyPointGame: 30,
  fortyPointGame: 40,
  fiftyPointGame: 50,
  twentyReboundGame: 20,
  fifteenAssistGame: 15,
  fiveBlockGame: 5,
  fiveStealGame: 5,
  perfectShooting: { attempts: 5 },
  highThreePointers: 7,
};

const NHL_HISTORIC = {
  hatTrick: 3,
  fourGoalGame: 4,
  fivePointGame: 5,
  highShotGame: 10,
  shutoutThreshold: 0,
};

function generateId(): string {
  return Math.random().toString(36).substring(2, 9);
}

// ============================================================
// NBA INSIGHT GENERATION
// ============================================================

export function generateNBAPlayerInsights(stats: NBAPlayerGameStats): StatInsight[] {
  const insights: StatInsight[] = [];

  // Check for extraordinary scoring
  if (stats.points >= 50) {
    insights.push({
      id: generateId(), type: 'historic', severity: 'extraordinary', stat: 'points', value: stats.points, sport: 'nba',
      playerName: stats.playerName,
      context: '50+ point games are among the rarest achievements in the NBA.',
      comparison: `League average is ${NBA_AVG.points} PPG.`,
      writeup: `${stats.playerName} erupted for ${stats.points} points in a historic performance. 50-point games occur roughly once every 50 games across the entire league, making this a truly elite scoring output. This performance places ${stats.playerName} among the top single-game scorers this season.`,
    });
  } else if (stats.points >= 40) {
    insights.push({
      id: generateId(), type: 'above_average', severity: 'significant', stat: 'points', value: stats.points, sport: 'nba',
      playerName: stats.playerName,
      context: '40+ point games are elite performances.',
      comparison: `${((stats.points / NBA_AVG.points - 1) * 100).toFixed(0)}% above league average.`,
      writeup: `${stats.playerName} poured in ${stats.points} points, a dominant scoring display that is ${((stats.points / NBA_AVG.points - 1) * 100).toFixed(0)}% above the league average of ${NBA_AVG.points} PPG. Only a handful of players routinely reach this threshold.`,
    });
  } else if (stats.points >= 30) {
    insights.push({
      id: generateId(), type: 'above_average', severity: 'notable', stat: 'points', value: stats.points, sport: 'nba',
      playerName: stats.playerName,
      context: '30+ point games are strong performances.',
      comparison: `${((stats.points / NBA_AVG.points - 1) * 100).toFixed(0)}% above league average.`,
      writeup: `${stats.playerName} scored ${stats.points} points, well above the league average of ${NBA_AVG.points}. This type of scoring output typically comes from top-tier offensive players having an efficient night.`,
    });
  }

  // Triple-double check
  const ddCategories = [
    stats.points >= 10 ? 1 : 0,
    stats.rebounds >= 10 ? 1 : 0,
    stats.assists >= 10 ? 1 : 0,
    stats.steals >= 10 ? 1 : 0,
    stats.blocks >= 10 ? 1 : 0,
  ].reduce((a, b) => a + b, 0);

  if (ddCategories >= 3) {
    insights.push({
      id: generateId(), type: 'historic', severity: 'extraordinary', stat: 'triple-double', value: `${stats.points}/${stats.rebounds}/${stats.assists}`, sport: 'nba',
      playerName: stats.playerName,
      context: 'Triple-doubles are rare all-around performances.',
      comparison: 'Only ~2-3 triple-doubles occur per week across the entire NBA.',
      writeup: `${stats.playerName} recorded a triple-double with ${stats.points} points, ${stats.rebounds} rebounds, and ${stats.assists} assists. Triple-doubles demonstrate elite versatility and typically signal a player who dominated the game in multiple facets.`,
    });
  } else if (ddCategories >= 2) {
    insights.push({
      id: generateId(), type: 'above_average', severity: 'notable', stat: 'double-double', value: `${stats.points}/${stats.rebounds}/${stats.assists}`, sport: 'nba',
      playerName: stats.playerName,
      context: 'Double-doubles indicate strong two-way production.',
      comparison: 'Common among starters, but still noteworthy.',
      writeup: `${stats.playerName} posted a double-double, showing effective production across multiple statistical categories.`,
    });
  }

  // Shooting efficiency
  if (stats.fieldGoalPct >= 65 && stats.fieldGoalsAttempted >= 10) {
    insights.push({
      id: generateId(), type: 'above_average', severity: 'significant', stat: 'FG%', value: stats.fieldGoalPct, sport: 'nba',
      playerName: stats.playerName,
      context: `Shooting ${stats.fieldGoalPct.toFixed(1)}% on ${stats.fieldGoalsAttempted} attempts is exceptional efficiency.`,
      comparison: `League average FG% is ${NBA_AVG.fieldGoalPct}%.`,
      writeup: `${stats.playerName} shot an outstanding ${stats.fieldGoalPct.toFixed(1)}% from the field on ${stats.fieldGoalsAttempted} attempts, far exceeding the league average of ${NBA_AVG.fieldGoalPct}%. This level of efficiency on significant volume is rare and indicates ${stats.playerName} was finding quality looks all game.`,
    });
  }

  // High three-point volume
  if (stats.threePointersMade >= 7) {
    insights.push({
      id: generateId(), type: 'above_average', severity: 'significant', stat: '3PM', value: stats.threePointersMade, sport: 'nba',
      playerName: stats.playerName,
      context: '7+ three-pointers in a game is elite long-range shooting.',
      comparison: `League average is ${NBA_AVG.threePointersMade} 3PM per player per game.`,
      writeup: `${stats.playerName} drained ${stats.threePointersMade} three-pointers, a scorching performance from beyond the arc. For context, the league average is just ${NBA_AVG.threePointersMade} per game. This ranks among the top individual three-point shooting performances this season.`,
    });
  }

  // High rebounds
  if (stats.rebounds >= 15) {
    insights.push({
      id: generateId(), type: 'above_average', severity: 'notable', stat: 'rebounds', value: stats.rebounds, sport: 'nba',
      playerName: stats.playerName,
      context: '15+ rebounds is a dominant performance on the boards.',
      comparison: `League average is ${NBA_AVG.rebounds} RPG.`,
      writeup: `${stats.playerName} grabbed ${stats.rebounds} rebounds, ${((stats.rebounds / NBA_AVG.rebounds - 1) * 100).toFixed(0)}% above the league average of ${NBA_AVG.rebounds}. This kind of rebounding dominance often correlates with team success.`,
    });
  }

  // High assists
  if (stats.assists >= 12) {
    insights.push({
      id: generateId(), type: 'above_average', severity: 'notable', stat: 'assists', value: stats.assists, sport: 'nba',
      playerName: stats.playerName,
      context: '12+ assists indicates elite playmaking.',
      comparison: `League average is ${NBA_AVG.assists} APG.`,
      writeup: `${stats.playerName} dished out ${stats.assists} assists, more than three times the league average of ${NBA_AVG.assists}. This level of distribution typically reflects a player who controlled the offense and created easy opportunities for teammates.`,
    });
  }

  // High blocks
  if (stats.blocks >= 4) {
    insights.push({
      id: generateId(), type: 'above_average', severity: 'notable', stat: 'blocks', value: stats.blocks, sport: 'nba',
      playerName: stats.playerName,
      context: '4+ blocks is a dominant defensive performance.',
      comparison: `League average is ${NBA_AVG.blocks} BPG.`,
      writeup: `${stats.playerName} swatted ${stats.blocks} shots, an imposing defensive presence that is ${((stats.blocks / NBA_AVG.blocks - 1) * 100).toFixed(0)}% above the league average. This kind of rim protection can single-handedly alter an opponent's offensive approach.`,
    });
  }

  // High turnovers (negative)
  if (stats.turnovers >= 6) {
    insights.push({
      id: generateId(), type: 'below_average', severity: 'notable', stat: 'turnovers', value: stats.turnovers, sport: 'nba',
      playerName: stats.playerName,
      context: '6+ turnovers indicates ball security issues.',
      comparison: `League average is ${NBA_AVG.turnovers} TO per game.`,
      writeup: `${stats.playerName} committed ${stats.turnovers} turnovers, well above the league average of ${NBA_AVG.turnovers}. While high-usage players tend to have more turnovers, this many giveaways can negate offensive production by giving the opponent extra possessions.`,
    });
  }

  return insights;
}

// ============================================================
// NHL INSIGHT GENERATION
// ============================================================

export function generateNHLSkaterInsights(stats: NHLSkaterGameStats): StatInsight[] {
  const insights: StatInsight[] = [];

  // Hat trick
  if (stats.goals >= 3) {
    insights.push({
      id: generateId(), type: 'historic', severity: 'extraordinary', stat: 'goals', value: stats.goals, sport: 'nhl',
      playerName: stats.playerName,
      context: 'Hat tricks are among the most celebrated achievements in hockey.',
      comparison: `League average is ${NHL_AVG.goals} goals per player per game.`,
      writeup: `${stats.playerName} recorded a hat trick with ${stats.goals} goals! Hat tricks occur roughly once every 25-30 games across the entire NHL. This is a signature performance that will have fans throwing hats on the ice.`,
    });
  } else if (stats.goals >= 2) {
    insights.push({
      id: generateId(), type: 'above_average', severity: 'significant', stat: 'goals', value: stats.goals, sport: 'nhl',
      playerName: stats.playerName,
      context: 'Multi-goal games are strong offensive performances.',
      comparison: `League average is ${NHL_AVG.goals} goals per game per player.`,
      writeup: `${stats.playerName} scored ${stats.goals} goals, a multi-goal performance that is roughly ${(stats.goals / NHL_AVG.goals).toFixed(0)}x the league average per-game rate. Multi-goal games separate top scorers from the rest of the league.`,
    });
  }

  // High point game
  if (stats.points >= 4) {
    insights.push({
      id: generateId(), type: 'above_average', severity: 'significant', stat: 'points', value: stats.points, sport: 'nhl',
      playerName: stats.playerName,
      context: '4+ point games are elite offensive outputs.',
      comparison: `League average is ${NHL_AVG.points} points per player per game.`,
      writeup: `${stats.playerName} racked up ${stats.points} points (${stats.goals}G, ${stats.assists}A), a dominant offensive performance. Four-point games are the hallmark of top-tier NHL talent and typically only occur a handful of times per week league-wide.`,
    });
  } else if (stats.points >= 3) {
    insights.push({
      id: generateId(), type: 'above_average', severity: 'notable', stat: 'points', value: stats.points, sport: 'nhl',
      playerName: stats.playerName,
      context: '3-point games are strong offensive outings.',
      comparison: `League average is ${NHL_AVG.points} points per player per game.`,
      writeup: `${stats.playerName} contributed ${stats.points} points (${stats.goals}G, ${stats.assists}A), more than 3x the league average. This type of production indicates a player who was involved in nearly every key offensive moment.`,
    });
  }

  // High shot volume
  if (stats.shots >= 8) {
    insights.push({
      id: generateId(), type: 'above_average', severity: 'notable', stat: 'shots', value: stats.shots, sport: 'nhl',
      playerName: stats.playerName,
      context: '8+ shots on goal shows aggressive offensive presence.',
      comparison: `League average is ${NHL_AVG.shots} SOG per player per game.`,
      writeup: `${stats.playerName} fired ${stats.shots} shots on goal, nearly ${(stats.shots / NHL_AVG.shots).toFixed(1)}x the league average. This volume of shots creates sustained offensive pressure and demonstrates that ${stats.playerName} was the focal point of the attack.`,
    });
  }

  // Dominant faceoffs
  if (stats.faceoffPct >= 65 && (stats.faceoffWins + stats.faceoffLosses) >= 10) {
    insights.push({
      id: generateId(), type: 'above_average', severity: 'notable', stat: 'faceoff%', value: stats.faceoffPct, sport: 'nhl',
      playerName: stats.playerName,
      context: '65%+ faceoff win rate is dominant.',
      comparison: `League average is ${NHL_AVG.faceoffPct}%.`,
      writeup: `${stats.playerName} won ${stats.faceoffPct.toFixed(1)}% of faceoffs (${stats.faceoffWins}/${stats.faceoffWins + stats.faceoffLosses}), well above the ${NHL_AVG.faceoffPct}% average. Faceoff dominance gives a team crucial puck possession and can be the difference in tight games.`,
    });
  }

  // High hits
  if (stats.hits >= 6) {
    insights.push({
      id: generateId(), type: 'above_average', severity: 'notable', stat: 'hits', value: stats.hits, sport: 'nhl',
      playerName: stats.playerName,
      context: '6+ hits shows a physically dominant game.',
      comparison: `League average is ${NHL_AVG.hits} hits per player per game.`,
      writeup: `${stats.playerName} delivered ${stats.hits} hits, a physically imposing performance. This kind of physical play wears down opponents and can shift momentum in a game.`,
    });
  }

  return insights;
}

// ============================================================
// GAME-LEVEL INSIGHTS
// ============================================================

export function generateNBAGameInsights(boxScore: NBABoxScore): StatInsight[] {
  const insights: StatInsight[] = [];
  const allPlayers = [...boxScore.homePlayerStats, ...boxScore.awayPlayerStats];

  // Collect player insights
  for (const player of allPlayers) {
    insights.push(...generateNBAPlayerInsights(player));
  }

  // Team-level insights
  const { homeTeamStats, awayTeamStats, game } = boxScore;

  // Shooting disparity
  const fgDiff = Math.abs(homeTeamStats.fieldGoalPct - awayTeamStats.fieldGoalPct);
  if (fgDiff >= 10) {
    const better = homeTeamStats.fieldGoalPct > awayTeamStats.fieldGoalPct ? game.homeTeam : game.awayTeam;
    const betterPct = Math.max(homeTeamStats.fieldGoalPct, awayTeamStats.fieldGoalPct);
    insights.push({
      id: generateId(), type: 'above_average', severity: 'notable', stat: 'FG% differential', value: fgDiff.toFixed(1), sport: 'nba',
      teamName: better.fullName,
      context: `A ${fgDiff.toFixed(1)}% FG% gap between teams is significant.`,
      comparison: 'Teams typically shoot within 3-5% of each other.',
      writeup: `${better.fullName} dominated shooting efficiency with ${betterPct.toFixed(1)}% from the field, creating a ${fgDiff.toFixed(1)}% gap. This kind of shooting disparity makes it very difficult for the less efficient team to stay competitive.`,
    });
  }

  // High-scoring game
  const totalPoints = game.score.home + game.score.away;
  if (totalPoints >= 240 && game.status === 'final') {
    insights.push({
      id: generateId(), type: 'above_average', severity: 'significant', stat: 'total points', value: totalPoints, sport: 'nba',
      context: '240+ combined points is an unusually high-scoring game.',
      comparison: `Average combined score is about ${NBA_AVG.teamPoints * 2} points.`,
      writeup: `This game featured ${totalPoints} combined points, well above the typical total of ${(NBA_AVG.teamPoints * 2).toFixed(0)}. High-scoring affairs like this usually indicate fast pace, poor defense from one or both teams, or exceptional shooting nights.`,
    });
  }

  return insights;
}

export function generateNHLGameInsights(boxScore: NHLBoxScore): StatInsight[] {
  const insights: StatInsight[] = [];
  const allSkaters = [...boxScore.homeSkaterStats, ...boxScore.awaySkaterStats];

  for (const skater of allSkaters) {
    insights.push(...generateNHLSkaterInsights(skater));
  }

  // Goalie insights
  for (const goalie of [...boxScore.homeGoalieStats, ...boxScore.awayGoalieStats]) {
    if (goalie.savePct >= 0.950 && goalie.shotsAgainst >= 25) {
      insights.push({
        id: generateId(), type: 'above_average', severity: 'significant', stat: 'save%', value: goalie.savePct.toFixed(3), sport: 'nhl',
        playerName: goalie.playerName,
        context: '.950+ save percentage on 25+ shots is an elite goaltending performance.',
        comparison: `League average save% is ${NHL_AVG.savePct}.`,
        writeup: `${goalie.playerName} was outstanding in net, stopping ${goalie.saves} of ${goalie.shotsAgainst} shots for a ${(goalie.savePct * 100).toFixed(1)}% save percentage. This is well above the league average of ${(NHL_AVG.savePct * 100).toFixed(1)}% and indicates a game where the goalie was the difference maker.`,
      });
    }
    if (goalie.goalsAgainst === 0 && goalie.shotsAgainst >= 20) {
      insights.push({
        id: generateId(), type: 'historic', severity: 'extraordinary', stat: 'shutout', value: 'Yes', sport: 'nhl',
        playerName: goalie.playerName,
        context: 'Shutouts are one of the most impressive goaltending feats.',
        comparison: 'Only ~2-3 shutouts occur per week across the entire NHL.',
        writeup: `${goalie.playerName} recorded a shutout, stopping all ${goalie.shotsAgainst} shots faced. Shutouts are a rare achievement — only about 5% of all NHL games end in one. This was a masterclass in goaltending.`,
      });
    }
  }

  // High-scoring game
  const totalGoals = boxScore.game.score.home + boxScore.game.score.away;
  if (totalGoals >= 8) {
    insights.push({
      id: generateId(), type: 'above_average', severity: 'notable', stat: 'total goals', value: totalGoals, sport: 'nhl',
      context: '8+ combined goals is a high-scoring affair.',
      comparison: `Average combined score is about ${(NHL_AVG.teamGoals * 2).toFixed(1)} goals.`,
      writeup: `This game featured ${totalGoals} combined goals, well above the average of ${(NHL_AVG.teamGoals * 2).toFixed(1)}. High-scoring games like this often indicate stretched defenses, goaltending struggles, or frequent special teams opportunities.`,
    });
  }

  return insights;
}
