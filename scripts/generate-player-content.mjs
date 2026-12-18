import { mkdir, writeFile } from 'node:fs/promises';

const cases = [
  ['the-immortals', '01', 'The Immortals', ['Cal Ripken Jr.', 'Derek Jeter', 'Rickey Henderson', 'Ichiro Suzuki', 'Ken Griffey Jr.', 'George Brett', 'Mike Schmidt', 'Johnny Bench', 'Reggie Jackson', 'Tony Gwynn', 'Joe DiMaggio', 'Ted Williams', 'Willie Mays', 'Mickey Mantle', 'Hank Aaron', 'Frank Robinson', 'Stan Musial', 'Sandy Koufax', 'Bob Gibson', 'Nolan Ryan', 'Greg Maddux', 'Pedro Martínez', 'Tom Seaver', 'Randy Johnson', 'Mariano Rivera']],
  ['pioneers-and-negro-leagues', '02', 'Pioneers & Negro Leagues Legends', ['Connie Mack', 'Joe Sewell', 'Bill Terry', 'Billy Herman', 'Rick Ferrell', 'Lefty Gomez', 'Carl Hubbell', 'Johnny Mize', 'Luke Appling', 'Bill Dickey', 'Judy Johnson', 'Cool Papa Bell', 'Buck Leonard', "Buck O'Neil", 'Leon Day', 'Ray Dandridge', 'Larry Doby', 'Monte Irvin', 'Minnie Miñoso', 'Lou Boudreau', 'Bobby Doerr', 'Enos Slaughter', 'Phil Rizzuto', 'Red Schoendienst', 'Ralph Kiner']],
  ['golden-age', '03', 'The Golden Age', ['Early Wynn', 'George Kell', 'Bob Lemon', 'Jim Bunning', 'Robin Roberts', 'Richie Ashburn', 'Luis Aparicio', 'Pee Wee Reese', 'Bill Mazeroski', 'Duke Snider', 'Eddie Mathews', 'Roy Campanella', 'Yogi Berra', 'Al Kaline', 'Ernie Banks', 'Orlando Cepeda', 'Harmon Killebrew', 'Brooks Robinson', 'Carl Yastrzemski', 'Willie McCovey', 'Juan Marichal', 'Warren Spahn', 'Whitey Ford', 'Bob Feller', 'Billy Williams']],
  ['stars-of-the-60s-80s', '04', 'The Stars', ['Jim Kaat', 'Jack Morris', 'Steve Carlton', 'Fergie Jenkins', 'Don Drysdale', 'Tony Oliva', 'Tony Pérez', 'Dave Parker', 'Ron Santo', 'Ted Simmons', 'Joe Morgan', 'Rod Carew', 'Robin Yount', 'Eddie Murray', 'Paul Molitor', 'Willie Stargell', 'Lou Brock', 'Pete Rose', 'Dave Winfield', 'Wade Boggs', 'Gary Carter', 'Carlton Fisk', 'Ryne Sandberg', 'Andre Dawson', 'Jim Rice']],
  ['modern-and-international', '05', 'Modern Superstars', ['CC Sabathia', 'Mike Mussina', 'Tom Glavine', 'John Smoltz', 'Roger Clemens', 'Barry Larkin', 'Alan Trammell', 'Ozzie Smith', 'Roberto Alomar', 'Tim Raines', 'Chipper Jones', 'Barry Bonds', 'Frank Thomas', 'Miguel Cabrera', 'Jeff Bagwell', 'Kirby Puckett', 'Vladimir Guerrero', 'Larry Walker', 'Fred McGriff', 'Jim Thome', 'Iván Rodríguez', 'Mike Piazza', 'Edgar Martínez', 'Harold Baines', 'Sadaharu Oh']],
  ['masters-of-the-mound', '06', 'Masters of the Mound', ['Doug Harvey', 'Jocko Conlan', 'Happy Chandler', 'Bud Selig', 'Leo Durocher', 'Dick Williams', 'Whitey Herzog', 'Tommy Lasorda', 'Bobby Cox', 'Earl Weaver', 'Tony La Russa', 'Joe Torre', 'Dennis Eckersley', 'Goose Gossage', 'Rollie Fingers', 'Hoyt Wilhelm', 'Lee Smith', 'Trevor Hoffman', 'Bruce Sutter', 'Catfish Hunter', 'Bert Blyleven', 'Don Sutton', 'Jim Palmer', 'Gaylord Perry', 'Phil Niekro']]
];

const known = {
  'CC Sabathia': { kicker: 'Modern era', role: 'Left-handed pitcher', years: '2001–2019', bio: 'A commanding left-hander whose durability, competitiveness, and late-career reinvention made him one of his generation’s defining pitchers.', achievements: ['2007 American League Cy Young Award', 'Six-time All-Star', '2009 World Series champion'], sourceUrl: 'https://baseballhall.org/hall-of-famers/sabathia-cc' },
  'Tom Glavine': { kicker: 'Modern era', role: 'Left-handed pitcher', years: '1987–2008', bio: 'The precise, poised ace of Atlanta’s great rotation, Glavine built a career on changing speeds, locating the fastball, and competing deep into games.', achievements: ['1995 World Series MVP', 'Two-time National League Cy Young Award', 'Ten-time All-Star'], sourceUrl: 'https://baseballhall.org/hall-of-famers/glavine-tom' },
  'Rickey Henderson': { kicker: 'The immortals', role: 'Left fielder', years: '1979–2003', bio: 'Baseball’s ultimate table-setter, Henderson combined an electric leadoff presence with unmatched baserunning instinct and a career-long appetite for the big moment.', achievements: ['1990 American League MVP', 'Ten-time All-Star', 'Baseball’s all-time stolen-base leader'], sourceUrl: 'https://baseballhall.org/hall-of-famers/henderson-rickey' }
};

const slugify = (value) => value.normalize('NFKD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const records = [];
for (const [caseSlug, caseNumber, caseTitle, featured] of cases) {
  for (let index = 0; index < 25; index += 1) {
    const row = Math.floor(index / 5) + 1;
    const column = (index % 5) + 1;
    const displayName = featured[index];
    const source = displayName && known[displayName];
    const isNamed = Boolean(displayName && !displayName.toLowerCase().includes('identification'));
    records.push({
      slug: isNamed ? slugify(displayName) : `${caseSlug}-${row}-${column}-pending`,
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
