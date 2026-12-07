import { assetUrl } from '@/lib/assets';

export type ClientLogo = {
  id: string;
  name: string;
  src: string;
  /** Light or white artwork that disappears on the pale ticker. */
  onDark?: boolean;
};

/**
 * John's approved client list (email of 19 Aug 2026 / Notion task).
 * Kept in full even when the ticker uses a representative mix.
 */
export const approvedClientNames = [
  'The Lions (AFL)',
  'Cabra Club Resort',
  'Bankstown Sports',
  'Gosford RSL',
  "Chatswood RSL, including Yogi's",
  "Taffey's / The Oaks Hotel Neutral Bay",
  'Mulwala Water Ski Club',
  'Dubbo Golf Club',
  'Corrimal RSL',
  'Ettalong Diggers',
  'Doylo Lifestyle Group',
  'The Coast Golf Club',
  'Ballina RSL',
  'Broken Hill Musicians Club',
  'South Tweed Sports',
  'Toukley RSL',
  'Club Sapphire',
  'East Maitland Bowling Club',
  'St Georges Basin Country Club',
  'Corowa RSL',
  'Kiama Golf Club',
  'Twin Towns',
  'Wests Ashfield',
  'Long Reef Golf Club',
  'Narromine USMC',
  'Souths Juniors',
  'Strathfield Sports',
  'Karuah Ex-Services',
  'Club Mosman',
  'Pottsville Sports',
  'Pittwater RSL',
  'Manly Leagues Club',
  'Greta Workers',
  'West Wyalong Ex-Services',
  'Easts Leagues Club',
  'Mollymook Golf Club',
  'Briars Sports',
  'Milton Ulladulla Ex Servos',
  'Lightning Ridge Bowling Club',
  'Norths Leagues',
  'Bondi Icebergs Club',
  'Southern Cross Club Canberra',
  'Fraternity Club',
  'Vikings Group Canberra',
  'Moorebank Sports',
  'Belmont 16s',
  'Parramatta Leagues Club',
  'Burwood RSL',
  'Club Mudgee',
  'Brothers Cairns',
  'ClubsNSW, Corporate Partner',
  'CMAA, Sponsorship',
  'Austral Bowling Club',
  'Box Hill RSL',
  'Massey Park Golf Club',
  'Oak Point Golf Club',
  'St Marys Diggers & Band Club',
] as const;

/**
 * Representative mix for the homepage ticker.
 * Official-site logos only; names follow John's approved punctuation.
 * Excluded from the strip (still on the full list above):
 * missing official marks, ambiguous sourcing, unusable files, and the Cabra
 * file which resolved to a Novotel wordmark rather than the club mark.
 */
const tickerClientEntries: ClientLogo[] = [
  { id: 'lions-afl', name: 'The Lions (AFL)', src: '/clients/lions-afl.svg' },
  { id: 'bankstown-sports', name: 'Bankstown Sports', src: '/clients/bankstown-sports.webp', onDark: true },
  { id: 'gosford-rsl', name: 'Gosford RSL', src: '/clients/gosford-rsl.svg' },
  { id: 'chatswood-rsl', name: "Chatswood RSL, including Yogi's", src: '/clients/chatswood-rsl.webp', onDark: true },
  { id: 'oaks-taffeys', name: "Taffey's / The Oaks Hotel Neutral Bay", src: '/clients/oaks-taffeys.webp' },
  { id: 'mulwala-water-ski-club', name: 'Mulwala Water Ski Club', src: '/clients/mulwala-water-ski-club.webp' },
  { id: 'corrimal-rsl', name: 'Corrimal RSL', src: '/clients/corrimal-rsl.webp', onDark: true },
  { id: 'ettalong-diggers', name: 'Ettalong Diggers', src: '/clients/ettalong-diggers.webp' },
  { id: 'the-coast-golf-club', name: 'The Coast Golf Club', src: '/clients/the-coast-golf-club.webp', onDark: true },
  { id: 'ballina-rsl', name: 'Ballina RSL', src: '/clients/ballina-rsl.webp', onDark: true },
  { id: 'broken-hill-musicians-club', name: 'Broken Hill Musicians Club', src: '/clients/broken-hill-musicians-club.webp' },
  { id: 'south-tweed-sports', name: 'South Tweed Sports', src: '/clients/south-tweed-sports.webp' },
  { id: 'toukley-rsl', name: 'Toukley RSL', src: '/clients/toukley-rsl.webp' },
  { id: 'club-sapphire', name: 'Club Sapphire', src: '/clients/club-sapphire.webp' },
  { id: 'corowa-rsl', name: 'Corowa RSL', src: '/clients/corowa-rsl.webp' },
  { id: 'kiama-golf-club', name: 'Kiama Golf Club', src: '/clients/kiama-golf-club.webp' },
  { id: 'twin-towns', name: 'Twin Towns', src: '/clients/twin-towns-group.svg', onDark: true },
  { id: 'long-reef-golf-club', name: 'Long Reef Golf Club', src: '/clients/long-reef-golf-club.webp' },
  { id: 'narromine-usmc', name: 'Narromine USMC', src: '/clients/narromine-usmc.webp' },
  { id: 'souths-juniors', name: 'Souths Juniors', src: '/clients/souths-juniors.webp' },
  { id: 'strathfield-sports', name: 'Strathfield Sports', src: '/clients/strathfield-sports.webp', onDark: true },
  { id: 'karuah-ex-services', name: 'Karuah Ex-Services', src: '/clients/karuah-ex-services.webp' },
  { id: 'club-mosman', name: 'Club Mosman', src: '/clients/club-mosman.svg' },
  { id: 'pottsville-sports', name: 'Pottsville Sports', src: '/clients/pottsville-sports.webp' },
  { id: 'pittwater-rsl', name: 'Pittwater RSL', src: '/clients/pittwater-rsl.svg', onDark: true },
  { id: 'manly-leagues-club', name: 'Manly Leagues Club', src: '/clients/manly-leagues-club.webp' },
  { id: 'west-wyalong-ex-services', name: 'West Wyalong Ex-Services', src: '/clients/club-west-wyalong.webp' },
  { id: 'mollymook-golf-club', name: 'Mollymook Golf Club', src: '/clients/mollymook-golf-club.webp' },
  { id: 'briars-sports', name: 'Briars Sports', src: '/clients/briars-sports.webp', onDark: true },
  { id: 'milton-ulladulla-ex-servos', name: 'Milton Ulladulla Ex Servos', src: '/clients/milton-ulladulla-ex-servos.webp', onDark: true },
  { id: 'lightning-ridge-bowling-club', name: 'Lightning Ridge Bowling Club', src: '/clients/lightning-ridge-bowling-club.webp' },
  { id: 'norths-leagues', name: 'Norths Leagues', src: '/clients/norths-leagues.svg' },
  { id: 'bondi-icebergs-club', name: 'Bondi Icebergs Club', src: '/clients/bondi-icebergs-club.webp', onDark: true },
  { id: 'southern-cross-club-canberra', name: 'Southern Cross Club Canberra', src: '/clients/southern-cross-club-canberra.svg', onDark: true },
  { id: 'fraternity-club', name: 'Fraternity Club', src: '/clients/fraternity-club.webp' },
  { id: 'vikings-group-canberra', name: 'Vikings Group Canberra', src: '/clients/vikings-group-canberra.webp' },
  { id: 'moorebank-sports', name: 'Moorebank Sports', src: '/clients/moorebank-sports.webp', onDark: true },
  { id: 'belmont-16s', name: 'Belmont 16s', src: '/clients/belmont-16s.webp' },
  { id: 'parramatta-leagues-club', name: 'Parramatta Leagues Club', src: '/clients/parramatta-leagues-club.webp' },
  { id: 'burwood-rsl', name: 'Burwood RSL', src: '/clients/burwood-rsl.webp' },
  { id: 'brothers-cairns', name: 'Brothers Cairns', src: '/clients/brothers-cairns.webp', onDark: true },
  { id: 'clubsnsw', name: 'ClubsNSW, Corporate Partner', src: '/clients/clubsnsw.webp' },
  { id: 'cmaa', name: 'CMAA, Sponsorship', src: '/clients/cmaa.svg' },
  { id: 'austral-bowling-club', name: 'Austral Bowling Club', src: '/clients/austral-bowling-club.webp' },
  { id: 'box-hill-rsl', name: 'Box Hill RSL', src: '/clients/box-hill-rsl.webp', onDark: true },
  { id: 'massey-park-golf-club', name: 'Massey Park Golf Club', src: '/clients/massey-park-golf-club.webp', onDark: true },
  { id: 'oak-point-golf-club', name: 'Oak Point Golf Club', src: '/clients/oak-point-golf-club.webp', onDark: true },
  { id: 'st-marys-diggers-band-club', name: 'St Marys Diggers & Band Club', src: '/clients/st-marys-diggers-band-club.webp', onDark: true },
];

export const tickerClients: ClientLogo[] = tickerClientEntries.map((client) => ({
  ...client,
  src: assetUrl(client.src),
}));
