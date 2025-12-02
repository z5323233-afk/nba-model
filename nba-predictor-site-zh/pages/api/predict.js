export default function handler(req, res) {
  const { teamA, teamB } = req.body;

  const teamA_winrate = Math.round(Math.random() * 100);
  const teamB_winrate = 100 - teamA_winrate;

  res.status(200).json({ teamA_winrate, teamB_winrate });
}
