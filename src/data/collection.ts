export type Player = {
  slug: string;
  name: string;
  kicker: string;
  role: string;
  years: string;
  bio: string;
  achievements: string[];
  portrait?: string;
};

export type CaseRecord = {
  slug: string;
  number: string;
  title: string;
  subtitle: string;
  image: string;
  description: string;
  count: number;
  featured: string[];
};

export const players: Player[] = [
  {
    slug: 'cc-sabathia', name: 'CC Sabathia', kicker: 'Modern era', role: 'Left-handed pitcher', years: '2001–2019',
    bio: 'A commanding left-hander whose durability, competitiveness, and late-career reinvention made him one of his generation’s defining pitchers.',
    achievements: ['2007 American League Cy Young Award', 'Six-time All-Star', '2009 World Series champion']
  },
  {
    slug: 'tom-glavine', name: 'Tom Glavine', kicker: 'Modern era', role: 'Left-handed pitcher', years: '1987–2008',
    bio: 'The precise, poised ace of Atlanta’s great rotation, Glavine built a career on changing speeds, locating the fastball, and competing deep into games.',
    achievements: ['1995 World Series MVP', 'Two-time National League Cy Young Award', 'Ten-time All-Star']
  },
  {
    slug: 'rickey-henderson', name: 'Rickey Henderson', kicker: 'The immortals', role: 'Left fielder', years: '1979–2003',
    bio: 'Baseball’s ultimate table-setter, Henderson combined an electric leadoff presence with unmatched baserunning instinct and a career-long appetite for the big moment.',
    achievements: ['1990 American League MVP', 'Ten-time All-Star', 'Baseball’s all-time stolen-base leader']
  }
];

export const cases: CaseRecord[] = [
  { slug: 'golden-age', number: '01', title: 'The Golden Age', subtitle: '1940s–1960s', image: '/images/cases/GOLDEN AGE 40-60.jpeg', description: 'A gallery of the stars who shaped the postwar game and made baseball a national language.', count: 25, featured: ['Ralph Kiner', 'George Kell', 'Bob Lemon', 'Jim Bunning', 'Robin Roberts'] },
  { slug: 'masters-of-the-mound', number: '02', title: 'Masters of the Mound', subtitle: 'Leaders of the game', image: '/images/cases/MASTERS OF MOUND AND LEADERS OF GAME.jpeg', description: 'A study in command, strategy, and the men who gave the pitcher’s craft its vocabulary.', count: 25, featured: ['Doug Harvey', 'Jocko Conlan', 'Happy Chandler', 'Bud Selig', 'Leo Durocher'] },
  { slug: 'modern-and-international', number: '03', title: 'Modern Superstars', subtitle: 'International icons', image: '/images/cases/MODERN AND INTERNATIONAL.jpeg', description: 'The contemporary game in full color: global stars, durable aces, and a new generation of immortals.', count: 25, featured: ['CC Sabathia', 'Mike Mussina', 'Tom Glavine', 'John Smoltz', 'Roger Clemens'] },
  { slug: 'pioneers-and-negro-leagues', number: '04', title: 'Pioneers & Negro Leagues Legends', subtitle: 'The game expanded', image: '/images/cases/PIONEERS AND NEGRO LEAGUERS.jpeg', description: 'A case honoring the innovators, trailblazers, and legends whose excellence widened baseball’s horizon.', count: 25, featured: ['Identification in progress', 'Nameplates to be confirmed'] },
  { slug: 'stars-of-the-60s-80s', number: '05', title: 'The Stars', subtitle: '1960s–1980s', image: '/images/cases/STARS OF 60-80.jpeg', description: 'A brilliant mid-century constellation of power, personality, and the players who defined the broadcast era.', count: 25, featured: ['Hoyt Wilhelm', 'Jack Morris', 'Steve Carlton', 'Dennis Eckersley', 'Don Drysdale'] },
  { slug: 'the-immortals', number: '06', title: 'The Immortals', subtitle: 'The game’s enduring icons', image: '/images/cases/THE IMMORTALS.jpeg', description: 'The names that live in the permanent memory of the sport—champions, originals, and impossible standards.', count: 25, featured: ['Cal Ripken Jr.', 'Derek Jeter', 'Rickey Henderson', 'Pedro Martínez', 'Ken Griffey Jr.'] }
];

export const getPlayer = (slug: string) => players.find((player) => player.slug === slug);
export const getCase = (slug: string) => cases.find((item) => item.slug === slug);
