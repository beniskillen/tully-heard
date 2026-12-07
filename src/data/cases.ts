import { assetUrl } from '@/lib/assets';
import gosfordImg from '@/assets/cases/gosford-rsl.jpeg';
import yogisImg from '@/assets/cases/yogis-chatswood.webp';
import mudgeeImg from '@/assets/cases/club-mudgee.webp';
import mudgeeLogo from '@/assets/logos/club-mudgee.svg';

export type FeaturedCase = {
  id: string;
  title: string;
  headline: string;
  intro: string;
  outcome: string;
  image: string;
  logo?: string;
  result: string;
};

export type MoreWorkItem = {
  title: string;
  body: string;
  logo?: string;
};

export const featuredCases: FeaturedCase[] = [
  {
    id: 'chatswood-rsl',
    title: 'Chatswood RSL / Yogi’s Sports Bar',
    headline: 'Repositioning the venue to attract new markets and drive business growth.',
    intro:
      "Part of a broader TH-led strategy to strengthen Chatswood RSL's existing business while attracting a younger audience through a contemporary sports bar and hospitality experience.",
    outcome:
      'The work strengthened the existing club business and delivered strong commercial results, while opening a contemporary hospitality offer for a younger audience.',
    image: yogisImg,
    logo: assetUrl('/clients/chatswood-rsl.webp'),
    result: 'New-market growth',
  },
  {
    id: 'gosford-rsl',
    title: 'Gosford RSL',
    headline: 'Setting the commercial direction for a major venue investment.',
    intro:
      "A TH-led strategy for Gosford RSL's redevelopment, testing how dining, events, sport and community spaces could strengthen the club's long-term business.",
    outcome:
      'The strategy gave the Board a clear commercial direction before committing to a major investment in the venue.',
    image: gosfordImg,
    logo: assetUrl('/clients/gosford-rsl.svg'),
    result: 'Major investment strategy',
  },
  {
    id: 'club-mudgee',
    title: 'Club Mudgee / The Hub Sports Bar',
    headline: 'Putting an existing space to work for the business.',
    intro:
      'The Hub Sports Bar gave an underused area of Club Mudgee a clearer commercial role, connecting sport and community use with day-to-day trade.',
    outcome:
      'An existing part of the club now contributes more directly to trade, rather than sitting underused.',
    image: mudgeeImg,
    logo: mudgeeLogo,
    result: 'Stronger use of the venue',
  },
];

/** Featured cases for the homepage carousel. */
export const homeCaseTeasers = featuredCases;

export const moreWork: MoreWorkItem[] = [
  {
    title: 'Austral Bowling Club – NSW',
    body: 'Independent commercial and financial feasibility assessment of a major clubhouse redevelopment, including gaming market analysis, review of architectural concepts, capital costs, development staging, and the Club\'s funding capacity.',
    logo: assetUrl('/clients/austral-bowling-club.webp'),
  },
  {
    title: 'Ballina RSL – NSW',
    body: 'Long-term club and property development strategy underpinned by member and non-member research, market analysis, and financial modelling. Subsequent engagements include strategic planning and financial feasibility assessments of major capital works.',
    logo: assetUrl('/clients/ballina-rsl.webp'),
  },
  {
    title: 'Bankstown Sports Club – NSW',
    body: 'Multiple engagements over many years covering group-wide strategic planning, consumer research, food and beverage concept development, venue positioning and commercial feasibility. Key projects include Bankstown Brewhouse, Birrong Sports, Lady Banks and the preliminary feasibility of the Flinders Centre commercial tower. Development and facilitation of several customised overseas industry study tours.',
    logo: assetUrl('/clients/bankstown-sports.webp'),
  },
  {
    title: 'Box Hill RSL – VIC',
    body: 'Long-term strategic and commercial planning focused on the Club\'s significant property assets and the changing nature of the surrounding precinct. Assessment of development opportunities, income diversification, and alternative commercial development models.',
    logo: assetUrl('/clients/box-hill-rsl.webp'),
  },
  {
    title: 'Brisbane Lions AFC – QLD',
    body: 'Independent feasibility assessment of the staged redevelopment of Lions@Springwood and a proposed new greenfield hospitality, gaming, and entertainment venue. Market analysis, venue positioning, gaming opportunities, financial modelling, and assessment of capital investment returns.',
    logo: assetUrl('/clients/lions-afl.svg'),
  },
  {
    title: 'Broken Hill Musicians Club – NSW',
    body: 'Venue repositioning and site development strategy, with a particular focus on sports bar and cinema concepts, creative direction, spatial planning and supporting financial projections.',
    logo: assetUrl('/clients/broken-hill-musicians-club.webp'),
  },
  {
    title: 'Brothers Leagues Group – Cairns, QLD',
    body: 'Development of food and beverage strategies for Brothers Leagues Club and Fuller Sports Club, including market research, venue positioning, financial modelling, and design advisory. Ongoing gaming advisory services covering performance analysis, product mix, gaming floor optimisation, and management support.',
    logo: assetUrl('/clients/brothers-cairns.webp'),
  },
  {
    title: 'Canberra Southern Cross Club – ACT',
    body: 'Repositioning and relaunch of Woden Central, independent assessment of the Tuggeranong redevelopment strategy and development of a commercial business case for the Yacht Club\'s functions and events offering.',
    logo: assetUrl('/clients/southern-cross-club-canberra.svg'),
  },
  {
    title: 'Club Mudgee – NSW',
    body: 'Long-term club and site development strategy supported by member and consumer research, financial modelling, and assessment of business diversification opportunities. Ongoing implementation advisory across successive stages of the Club\'s gaming and hospitality redevelopment.',
    logo: mudgeeLogo,
  },
  {
    title: 'Club Sapphire – NSW',
    body: 'Assessment of core business performance, with a particular focus on gaming, the competitive market, customer experience, and the commercial use of existing trading areas. Financial modelling to inform future capital investment priorities.',
    logo: assetUrl('/clients/club-sapphire.webp'),
  },
  {
    title: 'Club West Wyalong – NSW',
    body: 'Long-term development strategy across the Club\'s three venues, covering hospitality, golf, bowls, and accommodation. Member and market research, business unit performance reviews and financial modelling to determine future venue positioning and investment priorities.',
    logo: assetUrl('/clients/club-west-wyalong.webp'),
  },
  {
    title: 'Corrimal RSL – NSW',
    body: 'Development of the Club\'s strategic direction and staged premises redevelopment strategy, supported by financial feasibility assessment. Ongoing commercial and implementation advisory to assist management and the Board in delivering the agreed development priorities.',
    logo: assetUrl('/clients/corrimal-rsl.webp'),
  },
  {
    title: 'Ettalong Diggers – NSW',
    body: 'Independent business case assessment of the Club\'s catering operations, including industry benchmarking, menu and labour reviews, venue positioning, and financial projections. Subsequent strategic planning with the Board and management.',
    logo: assetUrl('/clients/ettalong-diggers.webp'),
  },
  {
    title: 'Lightning Ridge Bowling Club – NSW',
    body: 'Tourism-focused venue repositioning and business diversification strategy across two potential development sites, including consumer research, concept development, brand positioning, financial feasibility, and implementation planning.',
    logo: assetUrl('/clients/lightning-ridge-bowling-club.webp'),
  },
  {
    title: 'Long Reef Golf Club – NSW',
    body: 'Business performance assessment and long-term site development strategy supported by member research and financial modelling. Subsequent assessment of clubhouse redevelopment options, capital investment priorities, development staging, and funding capacity.',
    logo: assetUrl('/clients/long-reef-golf-club.webp'),
  },
  {
    title: 'Massey Park Golf Club – NSW',
    body: 'Independent commercial and financial feasibility assessment of the proposed clubhouse redevelopment, including projected trading performance, gaming opportunities, funding requirements, and the Club\'s capacity to service debt.',
    logo: assetUrl('/clients/massey-park-golf-club.webp'),
  },
  {
    title: 'Milton Ulladulla ExServos Club – NSW',
    body: 'Food and beverage-led venue positioning strategy based on consumer research, market segmentation, and competitor analysis. Concept development, brand positioning, and financial feasibility to inform master planning and future venue development.',
    logo: assetUrl('/clients/milton-ulladulla-ex-servos.webp'),
  },
  {
    title: 'Mollymook Golf Club – NSW',
    body: 'Independent financial assessments to inform the Club\'s long-term master planning and investment strategy. Review of capital works programs, potential property acquisitions, financial projections, and the Club\'s investment capacity.',
    logo: assetUrl('/clients/mollymook-golf-club.webp'),
  },
  {
    title: 'Moorebank Sports Club – NSW',
    body: 'Long-term club and site development strategy, including assessment of alternative development options, future land use, capital investment priorities, and financial modelling to inform the Club\'s master planning process.',
    logo: assetUrl('/clients/moorebank-sports.webp'),
  },
  {
    title: 'Mulwala Water Ski Club – NSW',
    body: 'Multiple engagements covering growth strategy, financial performance, business improvement, and long-term strategic planning. Ongoing commercial and implementation advisory to support the Club\'s staged redevelopment and capital investment program.',
    logo: assetUrl('/clients/mulwala-water-ski-club.webp'),
  },
  {
    title: 'Narromine USMC – NSW',
    body: 'Independent business case assessment for the refurbishment of the Club\'s gaming and bar facilities, including financial health, architectural layout, operational efficiencies, capital investment requirements, and projected returns.',
    logo: assetUrl('/clients/narromine-usmc.webp'),
  },
  {
    title: 'Oak Point Golf Club – NSW',
    body: 'Financial strategy and strategic planning following the amalgamation of Kogarah and Liverpool Golf Clubs, including financial modelling, membership analysis, capital investment priorities, and development of the Board\'s long-term strategic direction.',
    logo: assetUrl('/clients/oak-point-golf-club.webp'),
  },
  {
    title: 'Parramatta Leagues Club – NSW',
    body: 'Strategic and commercial advisory supporting the development of the Parramatta Live precinct. Independent master plan assessment focused on core business performance, venue layout, competitive positioning, customer experience, and financial modelling.',
    logo: assetUrl('/clients/parramatta-leagues-club.webp'),
  },
  {
    title: 'South Tweed Sports Club – NSW',
    body: 'Strategic planning with the Board and management, drawing on existing market research, master planning, and capital investment priorities. Development of an implementation plan with defined actions, delivery timeframes, and accountabilities.',
    logo: assetUrl('/clients/south-tweed-sports.webp'),
  },
  {
    title: 'St Marys Diggers & Band Club – NSW',
    body: 'Long-term development strategies for both club sites following amalgamation. Extensive member and non-member research, demographic analysis, business intelligence, and financial modelling to inform future site offerings, capital investment, and commercial master planning.',
    logo: assetUrl('/clients/st-marys-diggers-band-club.webp'),
  },
  {
    title: 'Strathfield Sports Club – NSW',
    body: 'Food and beverage positioning strategies for the Club\'s ground and first-floor trading areas, including consumer research, market segmentation, concept development, brand positioning, financial feasibility, and operational planning.',
    logo: assetUrl('/clients/strathfield-sports.webp'),
  },
  {
    title: 'The Coast Golf Club – NSW',
    body: 'Independent assessment of the Club\'s proposed master plan and future business model, including alternative operating scenarios, financial modelling, capital investment requirements, development staging, and projected investment returns.',
    logo: assetUrl('/clients/the-coast-golf-club.webp'),
  },
  {
    title: 'The Fraternity Club – NSW',
    body: 'Independent business case assessment covering financial health, industry benchmarking, gaming performance, and alternative capital investment options. Commercial recommendations to improve core business performance and returns on future investment.',
    logo: assetUrl('/clients/fraternity-club.webp'),
  },
  {
    title: 'Twin Towns Group – NSW',
    body: 'Long-term club and site development strategy for Club Banora, supported by extensive member and non-member research, demographic analysis, assessment of alternative land uses and financial modelling to inform commercial master planning and capital investment decisions.',
    logo: assetUrl('/clients/twin-towns-group.svg'),
  },
];
