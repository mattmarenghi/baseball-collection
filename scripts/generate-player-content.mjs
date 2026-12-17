import { mkdir, writeFile } from 'node:fs/promises';

const cases = [
  ['golden-age', '01', 'The Golden Age', ['Ralph Kiner', 'George Kell', 'Bob Lemon', 'Jim Bunning', 'Robin Roberts']],
  ['masters-of-the-mound', '02', 'Masters of the Mound', ['Doug Harvey', 'Jocko Conlan', 'Happy Chandler', 'Bud Selig', 'Leo Durocher']],
  ['modern-and-international', '03', 'Modern Superstars', ['CC Sabathia', 'Mike Mussina', 'Tom Glavine', 'John Smoltz', 'Roger Clemens']],
  ['pioneers-and-negro-leagues', '04', 'Pioneers & Negro Leagues Legends', ['Identification in progress', 'Nameplates to be confirmed']],
  ['stars-of-the-60s-80s', '05', 'The Stars', ['Hoyt Wilhelm', 'Jack Morris', 'Steve Carlton', 'Dennis Eckersley', 'Don Drysdale']],
  ['the-immortals', '06', 'The Immortals', ['Cal Ripken Jr.', 'Derek Jeter', 'Rickey Henderson', 'Pedro Martínez', 'Ken Griffey Jr.']]
];

const known = {
  'CC Sabathia': { kicker: 'Modern era', role: 'Left-handed pitcher', years: '2001–2019', bio: 'A commanding left-hander whose durability, competitiveness, and late-career reinvention made him one of his generation’s defining pitchers.', achievements: ['2007 American League Cy Young Award', 'Six-time All-Star', '2009 World Series champion'], sourceUrl: 'https://baseballhall.org/hall-of-famers/sabathia-cc' },
  'Tom Glavine': { kicker: 'Modern era', role: 'Left-handed pitcher', years: '1987–2008', bio: 'The precise, poised ace of Atlanta’s great rotation, Glavine built a career on changing speeds, locating the fastball, and competing deep into games.', achievements: ['1995 World Series MVP', 'Two-time National League Cy Young Award', 'Ten-time All-Star'], sourceUrl: 'https://baseballhall.org/hall-of-famers/glavine-tom' },
  'Rickey Henderson': { kicker: 'The immortals', role: 'Left fielder', years: '1979–2003', bio: 'Baseball’s ultimate table-setter, Henderson combined an electric leadoff presence with unmatched baserunning instinct and a career-long appetite for the big moment.', achievements: ['1990 American League MVP', 'Ten-time All-Star', 'Baseball’s all-time stolen-base leader'], sourceUrl: 'https://baseballhall.org/hall-of-famers/henderson-rickey' }
};

const slugify = (value) => value.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const records = [];
for (const [caseSlug, caseNumber, caseTitle, featured] of cases) {
  for (let index = 0; index < 25; index += 1) {
    const row = Math.floor(index / 5) + 1;
    const column = (index % 5) + 1;
    const displayName = row === 1 ? featured[column - 1] : undefined;
    const source = displayName && known[displayName];
    const isNamed = Boolean(displayName && !displayName.toLowerCase().includes('identification'));
    records.push({
      slug: source ? slugify(displayName) : `${caseSlug}-${row}-${column}-pending`,
      name: displayName || `Identification pending — Case ${caseNumber} / Row ${row} / Position ${column}`,
      kicker: source?.kicker || `${caseTitle} · case ${caseNumber}`,
      role: source?.role || 'Collection record pending confirmation',
      years: source?.years || 'Physical label under review',
      bio: source?.bio || 'This placeholder preserves a physical position in the display case. The player identification and biography will be added after the nameplate is confirmed.',
      achievements: source?.achievements || ['Identification pending', 'Career notes pending', 'Collection details pending'],
      sourceUrl: source?.sourceUrl || null,
      caseSlug,
      caseNumber,
      row,
      column,
      contentStatus: source ? 'source-ready' : isNamed ? 'needs-review' : 'placeholder'
    });
  }
}

await mkdir('src/content', { recursive: true });
await writeFile('src/content/players.json', `${JSON.stringify(records, null, 2)}\n`);
