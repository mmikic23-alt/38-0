import { CLUB_THEME, POSITIONS, type Player, type Position } from "@/data/players";

export type Roster = Record<Position, Player>;
export type GameStage = "regular" | "semifinal" | "final";

export interface GameResult {
  id: string;
  gameNumber: number;
  stage: GameStage;
  home: boolean;
  opponent: string;
  opponentShort: string;
  opponentAccent: string;
  teamScore: number;
  opponentScore: number;
  win: boolean;
  margin: number;
  record: string;
  highlight: string;
  performer: string;
  performerLine: string;
}

export interface TeamProfile {
  power: number;
  balance: number;
  chemistry: number;
  averagePir: number;
  totalPpg: number;
  totalRpg: number;
  totalApg: number;
  grade: string;
}

export interface SeasonResult {
  regularGames: GameResult[];
  finalFourGames: GameResult[];
  regularWins: number;
  regularLosses: number;
  finalFourWins: number;
  finalFourLosses: number;
  overallWins: number;
  overallLosses: number;
  champion: boolean;
  perfectRegularSeason: boolean;
  perfectOverall: boolean;
  mvp: Player;
  mvpLine: string;
  profile: TeamProfile;
  headline: string;
  subheadline: string;
}

interface Opponent {
  name: string;
  short: string;
  accent: string;
  power: number;
}

const OPPONENTS: Opponent[] = [
  { name: "Real Madrid", short: "RMA", accent: CLUB_THEME["Real Madrid"].accent, power: 93 },
  { name: "Panathinaikos", short: "PAO", accent: CLUB_THEME.Panathinaikos.accent, power: 92 },
  { name: "Olympiacos", short: "OLY", accent: CLUB_THEME.Olympiacos.accent, power: 93 },
  { name: "CSKA Moscow", short: "CSK", accent: CLUB_THEME["CSKA Moscow"].accent, power: 91 },
  { name: "Barcelona", short: "BAR", accent: CLUB_THEME.Barcelona.accent, power: 91 },
  { name: "Fenerbahçe", short: "FEN", accent: CLUB_THEME["Fenerbahçe"].accent, power: 86 },
  { name: "Anadolu Efes", short: "EFE", accent: CLUB_THEME["Anadolu Efes"].accent, power: 89 },
  { name: "Maccabi Tel Aviv", short: "MTA", accent: CLUB_THEME["Maccabi Tel Aviv"].accent, power: 88 },
  { name: "Partizan", short: "PAR", accent: CLUB_THEME.Partizan.accent, power: 88 },
  { name: "Žalgiris", short: "ŽAL", accent: CLUB_THEME["Žalgiris"].accent, power: 81 },
  { name: "AS Monaco", short: "MON", accent: CLUB_THEME["AS Monaco"].accent, power: 91 },
  { name: "Virtus Bologna", short: "VIR", accent: CLUB_THEME["Virtus Bologna"].accent, power: 87 },
  { name: "Bayern Munich", short: "BAY", accent: CLUB_THEME["Bayern Munich"].accent, power: 87 },
  { name: "Dubai Basketball", short: "DUB", accent: CLUB_THEME["Dubai Basketball"].accent, power: 84 },
  { name: "Paris Basketball", short: "PBB", accent: CLUB_THEME["Paris Basketball"].accent, power: 85 },
  { name: "Crvena Zvezda", short: "CZV", accent: CLUB_THEME["Crvena Zvezda"].accent, power: 86 },
  { name: "Baskonia", short: "BKN", accent: CLUB_THEME.Baskonia.accent, power: 88 },
  { name: "Valencia Basket", short: "VAL", accent: CLUB_THEME["Valencia Basket"].accent, power: 87 },
  { name: "Olimpia Milano", short: "MIL", accent: CLUB_THEME["Olimpia Milano"].accent, power: 87 },
  { name: "Khimki Moscow Region", short: "KHI", accent: CLUB_THEME["Khimki Moscow Region"].accent, power: 84 },
  { name: "Unicaja Málaga", short: "UJA", accent: CLUB_THEME["Unicaja Málaga"].accent, power: 86 },
  { name: "Benetton Treviso", short: "BEN", accent: CLUB_THEME["Benetton Treviso"].accent, power: 84 },
  { name: "Cibona Zagreb", short: "CIB", accent: CLUB_THEME["Cibona Zagreb"].accent, power: 82 },
  { name: "Union Olimpija", short: "OLI", accent: CLUB_THEME["Union Olimpija"].accent, power: 82 },
  { name: "Montepaschi Siena", short: "SIE", accent: CLUB_THEME["Montepaschi Siena"].accent, power: 90 },
  { name: "Fortitudo Bologna", short: "FOR", accent: CLUB_THEME["Fortitudo Bologna"].accent, power: 85 },
  { name: "Virtus Roma", short: "ROM", accent: CLUB_THEME["Virtus Roma"].accent, power: 84 },
  { name: "Galatasaray", short: "GAL", accent: CLUB_THEME.Galatasaray.accent, power: 86 },
  { name: "Darüşşafaka", short: "DAR", accent: CLUB_THEME["Darüşşafaka"].accent, power: 84 },
  { name: "LDLC ASVEL", short: "ASV", accent: CLUB_THEME["LDLC ASVEL"].accent, power: 86 },
  { name: "ALBA Berlin", short: "ALB", accent: CLUB_THEME["ALBA Berlin"].accent, power: 84 },
  { name: "Brose Bamberg", short: "BAM", accent: CLUB_THEME["Brose Bamberg"].accent, power: 85 },
  { name: "UNICS Kazan", short: "UNK", accent: CLUB_THEME["UNICS Kazan"].accent, power: 87 },
  { name: "Lokomotiv Kuban", short: "LOK", accent: CLUB_THEME["Lokomotiv Kuban"].accent, power: 85 },
  { name: "Zenit Saint Petersburg", short: "ZEN", accent: CLUB_THEME["Zenit Saint Petersburg"].accent, power: 87 },
  { name: "Hapoel Tel Aviv", short: "HTA", accent: CLUB_THEME["Hapoel Tel Aviv"].accent, power: 86 },
  { name: "Beşiktaş", short: "BJK", accent: CLUB_THEME["Beşiktaş"].accent, power: 82 },
  { name: "Asseco Prokom Gdynia", short: "PRO", accent: CLUB_THEME["Asseco Prokom Gdynia"].accent, power: 82 },
  { name: "Budućnost VOLI", short: "BUD", accent: CLUB_THEME["Budućnost VOLI"].accent, power: 82 },
  { name: "Cedevita Zagreb", short: "CED", accent: CLUB_THEME["Cedevita Zagreb"].accent, power: 82 },
  { name: "Joventut Badalona", short: "JOV", accent: CLUB_THEME["Joventut Badalona"].accent, power: 84 },
  { name: "Gran Canaria", short: "GCA", accent: CLUB_THEME["Gran Canaria"].accent, power: 84 },
];

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

function randomBetween(min: number, max: number): number {
  return min + Math.random() * (max - min);
}

function gaussian(standardDeviation = 1): number {
  let u = 0;
  let v = 0;
  while (u === 0) u = Math.random();
  while (v === 0) v = Math.random();
  return (
    Math.sqrt(-2.0 * Math.log(u)) *
    Math.cos(2.0 * Math.PI * v) *
    standardDeviation
  );
}

function shuffle<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function playerRating(player: Player): number {
  return player.pir + player.ppg * 0.25 + player.rpg * 0.3 + player.apg * 0.5;
}

export function buildTeamProfile(roster: Roster): TeamProfile {
  const players = POSITIONS.map((position) => roster[position]);
  const averagePir = players.reduce((sum, player) => sum + player.pir, 0) / 5;
  const averageRating =
    players.reduce((sum, player) => sum + playerRating(player), 0) / 5;
  const totalPpg = players.reduce((sum, player) => sum + player.ppg, 0);
  const totalRpg = players.reduce((sum, player) => sum + player.rpg, 0);
  const totalApg = players.reduce((sum, player) => sum + player.apg, 0);

  const balanceIndex =
    ((totalPpg / 92) * 0.3 +
      (totalRpg / 42) * 0.25 +
      (totalApg / 24) * 0.25 +
      (averagePir / 24) * 0.2) /
    1;

  const balance = Math.round(clamp(balanceIndex, 0, 1) * 20);

  let clubPairs = 0;
  let eraPairs = 0;
  for (let i = 0; i < players.length; i += 1) {
    for (let j = i + 1; j < players.length; j += 1) {
      if (players[i].club === players[j].club) clubPairs += 1;
      if (players[i].era === players[j].era) eraPairs += 1;
    }
  }

  const uniqueClubs = new Set(players.map((player) => player.club)).size;
  const uniqueEras = new Set(players.map((player) => player.era)).size;

  const chemistry = Math.round(
    clamp(
      9 +
        clubPairs * 1.6 +
        eraPairs * 0.7 +
        (5 - uniqueClubs) * 0.5 +
        (5 - uniqueEras) * 0.2,
      0,
      20,
    ),
  );

  const power = 55 + averageRating * 1.15 + balance * 0.5 + chemistry * 0.45;

  let grade = "B";
  if (power >= 104) grade = "S";
  else if (power >= 99) grade = "A+";
  else if (power >= 95) grade = "A";
  else if (power >= 91) grade = "B+";

  return {
    power: Math.round(power * 10) / 10,
    balance,
    chemistry,
    averagePir: Math.round(averagePir * 10) / 10,
    totalPpg: Math.round(totalPpg * 10) / 10,
    totalRpg: Math.round(totalRpg * 10) / 10,
    totalApg: Math.round(totalApg * 10) / 10,
    grade,
  };
}

function buildSchedule(): Array<{ opponent: Opponent; home: boolean }> {
  const schedule: Array<{ opponent: Opponent; home: boolean }> = [];
  let deck: Opponent[] = [];

  while (schedule.length < 38) {
    if (deck.length === 0) {
      deck = shuffle(OPPONENTS);
    }
    const opponent = deck.pop();
    if (!opponent) break;
    schedule.push({
      opponent,
      home: schedule.length % 2 === 0,
    });
  }

  return schedule;
}

function pickPerformer(players: Player[], win: boolean): Player {
  const weights = players.map(
    (player) => Math.max(1, player.pir * 0.6 + player.ppg * 0.25 + player.rpg * 0.1 + player.apg * 0.1),
  );
  const total = weights.reduce((sum, weight) => sum + weight, 0);
  let roll = Math.random() * total;

  for (let i = 0; i < players.length; i += 1) {
    roll -= weights[i];
    if (roll <= 0) return players[i];
  }

  return players[players.length - 1];
}

function buildHighlight(
  performer: Player,
  pts: number,
  ast: number,
  win: boolean,
  margin: number,
  opponent: string,
  stage: GameStage,
): string {
  const magnitude = Math.abs(margin);

  if (stage === "final") {
    return win
      ? `${performer.name} owned the biggest stage with ${pts} points as the Dream Five captured the EuroLeague crown over ${opponent}.`
      : `${performer.name} poured in ${pts} points, but ${opponent} survived a championship classic.`;
  }

  if (stage === "semifinal") {
    return win
      ? `${performer.name} punched the Final Four ticket with ${pts} points and ${ast} assists against ${opponent}.`
      : `${performer.name} gave everything with ${pts} points, but ${opponent} ended the run one step from the final.`;
  }

  if (!win) {
    return `${performer.name} fought for ${pts} points and ${ast} assists, but ${opponent} won the closing minutes.`;
  }

  if (magnitude >= 15) {
    return `${performer.name} set the tone with ${pts} points as the Dream Five turned the fourth quarter into a highlight reel.`;
  }

  if (magnitude <= 4) {
    return `${performer.name} iced it late with ${pts} points and ${ast} assists in a one-possession thriller.`;
  }

  return `${performer.name} led the charge with ${pts} points and ${ast} assists to hold off ${opponent}.`;
}

function simulateGame(
  players: Player[],
  profile: TeamProfile,
  opponent: Opponent,
  home: boolean,
  stage: GameStage,
  gameNumber: number,
  record: string,
): GameResult {
  const teamForm = profile.power + gaussian(2.2);
  const opponentForm = opponent.power + randomBetween(-3.5, 3.5);
  const courtBoost = stage === "regular" && home ? 2.2 : stage !== "regular" ? 0.6 : 0;
  const margin =
    (teamForm - opponentForm) * 0.68 + courtBoost + gaussian(4.5);

  let teamScore = Math.round(
    81 + gaussian(4.4) + margin / 2 + (profile.power - 90) * 0.12,
  );
  let opponentScore = Math.round(teamScore - margin);

  teamScore = Math.round(clamp(teamScore, 58, 112));
  opponentScore = Math.round(clamp(opponentScore, 55, 110));

  if (teamScore === opponentScore) {
    if (margin >= 0) teamScore += 1;
    else opponentScore += 1;
  }

  const win = teamScore > opponentScore;
  const finalMargin = teamScore - opponentScore;
  const performer = pickPerformer(players, win);
  const pts = Math.round(
    clamp(performer.ppg + gaussian(3.3) + (win ? 1.2 : 0), 4, 39),
  );
  const ast = Math.round(
    clamp(performer.apg + gaussian(1.4) + (win ? 0.4 : 0), 0, 14),
  );
  const reb = Math.round(clamp(performer.rpg + gaussian(1.5), 0, 18));
  const performerLine = `${pts} PTS · ${reb} REB · ${ast} AST`;
  const highlight = buildHighlight(
    performer,
    pts,
    ast,
    win,
    finalMargin,
    opponent.name,
    stage,
  );

  return {
    id: `${stage}-${gameNumber}-${opponent.short}-${Math.random().toString(36).slice(2, 7)}`,
    gameNumber,
    stage,
    home,
    opponent: opponent.name,
    opponentShort: opponent.short,
    opponentAccent: opponent.accent,
    teamScore,
    opponentScore,
    win,
    margin: finalMargin,
    record,
    highlight,
    performer: performer.name,
    performerLine,
  };
}

export function simulateSeason(roster: Roster): SeasonResult {
  const players = POSITIONS.map((position) => roster[position]);
  const profile = buildTeamProfile(roster);
  const schedule = buildSchedule();

  let wins = 0;
  let losses = 0;

  const regularGames = schedule.map(({ opponent, home }, index) => {
    const projectedRecord = `${wins + (0)}-${losses}`;
    const game = simulateGame(
      players,
      profile,
      opponent,
      home,
      "regular",
      index + 1,
      projectedRecord,
    );
    if (game.win) wins += 1;
    else losses += 1;
    game.record = `${wins}-${losses}`;
    return game;
  });

  const seededOpponents = shuffle(OPPONENTS)
    .sort((a, b) => b.power - a.power)
    .slice(0, 4);

  const semifinalOpponent = seededOpponents[3];
  let finalFourWins = 0;
  let finalFourLosses = 0;
  const finalFourGames: GameResult[] = [];

  const opener = simulateGame(
    players,
    profile,
    semifinalOpponent,
    false,
    "semifinal",
    39,
    `${wins}-${losses}`,
  );
  finalFourGames.push(opener);

  if (opener.win) {
    finalFourWins += 1;
    const finalOpponent = seededOpponents[0];
    const final = simulateGame(
      players,
      profile,
      finalOpponent,
      false,
      "final",
      40,
      `${wins}-${losses}`,
    );
    finalFourGames.push(final);
    if (final.win) finalFourWins += 1;
    else finalFourLosses += 1;
  } else {
    finalFourLosses += 1;
  }

  const champion =
    finalFourGames.length === 2 && finalFourGames[1].win === true;

  const mvp = [...players].sort(
    (a, b) =>
      b.pir * 2 +
      b.ppg * 0.9 +
      b.rpg * 0.5 +
      b.apg * 0.7 -
      (a.pir * 2 + a.ppg * 0.9 + a.rpg * 0.5 + a.apg * 0.7),
  )[0];

  const perfectRegularSeason = losses === 0;
  const perfectOverall =
    perfectRegularSeason && finalFourWins === 2 && finalFourLosses === 0;

  let headline = "THE RUN FALLS SHORT";
  if (perfectOverall) headline = "PERFECT. ABSOLUTELY PERFECT.";
  else if (champion && perfectRegularSeason) headline = "38-0 AND CHAMPIONS";
  else if (champion) headline = "EUROPEAN CHAMPIONS";
  else if (perfectRegularSeason) headline = "38-0. ONE WICKED FINAL FOUR.";
  else if (wins >= 32) headline = "A SEASON TO REMEMBER";
  else if (wins >= 25) headline = "PLAYOFF CONTENDER";
  else headline = "THE REBUILD STARTS NOW";

  let subheadline = "The roster had moments, but the marathon exposed its flaws.";
  if (perfectOverall) {
    subheadline = "Forty games. Forty wins. The greatest fantasy season ever assembled.";
  } else if (perfectRegularSeason) {
    subheadline = "A flawless 38-game regular season. The Final Four had other ideas.";
  } else if (champion) {
    subheadline = "The regular season had bumps. The trophy case does not care.";
  } else if (wins >= 32) {
    subheadline = "Elite chemistry and star power kept the Dream Five in every fight.";
  } else if (wins >= 25) {
    subheadline = "A dangerous team that ran into a brutal schedule and a cold shooting night.";
  }

  return {
    regularGames,
    finalFourGames,
    regularWins: wins,
    regularLosses: losses,
    finalFourWins,
    finalFourLosses,
    overallWins: wins + finalFourWins,
    overallLosses: losses + finalFourLosses,
    champion,
    perfectRegularSeason,
    perfectOverall,
    mvp,
    mvpLine: `${mvp.pir.toFixed(1)} PIR · ${mvp.ppg.toFixed(1)} PPG · ${mvp.rpg.toFixed(1)} RPG · ${mvp.apg.toFixed(1)} APG`,
    profile,
    headline,
    subheadline,
  };
}

export function buildShareText(roster: Roster, result: SeasonResult): string {
  const starters = POSITIONS.map(
    (position) =>
      `${position}  ${roster[position].name} — ${roster[position].club} (${roster[position].era})`,
  ).join("\n");

  const finalFourText =
    result.finalFourGames.length === 2
      ? result.finalFourGames[1].win
        ? "Champions (2-0)"
        : "Finalists (1-1)"
      : "Semifinal exit (0-1)";

  return [
    "EUROLEAGUE 38-0 — THE PERFECT SEASON",
    "",
    starters,
    "",
    `Regular season: ${result.regularWins}-${result.regularLosses}`,
    `Final Four: ${finalFourText}`,
    `Overall: ${result.overallWins}-${result.overallLosses}`,
    `Season MVP: ${result.mvp.name} (${result.mvpLine})`,
    `Team grade: ${result.profile.grade} · Power ${result.profile.power} · Balance ${result.profile.balance}/20 · Chemistry ${result.profile.chemistry}/20`,
    "",
    "Can you go 38-0?",
  ].join("\n");
}
