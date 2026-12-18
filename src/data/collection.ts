import playerContent from '../content/players.json';

export type Player = {
  slug: string;
  name: string;
  kicker: string;
  role: string;
  years: string;
  bio: string;
  achievements: string[];
  portrait?: string;
  caseSlug: string;
  caseNumber: string;
  row: number;
  column: number;
  contentStatus: 'source-ready' | 'placeholder' | 'needs-review';
  sourceUrl?: string;
  crop: { x: number; y: number; width: number; height: number };
  fullName?: string;
  birthDate?: string;
  deathDate?: string;
  teams?: string[];
  careerStory?: string;
  hallOfFame?: { organization: string; inductionYear: number };
  careerStats?: { label: string; value: string }[];
  portraitUrl?: string;
  plaqueUrl?: string;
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

export const cases: CaseRecord[] = [
  { slug: 'the-immortals', number: '01', title: 'The Immortals', subtitle: 'The game’s enduring icons', image: '/images/cases/case-06-immortals.jpg', description: 'The names that live in the permanent memory of the sport—champions, originals, and impossible standards.', count: 25, featured: ['Cal Ripken Jr.', 'Derek Jeter', 'Rickey Henderson', 'Ichiro Suzuki', 'Ken Griffey Jr.'] },
  { slug: 'pioneers-and-negro-leagues', number: '02', title: 'Pioneers & Negro Leagues Legends', subtitle: 'The game expanded', image: '/images/cases/case-04-pioneers.jpg', description: 'A case honoring the innovators, trailblazers, and legends whose excellence widened baseball’s horizon.', count: 25, featured: ['Connie Mack', 'Joe Sewell', 'Bill Terry', 'Billy Herman', 'Rick Ferrell'] },
  { slug: 'golden-age', number: '03', title: 'The Golden Age', subtitle: '1940s–1960s', image: '/images/cases/case-01-golden-age.jpg', description: 'A gallery of the stars who shaped the postwar game and made baseball a national language.', count: 25, featured: ['Early Wynn', 'George Kell', 'Bob Lemon', 'Jim Bunning', 'Robin Roberts'] },
  { slug: 'stars-of-the-60s-80s', number: '04', title: 'The Stars', subtitle: '1960s–1980s', image: '/images/cases/case-05-stars.jpg', description: 'A brilliant mid-century constellation of power, personality, and the players who defined the broadcast era.', count: 25, featured: ['Jim Kaat', 'Jack Morris', 'Steve Carlton', 'Fergie Jenkins', 'Don Drysdale'] },
  { slug: 'modern-and-international', number: '05', title: 'Modern Superstars', subtitle: 'International icons', image: '/images/cases/case-03-modern-superstars.jpg', description: 'The contemporary game in full color: global stars, durable aces, and a new generation of immortals.', count: 25, featured: ['CC Sabathia', 'Mike Mussina', 'Tom Glavine', 'John Smoltz', 'Roger Clemens'] },
  { slug: 'masters-of-the-mound', number: '06', title: 'Masters of the Mound', subtitle: 'Leaders of the game', image: '/images/cases/case-02-masters-of-the-mound.jpg', description: 'A study in command, strategy, and the men who gave the pitcher’s craft its vocabulary.', count: 25, featured: ['Doug Harvey', 'Jocko Conlan', 'Happy Chandler', 'Bud Selig', 'Leo Durocher'] }
];

export const players = playerContent as Player[];

export const getPlayer = (slug: string) => players.find((player) => player.slug === slug);
export const getCase = (slug: string) => cases.find((item) => item.slug === slug);
