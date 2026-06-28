import type { Player } from "../types/player";

const img = (name: string) =>
  `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=111827&color=00e676&size=256&bold=true&font-size=0.36`;

const PLAYERS: Player[] = [
  // ── Goalkeepers ──
  {
    id: 1, name: "Alisson", team: "Liverpool", position: "GK", price: 6.0, goals: 0, assists: 1, rating: 8.2,
    age: 31, nationality: "Brazil", passAccuracy: 82, cleanSheets: 14, saves: 98,
    form: ["W","W","D","W","L"], strengths: ["Shot-stopping","Distribution","Positioning"], weaknesses: ["Occasional rushing"],
    image: img("Alisson"),
    recentMatches: [
      { date: "2026-03-30", opponent: "Man United", result: "2-0 W", goals: 0, assists: 0, rating: 8.5, minutesPlayed: 90 },
      { date: "2026-03-22", opponent: "Chelsea", result: "1-1 D", goals: 0, assists: 0, rating: 7.8, minutesPlayed: 90 },
      { date: "2026-03-15", opponent: "Arsenal", result: "3-1 W", goals: 0, assists: 1, rating: 8.0, minutesPlayed: 90 },
      { date: "2026-03-08", opponent: "Wolves", result: "1-0 W", goals: 0, assists: 0, rating: 8.8, minutesPlayed: 90 },
      { date: "2026-03-01", opponent: "Tottenham", result: "0-1 L", goals: 0, assists: 0, rating: 6.5, minutesPlayed: 90 },
    ],
    careerHistory: [
      { club: "Internacional", from: 2013, to: 2015, appearances: 50, goals: 0, trophies: ["Campeonato Gaúcho 2014"] },
      { club: "Roma", from: 2016, to: 2018, appearances: 97, goals: 0, trophies: [] },
      { club: "Liverpool", from: 2018, to: null, appearances: 260, goals: 0, trophies: ["Champions League 2019","Premier League 2020"] },
    ],
    seasonStats: [
      { season: "2022-23", goals: 0, assists: 0, rating: 7.8, appearances: 34 },
      { season: "2023-24", goals: 0, assists: 1, rating: 8.0, appearances: 36 },
      { season: "2024-25", goals: 0, assists: 0, rating: 7.9, appearances: 32 },
      { season: "2025-26", goals: 0, assists: 1, rating: 8.2, appearances: 30 },
    ],
  },
  {
    id: 2, name: "Ederson", team: "Man City", position: "GK", price: 5.5, goals: 0, assists: 0, rating: 7.8,
    age: 30, nationality: "Brazil", passAccuracy: 88, cleanSheets: 12, saves: 75,
    form: ["W","D","W","W","W"], strengths: ["Passing","Sweeping","Composure"], weaknesses: ["Aerial crosses"],
    image: img("Ederson"),
    recentMatches: [
      { date: "2026-03-30", opponent: "Arsenal", result: "1-0 W", goals: 0, assists: 0, rating: 8.2, minutesPlayed: 90 },
      { date: "2026-03-22", opponent: "Tottenham", result: "2-2 D", goals: 0, assists: 0, rating: 7.0, minutesPlayed: 90 },
      { date: "2026-03-15", opponent: "Everton", result: "4-0 W", goals: 0, assists: 0, rating: 7.5, minutesPlayed: 90 },
      { date: "2026-03-08", opponent: "Newcastle", result: "2-1 W", goals: 0, assists: 0, rating: 8.0, minutesPlayed: 90 },
      { date: "2026-03-01", opponent: "Aston Villa", result: "3-0 W", goals: 0, assists: 0, rating: 7.8, minutesPlayed: 90 },
    ],
    careerHistory: [
      { club: "Benfica", from: 2015, to: 2017, appearances: 28, goals: 0, trophies: ["Primeira Liga 2016"] },
      { club: "Man City", from: 2017, to: null, appearances: 300, goals: 0, trophies: ["Premier League 2018","Premier League 2019","Champions League 2023"] },
    ],
    seasonStats: [
      { season: "2022-23", goals: 0, assists: 0, rating: 7.6, appearances: 36 },
      { season: "2023-24", goals: 0, assists: 1, rating: 7.7, appearances: 34 },
      { season: "2024-25", goals: 0, assists: 0, rating: 7.5, appearances: 30 },
      { season: "2025-26", goals: 0, assists: 0, rating: 7.8, appearances: 28 },
    ],
  },
  {
    id: 3, name: "Courtois", team: "Real Madrid", position: "GK", price: 5.5, goals: 0, assists: 0, rating: 8.0,
    age: 32, nationality: "Belgium", passAccuracy: 78, cleanSheets: 15, saves: 88,
    form: ["W","W","W","D","W"], strengths: ["Reflexes","Big-game mentality","Height"], weaknesses: ["Speed off the line"],
    image: img("Courtois"),
    recentMatches: [
      { date: "2026-03-30", opponent: "Barcelona", result: "2-1 W", goals: 0, assists: 0, rating: 9.0, minutesPlayed: 90 },
      { date: "2026-03-22", opponent: "Atletico", result: "1-0 W", goals: 0, assists: 0, rating: 8.5, minutesPlayed: 90 },
      { date: "2026-03-15", opponent: "Sevilla", result: "3-1 W", goals: 0, assists: 0, rating: 7.5, minutesPlayed: 90 },
      { date: "2026-03-08", opponent: "Bayern Munich", result: "2-2 D", goals: 0, assists: 0, rating: 8.8, minutesPlayed: 90 },
      { date: "2026-03-01", opponent: "PSG", result: "1-0 W", goals: 0, assists: 0, rating: 9.2, minutesPlayed: 90 },
    ],
    careerHistory: [
      { club: "Chelsea", from: 2014, to: 2018, appearances: 154, goals: 0, trophies: ["Premier League 2015","Premier League 2017"] },
      { club: "Real Madrid", from: 2018, to: null, appearances: 220, goals: 0, trophies: ["Champions League 2022","La Liga 2022"] },
    ],
    seasonStats: [
      { season: "2022-23", goals: 0, assists: 0, rating: 8.2, appearances: 10 },
      { season: "2023-24", goals: 0, assists: 0, rating: 7.9, appearances: 30 },
      { season: "2024-25", goals: 0, assists: 0, rating: 8.1, appearances: 34 },
      { season: "2025-26", goals: 0, assists: 0, rating: 8.0, appearances: 28 },
    ],
  },

  // ── Defenders ──
  {
    id: 4, name: "Van Dijk", team: "Liverpool", position: "DEF", price: 6.5, goals: 3, assists: 2, rating: 8.4,
    age: 33, nationality: "Netherlands", passAccuracy: 90, tackles: 52,
    form: ["W","W","D","W","W"], strengths: ["Aerial duels","Leadership","Passing"], weaknesses: ["Pace against quick attackers"],
    image: img("Van Dijk"),
    recentMatches: [
      { date: "2026-03-30", opponent: "Man United", result: "2-0 W", goals: 1, assists: 0, rating: 9.0, minutesPlayed: 90 },
      { date: "2026-03-22", opponent: "Chelsea", result: "1-1 D", goals: 0, assists: 0, rating: 7.5, minutesPlayed: 90 },
      { date: "2026-03-15", opponent: "Arsenal", result: "3-1 W", goals: 0, assists: 1, rating: 8.2, minutesPlayed: 90 },
      { date: "2026-03-08", opponent: "Wolves", result: "1-0 W", goals: 1, assists: 0, rating: 8.5, minutesPlayed: 90 },
      { date: "2026-03-01", opponent: "Tottenham", result: "2-1 W", goals: 0, assists: 0, rating: 8.0, minutesPlayed: 90 },
    ],
    careerHistory: [
      { club: "Celtic", from: 2013, to: 2015, appearances: 76, goals: 6, trophies: ["Scottish Premiership 2014"] },
      { club: "Southampton", from: 2015, to: 2018, appearances: 80, goals: 4, trophies: [] },
      { club: "Liverpool", from: 2018, to: null, appearances: 280, goals: 20, trophies: ["Champions League 2019","Premier League 2020"] },
    ],
    seasonStats: [
      { season: "2022-23", goals: 2, assists: 1, rating: 7.8, appearances: 33 },
      { season: "2023-24", goals: 3, assists: 2, rating: 8.2, appearances: 36 },
      { season: "2024-25", goals: 2, assists: 1, rating: 8.0, appearances: 34 },
      { season: "2025-26", goals: 3, assists: 2, rating: 8.4, appearances: 30 },
    ],
  },
  {
    id: 5, name: "Saliba", team: "Arsenal", position: "DEF", price: 5.5, goals: 2, assists: 1, rating: 8.1,
    age: 25, nationality: "France", passAccuracy: 91, tackles: 60,
    form: ["W","D","W","L","W"], strengths: ["Ball-playing","Tackling","Composure"], weaknesses: ["Can be caught high"],
    image: img("Saliba"),
    recentMatches: [
      { date: "2026-03-30", opponent: "Tottenham", result: "2-1 W", goals: 0, assists: 0, rating: 8.2, minutesPlayed: 90 },
      { date: "2026-03-22", opponent: "Man City", result: "0-0 D", goals: 0, assists: 0, rating: 8.0, minutesPlayed: 90 },
      { date: "2026-03-15", opponent: "Liverpool", result: "1-3 L", goals: 0, assists: 0, rating: 6.5, minutesPlayed: 90 },
      { date: "2026-03-08", opponent: "Chelsea", result: "2-0 W", goals: 1, assists: 0, rating: 8.5, minutesPlayed: 90 },
      { date: "2026-03-01", opponent: "Newcastle", result: "3-1 W", goals: 0, assists: 1, rating: 7.8, minutesPlayed: 90 },
    ],
    careerHistory: [
      { club: "Saint-Étienne", from: 2019, to: 2019, appearances: 17, goals: 0, trophies: [] },
      { club: "Arsenal", from: 2019, to: null, appearances: 190, goals: 8, trophies: [] },
    ],
    seasonStats: [
      { season: "2022-23", goals: 2, assists: 1, rating: 7.9, appearances: 38 },
      { season: "2023-24", goals: 1, assists: 0, rating: 8.0, appearances: 36 },
      { season: "2024-25", goals: 3, assists: 2, rating: 8.2, appearances: 35 },
      { season: "2025-26", goals: 2, assists: 1, rating: 8.1, appearances: 30 },
    ],
  },
  {
    id: 6, name: "Dias", team: "Man City", position: "DEF", price: 5.0, goals: 1, assists: 0, rating: 7.9,
    age: 27, nationality: "Portugal", passAccuracy: 92, tackles: 48,
    form: ["W","W","D","W","L"], strengths: ["Reading the game","Aerial ability","Consistency"], weaknesses: ["Recovery pace"],
    image: img("Dias"),
    recentMatches: [
      { date: "2026-03-30", opponent: "Arsenal", result: "1-0 W", goals: 0, assists: 0, rating: 8.0, minutesPlayed: 90 },
      { date: "2026-03-22", opponent: "Tottenham", result: "2-2 D", goals: 0, assists: 0, rating: 7.2, minutesPlayed: 90 },
      { date: "2026-03-15", opponent: "Everton", result: "4-0 W", goals: 1, assists: 0, rating: 8.5, minutesPlayed: 90 },
      { date: "2026-03-08", opponent: "Newcastle", result: "2-1 W", goals: 0, assists: 0, rating: 7.8, minutesPlayed: 90 },
      { date: "2026-03-01", opponent: "Aston Villa", result: "0-1 L", goals: 0, assists: 0, rating: 6.8, minutesPlayed: 90 },
    ],
    careerHistory: [
      { club: "Benfica", from: 2017, to: 2020, appearances: 100, goals: 4, trophies: ["Primeira Liga 2019"] },
      { club: "Man City", from: 2020, to: null, appearances: 200, goals: 8, trophies: ["Premier League 2021","Champions League 2023"] },
    ],
    seasonStats: [
      { season: "2022-23", goals: 1, assists: 1, rating: 7.7, appearances: 34 },
      { season: "2023-24", goals: 2, assists: 0, rating: 7.8, appearances: 30 },
      { season: "2024-25", goals: 1, assists: 1, rating: 7.6, appearances: 32 },
      { season: "2025-26", goals: 1, assists: 0, rating: 7.9, appearances: 28 },
    ],
  },
  {
    id: 7, name: "Alexander-Arnold", team: "Real Madrid", position: "DEF", price: 7.0, goals: 2, assists: 8, rating: 8.3,
    age: 27, nationality: "England", passAccuracy: 85, tackles: 30,
    form: ["W","W","W","D","W"], strengths: ["Crossing","Vision","Set pieces"], weaknesses: ["Defensive 1v1"],
    image: img("Alexander-Arnold"),
    recentMatches: [
      { date: "2026-03-30", opponent: "Barcelona", result: "2-1 W", goals: 0, assists: 2, rating: 9.0, minutesPlayed: 90 },
      { date: "2026-03-22", opponent: "Atletico", result: "1-0 W", goals: 0, assists: 0, rating: 7.5, minutesPlayed: 90 },
      { date: "2026-03-15", opponent: "Sevilla", result: "3-1 W", goals: 1, assists: 1, rating: 9.2, minutesPlayed: 90 },
      { date: "2026-03-08", opponent: "Bayern Munich", result: "2-2 D", goals: 0, assists: 1, rating: 8.0, minutesPlayed: 90 },
      { date: "2026-03-01", opponent: "PSG", result: "1-0 W", goals: 0, assists: 0, rating: 7.8, minutesPlayed: 90 },
    ],
    careerHistory: [
      { club: "Liverpool", from: 2016, to: 2025, appearances: 320, goals: 18, trophies: ["Champions League 2019","Premier League 2020"] },
      { club: "Real Madrid", from: 2025, to: null, appearances: 40, goals: 2, trophies: [] },
    ],
    seasonStats: [
      { season: "2022-23", goals: 2, assists: 7, rating: 7.8, appearances: 34 },
      { season: "2023-24", goals: 3, assists: 10, rating: 8.2, appearances: 36 },
      { season: "2024-25", goals: 2, assists: 9, rating: 8.0, appearances: 33 },
      { season: "2025-26", goals: 2, assists: 8, rating: 8.3, appearances: 30 },
    ],
  },
  {
    id: 8, name: "Hakimi", team: "PSG", position: "DEF", price: 6.0, goals: 3, assists: 5, rating: 8.0,
    age: 27, nationality: "Morocco", passAccuracy: 83, tackles: 44,
    form: ["W","L","W","W","D"], strengths: ["Pace","Dribbling","Attacking runs"], weaknesses: ["Defensive positioning"],
    image: img("Hakimi"),
    recentMatches: [
      { date: "2026-03-30", opponent: "Lyon", result: "3-0 W", goals: 1, assists: 1, rating: 8.8, minutesPlayed: 90 },
      { date: "2026-03-22", opponent: "Monaco", result: "1-2 L", goals: 0, assists: 0, rating: 6.5, minutesPlayed: 90 },
      { date: "2026-03-15", opponent: "Lille", result: "2-1 W", goals: 1, assists: 0, rating: 8.0, minutesPlayed: 90 },
      { date: "2026-03-08", opponent: "Marseille", result: "4-1 W", goals: 0, assists: 2, rating: 8.5, minutesPlayed: 90 },
      { date: "2026-03-01", opponent: "Lens", result: "1-1 D", goals: 0, assists: 0, rating: 7.0, minutesPlayed: 90 },
    ],
    careerHistory: [
      { club: "Real Madrid", from: 2018, to: 2019, appearances: 17, goals: 0, trophies: [] },
      { club: "Borussia Dortmund", from: 2019, to: 2020, appearances: 54, goals: 6, trophies: [] },
      { club: "Inter Milan", from: 2020, to: 2021, appearances: 45, goals: 7, trophies: ["Serie A 2021"] },
      { club: "PSG", from: 2021, to: null, appearances: 170, goals: 15, trophies: ["Ligue 1 2022","Ligue 1 2023","Ligue 1 2024"] },
    ],
    seasonStats: [
      { season: "2022-23", goals: 4, assists: 5, rating: 7.8, appearances: 35 },
      { season: "2023-24", goals: 3, assists: 6, rating: 7.9, appearances: 32 },
      { season: "2024-25", goals: 2, assists: 4, rating: 7.7, appearances: 30 },
      { season: "2025-26", goals: 3, assists: 5, rating: 8.0, appearances: 28 },
    ],
  },
  {
    id: 9, name: "Araujo", team: "Barcelona", position: "DEF", price: 5.5, goals: 1, assists: 0, rating: 7.7,
    age: 27, nationality: "Uruguay", passAccuracy: 88, tackles: 55,
    form: ["D","W","L","W","W"], strengths: ["Physical strength","Speed for a CB","Aggression"], weaknesses: ["Injury prone","Passing under pressure"],
    image: img("Araujo"),
    recentMatches: [
      { date: "2026-03-30", opponent: "Real Madrid", result: "1-2 L", goals: 0, assists: 0, rating: 6.8, minutesPlayed: 90 },
      { date: "2026-03-22", opponent: "Atletico", result: "2-0 W", goals: 0, assists: 0, rating: 7.8, minutesPlayed: 90 },
      { date: "2026-03-15", opponent: "Villarreal", result: "3-0 W", goals: 1, assists: 0, rating: 8.2, minutesPlayed: 90 },
      { date: "2026-03-08", opponent: "Sevilla", result: "0-0 D", goals: 0, assists: 0, rating: 7.5, minutesPlayed: 90 },
      { date: "2026-03-01", opponent: "Valencia", result: "4-1 W", goals: 0, assists: 0, rating: 7.8, minutesPlayed: 90 },
    ],
    careerHistory: [
      { club: "Barcelona", from: 2020, to: null, appearances: 160, goals: 5, trophies: ["La Liga 2023","La Liga 2025"] },
    ],
    seasonStats: [
      { season: "2022-23", goals: 2, assists: 0, rating: 7.6, appearances: 28 },
      { season: "2023-24", goals: 0, assists: 1, rating: 7.4, appearances: 18 },
      { season: "2024-25", goals: 1, assists: 0, rating: 7.8, appearances: 30 },
      { season: "2025-26", goals: 1, assists: 0, rating: 7.7, appearances: 26 },
    ],
  },

  // ── Midfielders ──
  {
    id: 10, name: "De Bruyne", team: "Man City", position: "MID", price: 10.0, goals: 7, assists: 14, rating: 9.0,
    age: 34, nationality: "Belgium", passAccuracy: 90,
    form: ["W","W","W","D","W"], strengths: ["Vision","Through balls","Shooting","Leadership"], weaknesses: ["Injury history"],
    image: img("De Bruyne"),
    recentMatches: [
      { date: "2026-03-30", opponent: "Arsenal", result: "1-0 W", goals: 1, assists: 0, rating: 9.2, minutesPlayed: 90 },
      { date: "2026-03-22", opponent: "Tottenham", result: "2-2 D", goals: 0, assists: 2, rating: 8.5, minutesPlayed: 85 },
      { date: "2026-03-15", opponent: "Everton", result: "4-0 W", goals: 1, assists: 2, rating: 9.5, minutesPlayed: 78 },
      { date: "2026-03-08", opponent: "Newcastle", result: "2-1 W", goals: 0, assists: 1, rating: 8.0, minutesPlayed: 90 },
      { date: "2026-03-01", opponent: "Aston Villa", result: "3-0 W", goals: 1, assists: 1, rating: 8.8, minutesPlayed: 90 },
    ],
    careerHistory: [
      { club: "Genk", from: 2009, to: 2012, appearances: 85, goals: 16, trophies: ["Belgian Pro League 2011"] },
      { club: "Chelsea", from: 2012, to: 2014, appearances: 9, goals: 0, trophies: [] },
      { club: "Wolfsburg", from: 2014, to: 2015, appearances: 73, goals: 16, trophies: [] },
      { club: "Man City", from: 2015, to: null, appearances: 370, goals: 95, trophies: ["Premier League 2018","Premier League 2019","Champions League 2023"] },
    ],
    seasonStats: [
      { season: "2022-23", goals: 7, assists: 16, rating: 8.8, appearances: 32 },
      { season: "2023-24", goals: 4, assists: 10, rating: 8.2, appearances: 18 },
      { season: "2024-25", goals: 6, assists: 12, rating: 8.5, appearances: 28 },
      { season: "2025-26", goals: 7, assists: 14, rating: 9.0, appearances: 30 },
    ],
  },
  {
    id: 11, name: "Bellingham", team: "Real Madrid", position: "MID", price: 9.5, goals: 12, assists: 8, rating: 8.9,
    age: 23, nationality: "England", passAccuracy: 86,
    form: ["W","W","W","D","W"], strengths: ["Box-to-box","Finishing","Big-game player"], weaknesses: ["Occasional hot-headedness"],
    image: img("Bellingham"),
    recentMatches: [
      { date: "2026-03-30", opponent: "Barcelona", result: "2-1 W", goals: 1, assists: 1, rating: 9.5, minutesPlayed: 90 },
      { date: "2026-03-22", opponent: "Atletico", result: "1-0 W", goals: 1, assists: 0, rating: 8.5, minutesPlayed: 90 },
      { date: "2026-03-15", opponent: "Sevilla", result: "3-1 W", goals: 0, assists: 1, rating: 8.0, minutesPlayed: 90 },
      { date: "2026-03-08", opponent: "Bayern Munich", result: "2-2 D", goals: 1, assists: 0, rating: 8.8, minutesPlayed: 90 },
      { date: "2026-03-01", opponent: "PSG", result: "1-0 W", goals: 0, assists: 0, rating: 7.5, minutesPlayed: 78 },
    ],
    careerHistory: [
      { club: "Birmingham City", from: 2019, to: 2020, appearances: 44, goals: 4, trophies: [] },
      { club: "Borussia Dortmund", from: 2020, to: 2023, appearances: 132, goals: 32, trophies: [] },
      { club: "Real Madrid", from: 2023, to: null, appearances: 120, goals: 35, trophies: ["Champions League 2024","La Liga 2024"] },
    ],
    seasonStats: [
      { season: "2022-23", goals: 14, assists: 7, rating: 8.5, appearances: 42 },
      { season: "2023-24", goals: 23, assists: 12, rating: 9.2, appearances: 42 },
      { season: "2024-25", goals: 15, assists: 9, rating: 8.6, appearances: 38 },
      { season: "2025-26", goals: 12, assists: 8, rating: 8.9, appearances: 30 },
    ],
  },
  {
    id: 12, name: "Odegaard", team: "Arsenal", position: "MID", price: 8.5, goals: 8, assists: 10, rating: 8.6,
    age: 27, nationality: "Norway", passAccuracy: 88,
    form: ["W","D","W","L","W"], strengths: ["Creativity","Dribbling","Work rate"], weaknesses: ["Physical battles"],
    image: img("Odegaard"),
    recentMatches: [
      { date: "2026-03-30", opponent: "Tottenham", result: "2-1 W", goals: 1, assists: 1, rating: 9.0, minutesPlayed: 90 },
      { date: "2026-03-22", opponent: "Man City", result: "0-0 D", goals: 0, assists: 0, rating: 7.2, minutesPlayed: 90 },
      { date: "2026-03-15", opponent: "Liverpool", result: "1-3 L", goals: 1, assists: 0, rating: 7.0, minutesPlayed: 90 },
      { date: "2026-03-08", opponent: "Chelsea", result: "2-0 W", goals: 0, assists: 2, rating: 8.8, minutesPlayed: 90 },
      { date: "2026-03-01", opponent: "Newcastle", result: "3-1 W", goals: 1, assists: 1, rating: 8.5, minutesPlayed: 90 },
    ],
    careerHistory: [
      { club: "Real Madrid", from: 2015, to: 2021, appearances: 11, goals: 0, trophies: [] },
      { club: "Real Sociedad", from: 2020, to: 2021, appearances: 36, goals: 7, trophies: [] },
      { club: "Arsenal", from: 2021, to: null, appearances: 170, goals: 30, trophies: [] },
    ],
    seasonStats: [
      { season: "2022-23", goals: 15, assists: 7, rating: 8.5, appearances: 36 },
      { season: "2023-24", goals: 8, assists: 10, rating: 8.3, appearances: 25 },
      { season: "2024-25", goals: 10, assists: 12, rating: 8.4, appearances: 34 },
      { season: "2025-26", goals: 8, assists: 10, rating: 8.6, appearances: 30 },
    ],
  },
  {
    id: 13, name: "Pedri", team: "Barcelona", position: "MID", price: 7.5, goals: 4, assists: 7, rating: 8.3,
    age: 23, nationality: "Spain", passAccuracy: 93,
    form: ["W","W","L","D","W"], strengths: ["Ball retention","Positioning","Technique"], weaknesses: ["Lack of goals","Fragile build"],
    image: img("Pedri"),
    recentMatches: [
      { date: "2026-03-30", opponent: "Real Madrid", result: "1-2 L", goals: 0, assists: 1, rating: 7.5, minutesPlayed: 90 },
      { date: "2026-03-22", opponent: "Atletico", result: "2-0 W", goals: 1, assists: 0, rating: 8.5, minutesPlayed: 90 },
      { date: "2026-03-15", opponent: "Villarreal", result: "3-0 W", goals: 0, assists: 2, rating: 8.8, minutesPlayed: 85 },
      { date: "2026-03-08", opponent: "Sevilla", result: "0-0 D", goals: 0, assists: 0, rating: 7.0, minutesPlayed: 90 },
      { date: "2026-03-01", opponent: "Valencia", result: "4-1 W", goals: 1, assists: 1, rating: 8.5, minutesPlayed: 82 },
    ],
    careerHistory: [
      { club: "Las Palmas", from: 2019, to: 2020, appearances: 37, goals: 1, trophies: [] },
      { club: "Barcelona", from: 2020, to: null, appearances: 200, goals: 18, trophies: ["La Liga 2023","La Liga 2025"] },
    ],
    seasonStats: [
      { season: "2022-23", goals: 3, assists: 4, rating: 8.0, appearances: 22 },
      { season: "2023-24", goals: 5, assists: 5, rating: 8.1, appearances: 30 },
      { season: "2024-25", goals: 6, assists: 8, rating: 8.4, appearances: 35 },
      { season: "2025-26", goals: 4, assists: 7, rating: 8.3, appearances: 30 },
    ],
  },
  {
    id: 14, name: "Saka", team: "Arsenal", position: "MID", price: 9.0, goals: 14, assists: 11, rating: 8.8,
    age: 24, nationality: "England", passAccuracy: 82,
    form: ["W","W","D","W","W"], strengths: ["Dribbling","Crossing","Versatility","Acceleration"], weaknesses: ["Weaker left foot"],
    image: img("Saka"),
    recentMatches: [
      { date: "2026-03-30", opponent: "Tottenham", result: "2-1 W", goals: 1, assists: 0, rating: 8.5, minutesPlayed: 90 },
      { date: "2026-03-22", opponent: "Man City", result: "0-0 D", goals: 0, assists: 0, rating: 7.0, minutesPlayed: 90 },
      { date: "2026-03-15", opponent: "Liverpool", result: "1-3 L", goals: 0, assists: 1, rating: 6.8, minutesPlayed: 90 },
      { date: "2026-03-08", opponent: "Chelsea", result: "2-0 W", goals: 2, assists: 0, rating: 9.5, minutesPlayed: 90 },
      { date: "2026-03-01", opponent: "Newcastle", result: "3-1 W", goals: 1, assists: 1, rating: 8.8, minutesPlayed: 90 },
    ],
    careerHistory: [
      { club: "Arsenal", from: 2019, to: null, appearances: 250, goals: 55, trophies: [] },
    ],
    seasonStats: [
      { season: "2022-23", goals: 14, assists: 11, rating: 8.5, appearances: 38 },
      { season: "2023-24", goals: 16, assists: 9, rating: 8.6, appearances: 40 },
      { season: "2024-25", goals: 12, assists: 10, rating: 8.4, appearances: 36 },
      { season: "2025-26", goals: 14, assists: 11, rating: 8.8, appearances: 30 },
    ],
  },
  {
    id: 15, name: "Foden", team: "Man City", position: "MID", price: 8.0, goals: 10, assists: 6, rating: 8.5,
    age: 26, nationality: "England", passAccuracy: 87,
    form: ["W","D","W","W","L"], strengths: ["Close control","Finishing","Movement"], weaknesses: ["Physicality"],
    image: img("Foden"),
    recentMatches: [
      { date: "2026-03-30", opponent: "Arsenal", result: "1-0 W", goals: 0, assists: 0, rating: 7.8, minutesPlayed: 78 },
      { date: "2026-03-22", opponent: "Tottenham", result: "2-2 D", goals: 1, assists: 0, rating: 8.0, minutesPlayed: 90 },
      { date: "2026-03-15", opponent: "Everton", result: "4-0 W", goals: 2, assists: 1, rating: 9.5, minutesPlayed: 72 },
      { date: "2026-03-08", opponent: "Newcastle", result: "2-1 W", goals: 1, assists: 0, rating: 8.2, minutesPlayed: 90 },
      { date: "2026-03-01", opponent: "Aston Villa", result: "0-1 L", goals: 0, assists: 0, rating: 6.5, minutesPlayed: 90 },
    ],
    careerHistory: [
      { club: "Man City", from: 2017, to: null, appearances: 280, goals: 65, trophies: ["Premier League 2018","Premier League 2019","Champions League 2023"] },
    ],
    seasonStats: [
      { season: "2022-23", goals: 11, assists: 5, rating: 8.0, appearances: 32 },
      { season: "2023-24", goals: 19, assists: 8, rating: 8.8, appearances: 35 },
      { season: "2024-25", goals: 8, assists: 5, rating: 7.8, appearances: 30 },
      { season: "2025-26", goals: 10, assists: 6, rating: 8.5, appearances: 28 },
    ],
  },
  {
    id: 16, name: "Wirtz", team: "Leverkusen", position: "MID", price: 8.5, goals: 11, assists: 9, rating: 8.7,
    age: 23, nationality: "Germany", passAccuracy: 86,
    form: ["W","W","W","W","D"], strengths: ["Creativity","Shooting","Intelligence"], weaknesses: ["Physicality in big duels"],
    image: img("Wirtz"),
    recentMatches: [
      { date: "2026-03-30", opponent: "Bayern Munich", result: "2-1 W", goals: 1, assists: 1, rating: 9.2, minutesPlayed: 90 },
      { date: "2026-03-22", opponent: "Dortmund", result: "3-0 W", goals: 2, assists: 0, rating: 9.5, minutesPlayed: 90 },
      { date: "2026-03-15", opponent: "Leipzig", result: "2-1 W", goals: 0, assists: 2, rating: 8.5, minutesPlayed: 85 },
      { date: "2026-03-08", opponent: "Frankfurt", result: "1-0 W", goals: 1, assists: 0, rating: 8.0, minutesPlayed: 90 },
      { date: "2026-03-01", opponent: "Stuttgart", result: "2-2 D", goals: 0, assists: 1, rating: 7.5, minutesPlayed: 90 },
    ],
    careerHistory: [
      { club: "Leverkusen", from: 2020, to: null, appearances: 200, goals: 48, trophies: ["Bundesliga 2024"] },
    ],
    seasonStats: [
      { season: "2022-23", goals: 4, assists: 3, rating: 7.5, appearances: 30 },
      { season: "2023-24", goals: 18, assists: 14, rating: 9.0, appearances: 48 },
      { season: "2024-25", goals: 12, assists: 10, rating: 8.5, appearances: 38 },
      { season: "2025-26", goals: 11, assists: 9, rating: 8.7, appearances: 30 },
    ],
  },
  {
    id: 17, name: "Palmer", team: "Chelsea", position: "MID", price: 8.0, goals: 15, assists: 8, rating: 8.6,
    age: 24, nationality: "England", passAccuracy: 84,
    form: ["W","L","W","W","D"], strengths: ["Finishing","Composure","Set pieces","Penalties"], weaknesses: ["Defensive work rate"],
    image: img("Palmer"),
    recentMatches: [
      { date: "2026-03-30", opponent: "Liverpool", result: "2-1 W", goals: 2, assists: 0, rating: 9.5, minutesPlayed: 90 },
      { date: "2026-03-22", opponent: "Arsenal", result: "0-2 L", goals: 0, assists: 0, rating: 6.0, minutesPlayed: 90 },
      { date: "2026-03-15", opponent: "Newcastle", result: "3-2 W", goals: 1, assists: 1, rating: 8.5, minutesPlayed: 90 },
      { date: "2026-03-08", opponent: "Fulham", result: "2-0 W", goals: 1, assists: 0, rating: 8.0, minutesPlayed: 85 },
      { date: "2026-03-01", opponent: "West Ham", result: "1-1 D", goals: 1, assists: 0, rating: 7.5, minutesPlayed: 90 },
    ],
    careerHistory: [
      { club: "Man City", from: 2021, to: 2023, appearances: 41, goals: 4, trophies: ["Champions League 2023"] },
      { club: "Chelsea", from: 2023, to: null, appearances: 110, goals: 38, trophies: [] },
    ],
    seasonStats: [
      { season: "2022-23", goals: 1, assists: 2, rating: 7.0, appearances: 18 },
      { season: "2023-24", goals: 22, assists: 11, rating: 8.8, appearances: 34 },
      { season: "2024-25", goals: 14, assists: 9, rating: 8.3, appearances: 36 },
      { season: "2025-26", goals: 15, assists: 8, rating: 8.6, appearances: 30 },
    ],
  },

  // ── Forwards ──
  {
    id: 18, name: "Haaland", team: "Man City", position: "FWD", price: 14.0, goals: 27, assists: 5, rating: 9.2,
    age: 25, nationality: "Norway", passAccuracy: 72,
    form: ["W","W","W","W","W"], strengths: ["Finishing","Pace","Physicality","Aerial threat"], weaknesses: ["Link-up play"],
    image: img("Haaland"),
    recentMatches: [
      { date: "2026-03-30", opponent: "Arsenal", result: "1-0 W", goals: 1, assists: 0, rating: 8.5, minutesPlayed: 90 },
      { date: "2026-03-22", opponent: "Tottenham", result: "2-2 D", goals: 2, assists: 0, rating: 9.0, minutesPlayed: 90 },
      { date: "2026-03-15", opponent: "Everton", result: "4-0 W", goals: 2, assists: 1, rating: 9.8, minutesPlayed: 72 },
      { date: "2026-03-08", opponent: "Newcastle", result: "2-1 W", goals: 1, assists: 0, rating: 8.0, minutesPlayed: 90 },
      { date: "2026-03-01", opponent: "Aston Villa", result: "3-0 W", goals: 2, assists: 0, rating: 9.2, minutesPlayed: 85 },
    ],
    careerHistory: [
      { club: "RB Salzburg", from: 2019, to: 2020, appearances: 27, goals: 29, trophies: ["Austrian Bundesliga 2020"] },
      { club: "Borussia Dortmund", from: 2020, to: 2022, appearances: 89, goals: 86, trophies: ["DFB-Pokal 2021"] },
      { club: "Man City", from: 2022, to: null, appearances: 160, goals: 140, trophies: ["Premier League 2023","Champions League 2023"] },
    ],
    seasonStats: [
      { season: "2022-23", goals: 36, assists: 8, rating: 9.0, appearances: 35 },
      { season: "2023-24", goals: 27, assists: 5, rating: 8.8, appearances: 31 },
      { season: "2024-25", goals: 25, assists: 7, rating: 8.9, appearances: 33 },
      { season: "2025-26", goals: 27, assists: 5, rating: 9.2, appearances: 30 },
    ],
  },
  {
    id: 19, name: "Mbappé", team: "Real Madrid", position: "FWD", price: 13.0, goals: 22, assists: 10, rating: 9.1,
    age: 27, nationality: "France", passAccuracy: 80,
    form: ["W","W","D","W","W"], strengths: ["Blistering pace","Dribbling","Finishing","Big-game player"], weaknesses: ["Defensive pressing"],
    image: img("Mbappé"),
    recentMatches: [
      { date: "2026-03-30", opponent: "Barcelona", result: "2-1 W", goals: 1, assists: 0, rating: 8.8, minutesPlayed: 90 },
      { date: "2026-03-22", opponent: "Atletico", result: "1-0 W", goals: 1, assists: 0, rating: 8.5, minutesPlayed: 90 },
      { date: "2026-03-15", opponent: "Sevilla", result: "3-1 W", goals: 2, assists: 0, rating: 9.5, minutesPlayed: 88 },
      { date: "2026-03-08", opponent: "Bayern Munich", result: "2-2 D", goals: 0, assists: 1, rating: 7.5, minutesPlayed: 90 },
      { date: "2026-03-01", opponent: "PSG", result: "1-0 W", goals: 1, assists: 0, rating: 9.0, minutesPlayed: 90 },
    ],
    careerHistory: [
      { club: "Monaco", from: 2016, to: 2018, appearances: 60, goals: 27, trophies: ["Ligue 1 2017"] },
      { club: "PSG", from: 2018, to: 2024, appearances: 308, goals: 256, trophies: ["Ligue 1 2019","Ligue 1 2020","Ligue 1 2022","Ligue 1 2023","Ligue 1 2024"] },
      { club: "Real Madrid", from: 2024, to: null, appearances: 70, goals: 40, trophies: [] },
    ],
    seasonStats: [
      { season: "2022-23", goals: 41, assists: 10, rating: 9.0, appearances: 43 },
      { season: "2023-24", goals: 44, assists: 10, rating: 9.2, appearances: 44 },
      { season: "2024-25", goals: 25, assists: 8, rating: 8.5, appearances: 35 },
      { season: "2025-26", goals: 22, assists: 10, rating: 9.1, appearances: 30 },
    ],
  },
  {
    id: 20, name: "Salah", team: "Liverpool", position: "FWD", price: 12.5, goals: 19, assists: 13, rating: 9.0,
    age: 33, nationality: "Egypt", passAccuracy: 81,
    form: ["W","W","D","W","L"], strengths: ["Left-foot curlers","Pace","Work rate","Consistency"], weaknesses: ["Age-related decline"],
    image: img("Salah"),
    recentMatches: [
      { date: "2026-03-30", opponent: "Man United", result: "2-0 W", goals: 1, assists: 1, rating: 9.0, minutesPlayed: 90 },
      { date: "2026-03-22", opponent: "Chelsea", result: "1-1 D", goals: 1, assists: 0, rating: 8.0, minutesPlayed: 90 },
      { date: "2026-03-15", opponent: "Arsenal", result: "3-1 W", goals: 2, assists: 0, rating: 9.5, minutesPlayed: 90 },
      { date: "2026-03-08", opponent: "Wolves", result: "1-0 W", goals: 0, assists: 1, rating: 7.5, minutesPlayed: 85 },
      { date: "2026-03-01", opponent: "Tottenham", result: "0-1 L", goals: 0, assists: 0, rating: 6.0, minutesPlayed: 90 },
    ],
    careerHistory: [
      { club: "Basel", from: 2012, to: 2014, appearances: 47, goals: 9, trophies: ["Swiss Super League 2013"] },
      { club: "Chelsea", from: 2014, to: 2016, appearances: 19, goals: 2, trophies: [] },
      { club: "Roma", from: 2016, to: 2017, appearances: 83, goals: 34, trophies: [] },
      { club: "Liverpool", from: 2017, to: null, appearances: 380, goals: 210, trophies: ["Champions League 2019","Premier League 2020"] },
    ],
    seasonStats: [
      { season: "2022-23", goals: 19, assists: 12, rating: 8.5, appearances: 38 },
      { season: "2023-24", goals: 18, assists: 10, rating: 8.4, appearances: 32 },
      { season: "2024-25", goals: 17, assists: 11, rating: 8.6, appearances: 35 },
      { season: "2025-26", goals: 19, assists: 13, rating: 9.0, appearances: 30 },
    ],
  },
  {
    id: 21, name: "Vinicius Jr", team: "Real Madrid", position: "FWD", price: 11.0, goals: 15, assists: 7, rating: 8.7,
    age: 25, nationality: "Brazil", passAccuracy: 78,
    form: ["W","D","W","W","W"], strengths: ["Explosive pace","Dribbling","Flair","1v1 ability"], weaknesses: ["Decision-making","Diving criticism"],
    image: img("Vinicius Jr"),
    recentMatches: [
      { date: "2026-03-30", opponent: "Barcelona", result: "2-1 W", goals: 0, assists: 1, rating: 8.0, minutesPlayed: 90 },
      { date: "2026-03-22", opponent: "Atletico", result: "1-0 W", goals: 0, assists: 0, rating: 7.5, minutesPlayed: 90 },
      { date: "2026-03-15", opponent: "Sevilla", result: "3-1 W", goals: 1, assists: 1, rating: 9.0, minutesPlayed: 85 },
      { date: "2026-03-08", opponent: "Bayern Munich", result: "2-2 D", goals: 1, assists: 0, rating: 8.5, minutesPlayed: 90 },
      { date: "2026-03-01", opponent: "PSG", result: "1-0 W", goals: 0, assists: 1, rating: 8.0, minutesPlayed: 90 },
    ],
    careerHistory: [
      { club: "Flamengo", from: 2017, to: 2018, appearances: 37, goals: 5, trophies: [] },
      { club: "Real Madrid", from: 2018, to: null, appearances: 280, goals: 80, trophies: ["Champions League 2022","Champions League 2024","La Liga 2022","La Liga 2024"] },
    ],
    seasonStats: [
      { season: "2022-23", goals: 11, assists: 9, rating: 8.2, appearances: 38 },
      { season: "2023-24", goals: 24, assists: 11, rating: 9.0, appearances: 39 },
      { season: "2024-25", goals: 16, assists: 8, rating: 8.5, appearances: 35 },
      { season: "2025-26", goals: 15, assists: 7, rating: 8.7, appearances: 30 },
    ],
  },
  {
    id: 22, name: "Kane", team: "Bayern Munich", position: "FWD", price: 11.5, goals: 24, assists: 9, rating: 9.0,
    age: 32, nationality: "England", passAccuracy: 82,
    form: ["W","W","W","D","W"], strengths: ["Clinical finishing","Hold-up play","Passing","Penalties"], weaknesses: ["Pace decline"],
    image: img("Kane"),
    recentMatches: [
      { date: "2026-03-30", opponent: "Leverkusen", result: "1-2 L", goals: 1, assists: 0, rating: 7.5, minutesPlayed: 90 },
      { date: "2026-03-22", opponent: "Dortmund", result: "3-1 W", goals: 2, assists: 0, rating: 9.5, minutesPlayed: 90 },
      { date: "2026-03-15", opponent: "Leipzig", result: "2-0 W", goals: 1, assists: 1, rating: 8.5, minutesPlayed: 85 },
      { date: "2026-03-08", opponent: "Frankfurt", result: "2-2 D", goals: 1, assists: 1, rating: 8.0, minutesPlayed: 90 },
      { date: "2026-03-01", opponent: "Stuttgart", result: "4-0 W", goals: 2, assists: 1, rating: 9.2, minutesPlayed: 78 },
    ],
    careerHistory: [
      { club: "Tottenham", from: 2011, to: 2023, appearances: 435, goals: 280, trophies: [] },
      { club: "Bayern Munich", from: 2023, to: null, appearances: 110, goals: 80, trophies: ["Bundesliga 2024"] },
    ],
    seasonStats: [
      { season: "2022-23", goals: 30, assists: 3, rating: 8.8, appearances: 38 },
      { season: "2023-24", goals: 44, assists: 12, rating: 9.2, appearances: 44 },
      { season: "2024-25", goals: 28, assists: 10, rating: 8.9, appearances: 36 },
      { season: "2025-26", goals: 24, assists: 9, rating: 9.0, appearances: 30 },
    ],
  },
  {
    id: 23, name: "Osimhen", team: "Napoli", position: "FWD", price: 10.5, goals: 18, assists: 4, rating: 8.5,
    age: 27, nationality: "Nigeria", passAccuracy: 72,
    form: ["W","L","W","W","D"], strengths: ["Movement","Finishing","Aerial duels","Pressing"], weaknesses: ["Inconsistent link-up","Temperament"],
    image: img("Osimhen"),
    recentMatches: [
      { date: "2026-03-30", opponent: "Juventus", result: "2-0 W", goals: 2, assists: 0, rating: 9.2, minutesPlayed: 90 },
      { date: "2026-03-22", opponent: "Inter Milan", result: "1-3 L", goals: 1, assists: 0, rating: 7.0, minutesPlayed: 90 },
      { date: "2026-03-15", opponent: "Milan", result: "2-1 W", goals: 1, assists: 1, rating: 8.5, minutesPlayed: 88 },
      { date: "2026-03-08", opponent: "Roma", result: "3-0 W", goals: 1, assists: 0, rating: 8.0, minutesPlayed: 90 },
      { date: "2026-03-01", opponent: "Lazio", result: "1-1 D", goals: 0, assists: 0, rating: 6.5, minutesPlayed: 90 },
    ],
    careerHistory: [
      { club: "Lille", from: 2019, to: 2020, appearances: 38, goals: 18, trophies: ["Ligue 1 2021"] },
      { club: "Napoli", from: 2020, to: null, appearances: 180, goals: 90, trophies: ["Serie A 2023"] },
    ],
    seasonStats: [
      { season: "2022-23", goals: 26, assists: 5, rating: 8.8, appearances: 32 },
      { season: "2023-24", goals: 15, assists: 3, rating: 7.8, appearances: 25 },
      { season: "2024-25", goals: 20, assists: 4, rating: 8.3, appearances: 34 },
      { season: "2025-26", goals: 18, assists: 4, rating: 8.5, appearances: 30 },
    ],
  },
  {
    id: 24, name: "Lamine Yamal", team: "Barcelona", position: "FWD", price: 9.0, goals: 10, assists: 12, rating: 8.6,
    age: 18, nationality: "Spain", passAccuracy: 83,
    form: ["W","W","W","D","W"], strengths: ["Prodigy talent","Dribbling","Vision","Fearlessness"], weaknesses: ["Physicality","Stamina"],
    image: img("Lamine Yamal"),
    recentMatches: [
      { date: "2026-03-30", opponent: "Real Madrid", result: "1-2 L", goals: 1, assists: 0, rating: 8.0, minutesPlayed: 90 },
      { date: "2026-03-22", opponent: "Atletico", result: "2-0 W", goals: 0, assists: 2, rating: 8.8, minutesPlayed: 85 },
      { date: "2026-03-15", opponent: "Villarreal", result: "3-0 W", goals: 1, assists: 1, rating: 9.0, minutesPlayed: 80 },
      { date: "2026-03-08", opponent: "Sevilla", result: "0-0 D", goals: 0, assists: 0, rating: 7.0, minutesPlayed: 75 },
      { date: "2026-03-01", opponent: "Valencia", result: "4-1 W", goals: 2, assists: 1, rating: 9.5, minutesPlayed: 82 },
    ],
    careerHistory: [
      { club: "Barcelona", from: 2023, to: null, appearances: 110, goals: 28, trophies: ["La Liga 2025"] },
    ],
    seasonStats: [
      { season: "2023-24", goals: 7, assists: 10, rating: 8.2, appearances: 37 },
      { season: "2024-25", goals: 12, assists: 14, rating: 8.5, appearances: 42 },
      { season: "2025-26", goals: 10, assists: 12, rating: 8.6, appearances: 30 },
    ],
  },
];

export const getPlayers = async (): Promise<Player[]> => {
  await new Promise((r) => setTimeout(r, 400));
  return PLAYERS;
};

export const getPlayerById = async (id: number): Promise<Player | undefined> => {
  await new Promise((r) => setTimeout(r, 200));
  return PLAYERS.find((p) => p.id === id);
};

