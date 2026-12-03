export interface CommunityEvent {
  id: string;
  title: string;
  date: string; // "YYYY-MM-DD": use start date for multi-day events
  time?: string; // e.g. "1:00–8:00 PM"
  location: string;
  description: string;
  link?: string;
}

export const communityEvents: CommunityEvent[] = [
  {
    id: "olive-finch-golden-triangle-grand-opening",
    title: "Olive & Finch Golden Triangle: Grand Opening Weekend",
    date: "2026-04-25",
    location: "1140 Bannock St., Denver (Golden Triangle)",
    description:
      "Grand opening of the largest Olive & Finch location yet. Two days of DJs, live painting, complimentary toasts, and a refreshed dinner menu. Running Saturday–Sunday, April 25–26.",
  },
  {
    id: "denver-press-club-rick-dallago-2026",
    title: "Meet Local Artist Rick Dallago at Crafting for Democracy",
    date: "2026-05-08",
    location: "Denver Press Club",
    description:
      "Painter, film producer, and arts instructor Rick Dallago joins the Crafting for Democracy crew for a casual conversation about his artistic process and art as resistance. Raised in NYC, 30 years in LA, now Denver-based since 2019. He calls himself a \"snarky Norman Rockwell.\" His oil pastel works are satirical, humorous, and worth knowing about. Bring your curiosity and questions. Crafters and non-crafters both welcome.",
  },
  {
    id: "lets-vibe-boulder-cinco-de-vibo",
    title: "Let's Vibe Boulder: Cinco de Vibo",
    date: "2026-05-05",
    time: "3:45–7:00 PM",
    location: "Junkyard Social, Boulder, CO",
    description:
      "AI meetup for builders, hackers, and vibe coders of all levels. Kick off with Vibe Coding Power Hour (3:45–5:00 PM): grab an idea, build something fast, and demo it. Then the full Let's Vibe meetup runs 5:00–7:00 PM with networking, sharing, and the latest in AI tools. Facilitated by Danny Newman. Junkyard Social is a non-profit venue: sign the waiver ahead of time at the link below.",
    link: "https://revelco.org/events/bsw-2026?session=77fc0b76-ea21-417e-a2eb-baf3e1c99827",
  },
  {
    id: "adaptive-bike-companion-douglas-county-2026",
    title: "Volunteer: Adaptive Bike Companion (Douglas County)",
    date: "2026-05-11",
    time: "Ongoing through September. Shifts vary Mon-Fri.",
    location: "Various trails, Douglas County, CO",
    description:
      "Help residents with Intellectual and Developmental Disabilities (IDD) explore trails as an Adaptive Bike Companion. No biking experience or personal bike required. The program runs May through September, one or two shifts per week. Shift options: Mon/Wed/Fri 8:15-11:15 a.m. or 11:15 a.m.-2:15 p.m.; Tue/Thu 11:15 a.m.-2:15 p.m. or 4:45-7:45 p.m. A 4-5 week commitment is preferred. Requirements include a background check, CAPS check, proof of first two COVID vaccinations, and additional training.",
    link: "https://www.jewishfamilyservice.org/volunteer-disability-services",
  },
  {
    id: "ritz-carlton-derby-day-2026",
    title: "9th Annual Derby Day Party",
    date: "2026-05-02",
    time: "1:00–8:00 PM",
    location: "The Ritz-Carlton, Denver",
    description:
      "21+ Kentucky Derby celebration with video screens, DJs, a live band, Best Dressed contest, and Mint Juleps. Tickets $35.",
  },
  {
    id: "clayton-derby-2026",
    title: "The Clayton Derby",
    date: "2026-05-02",
    time: "1:00–6:30 PM",
    location: "Clayton Hotel & Members Club, Denver",
    description:
      "21+ Derby afternoon with open bar, all-you-can-eat spread, a cigar bar, and Best Look contest. VIP tier includes access to Halcyon's Rare Bird rooftop party.",
  },
  {
    id: "bodies-the-science-within-denver",
    title: "Bodies: The Science Within",
    date: "2026-05-15",
    time: "11:00 AM – 7:00 PM daily (runs through June 28)",
    location: "Denver Pavilions, 500 16th Street Mall, Suite 280, Denver",
    description:
      "U.S. debut of this globally touring exhibition, seen by 5M+ people across 60+ cities. Explore real preserved human specimens organized by body system: respiration, movement, nervous system, and more: presented in English and Spanish. Open daily 11 AM–7 PM through June 28. Tickets from $17 (kids) / $36 (adults) on weekends; weekday discounts available. $1 of each ticket benefits local nonprofits.",
    link: "https://www.bodiestour.com",
  },
  {
    id: "swing-for-hope-topgolf-2026",
    title: "Swing for Hope: DCAC Fundraiser at Topgolf",
    date: "2026-05-14",
    location: "Topgolf, Denver",
    description:
      "An evening benefiting the Denver Children's Advocacy Center (DCAC). Celebrate child abuse prevention with a client impact story, award ceremony, happy hour, two hours of Topgolf play, and a catered buffet dinner. Earn your ticket through the Hope Starts Here fundraiser: raise $500 as an individual (1 ticket) or $4,000 as a team of up to 8. Founded in 1995, DCAC's mission is to prevent abuse, strengthen families, and restore childhood.",
    link: "https://secure.qgiv.com/for/swingforhope2026/event/swingforhope/",
  },
  {
    id: "dcf-cattle-roping-union-station-2026",
    title: "Cattle Roping Competition: Denver Children's Foundation",
    date: "2026-05-16",
    time: "12:30–5:30 PM",
    location: "Union Station, Denver",
    description:
      "Free to enter. Rope a bull dummy at 40 ft for a shot at $5,000 cash: smaller prizes for shorter throws. Benefits the Denver Children's Foundation.",
  },
  {
    id: "senor-bear-tajin-tahini-dinner-2026",
    title: "Tajín & Tahini Fusion Dinner at Señor Bear",
    date: "2026-05-28",
    time: "5:00 PM",
    location: "Señor Bear, Denver",
    description:
      "Señor Bear's Blake Edmunds and Ash'Kara's Reggie Dotson team up for an intimate, high-energy dinner blending Latin flavor with Mediterranean soul. Expect dishes like Gordo Crunch hummus and falafel with creamy salsa verde, Turkish ezma relish, and sorrel. The evening is part of The Culinary Creative Group's (CCG) mission to invest in culinary talent: Edmunds was recently promoted to culinary director after more than a decade with CCG, while Dotson led Ash'Kara to a Michelin Bib Gourmand three times in a row. Multi-course dinner is $55 per person, with an optional curated beverage pairing for an extra $36.",
    link: "https://www.opentable.com/r/senor-bear-denver",
  },
  {
    id: "drink-red-wear-red-2026",
    title: "Drink Red Wear Red",
    date: "2026-05-28",
    time: "6:00–9:30 PM",
    location: "Mile High Station & Ironworks, Denver",
    description:
      "Denver's kickoff to summer party season. Dress in red (funky to formal) and dig into unlimited bites from 20+ local restaurants: STK, Tavernetta, Matsuhisa, Table 6, and more: plus endless wine tastings, signature cocktails, beer, N/A options, big-energy DJs, a Best Dressed contest, and a silent auction of culinary experiences. VIP access includes the Ironworks exclusive area and top-tier restaurant tastings. Benefits the Colorado Restaurant Foundation and the Mile High Chapter Hardship Fund for hospitality workers.",
    link: "https://corestaurant.org/drink-red-wear-red-2026/",
  },
  {
    id: "flight-club-denver-spring-menu-2026",
    title: "Flight Club Denver: Spring in Bloom Menu",
    date: "2026-05-05",
    location: "Flight Club Denver",
    description:
      "Ongoing. Flight Club's new seasonal menu is here: bright citrus cocktails, shareable bites (sliders, tacos, easy pass-around plates), and Social Darts®. Good excuse to rally the group chat.",
    link: "https://www.flightclubdartsusa.com/denver",
  },
  {
    id: "riaht-fest-2026",
    title: "R!AHT Fest 2026: Music and Wellness Festival",
    date: "2026-07-31",
    time: "July 31 through August 2 (2 nights camping, 2 days of music)",
    location: "Westcliffe, Colorado Mountains",
    description:
      "Two days of live music and wellness workshops under the stars in the Colorado mountains. Camping options include tent camping ($150), car camping without power ($180), car camping with power ($200), and premium car/RV camping ($210). All passes include full festival access Friday through Sunday. Early bird pricing available now.",
    link: "https://www.magnifywithmariah.com/riahtfest",
  },
  {
    id: "soda-club-denver-opening-2026",
    title: "Soda Club Denver: Grand Opening",
    date: "2026-09-01",
    location: "The Ramble Hotel, Denver",
    description:
      "Soda Club opens its first location outside New York City on September 1, inside The Ramble Hotel. The four-time Michelin Bib Gourmand-awarded fresh pasta, natural wine, and cocktail bar is helmed by chefs Amira Gharib and Jon Robbins, with a menu rooted in Sicilian tradition and Mediterranean and North African influences: signature and seasonally rotating fresh pasta, Roman-style pinsa, shareable snacks, salads, and sweets. The wine program includes 200-plus bottles alongside a grappa-focused cocktail program. Reservations available via Resy.",
    link: "https://www.sodaclubnyc.com/soda-club-denver",
  },
  {
    id: "denver-chalk-art-festival-2026",
    title: "24th Annual Denver Chalk Art Festival",
    date: "2026-06-06",
    time: "10:00 AM – 8:00 PM (Sat & Sun, June 6–7)",
    location: "Golden Triangle Creative District, Denver (Speer Blvd, Colfax Ave & Lincoln St)",
    description:
      "Free, family-friendly. 200+ professional, amateur, and student artists transform the streets of Denver's Golden Triangle into a massive open-air chalk gallery: inspired by the 400-year-old Italian tradition of street painting. Watch art come to life in real time, meet artists, vote in the People's Choice Award, and stick around for live music, food trucks, craft drinks, and interactive art experiences. One of Denver's most photogenic summer traditions.",
    link: "https://denverchalk.art",
  },
  {
    id: "dcf-barn-party-littleton-polo-2026",
    title: "Barn Party: Denver Children's Foundation",
    date: "2026-06-06",
    location: "Littleton Polo Reserve",
    description:
      "Live music fundraiser at the Polo Reserve's barn with open bar, food, vendors, and a mechanical bull. Benefits the Denver Children's Foundation.",
  },
  {
    id: "romyo-rite-i-the-making-2026",
    title: "Six Nights, Six Rites at Rōmyō: Rite I: The Making",
    date: "2026-05-08",
    time: "5:30 PM",
    location: "Larimer Square, Denver (Rōmyō)",
    description:
      "Step into the chaos of design with a living vision board and toast the new design elements as the space begins to take shape. One of six free, reservation-only pop-up events hosted by Bonanno Concepts as they transform Larimer Square into Rōmyō this summer. Each night in the series includes an offering (something poured, passed, or tasted), a ritual (something shared or enacted), and a token to take with you. Space is limited.",
    link: "https://www.opentable.com/restref/client/?rid=1401487&restref=1401487&accessRuleToken=7c3cb57f-f676-4041-a360-c2e6dc7557f2&covers=1&dateTime=2026-05-08T17:30",
  },
  {
    id: "romyo-rite-ii-transformation-2026",
    title: "Six Nights, Six Rites at Rōmyō: Rite II: Transformation",
    date: "2026-05-15",
    time: "5:30 PM",
    location: "Larimer Square, Denver (Rōmyō)",
    description:
      "Get a taste of snow in summer as the Bonannos play with Kakigōri (fluffy Japanese shaved ice) cocktails on the patio. Part of the six-event 'Six Nights, Six Rites' series giving guests an inside look at Rōmyō as it comes to life. Free, reservation only. Each event includes an offering, a ritual, and a token to take home. Guests can also continue the evening at the Rōmyō r&d pop-up dinner at Mizuna (7:15 PM, ticketed separately).",
    link: "https://www.opentable.com/restref/client/?rid=1401487&restref=1401487&accessRuleToken=7c3cb57f-f676-4041-a360-c2e6dc7557f2&covers=1&dateTime=2026-05-15T17:30",
  },
  {
    id: "romyo-popup-mizuna-1-2026",
    title: "Rōmyō Pop-Up Dinner #1 at Mizuna",
    date: "2026-05-15",
    time: "7:15 PM",
    location: "Mizuna, Denver",
    description:
      "Seven-course r&d dinner for Rōmyō, hosted by the Bonannos at Mizuna. Be among the first to experience the evolving Rome-meets-Tokyo itameshi menu. $95 per person, with an optional wine and sake pairing for $80. This dinner falls on the same evening as Rite II of the 'Six Nights, Six Rites' series at Rōmyō on Larimer Square, so guests can partake in the rite before heading to Mizuna.",
    link: "https://www.opentable.com/booking/experiences-availability?rid=3469&restref=3469&experienceId=713252&utm_source=external&utm_medium=referral&utm_campaign=shared&dateTime=2026-05-15T19%3A00%3A00&partySize=2",
  },
  {
    id: "romyo-rite-iii-first-taste-2026",
    title: "Six Nights, Six Rites at Rōmyō: Rite III: First Taste",
    date: "2026-05-22",
    time: "5:30 PM",
    location: "Larimer Square, Denver (Rōmyō)",
    description:
      "Before a menu, there is instinct. Expect small tastes of what's to come as Frank plays with texture and flavor. Free, reservation only, and part of the 'Six Nights, Six Rites' series as Bonanno Concepts builds out Rōmyō this summer on Larimer Square. Each event includes an offering, a ritual, and a token. Space is limited.",
    link: "https://www.opentable.com/restref/client/?rid=1401487&restref=1401487&accessRuleToken=7c3cb57f-f676-4041-a360-c2e6dc7557f2&covers=1&dateTime=2026-05-22T17:30",
  },
  {
    id: "romyo-rite-iv-unlikely-alliances-2026",
    title: "Six Nights, Six Rites at Rōmyō: Rite IV: Unlikely Alliances",
    date: "2026-05-29",
    time: "5:30 PM",
    location: "Larimer Square, Denver (Rōmyō)",
    description:
      "Expect the unexpected and partake in the refreshing delight that is Jelly beer, a super-chilled beer that yields a novel slushy texture. Free, reservation only. Part of the six-event 'Six Nights, Six Rites' series hosted by Bonanno Concepts as they bring Rōmyō to life on Larimer Square. Each event includes an offering, a ritual, and a token. Space is limited.",
    link: "https://www.opentable.com/restref/client/?rid=1401487&restref=1401487&accessRuleToken=7c3cb57f-f676-4041-a360-c2e6dc7557f2&covers=1&dateTime=2026-05-29T17:30",
  },
  {
    id: "networking-practice-lab-2026",
    title: "Networking Practice Lab",
    date: "2026-06-18",
    time: "June 18–19",
    location: "Denver, CO",
    description:
      "A two-day workshop for entrepreneurs, professionals, community builders, career changers, or anyone tired of networking feeling transactional. You'll practice conversations that put the person before the profession, learn how to prepare for events strategically, strengthen your current network, build a 90-day networking plan, and put your skills into action at a real event. Two things can be true at the same time: networking can be thoughtful, generous, and authentic while also creating real opportunities, referrals, partnerships, and growth.",
    link: "https://www.articulated-intelligence.com/practice-lab",
  },
  {
    id: "romyo-rite-v-kamigami-2026",
    title: "Six Nights, Six Rites at Rōmyō: Rite V: Kamigami",
    date: "2026-06-19",
    time: "5:30 PM",
    location: "Larimer Square, Denver (Rōmyō)",
    description:
      "As the space awakens, join the Bonannos to fill it with good intentions and blessings. Free, reservation only. One of six immersive pop-up events in the 'Six Nights, Six Rites' series, giving guests a rare look at Rōmyō as it transforms on Larimer Square ahead of its summer opening. Each event includes an offering, a ritual, and a token. Space is limited.",
    link: "https://www.opentable.com/restref/client/?rid=1401487&restref=1401487&accessRuleToken=7c3cb57f-f676-4041-a360-c2e6dc7557f2&covers=1&dateTime=2026-06-19T17:30",
  },
  {
    id: "romyo-rite-vi-bearing-happy-witness-2026",
    title: "Six Nights, Six Rites at Rōmyō: Rite VI: Bearing Happy Witness",
    date: "2026-06-26",
    time: "5:30 PM",
    location: "Larimer Square, Denver (Rōmyō)",
    description:
      "See the change come together and become a character in the restaurant's story with Wes Anderson-style photo stations placed in colorful spots around the space. The final event in the 'Six Nights, Six Rites' series, hosted by Bonanno Concepts as the Larimer Square transformation reaches its conclusion. Free, reservation only. Each event in the series includes an offering, a ritual, and a token. Space is limited.",
    link: "https://www.opentable.com/restref/client/?rid=1401487&restref=1401487&accessRuleToken=7c3cb57f-f676-4041-a360-c2e6dc7557f2&covers=1&dateTime=2026-06-26T17:30",
  },
  {
    id: "ritz-carlton-padel-haus-stay-play",
    title: "The Ritz-Carlton x Padel Haus Stay & Play Package",
    date: "2026-05-27",
    location: "The Ritz-Carlton, Denver",
    description:
      "The Ritz-Carlton, Denver has partnered with Padel Haus to launch an exclusive Stay & Play Package, timed to the debut of Padel Haus Denver, the newest location from the leading premium indoor padel club in the U.S. The package includes two nights at the Ritz-Carlton, transfers to and from Padel Haus, a private lesson with a coach, two hours of play, dinner at Elway's Downtown (up to $250), and a custom Ritz-Carlton x Padel Haus racket with shirt and water bottle. Starting rate: $1,100/night.",
  },
  {
    id: "denver-press-club-book-talk-melissa-doman",
    title: "Book Talk: Cornered Office with Melissa Doman",
    date: "2026-05-28",
    time: "6:30 PM",
    location: "Denver Press Club, 1330 Glenarm Place",
    description:
      "Colorado-based organizational psychologist Melissa Doman brings her new book to the Denver Press Club for an evening conversation about leadership mental health. Cornered Office makes the case that leaders need support too, with data-backed research and practical steps for managers and executives. Doman has worked with Google, Microsoft, Salesforce, and Siemens, spoken at SXSW, and been featured in CNN, Vogue, NPR, and Fast Company. General Admission: $15. Member Admission: $5. Limited tickets.",
    link: "https://denverpressclub.org/event/book-talk-with-melissa-doman-ma/",
  },
  {
    id: "art-hotel-chef-cycle-sip-for-a-cause",
    title: "Sip for a Cause: Chef Cycle at FIRE Restaurant",
    date: "2026-06-01",
    time: "Throughout June",
    location: "FIRE Restaurant & Lounge at The ART Hotel Denver",
    description:
      "The ART Hotel Denver is supporting the 2026 Chef Cycle, a 200-mile race uniting chefs and hospitality professionals to fight childhood hunger for No Kid Hungry. All June at FIRE Restaurant, Tito's will donate $1 to No Kid Hungry for every Tito's Handmade Vodka cocktail sold. AGM Tobias Burkhalter is riding for the fourth consecutive year alongside Michelin-starred Chef Byron Gomez, having raised over $7,600 of his $13,000 goal. The Commonwealth Hotels team has collectively raised approximately $10,000 for the cause.",
  },
  {
    id: "maria-empanada-world-cup",
    title: "World Cup Fútbol HQ at Maria Empanada",
    date: "2026-06-11",
    time: "June 11 through July 19",
    location: "Maria Empanada (South Broadway and Riverview locations)",
    description:
      "Maria Empanada's South Broadway and Riverview locations are your fútbol headquarters for the World Cup. Both spots will air every match during operating hours with beer bucket specials and a family-friendly game-day atmosphere. Fresh Baked Bundles are available starting June 1: 3 empanadas with one dipping sauce for $15, 6 with two sauces for $30, or 12 with four sauces for $60. Available in-store and for takeout.",
  },
  {
    id: "ay-papi-world-cup",
    title: "Fútbol Lives Here at Ay Papi",
    date: "2026-06-11",
    time: "June 11 through July 19",
    location: "Ay Papi, Cherry Creek",
    description:
      "Cherry Creek's destination for Latin culture and cocktails just installed brand-new big-screen TVs for the World Cup. Ay Papi will stream every match during operating hours and open early for select games. Limited-time drinks include The Ti Breaker (Ti punch with St. Benevolence Haitian Rum), Bicycle Kick (Carajillo-inspired with Mexican Coke, Licor 43, and Mr. Black), and The Pitch (Casamigos Margaritas), plus beer and cocktail pitcher specials. Reservations encouraged at aypapidenver.com.",
  },
  {
    id: "ritz-carlton-pawsh-hour-2026",
    title: "Pawsh Hour: Furry Friends Fiesta at The Ritz-Carlton",
    date: "2026-06-18",
    time: "5:00–7:00 PM",
    location: "The Ritz-Carlton, Denver, 1881 Curtis Street, Denver CO 80202",
    description:
      "A free, dog-friendly happy hour with a Mexican-themed spread at The Ritz-Carlton, Denver. Meet rescue animals from Evergreen Animal Protective League, sample premium dog treats from Full Moon Pet, graze gourmet snack boards from Boardz 4 Budz, and get vet consultations from Sploot Veterinary. Plus: a custom photo op, puppy play zone, dog-safe infused waters, and a bandana design activity. No tickets required, but RSVPs are encouraged. Complimentary parking available.",
    link: "https://www.eventbrite.com/e/pawsh-hour-furry-friends-fiesta-at-the-ritz-carlton-denver-tickets-1989833631958",
  },
  {
    id: "dpc-congressional-forum-2026",
    title: "Colorado's 1st Congressional District Candidate Forum",
    date: "2026-06-19",
    time: "6:30 PM",
    location: "Denver Press Club, 1330 Glenarm Place, Denver",
    description:
      "A candidate forum for Colorado's 1st Congressional District, co-sponsored by Colorado Politics. Confirmed participants include U.S. Congresswoman Diana DeGette, CU Regent Wanda James, and Melat Kiros, moderated by political journalists Marianne Goodland and Ernest Luning. Tickets are $10 per person. Limited seating available on a first-come, first-served basis.",
  },
  {
    id: "dpc-swing-dancing-june-2026",
    title: "Swing Dancing at the Denver Press Club",
    date: "2026-06-21",
    time: "5:00 PM",
    location: "Denver Press Club, 1330 Glenarm Place, Denver",
    description:
      "The Denver Press Club opens for swing dancing classes hosted by Swing Nights, with a live quartet playing upstairs. Each week, instructors teach the basics of easy-to-learn swing plus a few moves to show off. The rest of the club stays open for normal service. Tickets at swingnights.com/classes.",
    link: "https://swingnights.com/classes",
  },
  {
    id: "dpc-ai-talk-brett-schklar-2026",
    title: "Who Owns Tomorrow: A No-BS AI Playbook",
    date: "2026-06-23",
    time: "6:00 PM",
    location: "Denver Press Club, 1330 Glenarm Place, Denver",
    description:
      "Keynote speaker and former CEO Brett Schklar breaks down the AI hype with practical basics for journalists and business professionals: what AI can do, where it falls short, how to use it responsibly, and how to spot AI-generated content and misinformation. Member tickets are discounted.",
  },
  {
    id: "dpc-great-debate-colfax-brt-2026",
    title: "The Great Debate: Colfax BRT",
    date: "2026-06-25",
    time: "6:30 PM",
    location: "Denver Press Club, 1330 Glenarm Place, Denver",
    description:
      "The Denver Press Club's first Great Debate tackles the construction of the Colfax BRT and whether future Colorado Blvd BRT projects will help or hurt the city. Join neighbors, experts, and community leaders for a respectful, moderated debate on the contentious issues shaping Denver's future.",
  },
  {
    id: "dpc-poems-and-potables-2026",
    title: "Poems and Potables at the Denver Press Club",
    date: "2026-06-26",
    time: "6:17 PM",
    location: "Denver Press Club, 1330 Glenarm Place, Denver",
    description:
      "Flex your poetry skills at the Denver Press Club. Write a short poem (or a few), then share them with clubmates over a summery gin cocktail or whatever you prefer.",
  },
  {
    id: "dpc-urban-salon-july-2026",
    title: "DPC Urban Salon: Colfax BRT",
    date: "2026-07-02",
    time: "6:00 PM",
    location: "Denver Press Club, 1330 Glenarm Place, Denver",
    description:
      "A community conversation about the Colfax BRT construction and the possibility of the Colorado Blvd BRT. Less formal than the Great Debate: bring your opinions to the Club over a drink or two and talk with fellow Denverites. This is where the conversation begins.",
  },
  {
    id: "dpc-left-field-literary-salon-2026",
    title: "Left Field Literary Salon: Where Books Meet After Dark",
    date: "2026-07-16",
    time: "6:17 PM",
    location: "Denver Press Club, 1330 Glenarm Place, Denver",
    description:
      "A fundraiser for the Denver Press Club and the Colorado ACLU, and the launch of a monthly literary gathering for curated book events. Step into themed spaces for a night of mystery. Proceeds benefit the Club and the Colorado ACLU.",
  },
  {
    id: "little-man-national-ice-cream-day-2026",
    title: "National Ice Cream Day Party with Free Live Music from DOGTAGS",
    date: "2026-07-19",
    time: "7:00–9:00 PM",
    location: "Little Man Ice Cream, 2620 16th Street, Denver, CO 80211",
    description:
      "Celebrate National Ice Cream Day at Little Man LoHi with a free outdoor concert from DOGTAGS, the Denver soul band that earned an NPR Tiny Desk Contest spotlight. The show marks the release of their new single, \"Sweet Tooth.\" Expect giveaways, interactive games for kids, and a night that works equally well for families, date nights, and dogs. Little Man will also debut the Cloud Cone, a special scoop available one day only. Free to attend.",
    link: "https://www.eventbrite.com/e/national-ice-cream-day-party-at-the-can-free-live-music-from-dogtags-tickets-1993709689350?aff=oddtdtcreator",
  },
  {
    id: "moodswing-summer-sessions-sundresses",
    title: "Summer Sessions at Moodswing: Sundresses + Short Shorts",
    date: "2026-07-12",
    time: "12:00 PM",
    location: "Moodswing, 3625 E 48th Ave, Denver CO 80216",
    description:
      "Kick off Summer Sessions at Moodswing with the Sundresses + Short Shorts theme. Every Sunday in July and August, Moodswing hosts themed vibes with live DJs, free pizza samples, Spritz towers, and a sunset Champagne shower. This week's Spritz: Aperol OG. Free to attend.",
    link: "https://www.eventbrite.com/o/120765226222",
  },
  {
    id: "moodswing-summer-sessions-purple-day",
    title: "Summer Sessions at Moodswing: Purple Day Disco",
    date: "2026-07-19",
    time: "12:00 PM",
    location: "Moodswing, 3625 E 48th Ave, Denver CO 80216",
    description:
      "Week two of Summer Sessions goes full disco with the Purple Day theme. Live DJs, free pizza samples, Spritz towers, and a sunset Champagne shower. This week's Spritz: Purple Plum. Free to attend.",
    link: "https://www.eventbrite.com/o/120765226222",
  },
  {
    id: "moodswing-summer-sessions-yacht-club",
    title: "Summer Sessions at Moodswing: Yacht Club Party",
    date: "2026-07-26",
    time: "12:00 PM",
    location: "Moodswing, 3625 E 48th Ave, Denver CO 80216",
    description:
      "Nautical vibes take over for week three of Summer Sessions. Show up in your best yacht club look for live DJs, free pizza samples, Spritz towers, and a sunset Champagne shower. This week's Spritz: Orange Passionfruit. Free to attend.",
    link: "https://www.eventbrite.com/o/120765226222",
  },
  {
    id: "moodswing-summer-sessions-garden-party",
    title: "Summer Sessions at Moodswing: Garden Party",
    date: "2026-08-02",
    time: "12:00 PM",
    location: "Moodswing, 3625 E 48th Ave, Denver CO 80216",
    description:
      "The final week of Summer Sessions wraps up with a Garden Party theme. Live DJs, free pizza samples, Spritz towers, and a sunset Champagne shower to close out the series. This week's Spritz: Peach. Free to attend.",
    link: "https://www.eventbrite.com/o/120765226222",
  },
  {
    id: "mountain-music-fest-evergreen-2026",
    title: "Mountain Music Fest",
    date: "2026-08-16",
    time: "12:00–9:00 PM",
    location: "Evergreen, Colorado",
    description:
      "A full day of live music, family-friendly entertainment, and community celebration in the mountains, headlined this year by The Bacon Brothers (Kevin Bacon and Michael Bacon). Proceeds support local schools through the Wooden Hawk Foundation.",
  },
  {
    id: "nmbr38-wc-brazil-morocco",
    title: "World Cup Watch Party: Brazil vs Morocco",
    date: "2026-06-13",
    time: "4:00 PM",
    location: "Number Thirty Eight, 3560 Chestnut Place, Denver CO 80216",
    description:
      "Number Thirty Eight hosts World Cup watch parties all tournament long with Mile High Sports, with full game audio on every match. The venue has 10 indoor TVs, two outdoor TVs, and a 220-inch outdoor LED wall. The Gameday Party Pack ($138) reserves a table for up to 10 guests, including 3 lbs of buffalo wings, a 24-inch party pizza, chips and salsa, and a choice of two add-ons: a High Noon bucket, a pitcher of any Breck beer, or a pitcher of Bud Light.",
    link: "https://www.nmbr38.com/world-cup",
  },
  {
    id: "nmbr38-wc-germany-curacao",
    title: "World Cup Watch Party: Germany vs Curacao",
    date: "2026-06-14",
    time: "11:00 AM",
    location: "Number Thirty Eight, 3560 Chestnut Place, Denver CO 80216",
    description:
      "Number Thirty Eight hosts World Cup watch parties all tournament long with Mile High Sports, with full game audio on every match. The venue has 10 indoor TVs, two outdoor TVs, and a 220-inch outdoor LED wall. The Gameday Party Pack ($138) reserves a table for up to 10 guests, including 3 lbs of buffalo wings, a 24-inch party pizza, chips and salsa, and a choice of two add-ons: a High Noon bucket, a pitcher of any Breck beer, or a pitcher of Bud Light.",
    link: "https://www.nmbr38.com/world-cup",
  },
  {
    id: "nmbr38-wc-japan-netherlands",
    title: "World Cup Watch Party: Japan vs Netherlands",
    date: "2026-06-14",
    time: "2:00 PM",
    location: "Number Thirty Eight, 3560 Chestnut Place, Denver CO 80216",
    description:
      "Number Thirty Eight hosts World Cup watch parties all tournament long with Mile High Sports, with full game audio on every match. The venue has 10 indoor TVs, two outdoor TVs, and a 220-inch outdoor LED wall. The Gameday Party Pack ($138) reserves a table for up to 10 guests, including 3 lbs of buffalo wings, a 24-inch party pizza, chips and salsa, and a choice of two add-ons: a High Noon bucket, a pitcher of any Breck beer, or a pitcher of Bud Light.",
    link: "https://www.nmbr38.com/world-cup",
  },
  {
    id: "nmbr38-wc-mexico-south-korea",
    title: "World Cup Watch Party: Mexico vs South Korea",
    date: "2026-06-18",
    time: "7:00 PM",
    location: "Number Thirty Eight, 3560 Chestnut Place, Denver CO 80216",
    description:
      "Number Thirty Eight hosts World Cup watch parties all tournament long with Mile High Sports, with full game audio on every match. The venue has 10 indoor TVs, two outdoor TVs, and a 220-inch outdoor LED wall. The Gameday Party Pack ($138) reserves a table for up to 10 guests, including 3 lbs of buffalo wings, a 24-inch party pizza, chips and salsa, and a choice of two add-ons: a High Noon bucket, a pitcher of any Breck beer, or a pitcher of Bud Light.",
    link: "https://www.nmbr38.com/world-cup",
  },
  {
    id: "nmbr38-wc-usa-australia",
    title: "World Cup Watch Party: USA vs Australia",
    date: "2026-06-19",
    time: "1:00 PM",
    location: "Number Thirty Eight, 3560 Chestnut Place, Denver CO 80216",
    description:
      "Number Thirty Eight hosts World Cup watch parties all tournament long with Mile High Sports, with full game audio on every match. The venue has 10 indoor TVs, two outdoor TVs, and a 220-inch outdoor LED wall. The Gameday Party Pack ($138) reserves a table for up to 10 guests, including 3 lbs of buffalo wings, a 24-inch party pizza, chips and salsa, and a choice of two add-ons: a High Noon bucket, a pitcher of any Breck beer, or a pitcher of Bud Light.",
    link: "https://www.nmbr38.com/world-cup",
  },
  {
    id: "nmbr38-wc-brazil-haiti",
    title: "World Cup Watch Party: Brazil vs Haiti",
    date: "2026-06-19",
    time: "6:30 PM",
    location: "Number Thirty Eight, 3560 Chestnut Place, Denver CO 80216",
    description:
      "Number Thirty Eight hosts World Cup watch parties all tournament long with Mile High Sports, with full game audio on every match. The venue has 10 indoor TVs, two outdoor TVs, and a 220-inch outdoor LED wall. The Gameday Party Pack ($138) reserves a table for up to 10 guests, including 3 lbs of buffalo wings, a 24-inch party pizza, chips and salsa, and a choice of two add-ons: a High Noon bucket, a pitcher of any Breck beer, or a pitcher of Bud Light.",
    link: "https://www.nmbr38.com/world-cup",
  },
  {
    id: "nmbr38-wc-germany-ivory-coast",
    title: "World Cup Watch Party: Germany vs Ivory Coast",
    date: "2026-06-20",
    time: "2:00 PM",
    location: "Number Thirty Eight, 3560 Chestnut Place, Denver CO 80216",
    description:
      "Number Thirty Eight hosts World Cup watch parties all tournament long with Mile High Sports, with full game audio on every match. The venue has 10 indoor TVs, two outdoor TVs, and a 220-inch outdoor LED wall. The Gameday Party Pack ($138) reserves a table for up to 10 guests, including 3 lbs of buffalo wings, a 24-inch party pizza, chips and salsa, and a choice of two add-ons: a High Noon bucket, a pitcher of any Breck beer, or a pitcher of Bud Light.",
    link: "https://www.nmbr38.com/world-cup",
  },
  {
    id: "nmbr38-wc-brazil-scotland",
    title: "World Cup Watch Party: Brazil vs Scotland",
    date: "2026-06-24",
    time: "4:00 PM",
    location: "Number Thirty Eight, 3560 Chestnut Place, Denver CO 80216",
    description:
      "Number Thirty Eight hosts World Cup watch parties all tournament long with Mile High Sports, with full game audio on every match. The venue has 10 indoor TVs, two outdoor TVs, and a 220-inch outdoor LED wall. The Gameday Party Pack ($138) reserves a table for up to 10 guests, including 3 lbs of buffalo wings, a 24-inch party pizza, chips and salsa, and a choice of two add-ons: a High Noon bucket, a pitcher of any Breck beer, or a pitcher of Bud Light.",
    link: "https://www.nmbr38.com/world-cup",
  },
  {
    id: "nmbr38-wc-mexico-czechia",
    title: "World Cup Watch Party: Mexico vs Czechia",
    date: "2026-06-24",
    time: "7:00 PM",
    location: "Number Thirty Eight, 3560 Chestnut Place, Denver CO 80216",
    description:
      "Number Thirty Eight hosts World Cup watch parties all tournament long with Mile High Sports, with full game audio on every match. The venue has 10 indoor TVs, two outdoor TVs, and a 220-inch outdoor LED wall. The Gameday Party Pack ($138) reserves a table for up to 10 guests, including 3 lbs of buffalo wings, a 24-inch party pizza, chips and salsa, and a choice of two add-ons: a High Noon bucket, a pitcher of any Breck beer, or a pitcher of Bud Light.",
    link: "https://www.nmbr38.com/world-cup",
  },
  {
    id: "nmbr38-wc-germany-ecuador",
    title: "World Cup Watch Party: Germany vs Ecuador",
    date: "2026-06-25",
    time: "2:00 PM",
    location: "Number Thirty Eight, 3560 Chestnut Place, Denver CO 80216",
    description:
      "Number Thirty Eight hosts World Cup watch parties all tournament long with Mile High Sports, with full game audio on every match. The venue has 10 indoor TVs, two outdoor TVs, and a 220-inch outdoor LED wall. The Gameday Party Pack ($138) reserves a table for up to 10 guests, including 3 lbs of buffalo wings, a 24-inch party pizza, chips and salsa, and a choice of two add-ons: a High Noon bucket, a pitcher of any Breck beer, or a pitcher of Bud Light.",
    link: "https://www.nmbr38.com/world-cup",
  },
  {
    id: "nmbr38-wc-japan-sweden",
    title: "World Cup Watch Party: Japan vs Sweden",
    date: "2026-06-25",
    time: "5:00 PM",
    location: "Number Thirty Eight, 3560 Chestnut Place, Denver CO 80216",
    description:
      "Number Thirty Eight hosts World Cup watch parties all tournament long with Mile High Sports, with full game audio on every match. The venue has 10 indoor TVs, two outdoor TVs, and a 220-inch outdoor LED wall. The Gameday Party Pack ($138) reserves a table for up to 10 guests, including 3 lbs of buffalo wings, a 24-inch party pizza, chips and salsa, and a choice of two add-ons: a High Noon bucket, a pitcher of any Breck beer, or a pitcher of Bud Light.",
    link: "https://www.nmbr38.com/world-cup",
  },
  {
    id: "nmbr38-wc-usa-turkiye",
    title: "World Cup Watch Party: USA vs Türkiye",
    date: "2026-06-25",
    time: "8:00 PM",
    location: "Number Thirty Eight, 3560 Chestnut Place, Denver CO 80216",
    description:
      "Number Thirty Eight hosts World Cup watch parties all tournament long with Mile High Sports, with full game audio on every match. The venue has 10 indoor TVs, two outdoor TVs, and a 220-inch outdoor LED wall. The Gameday Party Pack ($138) reserves a table for up to 10 guests, including 3 lbs of buffalo wings, a 24-inch party pizza, chips and salsa, and a choice of two add-ons: a High Noon bucket, a pitcher of any Breck beer, or a pitcher of Bud Light.",
    link: "https://www.nmbr38.com/world-cup",
  },
  {
    id: "nmbr38-wc-semifinal-714",
    title: "World Cup Semi-Final Watch Party",
    date: "2026-07-14",
    time: "1:00 PM",
    location: "Number Thirty Eight, 3560 Chestnut Place, Denver CO 80216",
    description:
      "Number Thirty Eight hosts World Cup watch parties all tournament long with Mile High Sports, with full game audio on every match. The venue has 10 indoor TVs, two outdoor TVs, and a 220-inch outdoor LED wall. The Gameday Party Pack ($138) reserves a table for up to 10 guests, including 3 lbs of buffalo wings, a 24-inch party pizza, chips and salsa, and a choice of two add-ons: a High Noon bucket, a pitcher of any Breck beer, or a pitcher of Bud Light.",
    link: "https://www.nmbr38.com/world-cup",
  },
  {
    id: "nmbr38-wc-semifinal-715",
    title: "World Cup Semi-Final Watch Party",
    date: "2026-07-15",
    time: "1:00 PM",
    location: "Number Thirty Eight, 3560 Chestnut Place, Denver CO 80216",
    description:
      "Number Thirty Eight hosts World Cup watch parties all tournament long with Mile High Sports, with full game audio on every match. The venue has 10 indoor TVs, two outdoor TVs, and a 220-inch outdoor LED wall. The Gameday Party Pack ($138) reserves a table for up to 10 guests, including 3 lbs of buffalo wings, a 24-inch party pizza, chips and salsa, and a choice of two add-ons: a High Noon bucket, a pitcher of any Breck beer, or a pitcher of Bud Light.",
    link: "https://www.nmbr38.com/world-cup",
  },
  {
    id: "nmbr38-wc-final",
    title: "World Cup Final Watch Party",
    date: "2026-07-19",
    time: "1:00 PM",
    location: "Number Thirty Eight, 3560 Chestnut Place, Denver CO 80216",
    description:
      "Number Thirty Eight hosts the World Cup Final watch party in partnership with Mile High Sports, with full game audio and the full venue energy. The venue has 10 indoor TVs, two outdoor TVs, and a 220-inch outdoor LED wall. The Gameday Party Pack ($138) reserves a table for up to 10 guests, including 3 lbs of buffalo wings, a 24-inch party pizza, chips and salsa, and a choice of two add-ons: a High Noon bucket, a pitcher of any Breck beer, or a pitcher of Bud Light.",
    link: "https://www.nmbr38.com/world-cup",
  },
  {
    id: "englewood-second-saturday-june-2026",
    title: "Englewood's Second Saturday",
    date: "2026-06-13",
    time: "10:00 AM – 9:00 PM",
    location: "Various locations along S. Broadway and surrounding streets, Englewood, CO",
    description:
      "On the second Saturday of each month, Englewood's galleries, studios, and small businesses open their doors for a day-long art walk and neighborhood celebration. June 13 adds a new twist: a free expanded BERT bus route running every 30 minutes from 10 a.m. to 9 p.m., looping south down Broadway to Inca, hitting Belleview, S. Navajo St., and S. Kalamath St., then back up to Englewood City Center. Park once and ride the rest. Participating spaces include Black Cube Nomadic Art Museum, Blue Tile Art Gallery, EASEL, NKollectiv Gallery, SeeSaw Gallery, Continuum Art Studios, Mutiny Comics and Coffee, and more. Stick around for food and drinks at Lady Justice Brewing, Englewood Grand, Brewability/Pizzability, and Western Sky Bar and Tap Room. Look for the red balloons.",
    link: "https://www.easel-co.com/secondsaturdays",
  },
  {
    id: "cats-on-mats-2026-06-03",
    title: "Cats on Mats at Denver Animal Shelter",
    date: "2026-06-03",
    time: "5:30 PM",
    location: "Denver Animal Shelter, 1241 W. Bayaud Ave., Denver",
    description:
      "Every Wednesday from June through August, Denver Animal Shelter hosts Cats on Mats: a professionally instructed yoga class made better by roaming kittens. Bring your mat and enjoy an hour of downward dogs and kitten cuddles. Classes start promptly at 5:30 p.m. in the Community Room. Free to attend.",
  },
  {
    id: "cats-on-mats-2026-06-10",
    title: "Cats on Mats at Denver Animal Shelter",
    date: "2026-06-10",
    time: "5:30 PM",
    location: "Denver Animal Shelter, 1241 W. Bayaud Ave., Denver",
    description:
      "Every Wednesday from June through August, Denver Animal Shelter hosts Cats on Mats: a professionally instructed yoga class made better by roaming kittens. Bring your mat and enjoy an hour of downward dogs and kitten cuddles. Classes start promptly at 5:30 p.m. in the Community Room. Free to attend.",
  },
  {
    id: "cats-on-mats-2026-06-17",
    title: "Cats on Mats at Denver Animal Shelter",
    date: "2026-06-17",
    time: "5:30 PM",
    location: "Denver Animal Shelter, 1241 W. Bayaud Ave., Denver",
    description:
      "Every Wednesday from June through August, Denver Animal Shelter hosts Cats on Mats: a professionally instructed yoga class made better by roaming kittens. Bring your mat and enjoy an hour of downward dogs and kitten cuddles. Classes start promptly at 5:30 p.m. in the Community Room. Free to attend.",
  },
  {
    id: "cats-on-mats-2026-06-24",
    title: "Cats on Mats at Denver Animal Shelter",
    date: "2026-06-24",
    time: "5:30 PM",
    location: "Denver Animal Shelter, 1241 W. Bayaud Ave., Denver",
    description:
      "Every Wednesday from June through August, Denver Animal Shelter hosts Cats on Mats: a professionally instructed yoga class made better by roaming kittens. Bring your mat and enjoy an hour of downward dogs and kitten cuddles. Classes start promptly at 5:30 p.m. in the Community Room. Free to attend.",
  },
  {
    id: "cats-on-mats-2026-07-01",
    title: "Cats on Mats at Denver Animal Shelter",
    date: "2026-07-01",
    time: "5:30 PM",
    location: "Denver Animal Shelter, 1241 W. Bayaud Ave., Denver",
    description:
      "Every Wednesday from June through August, Denver Animal Shelter hosts Cats on Mats: a professionally instructed yoga class made better by roaming kittens. Bring your mat and enjoy an hour of downward dogs and kitten cuddles. Classes start promptly at 5:30 p.m. in the Community Room. Free to attend.",
  },
  {
    id: "cats-on-mats-2026-07-08",
    title: "Cats on Mats at Denver Animal Shelter",
    date: "2026-07-08",
    time: "5:30 PM",
    location: "Denver Animal Shelter, 1241 W. Bayaud Ave., Denver",
    description:
      "Every Wednesday from June through August, Denver Animal Shelter hosts Cats on Mats: a professionally instructed yoga class made better by roaming kittens. Bring your mat and enjoy an hour of downward dogs and kitten cuddles. Classes start promptly at 5:30 p.m. in the Community Room. Free to attend.",
  },
  {
    id: "cats-on-mats-2026-07-15",
    title: "Cats on Mats at Denver Animal Shelter",
    date: "2026-07-15",
    time: "5:30 PM",
    location: "Denver Animal Shelter, 1241 W. Bayaud Ave., Denver",
    description:
      "Every Wednesday from June through August, Denver Animal Shelter hosts Cats on Mats: a professionally instructed yoga class made better by roaming kittens. Bring your mat and enjoy an hour of downward dogs and kitten cuddles. Classes start promptly at 5:30 p.m. in the Community Room. Free to attend.",
  },
  {
    id: "cats-on-mats-2026-07-22",
    title: "Cats on Mats at Denver Animal Shelter",
    date: "2026-07-22",
    time: "5:30 PM",
    location: "Denver Animal Shelter, 1241 W. Bayaud Ave., Denver",
    description:
      "Every Wednesday from June through August, Denver Animal Shelter hosts Cats on Mats: a professionally instructed yoga class made better by roaming kittens. Bring your mat and enjoy an hour of downward dogs and kitten cuddles. Classes start promptly at 5:30 p.m. in the Community Room. Free to attend.",
  },
  {
    id: "cats-on-mats-2026-07-29",
    title: "Cats on Mats at Denver Animal Shelter",
    date: "2026-07-29",
    time: "5:30 PM",
    location: "Denver Animal Shelter, 1241 W. Bayaud Ave., Denver",
    description:
      "Every Wednesday from June through August, Denver Animal Shelter hosts Cats on Mats: a professionally instructed yoga class made better by roaming kittens. Bring your mat and enjoy an hour of downward dogs and kitten cuddles. Classes start promptly at 5:30 p.m. in the Community Room. Free to attend.",
  },
  {
    id: "cats-on-mats-2026-08-05",
    title: "Cats on Mats at Denver Animal Shelter",
    date: "2026-08-05",
    time: "5:30 PM",
    location: "Denver Animal Shelter, 1241 W. Bayaud Ave., Denver",
    description:
      "Every Wednesday from June through August, Denver Animal Shelter hosts Cats on Mats: a professionally instructed yoga class made better by roaming kittens. Bring your mat and enjoy an hour of downward dogs and kitten cuddles. Classes start promptly at 5:30 p.m. in the Community Room. Free to attend.",
  },
  {
    id: "cats-on-mats-2026-08-12",
    title: "Cats on Mats at Denver Animal Shelter",
    date: "2026-08-12",
    time: "5:30 PM",
    location: "Denver Animal Shelter, 1241 W. Bayaud Ave., Denver",
    description:
      "Every Wednesday from June through August, Denver Animal Shelter hosts Cats on Mats: a professionally instructed yoga class made better by roaming kittens. Bring your mat and enjoy an hour of downward dogs and kitten cuddles. Classes start promptly at 5:30 p.m. in the Community Room. Free to attend.",
  },
  {
    id: "cats-on-mats-2026-08-19",
    title: "Cats on Mats at Denver Animal Shelter",
    date: "2026-08-19",
    time: "5:30 PM",
    location: "Denver Animal Shelter, 1241 W. Bayaud Ave., Denver",
    description:
      "Every Wednesday from June through August, Denver Animal Shelter hosts Cats on Mats: a professionally instructed yoga class made better by roaming kittens. Bring your mat and enjoy an hour of downward dogs and kitten cuddles. Classes start promptly at 5:30 p.m. in the Community Room. Free to attend.",
  },
  {
    id: "cats-on-mats-2026-08-26",
    title: "Cats on Mats at Denver Animal Shelter",
    date: "2026-08-26",
    time: "5:30 PM",
    location: "Denver Animal Shelter, 1241 W. Bayaud Ave., Denver",
    description:
      "Every Wednesday from June through August, Denver Animal Shelter hosts Cats on Mats: a professionally instructed yoga class made better by roaming kittens. Bring your mat and enjoy an hour of downward dogs and kitten cuddles. Classes start promptly at 5:30 p.m. in the Community Room. Free to attend.",
  },
  {
    id: "kong-50th-anniversary-nmbr38-2026",
    title: "KONG 50th Anniversary Celebration",
    date: "2026-08-07",
    time: "5:00–9:00 PM",
    location: "Number Thirty Eight, 3560 Chestnut Place, Denver CO 80216",
    description:
      "Celebrate 50 years of KONG at Number Thirty Eight with local vendors, KONG giveaways, and pup cups featuring special edition birthday cake flavored treats. Enter prize drawings and grab a limited-edition KONG pint glass, with proceeds benefiting Foothills Animal Shelter. Come raise a glass and celebrate!",
    link: "https://www.nmbr38.com/calendar/kong-50th-anniversary-celebration",
  },
  {
    id: "mister-oso-boulder-world-cup",
    title: "World Cup Watching at Mister Oso Boulder",
    date: "2026-06-11",
    time: "June 11 through July 19",
    location: "Mister Oso Boulder",
    description:
      "Mister Oso Boulder's cozy yet energetic atmosphere makes it the ideal spot in Boulder for World Cup watching, with ample TV screens and delicious Latin fare throughout the tournament. Daily happy hour runs 3 to 6 p.m. Bonus: free valet parking at the Boulder Moxy Hotel.",
  },
  {
    id: "denver-sidewalk-stamp-contest-2026",
    title: "Denver Sidewalk Stamp Design Contest",
    date: "2026-07-31",
    location: "Denver (submissions online or by mail)",
    description:
      "Denver is inviting artists, designers, and creative thinkers of all ages and backgrounds to submit a sidewalk stamp design. The winner receives $1,000 and gets their design stamped into Denver's sidewalks for years to come. Designs must fit within 8 by 7 inches, include a reference to Denver, and feature the four-digit installation year. Five finalists will go to a citywide public vote, with the winning design unveiled in late September 2026. Deadline to apply: July 31, 2026. Submit online at the link below or mail to: Sidewalk Program, Denver Transportation and Infrastructure, 201 W Colfax Avenue, Dept. 508, Denver, CO 80202.",
    link: "https://www.denvergov.org/Government/Agencies-Departments-Offices/Agencies-Departments-Offices-Directory/Department-of-Transportation-and-Infrastructure/Programs-Services/Sidewalks/Sidewalk-Stamp-Contest",
  },
  {
    id: "sup-yin-yoga-bear-creek-2026-08-11",
    title: "Evening SUP Yin Yoga: Unwind on the Water",
    date: "2026-08-11",
    time: "5:30–7:00 PM",
    location: "Bear Creek Lake Park, Lakewood, CO",
    description:
      "Rocky Mountain Paddleboard and Firefly Community invite you to unwind on the water with a Stand-Up Paddleboard Yin Yoga session at Bear Creek Lake Park. All equipment is provided. Beginner-friendly: you only need to stand while paddling to the practice spot. All poses are done sitting or lying down. Long-held stretches help increase circulation and improve mobility, while the gentle movement of the lake soothes the nervous system. Register through Rocky Mountain Paddleboard.",
    link: "https://fareharbor.com/embeds/book/rockymtnpaddleboard/items/121890/calendar/2026/08/?full-items=yes&back=https://rockymtnpaddleboard.com/location/big-soda-lake&flow=882578&g4=yes",
  },
  {
    id: "affordable-arts-festival-2026-08-30",
    title: "15th Annual Affordable Arts Festival",
    date: "2026-08-30",
    time: "9:00 AM–3:00 PM",
    location: "Arapahoe Community College, 5900 S Santa Fe Dr, Littleton, CO 80120",
    description:
      "One day only: 160+ professional artists selling fine art for $150 or less. Works include paintings, photography, glass art, jewelry, fiber, leather, wood, prints, originals, and more, from Colorado artists and across the country. Ranked among the top five art shows in the country. Admission is $12 (tickets available online now and at the door). Arrive early for best selection: the line forms as early as 5 a.m. and gates open at 9. Artists unveil a fresh round of deals at 11 a.m. Free parking on site; RTD and light rail nearby. Proceeds from admission benefit the ACC Foundation and are matched by the Colorado Opportunity Initiative for student scholarships. The festival has donated $360,000 to ACC students to date.",
    link: "https://affordableartsfestival.com",
  },
  {
    id: "flipping-scripts-2-opening-2026-07-17",
    title: "Flipping Scripts 2: An Exhibition of Colorado Curators (Opening Reception)",
    date: "2026-07-17",
    time: "6:00–9:00 PM",
    location: "Bitfactory Gallery, 851 Santa Fe Drive, Denver",
    description:
      "Opening reception for \"Flipping Scripts 2,\" a group exhibition conceived by Dan Drossman that puts 16 of Denver's gallerists and curators on the other side of the wall. Participants include Grant Adams (Nine Dot Arts), Ray Carney (Naked Ray), Anthony Garcia (Birdseed Collective), Daisy McGowan (RiNo Art District), Eric Nord (Leon Gallery), Sophia Poppy-Erickson (Rule Gallery), and more. Each was asked to interpret \"What do we need right now?\" through their own art. The show runs July 17 through August 15. Gallery hours: Tues.–Sat., 11 a.m.–4 p.m.",
    link: "https://www.bitfactory.net",
  },
  {
    id: "flipping-scripts-2-first-friday-2026-08-07",
    title: "Flipping Scripts 2: First Friday at Bitfactory Gallery",
    date: "2026-08-07",
    time: "6:00–9:00 PM",
    location: "Bitfactory Gallery, 851 Santa Fe Drive, Denver",
    description:
      "Visit \"Flipping Scripts 2\" during the largest First Friday Art Walk of the year, when Santa Fe Drive closes to car traffic and the galleries throw open their doors. The exhibition features work by 16 of Denver's leading curators and gallerists, each responding to the question \"What do we need right now?\" through their own art. Curated by Dan Drossman. On view through August 15.",
    link: "https://www.bitfactory.net",
  },
  {
    id: "hopscotch-beer-garden-opening-2026-07-11",
    title: "Hopscotch Beer Garden Opens at Denargo Market",
    date: "2026-07-11",
    location: "Hopscotch Beer Garden, Denargo Market, Denver",
    description:
      "Denver's newest outdoor gathering spot opens at Denargo Market on July 11. Hopscotch features a 16-tap draft system with beer, wine, and ciders alongside canned cocktails, seltzers, and non-alcoholic options. Light bites and a rotating schedule of food trucks round out the food and drink, and a turf field hosts pick-up volleyball, soccer, and badminton. On-leash dogs are welcome. Ongoing programming includes Yappy Hour, trivia, bingo, bike-in movie nights, and fitness on the lawn. The first Second Sundays event, featuring music and coffee, takes place the following day on July 12.",
  },
  {
    id: "wild-hearts-western-nights-2026-08-01",
    title: "Wild Hearts and Western Nights",
    date: "2026-08-01",
    time: "6:00–8:30 PM",
    location: "The Ranch at Larimer County Fairgrounds, 5280 Arena Circle, Loveland, CO 80538",
    description:
      "An immersive cowboy romance experience from Spark Alchemy, featuring four acclaimed Colorado romance authors: Michelle Major, Jennie Marts, Mary Leo, and Elle Laine, for book signings and conversation. Cherry On Top Bookshop (Fort Collins) hosts a pop-up shop and Urban Cowgirl Denver runs a custom cowboy hat bar on-site. Expect lasso lessons, western-themed food and drinks, and live cowboy music throughout the evening. A prize drawing benefits Hope for Justice, an organization working to end human trafficking. Early bird tickets: $55 through July 15, then $77. VIP tickets ($99) include a book from a featured author, a $50 Minky Couture gift card, curated goodies from local women-owned businesses, and 20% off a future Spark Alchemy event.",
    link: "https://www.eventbrite.com/e/wild-hearts-western-nights-tickets-1992654788112?aff=RyanEstes",
  },
  {
    id: "dpc-social-study-ai-data-2026-07-14",
    title: "How You Are Using AI and How It Is Using You",
    date: "2026-07-14",
    time: "6:00–8:00 PM",
    location: "Denver Press Club, 1330 Glenarm Place, Denver",
    description:
      "A talk from Heath Morgan, attorney and author of \"The Memory Project,\" on the AI systems already shaping your daily life: your social media feed, email, commute, music, search results, banking app, keyboard, camera, and TV. You interact with 20+ AI systems every day, and most of them are collecting data about you under terms you've never read, with no expiration date. Morgan walks through what data is actually being collected, who profits from it, where the technology is headed, and what you can do about it today. He'll also share themes from his novel, set in 2085, following a generation that inherited the consequences of data their grandparents gave away for free. Part of The Social Study series at the Denver Press Club.",
  },
  {
    id: "founder-series-ai-panel-2026-07-22",
    title: "Founder Series: Artificial Intelligence and the New Frontier",
    date: "2026-07-22",
    time: "1:00–3:00 PM",
    location: "Grow House Co-Working, 5th Floor, Trinity Place Building, 1801 N Broadway, Denver, CO 80202",
    description:
      "An afternoon panel discussion charting the profound changes AI brings to society, from transforming creative fields to redefining the modern workplace. Hosted by Ryan Estes (AI for Founders Podcast), five panelists from the frontlines of design, culture, and corporate strategy discuss what AI means for careers and creativity. Followed by Q&A and networking. Open to anyone curious about AI.",
    link: "https://www.evite.com/event/004BIIAE4SKDAARFOEPROSRZ5HWP4I/",
  },
  {
    id: "colorado-saves-the-world-2026-07-23",
    title: "Colorado Saves the World: Your Regional News Quiz!",
    date: "2026-07-23",
    time: "7:00 PM",
    location: "Dude IDK Studios, 2801 N Downing St, Denver, CO 80205",
    description:
      "A fast-paced, fun-filled news quiz spotlighting the weird, wild, and wonderful happenings in Denver, Colorado, and the Rocky Mountain region. A panel of Denver's funniest comedians and celebrity guests from all walks of life bring you the freshest news, hottest takes, and coolest interviews in the West. If you love NPR's Wait Wait Don't Tell Me, you'll have a blast with Colorado Saves the World.",
    link: "https://denvercomedy.multipass.com/coloradosavestheworld",
  },
  {
    id: "sweet-action-national-ice-cream-week-2026",
    title: "National Ice Cream Week at Sweet Action",
    date: "2026-07-19",
    location: "Sweet Action Ice Cream, four Denver locations (Uptown, Broadway, Wash Park, Jeff Park)",
    description:
      "Sweet Action Ice Cream is celebrating National Ice Cream Week with daily promotions leading up to National Ice Cream Day on Sunday, July 19. Anyone who visits during the week can enter to win a free ice cream party pack, with one winner drawn per location on July 19. New and existing loyalty members get one free topping all week. The final days include half-priced pints on Saturday, July 18, and four raffle winners announced on National Ice Cream Day, July 19.",
  },
  {
    id: "molino-chido-world-cup-final-2026",
    title: "World Cup Final Watch Party at Molino Chido",
    date: "2026-07-19",
    time: "1:00 PM",
    location: "Molino Chido, Stanley Marketplace, Denver",
    description:
      "Molino Chido is welcoming World Cup fans to its Stanley Marketplace dining room for the championship final. Tune in on the large screen projector with tacos and bebidas in hand, plus food and drink specials during the match. Walk-ins welcome, reservations recommended.",
  },
  {
    id: "ay-papi-world-cup-final-2026",
    title: "World Cup Final Watch Party at Ay Papi",
    date: "2026-07-19",
    time: "11:00 AM",
    location: "Ay Papi, Cherry Creek, Denver",
    description:
      "Cherry Creek's Ay Papi is hosting a full-day World Cup Final watch party. Doors open at 11 a.m. with a pre-match DJ set before the 1 p.m. kickoff on a giant outdoor screen with full match audio. Expect food and drink specials all day, additional food trucks on site, and a post-game DJ to keep the celebration going. Walk-ins welcome, reservations suggested.",
    link: "https://aypapidenver.com",
  },
  {
    id: "olive-finch-cherry-creek-backyard-sundays-2026",
    title: "Cherry Creek Backyard Sundays at Olive & Finch",
    date: "2026-07-20",
    time: "4:00–8:00 PM",
    location: "Olive & Finch Cherry Creek, Denver",
    description:
      "Every Sunday through the end of August, Olive & Finch's Cherry Creek location offers a summer barbecue menu from 4 to 8 p.m. Grilled burgers, a toppings bar, macaroni and cheese, and grilled broccoli start at $78 for a party of four (under $20 per person). A rotating \"Chef's Burger\" special is available each week for an extra $5, with options like a Cowboy Burger with bacon, cheddar, crispy onions, and blueberry habanero BBQ sauce.",
    link: "https://oliveandfinch.com",
  },
  {
    id: "olive-finch-sunset-cinema-picnic-2026-07-21",
    title: "Summer Sunset Cinema: Dinner Baskets from Olive & Finch",
    date: "2026-07-21",
    location: "Olive & Finch, Denver Performing Arts Complex, Denver",
    description:
      "Heading to the Summer Sunset Cinema series at sculpture park? Pick up a dinner basket from Olive & Finch's Denver Performing Arts Complex location beforehand. Each basket serves four for $68 and includes artisanal sandwiches, fresh sides, refreshments, and classic movie snacks. Upgrade options include canned cocktails and bottles of wine. Pre-orders available online. Basket pickup also available for the August 4 and August 18 screenings.",
  },
  {
    id: "sorry-gorgeous-ums-kickoff-2026",
    title: "UMS Kickoff at Sorry Gorgeous",
    date: "2026-07-23",
    time: "6:00–9:00 PM",
    location: "Sorry Gorgeous, Denver",
    description:
      "Sorry Gorgeous rooftop bar hosts an Underground Music Showcase kickoff with live music, crafted cocktails, and panoramic city views. Lineup: Mlady (6 to 6:45 p.m.), Riley J (7 to 7:45 p.m.), and Kayla Marque (8 to 8:45 p.m.). Reservations recommended.",
    link: "https://sorrygorgeousrooftop.com",
  },
  {
    id: "gattara-patio-series-2026",
    title: "Gattara Patio Series: Free Live Music Thursdays Through August",
    date: "2026-07-24",
    time: "5:00–8:00 PM",
    location: "Gattara, Uptown Denver",
    description:
      "Gattara, the Italian-American eatery in Denver's Uptown neighborhood, hosts free live music every Thursday evening on its expansive patio through August. Wine specials from Sonoma-Cutrer are featured alongside the full menu of Neapolitan-style pizzas, antipasti, and risotto. Runs every Thursday, 5 to 8 p.m., through the end of August.",
    link: "https://gattararestaurant.com",
  },
  {
    id: "death-and-co-ums-lounge-2026",
    title: "Death & Co VIP UMS Lounge at The Ramble Hotel",
    date: "2026-07-24",
    time: "July 24–26",
    location: "The Ramble Hotel (Vauxhall venue), Denver",
    description:
      "Death & Company Denver hosts a VIP Underground Music Showcase lounge at The Ramble Hotel's private air-conditioned venue, Vauxhall, steps from the Underground Stage. Lounge access includes complimentary Death & Co cocktails, snacks, and a mezzanine-level Garden viewing area. Day passes are $50; weekend access is $125. A hotel UMS VIP Package is also available, bundling a guest room stay with two festival passes and lounge access.",
  },
  {
    id: "drunk-christmas-july-fiction-beer-2026",
    title: "Drunk Christmas in July at Fiction Beer Company",
    date: "2026-07-25",
    time: "8:00 PM",
    location: "Fiction Beer Company, 7101 E Colfax Ave, Denver, CO 80220",
    description:
      "Audacious Immersive's award-winning Drunk Christmas, winner of Westword's Best Holiday Show (2024), returns for a one-night-only Christmas in July edition at Fiction Beer Company. Their interactive adaptation of A Christmas Carol gets a midsummer makeover as a merrily tipsy cast attempts to teach Scrooge the true meaning of Christmas six months early. Expect beach balls instead of snowballs, tropical holiday vibes, Mele Kalikimaka, and all the chaotic charm that has made Drunk Christmas a Denver favorite. Join in with an A Christmas Carol-themed drinking game, grab a Rocky Horror-style prop bag, or simply sit back and enjoy the joyful absurdity with friends. Ugly Christmas sweater or Hawaiian shirt, you'll fit right in. Tickets are pay-what-you-can with VIP upgrades available. All ages; must be 21+ to drink. Runtime: 45 minutes to one hour. All audience interactions are opt-in.",
    link: "https://www.tickettailor.com/events/audaciousimmersive/2306204",
  },
  {
    id: "forget-me-not-oyster-social-2026-07-25",
    title: "Oyster Social at Forget Me Not",
    date: "2026-07-25",
    time: "1:00 PM",
    location: "Forget Me Not, Cherry Creek, Denver",
    description:
      "The Cherry Creek cocktail lounge Forget Me Not opens early for a summer patio soiree with rotating market oysters on ice, live jazz, and a curated menu of bubbles, mimosas, and refreshing spritzes. Walk-ins welcome, reservations encouraged. The event recurs on August 29.",
  },
  {
    id: "brown-palace-sip-stir-2026-07-25",
    title: "Sip & Stir: Mixology Class at The Brown Palace",
    date: "2026-07-25",
    location: "Brown Palace Club, The Brown Palace, Denver",
    description:
      "A professionally led mixology class at the Brown Palace Club teaches guests to craft standout cocktails, with spirit-free options included. Each $55 ticket includes two alcoholic beverages, one non-alcoholic beverage, recipe cards to take home, branded swag from the featured spirit, and a cheese board. Only 25 seats available per class. The series continues on August 29.",
    link: "https://brownpalace.com",
  },
  {
    id: "osteria-marco-christmas-july-drag-bingo-2026",
    title: "Christmas in July Drag Bingo Brunch at Osteria Marco",
    date: "2026-07-26",
    time: "10:30 AM",
    location: "Osteria Marco, Denver",
    description:
      "Osteria Marco is decking the halls for a Christmas in July Drag Bingo Brunch on Sunday, July 26, starting at 10:30 a.m. The $25 entry includes multiple bingo cards, an epic drag show, and a modern Italian brunch. Reservations via OpenTable.",
  },
  {
    id: "luca-culinary-playdate-isle-of-skye-2026",
    title: "Culinary Playdate at Luca: Isle of Skye",
    date: "2026-07-28",
    location: "Luca, Governor's Park, Denver",
    description:
      "Luca, the rustic fine-dining Italian institution in Governor's Park, hosts its monthly creative \"culinary playdates.\" July's theme is an unexpected collision of Italian and Scottish cuisines. The exclusive menu is the only one offered that evening and runs $90 per person. Reservations via OpenTable.",
  },
  {
    id: "rare-bird-dog-happy-hour-2026-07-28",
    title: "Bird Dog Happy Hour at Rare Bird",
    date: "2026-07-28",
    time: "4:00–7:00 PM",
    location: "Rare Bird at Halcyon, Cherry Creek, Denver",
    description:
      "Rare Bird hosts a pup-friendly happy hour with a dog-friendly menu including house-made peanut butter treats, puppy poke bowls, and \"Australian Shepard's\" pie. Free to attend and open to all guests and their dogs. A portion of proceeds benefits True Companions. Future dates: August 25, September 29 (with adoption opportunities), and October 27.",
  },
  {
    id: "aunt-lethas-sourdough-class-2026-07-29",
    title: "Sourdough Baking Class with Aunt Letha's Bakery",
    date: "2026-07-29",
    location: "Homestead in the Hood Mercantile, Lakewood, CO",
    description:
      "Aunt Letha's Bakery hosts a beginner-to-intermediate sourdough demonstration class at Homestead in the Hood Mercantile, a new Lakewood grocery, gift, and honey shop. The two-hour workshop covers starters, fermentation science, the seven steps of making a classic sourdough loaf, and techniques like adding inclusions. Homemade snacks are provided; drinks available for purchase. Basic Ticket: $75 (full class plus emailed presentation). Baker's Bundle: $100 (adds a mature sourdough starter and a fresh loaf to take home). Use code \"BREADPLS\" for 25% off. Classes recur on the last Saturday of every month.",
  },
  {
    id: "hyatt-regency-cocktail-class-2026-07-30",
    title: "Be the Bartender: Espresso Martini Class at Peaks Lounge",
    date: "2026-07-30",
    location: "Peaks Lounge, Hyatt Regency Denver",
    description:
      "Beat the heat 27 floors above Denver at Peaks Lounge, where Ketel One Vodka is taking over for a cocktail crafting evening. Guests learn to make the perfect Espresso Martini, explore variations, and enjoy their creation alongside a welcome cocktail. $46 per person. Two sessions: 5:30 p.m. and 6:30 p.m.",
  },
  {
    id: "bright-nights-vip-opening-2026",
    title: "Bright Nights at Four Mile: VIP Opening Night",
    date: "2026-07-31",
    time: "8:00–11:00 PM",
    location: "Four Mile Historic Park, Denver",
    description:
      "Be the first to experience Bright Nights at Four Mile at the VIP opening night on Friday, July 31. Tickets ($125) include live music, complimentary food from local food trucks, two free drinks, and access to the \"Time and Space Traveler Immersive Experience\" by Elevate Immersive, where guests solve riddles to uncover the secret stories of lanterns throughout the park. The main Bright Nights season then runs Wednesday through Sunday evenings, 7 to 11 p.m., from August 8 through November 8.",
  },
  {
    id: "leven-deli-8th-anniversary-2026",
    title: "Leven Deli 8th Anniversary: $8 Menu",
    date: "2026-07-31",
    location: "Leven Deli, Golden Triangle, Denver",
    description:
      "Leven Deli celebrates its eighth anniversary with a one-day $8 menu on Friday, July 31 only. Specials include $8 bottles of wine (limit one per person, while supplies last), $8 house spritz, $8 olives and feta, and $8 pimento cheese dip.",
    link: "https://eatleven.com",
  },
  {
    id: "rare-bird-colorado-150th-birthday-2026",
    title: "Colorado's 150th Birthday Party at Rare Bird",
    date: "2026-08-01",
    time: "10:00 AM–10:00 PM",
    location: "Rare Bird at Halcyon, Cherry Creek, Denver",
    description:
      "Celebrate Colorado's 150th birthday at Rare Bird, the rooftop bar atop Halcyon in Cherry Creek. Coors will be on-site all day alongside Rare Bird's full drink menu. Colorado-themed bites include smoked trout dip, green chili quesadillas, bison tartar, and fresh warm peaches. Live DJ sets at sunset round out the evening. Free to attend; RSVPs encouraged.",
  },
  {
    id: "olive-finch-sunset-cinema-picnic-2026-08-04",
    title: "Summer Sunset Cinema: Dinner Baskets from Olive & Finch",
    date: "2026-08-04",
    location: "Olive & Finch, Denver Performing Arts Complex, Denver",
    description:
      "Heading to the Summer Sunset Cinema series at sculpture park? Pick up a dinner basket from Olive & Finch's Denver Performing Arts Complex location beforehand. Each basket serves four for $68 and includes artisanal sandwiches, fresh sides, refreshments, and classic movie snacks. Upgrade options include canned cocktails and bottles of wine. Pre-orders available online.",
  },
  {
    id: "leven-chocolate-chip-cookie-day-2026",
    title: "National Chocolate Chip Cookie Day at Leven",
    date: "2026-08-04",
    location: "Leven Deli Co. and Leven Supply, Denver",
    description:
      "Leven celebrates National Chocolate Chip Cookie Day with $1 fresh-baked chocolate chip cookies, available all day (or while supplies last) at both Leven Deli Co. and Leven Supply.",
    link: "https://eatleven.com",
  },
  {
    id: "peak-protocol-mountain-longevity-retreat-2026",
    title: "Peak Protocol: Mountain Longevity Retreat",
    date: "2026-08-06",
    time: "August 6–9 (4-day retreat)",
    location: "SageStone Adventure Lodge, Granite, CO (near Twin Lakes and Buena Vista)",
    description:
      "Peak Protocol is a 4-day science-first longevity retreat running August 6 to 9 at SageStone Adventure Lodge in Granite, CO. The program brings together longevity doctors and scientists with participants who want to get serious about their health, with the goal of leaving with a personalized longevity protocol. Each attendee receives a custom biomarker panel before arrival and wears a continuous glucose monitor starting Day 1. Experts and researchers present on vascular aging, gut health, and more, followed by physician consultations reviewing your actual data. Daily activities include Zone 2 hikes at 9,000 feet, sauna sessions, and longevity-optimized meals. The retreat concludes with a written personalized longevity protocol for each participant to take home.",
    link: "https://mtnlongevity.com/",
  },
  {
    id: "molino-chido-open-fire-cookout-2026-08-09",
    title: "Molino Chido Open Fire Cookout",
    date: "2026-08-09",
    time: "11:00 AM–3:00 PM",
    location: "Molino Chido, Stanley Marketplace, Denver",
    description:
      "Chef Michael Diaz de Leon mans the grill for wood-fired bites on Molino Chido's patio, which is normally closed to the public and only open for special events. Specialty cocktails and the full Molino Chido menu are also available indoors and out. Walk-ins welcome, reservations recommended.",
  },
  {
    id: "bar-dough-second-sunday-suppers-2026-08-09",
    title: "Second Sunday Suppers at Bar Dough",
    date: "2026-08-09",
    location: "Bar Dough, Denver",
    description:
      "On the second Sunday of each month, Bar Dough invites guests in for an evening of Italian family-style favorites, live music, and the restaurant's warm vintage ambiance. The $35 per person menu includes salad and a rotating main course, designed for sharing among parties of 2 to 4. Reservations via OpenTable.",
  },
  {
    id: "call-me-pearl-perseid-2026",
    title: "Prophecies at Pearl's: Perseid Meteor Shower Night",
    date: "2026-08-12",
    location: "Call Me Pearl, 1600 20th St, Denver, CO 80202",
    description:
      "Call Me Pearl hosts a special Prophecies at Pearl's evening timed to the peak of the Perseid meteor shower. The celestial-themed night features numerology readings with Numerology Fairy, custom flash tattoos inspired by guests' angel numbers from Little Bird Tattoo Club, and cosmic cocktails like The 11:11, crafted with house-infused blueberry gin, lavender, lemon, and rose. Fresh oysters and reservations encouraged.",
  },
  {
    id: "rare-bird-pizza-class-2026-08-13",
    title: "Pizza Making Class at Rare Bird",
    date: "2026-08-13",
    location: "Rare Bird at Halcyon, Cherry Creek, Denver",
    description:
      "Rare Bird, the rooftop bar atop Halcyon in Cherry Creek, hosts a hands-on pizza-making class where guests stretch, top, fire, and eat their own pizza alongside a paired glass of wine. $90 per person. The \"Pie in the Sky\" package also available, combining two class tickets with an overnight hotel stay. Additional class: September 10.",
  },
  {
    id: "make-a-wish-spencer-crandall-2026",
    title: "Make-A-Wish Colorado Summer Concert Series: Spencer Crandall",
    date: "2026-08-14",
    time: "5:00 PM",
    location: "Number Thirty Eight, 3560 Chestnut Pl, Denver, CO 80216",
    description:
      "Spencer Crandall headlines the Make-A-Wish Colorado Summer Concert Series at Number Thirty Eight. Every ticket sold supports Make-A-Wish Colorado, bringing hope and life-changing wishes to children with critical illnesses throughout the state. Enjoy live country music, great food, cold drinks, and community for a great cause. General Admission $15, VIP $60.",
    link: "https://www.eventbrite.com/e/spencer-crandall-tickets-1993601667253",
  },
  {
    id: "savannah-bananas-rally-hotel-2026",
    title: "Savannah Bananas Specials at The OG and Call Me Pearl",
    date: "2026-08-14",
    time: "August 14-15",
    location: "The Rally Hotel, 1600 20th St, Denver, CO 80202",
    description:
      "Celebrate the Savannah Bananas' return to Coors Field with banana-inspired menus at The Rally Hotel. The OG serves its Banana Bash menu with Banana French Toast and the Banana Taffy Tini, while Call Me Pearl offers the Call Your Nana menu featuring Banana Bread Pudding and a Banana Old Fashioned. The perfect pre- or post-game stop, available August 14 and 15.",
  },
  {
    id: "bright-nights-four-mile-2026",
    title: "Bright Nights at Four Mile Historic Park",
    date: "2026-08-14",
    time: "7:00–11:00 PM (Wed–Sun through Nov. 8)",
    location: "Four Mile Historic Park, Denver",
    description:
      "Denver's original lantern festival returns to Four Mile Historic Park for its fourth year. Wander 12 acres discovering brightly colored lanterns across five themed worlds: space and time, the perspective of a Four Mile honeybee, African animals, the deep ocean, and Victorian literary classics. New this year: the self-guided Time and Space Traveler Immersive Experience challenges guests to solve riddles to uncover secret stories of lanterns throughout the park, with completers entered to win a Four Mile Historic Park family membership. Plus, the Sounds of Light Silent Disco ($20) offers a headset with three curated music stations. Available Wednesday through Sunday evenings, 7 to 11 p.m., through November 8.",
  },
  {
    id: "molino-chido-open-fire-cookout-2026-08-16",
    title: "Molino Chido Open Fire Cookout",
    date: "2026-08-16",
    time: "12:00 PM",
    location: "Molino Chido, Stanley Marketplace, Denver",
    description:
      "Chef Michael Diaz de Leon mans the grill for the second Open Fire Cookout of the season at Molino Chido's patio, which is only open for special events. Featured wines from Craft Wine Co. join the traditional Molino Chido menu, available indoors and out. Walk-ins welcome, reservations recommended.",
  },
  {
    id: "olive-finch-sunset-cinema-picnic-2026-08-18",
    title: "Summer Sunset Cinema: Dinner Baskets from Olive & Finch",
    date: "2026-08-18",
    location: "Olive & Finch, Denver Performing Arts Complex, Denver",
    description:
      "Heading to the Summer Sunset Cinema series at sculpture park? Pick up a dinner basket from Olive & Finch's Denver Performing Arts Complex location beforehand. Each basket serves four for $68 and includes artisanal sandwiches, fresh sides, refreshments, and classic movie snacks. Upgrade options include canned cocktails and bottles of wine. Pre-orders available online.",
  },
  {
    id: "networking-behind-the-screen-skill-lab-2026",
    title: "Network Like a Human: Networking Behind the Screen LinkedIn Skill Lab",
    date: "2026-08-19",
    time: "11:00 AM and 6:00 PM",
    location: "Online",
    description:
      "A 90-minute interactive experience for professionals who want to use LinkedIn as it was intended: a relationship-building platform, not a sales tool. Learn how to create a profile that builds trust, start conversations people actually want to have, and nurture meaningful relationships without relying on automation, LinkedIn Premium, or mass-message tactics. The best opportunities come from strengthening the right connections, not collecting more of them. Two sessions available: 11 a.m. and 6 p.m. $75 per person.",
    link: "https://www.articulated-intelligence.com/networking-behind-the-screen-skill-lab",
  },
  {
    id: "colorado-saves-the-world-comedy-2026-08-20",
    title: "Colorado Saves the World! Your Regional Comedy News Quiz",
    date: "2026-08-20",
    time: "7:00 PM",
    location: "Five Points, Denver",
    description:
      "A fast-paced comedy game show turning current events into your new favorite entertainment. Colorado Saves the World! features a panel of Colorado's funniest comedians tackling the weird, wild, and wonderful happenings from across the state and Rocky Mountain region, with fresh news, hot takes, and surprise interviews. If you love NPR's Wait Wait Don't Tell Me, you'll have a blast.",
    link: "https://denvercomedy.multipass.com/coloradosavestheworld",
  },
  {
    id: "st-julien-vegan-harvest-dinner-2026",
    title: "Annual Vegan Harvest Dinner at St Julien",
    date: "2026-08-20",
    time: "6:00 PM",
    location: "St Julien Hotel & Spa, Boulder, CO",
    description:
      "St Julien Hotel & Spa hosts its annual Vegan Harvest Dinner on Thursday, August 20, from 6 to 9 p.m. Chef Rich Byers has crafted a three-course vegan menu celebrating the season's finest produce sourced from the onsite garden and neighboring Boulder Farmer's Market. The evening begins with a welcome cocktail and passed appetizers, followed by dinner with curated wine pairings. Tickets are $90 per person or $120 with wine pairings.",
  },
  {
    id: "make-a-wish-tyler-farr-2026",
    title: "Make-A-Wish Colorado Summer Concert Series: Tyler Farr",
    date: "2026-08-22",
    time: "5:00 PM",
    location: "Number Thirty Eight, 3560 Chestnut Pl, Denver, CO 80216",
    description:
      "Tyler Farr headlines the Make-A-Wish Colorado Summer Concert Series at Number Thirty Eight. Known for chart-topping hits like \"Redneck Crazy,\" \"Whiskey in My Water,\" and \"A Guy Walks Into a Bar,\" Farr delivers a high-energy live show country fans won't want to miss. Every ticket sold supports Make-A-Wish Colorado, granting life-changing wishes for children with critical illnesses throughout the state. Enjoy live music, great food, cold drinks, and community for a great cause. General Admission $15, VIP $60.",
    link: "https://www.eventbrite.com/e/tyler-farr-tickets-1993602491719",
  },
  {
    id: "mizuna-25th-anniversary-2026",
    title: "Mizuna's 25th Anniversary Block Party Birthday Bash",
    date: "2026-08-22",
    location: "Mizuna and Luca, Governor's Park, Denver",
    description:
      "Mizuna celebrates 25 years with a flip-style progressive dinner for up to 100 guests traveling between Luca and Mizuna in Governor's Park. Guests experience three courses at both restaurants, starting at whichever they choose, with a musical intermezzo and toast on Luca's patio in between. Expect favorite pasta dishes at Luca and a seafood-forward menu honoring 25 years of Bonanno Concepts at Mizuna. Live big-band music sets the tone; the evening concludes with birthday cake. Guests can continue the celebration at neighboring Vesper and Salita. $250 per person. Reservations via OpenTable.",
  },
  {
    id: "leven-supply-soter-wine-2026",
    title: "Soter Vineyards Wine Tasting at Leven Supply",
    date: "2026-08-22",
    time: "5:00 PM",
    location: "Leven Supply, Wash Park, Denver",
    description:
      "Soter Vineyards returns to Leven Supply by popular demand for a relaxed tasting event on Saturday, August 22, from 5 to 7 p.m. No ticket needed. Stop by to taste through a selection of Oregon wines unavailable anywhere else in Colorado. Free to attend.",
    link: "https://eatleven.com",
  },
  {
    id: "denver-food-wine-festival-2026",
    title: "Denver Food + Wine Festival",
    date: "2026-08-26",
    time: "August 26-29",
    location: "Denver",
    description:
      "Colorado's largest restaurant-industry fundraiser returns for four days of food, wine, and spirits, presented by the Colorado Restaurant Foundation in partnership with Southern Glazer's Wine & Spirits. Highlights include a Grand Tasting featuring local chefs who starred on Bravo's Top Chef (including Pig and Tiger's Darren Chang and Travis Masar), VIP Grand Tasting seminars, and the Dine Out culinary auction. New this year: Grand Tasting newcomers including Rougarou, Mother Other, Molotov Kitschen + Cocktails, and Welton Street Cafe, plus new food trucks from Radical Sasquatch Dumpling Company, Rolling Stoves, and African Caribbean Palate at the Shake + Brake Showdown. Proceeds support hospitality workers across Colorado.",
    link: "https://denverfoodandwine.com/",
  },
  {
    id: "osteria-marco-palisade-peach-dinner-2026",
    title: "15th Annual Cheers to Palisade! Peach Dinner at Osteria Marco",
    date: "2026-08-26",
    location: "Osteria Marco, Denver",
    description:
      "Osteria Marco's eighth-annual Palisade Peach Dinner returns for one night only on August 26. Every course features Palisade peaches: house-made burrata with peach mostarda and grilled sourdough, mixed greens with grilled peaches and house-made ricotta, pasta radiatore with tomato-peach sugo and diced pork belly, a double bone-in pork chop with caramelized peaches and citrus peach sauce, and peach panna cotta with polenta crumble. $75 per person.",
  },
  {
    id: "flair-report-podcast-launch-2026-08-27",
    title: "The Flair Report Podcast: Live Recording and Exclusive Networking",
    date: "2026-08-27",
    time: "4:00–6:00 PM",
    location: "Firmspace Denver, 1401 Lawrence St #1600, Denver, CO 80202",
    description:
      "inFlaire Events launches The Flair Report, a new live podcast exploring the stories, strategy, and spark behind inspiring leaders, entrepreneurs, and brands, with an inaugural live recording at Firmspace Denver. The first guest is Marco Campos, founder, executive chairman, and chief culture officer of the Campos Family of Companies, in conversation about building a multinational business from the ground up. Expect an authentic, behind-the-scenes conversation with audience participation, plus exclusive networking with executives, entrepreneurs, and community leaders before and after the recording. Attendance is complimentary but by invitation only, with extremely limited seating; advance registration is required and additional guests will be waitlisted once capacity is reached. Dress code is business casual with a touch of flair.",
    link: "https://luma.com/up3005ck",
  },
  {
    id: "peaks-lounge-hibiscus-paloma-class-2026-08-27",
    title: "Be the Bartender: Hibiscus Paloma Class at Peaks Lounge",
    date: "2026-08-27",
    time: "5:30 PM and 6:30 PM",
    location: "Peaks Lounge, Hyatt Regency Denver, Denver",
    description:
      "Expert bartenders at Peaks Lounge, 27 floors above Denver at Hyatt Regency, guide guests through crafting a balanced, spirit-free Hibiscus Paloma. Tickets are $46 and include a welcome drink before class. Two sessions available on Thursday, August 27: 5:30 p.m. and 6:30 p.m.",
  },
  {
    id: "work-from-moodswing-2026-08-28",
    title: "Work from Moodswing with @workfromdenver",
    date: "2026-08-28",
    time: "12:00–4:00 PM",
    location: "Moodswing, 3625 E 48th Ave, Denver, CO 80216",
    description:
      "End your work week alongside the Denver WFH community at Moodswing, one of Chloe's favorite remote work and pickleball hangouts, and be among the first to try Moodswing's newly relaunched coffee and breakfast program. Expect a dedicated work-friendly space, unlimited drip coffee (or $1 off a specialty cafe beverage), a reserved pickleball court for open play, networking with other remote workers, raffles featuring favorite work-from-anywhere spots, and more.",
    link: "https://www.eventbrite.com/e/work-from-moodswing-tickets-1998128200235",
  },
  {
    id: "bright-nights-adults-only-2026-08-28",
    title: "Bright Nights Adults-Only Night at Four Mile Historic Park",
    date: "2026-08-28",
    time: "7:00 PM",
    location: "Four Mile Historic Park, Denver",
    description:
      "One of two 21+ evenings at Bright Nights, Four Mile Historic Park's annual lantern festival. The full lantern experience is on offer alongside DJs and additional sponsor activations throughout the park. Perfect for date nights or friend group outings. The second adults-only night is September 11.",
  },
  {
    id: "denver-food-wine-grand-tasting-2026-08-29",
    title: "Denver Food + Wine Festival: Grand Tasting",
    date: "2026-08-29",
    time: "VIP noon to 4 p.m., First Taste and GA 1 to 4 p.m.",
    location: "Denver",
    description:
      "Spend the afternoon tasting your way through unlimited bites from 40+ restaurants across Colorado, alongside free-flowing wines, craft cocktails, spirits, and N/A beverages, all included with your ticket. Beyond the food, catch a tarot card reader, the roaming photo booth, a caricature artist, and music throughout the afternoon. Go VIP for a quick-access entry line, 12 VIP-exclusive restaurants, high-end wines and spirits, a dedicated lounge, early access to General Admission restaurants, and free drop-in tasting seminars on bourbon, sake, and more. Proceeds support Colorado's restaurant workers. A few Early Bird tickets remain before prices go up.",
    link: "https://denverfoodandwine.com/",
  },
  {
    id: "tivoli-edelweiss-oktoberfest-2026-08-29",
    title: "The First Oktoberfest of the Season",
    date: "2026-08-29",
    time: "12:00–6:00 PM (Aug 29–30)",
    location: "Tivoli Edelweiss Club, 17832 Highway 8, Morrison, CO 80465",
    description:
      "Kick off Oktoberfest season with the toe-tapping tunes of the Alpen Echo and the Rhinelanders at this family-friendly, two-day event. The grounds include a pond that's perfect for a picnic while the kids play, plus authentic German food. No pets please, though service animals are welcome. Adults are $5; kids 17 and under are free. Runs August 29 and 30, noon to 6 p.m. both days.",
    link: "https://tevedelweiss.org",
  },
  {
    id: "forget-me-not-oyster-social-2026-08-29",
    title: "Oyster Social at Forget Me Not",
    date: "2026-08-29",
    time: "1:00 PM",
    location: "Forget Me Not, Cherry Creek, Denver",
    description:
      "The Cherry Creek cocktail lounge Forget Me Not opens early for a summer patio soiree with rotating market oysters on ice, live jazz, and a curated menu of bubbles, mimosas, and refreshing spritzes. Walk-ins welcome, reservations encouraged.",
  },
  {
    id: "brown-palace-sip-stir-2026-08-29",
    title: "Sip & Stir: Mixology Class at The Brown Palace",
    date: "2026-08-29",
    location: "Brown Palace Club, The Brown Palace, Denver",
    description:
      "A professionally led mixology class at the Brown Palace Club teaches guests to craft standout cocktails, with spirit-free options included. Each $55 ticket includes two alcoholic beverages, one non-alcoholic beverage, recipe cards to take home, branded swag from the featured spirit, and a cheese board. Only 25 seats available per class.",
    link: "https://brownpalace.com",
  },
  {
    id: "make-a-wish-mike-eli-2026",
    title: "Make-A-Wish Colorado Summer Concert Series: Mike Eli of the Eli Young Band",
    date: "2026-08-30",
    time: "5:00 PM",
    location: "Number Thirty Eight, 3560 Chestnut Pl, Denver, CO 80216",
    description:
      "Mike Eli, lead singer and co-founder of the Eli Young Band, headlines the Make-A-Wish Colorado Summer Concert Series at Number Thirty Eight. Known for hits like \"Crazy Girl,\" \"Even If It Breaks Your Heart,\" \"Love Ain't,\" and \"Drunk Last Night,\" Eli brings the songs that made Eli Young Band a country favorite to an intimate live performance. Every ticket sold supports Make-A-Wish Colorado, granting life-changing wishes for children with critical illnesses throughout the state. Enjoy live music, great food, cold drinks, and community for a great cause.",
    link: "https://www.eventbrite.com/e/mike-eli-of-eli-young-band-tickets-1993602915988",
  },
  {
    id: "voicequest-connect-2026-09-03",
    title: "VoiceQuest CONNECT",
    date: "2026-09-03",
    time: "1:00–6:00 PM (Happy Hour 5:00–6:00 PM)",
    location: "Denver",
    description:
      "Spend the afternoon experiencing professional speakers live, with short talks, powerful stories, fun interactive CONNECT sessions, and plenty of chances to meet people along the way. You don't have to be an event planner or looking for a speaker, just come because it sounds like a fun way to spend an afternoon. Stick around for the Happy Hour from 5 to 6 p.m. for appetizers and cocktails with the speakers and other attendees.",
    link: "https://www.eventbrite.com/e/1984085145079",
  },
  {
    id: "la-vie-en-rose-rino-opening",
    title: "La Vie En Rose Opens in RiNo",
    date: "2026-09-11",
    location: "1336 27th St., Denver (RiNo)",
    description:
      "Intimate Parisian-inspired cocktail and Champagne bar from the team behind Nocturne opens Friday, Sept. 11. Nicole and Scott Mattson channel the elegance of Paris with a craft cocktail list built around French spirits and one of Colorado's largest Champagne bottle lists, with more than 120 selections. The 1,300-square-foot space includes The Gallery, an adjacent art-filled room hosting private events and wine dinners for up to 30 guests, or up to 60 combined with the bar. Nightly aperitif hour runs 5 to 6 p.m. with special pricing on wine, Champagne, and an infused Dubonnet spritz. Open 5 to 10 p.m. Wednesday, Thursday, and Sunday, and 5 to 11 p.m. Friday and Saturday.",
    link: "https://lverosebar.com",
  },
  {
    id: "growth-value-optionality-forum-2026",
    title: "Growth, Value & Optionality: A Forum for Established Business Owners",
    date: "2026-09-10",
    time: "11:30 AM",
    location: "The Jacquard, Autograph Collection, Denver, CO",
    description:
      "A practical one-day forum for established business owners focused on growing enterprise value, reducing risk, and creating future optionality. Sessions cover what makes a business more valuable and transferable, how to reduce owner dependence, and how to connect business growth to personal wealth. Featuring keynote speaker Gerry O'Brion on big-brand growth frameworks, plus sessions with Sean Hutchinson (business value growth), Cindy Carrillo (personal readiness and life after exit), and Benjamin Bender (financial readiness). The day opens with a moderated conversation with owners who have completed successful exits. Runs 11:30 a.m. to 6 p.m.",
    link: "https://www.eventbrite.com/e/growth-value-optionality-a-forum-for-established-business-owners-tickets-1989906624280",
  },
  {
    id: "bright-nights-adults-only-2026-09-11",
    title: "Bright Nights Adults-Only Night at Four Mile Historic Park",
    date: "2026-09-11",
    time: "7:00 PM",
    location: "Four Mile Historic Park, Denver",
    description:
      "One of two 21+ evenings at Bright Nights, Four Mile Historic Park's annual lantern festival. The full lantern experience is on offer alongside DJs and additional sponsor activations throughout the park. Perfect for date nights or friend group outings. The first adults-only night is August 28.",
  },
  {
    id: "between-the-pages-romance-festival-2026",
    title: "Between the Pages: A Romance Readers Festival",
    date: "2026-09-19",
    time: "10:00 AM",
    location: "Arapahoe Community College, Littleton, CO",
    description:
      "A one-day festival celebrating the fast-growing romance and romantasy reader community, running 10 a.m. to 3 p.m. Expect author appearances, curated vendors, and interactive experiences for fans of romance and romantasy. Presented by Spark Alchemy.",
    link: "https://events.humanitix.com/between-the-pages-a-romance-readers-festival",
  },
  {
    id: "panda-fest-denver-2026",
    title: "Panda Fest Denver",
    date: "2026-09-25",
    time: "Sept. 25-27 (Fri 4-10 PM, Sat 10 AM-10 PM, Sun 10 AM-8 PM)",
    location: "Civic Center Park, 101 W. 14th Ave. Pkwy., Denver, CO 80204",
    description:
      "Panda Fest makes its Denver debut September 25-27 at Civic Center Park, celebrating Asian food and culture across three days. The festival features 200+ dishes from local and national food vendors, 30+ merchandise vendors, traditional and contemporary performances, hands-on cultural experiences, and a panda-themed bounce house. Founded in 2024, Panda Fest has expanded to more than a dozen U.S. cities. The Denver debut coincides with Mid-Autumn Festival, a traditional time for families and communities to gather and celebrate. Tickets range from $10 to $35; children under 6 are free.",
    link: "https://www.pandafests.com/events-1/project-one-ephnc-fphyr-ark8l-wfdxg-g558l-tjkap-ap5a4-y5jrj-rz8h4",
  },
  {
    id: "flamenco-denver-raices-2026-10-01",
    title: "RAICES XI, Sin Fronteras: Flamenco Denver Dance Company",
    date: "2026-10-01",
    time: "7:30 PM",
    location: "June Swaner Gates Concert Hall, Newman Center for the Performing Arts, 2344 E Iliff Ave, Denver, CO",
    description:
      "Experience an extraordinary evening of cultural artistry as the Flamenco Denver Dance Company presents RAICES, a world-class production celebrating the rich tapestry of traditional and avant-garde flamenco styles. This captivating performance connects audiences with the profound emotional depth of the art form through a masterful fusion of explosive dance and soulful music. The production features a distinguished roster of internationally acclaimed guest artists, including legendary Spanish vocalist Amparo Heredia, premier cantaor Jose Diaz \"Cachito,\" and award-winning virtuoso guitarist Jose Manuel Alconchel. Enriched by the rhythms of master cajon player Diego Alvarez \"El Negro\" and powerful choreography from principal dancers Carlos Menchaca and Fanny Ara, RAICES promises an unforgettable, transcendent theatrical experience. Tickets range from $35 to $75; advance purchase is recommended as recent Flamenco Denver performances have sold out.",
    link: "https://www.flamencodenver.org",
  },
  {
    id: "the-bounce-back-moodswing-2026-09-05",
    title: "The Bounce Back: A Stroller-Friendly Dance Fitness Experience for Moms",
    date: "2026-09-05",
    time: "9:00 AM",
    location: "Moodswing, 3625 E 48th Ave, Denver, CO 80216",
    description:
      "An uplifting morning of movement, music, and community for moms at every stage. Whether you're solo, baby is riding in the stroller, your toddler is dancing beside you, or your big kid is playing games on the patio, this space welcomes it all. Move your body, meet new friends, laugh a little louder, and leave feeling lighter than when you arrived. Registration starting at $25.",
    link: "https://www.segentekle.com/candidmom",
  },
  {
    id: "54thirty-labor-day-2026",
    title: "Labor Day Cocktail Specials at 54thirty",
    date: "2026-09-04",
    time: "Sept. 4-7",
    location: "54thirty, Le Méridien Denver Downtown",
    description:
      "Downtown Denver's highest open-air rooftop bar celebrates the long weekend with two specialty cocktails: the Stars and Stripes, made with Ketel One, strawberry oleo, and lemon, and the Honey, I Got a Hot Dog, made with Bulleit bourbon, honey syrup, and lemon, served with an actual hot dog. Ketel One and Bulleit will also be onsite all weekend offering spirit samples from 1 to 4 PM.",
  },
  {
    id: "sorry-gorgeous-labor-day-2026",
    title: "Labor Day Weekend at Sorry Gorgeous",
    date: "2026-09-04",
    time: "Sept. 4-7, evenings",
    location: "Sorry Gorgeous, RiNo, Denver",
    description:
      "RiNo's rooftop cocktail lounge closes out summer with a run of Labor Day weekend shows. Good Good plays alt R&B Friday, September 4, from 9 PM to close. Peter Paul and Squizzy spin Saturday, September 5, from 9 PM to close, no ticket needed. Sunday's Sunset Soiree features Love Language from 5 PM to close.",
    link: "https://sorrygorgeousrooftop.com",
  },
  {
    id: "rare-bird-pizza-class-2026-09-10",
    title: "Pizza Making Class at Rare Bird",
    date: "2026-09-10",
    time: "5:00-6:00 PM",
    location: "Rare Bird at Halcyon, a hotel in Cherry Creek, Denver",
    description:
      "The final pizza making class of the season at Rare Bird. Guests go behind the counter to stretch, top, and fire their own pizza, enjoyed with a complimentary glass of wine. Just eight seats, kept intentionally intimate around the pizza oven.",
  },
  {
    id: "romyo-grand-opening-2026",
    title: "Rōmyō Grand Opening",
    date: "2026-09-10",
    location: "Larimer Square, Denver (Rōmyō)",
    description:
      "Bonanno Concepts opens Rōmyō, Denver's first itameshi restaurant, fusing Japanese and Italian fare in the Miller Building on Larimer Square. Frank and Jacqueline Bonanno's most ambitious project yet ranges from dumplings and pasta to kakigōri (Japanese shaved ice) and inventive cocktails, with house-aged soy sauce and Colorado peach vinegar made in partnership with Leopold Bros.",
  },
  {
    id: "la-vie-en-rose-opening-2026",
    title: "La Vie En Rose Opens",
    date: "2026-09-11",
    location: "Denver",
    description:
      "From the team behind Nocturne, La Vie En Rose is an intimate Parisian-inspired cocktail and Champagne bar drawing on the elegance and cinematic glamour of Paris. It opens with a craft cocktail list built around French spirits and one of the largest Champagne bottle lists in Colorado, more than 120 selections, plus Champagnes and French wines by the glass. The menu features delicate hors d'oeuvres and shared small plates meant to pair with bubbles.",
  },
  {
    id: "forget-me-not-oyster-social-2026-09-12",
    title: "Oyster Social at Forget Me Not",
    date: "2026-09-12",
    time: "1:00 PM",
    location: "Forget Me Not, Cherry Creek, Denver",
    description:
      "A late-summer patio soiree inspired by seaside afternoons, long lunches, and effortless indulgence. Expect rotating market oysters on ice, live jazz, and a curated menu of bubbles, mimosas, and spritzes. Walk-ins welcome, reservations encouraged.",
  },
  {
    id: "st-julien-oktoberfest-2026",
    title: "Oktoberfest at St Julien",
    date: "2026-09-13",
    time: "1:00-4:00 PM",
    location: "St Julien Hotel & Spa, Boulder, CO",
    description:
      "St Julien's fourth annual Oktoberfest takes over the hotel's lawn and terrace with views of the Flatirons. Polka Folka Band plays polka and oompah classics, plus games, beer, and a German buffet: schweinebraten, wurstl and sauerkraut, brezen, schnitzel, and black forest cake. Tickets are $49 for the buffet or $75 for the buffet with bottomless beer.",
  },
  {
    id: "54thirty-second-sunday-2026-09-13",
    title: "Second Sunday at 54thirty",
    date: "2026-09-13",
    time: "4:00-9:00 PM",
    location: "54thirty, Le Méridien Denver Downtown",
    description:
      "An elevated evening at 5,430 feet with live DJ music, hand-crafted cocktails, and globally inspired bites at downtown Denver's highest open-air rooftop bar.",
  },
  {
    id: "mizuna-sunday-supper-nola-tailgate-2026",
    title: "Sunday Supper Club at Mizuna: Chef Alan's NOLA Tailgate",
    date: "2026-09-13",
    time: "1:00 PM",
    location: "Mizuna, Denver",
    description:
      "Chef Alan Melder of Luca takes over Mizuna's kitchen for an outdoor southern-style shindig: spit-roasted whole pig, chicken and andouille jambalaya, baked mac n' cheese, corn bread, pork green beans, beignets, and coffee. $80 per person includes the feast, unlimited beer, wine, and seltzers, plus yard games.",
  },
  {
    id: "forget-me-not-oyster-social-2026-09-26",
    title: "Oyster Social at Forget Me Not",
    date: "2026-09-26",
    time: "1:00 PM",
    location: "Forget Me Not, Cherry Creek, Denver",
    description:
      "A late-summer patio soiree inspired by seaside afternoons, long lunches, and effortless indulgence. Expect rotating market oysters on ice, live jazz, and a curated menu of bubbles, mimosas, and spritzes. Walk-ins welcome, reservations encouraged.",
  },
  {
    id: "osteria-marco-drag-bingo-brunch-2026",
    title: "\"Practical Magic\" Drag Bingo Brunch at Osteria Marco",
    date: "2026-09-20",
    time: "10:30 AM & 12:30 PM seatings",
    location: "Osteria Marco, Denver",
    description:
      "In honor of the Owens sisters' return to the big screen in \"Practical Magic 2,\" Osteria Marco throws a celebratory drag bingo brunch with midnight margaritas and bottomless mimosas. Two seatings: 10:30 AM for the 11 AM show, and 12:30 PM for the 1 PM show. Coven attire encouraged.",
  },
  {
    id: "local-jones-tour-of-italy-wine-dinner-2026",
    title: "Tour of Italy Wine Dinner at Local Jones",
    date: "2026-09-24",
    time: "6:00-8:00 PM",
    location: "Local Jones, Denver",
    description:
      "A five-course Italian wine dinner: seared scallops with farinata and lemon beurre blanc, sauteed seasonal vegetables with bagna cauda, potato gnocchi with pancetta and truffle cream, veal osso buco with mushroom risotto, and vanilla panna cotta with orange polenta cake and hazelnut ice cream. Each course is paired with an Italian wine, plus a welcome glass of bubbly and an intermezzo pour. $135 per guest.",
    link: "https://localjones.com",
  },
  {
    id: "rare-bird-bird-dog-happy-hour-2026",
    title: "Bird Dog Happy Hour at Rare Bird",
    date: "2026-09-29",
    time: "4:00-7:00 PM",
    location: "Rare Bird at Halcyon, a hotel in Cherry Creek, Denver",
    description:
      "Bring your four-legged friend to Rare Bird's dog-friendly happy hour: house-made peanut butter dog treats, puppy poke bowls, and Australian shepherd's pie for the humans and pups alike. Proceeds support True Companions in finding animals loving homes.",
  },
  {
    id: "leven-supply-wine-club-2026-11-02",
    title: "Wine Club at Leven Supply",
    date: "2026-11-02",
    time: "5:00-7:00 PM",
    location: "Leven Supply, Denver",
    description:
      "Wine Club returns to Leven Supply with a new partner, The Sorting Table, for a guided tasting, pours from new wines, and pairings to match. Membership includes two curated bottles per quarter ($85), with quarterly tasting tickets available for $110.",
  },
  {
    id: "sweet-action-lindsey-heaps-funfetti-2026",
    title: "Sweet Action x Lindsey Heaps: Heaps of Funfetti",
    date: "2026-09-01",
    location: "Sweet Action (all Denver-area locations)",
    description:
      "Sweet Action teams up with U.S. Women's National Team captain Lindsey Heaps on a new flavor built from her own dream scoop: birthday cake meets salted golden Oreo. Available across all four Denver-area Sweet Action parlors starting September 1. $1 from every scoop benefits Soccer Without Borders Colorado, which uses the sport to support refugee and immigrant youth.",
  },
  {
    id: "former-saint-patio-happy-hour-2026",
    title: "Happy Hour at The Patio at Former Saint Craft Kitchen & Taps",
    date: "2026-09-01",
    time: "Daily, 5:00-7:00 PM through October 15",
    location: "The Patio at Former Saint Craft Kitchen & Taps, Hyatt Regency Denver",
    description:
      "A limited-time patio-only happy hour in partnership with Blue Moon and Fever-Tree, offering $2 off all featured brews and beverages. Runs daily from 5 to 7 PM through October 15.",
  },
  {
    id: "vesper-lounge-monday-happy-hour-2026",
    title: "All-Day Happy Hour Mondays at Vesper Lounge",
    date: "2026-09-07",
    time: "Mondays in September, all day",
    location: "Vesper Lounge, Capitol Hill, Denver",
    description:
      "Vesper Lounge runs its happy hour menu all day every Monday in September: Vesper fries with harissa aioli, gyro, sloppy joe, burger, and falafel sliders for $5 each. Drink specials include buy-one-get-one dirty martinis and $8 cocktails on tap.",
  },
  {
    id: "colorado-fall-home-show-2026",
    title: "Colorado Fall Home Show",
    date: "2026-09-11",
    time: "Sept. 11-13 (Fri 12-6 PM, Sat 10 AM-6 PM, Sun 10 AM-5 PM)",
    location: "Colorado Convention Center, Hall A, 700 14th Street, Denver, CO 80202",
    description:
      "Lifetime Home Remodeling presents Denver's Colorado Fall Home Show, transforming the Colorado Convention Center into a one-stop destination for fall and winter home projects. More than 250 exhibitors cover the latest in interior design, remodeling, landscaping, and sustainable living. Highlights include the fifth annual Rare Plant Party hosted by Front Range Gardens, the Colorado Kids Market for young entrepreneurs (Sat 10 AM-6 PM, Sun 10 AM-5 PM), the Made in Colorado Marketplace of local artisans, the Mile High Barkway with a Puppy Fashion Show Friday at 3 PM, the Fresh Ideas Stage with expert talks all weekend, the Inspiration Station led by TAB Interior Designs, and the Harvest Highway stamp card game with prizes. Single-day tickets are $10 for adults, $8 for seniors 65 and up, and free for kids 13 and under. Free admission for active military, veterans, first responders, and health care workers, plus a companion, on Friday and Sunday. Sunday is also Teacher Day, with free admission for teachers and school employees plus a companion.",
    link: "https://www.coloradofallhomeshow.com",
  },
  {
    id: "colorado-saves-the-world-2026-09-24",
    title: "Colorado Saves the World! (Through Recycling!)",
    date: "2026-09-24",
    time: "7:00 PM",
    location: "Dude IDK Studios, 2801 N Downing St, Denver, CO 80205",
    description:
      "A fast-paced news quiz spotlighting the weird, wild, and wonderful happenings in Colorado and the Rocky Mountain region, with a panel of the Centennial State's funniest comedians. Fans of NPR's Wait Wait Don't Tell Me will feel right at home. This episode's special guest is Scott Hutchings, Director of Government Affairs for WM (Waste Management) in the Four Corners region, breaking down a new producer-responsibility program bringing free recycling to households and a new state-of-the-art recycling facility, before the comedians turn trash into comedy gold.",
    link: "https://denvercomedy.multipass.com/coloradosaves",
  },
  {
    id: "colorado-sake-co-8-years-2026",
    title: "Colorado Sake Co. Japanese Grill & Chill: 8 Years of Sake",
    date: "2026-09-13",
    time: "12:00-6:00 PM",
    location: "Colorado Sake Co., 3559 Larimer St., Denver, CO 80205",
    description:
      "Colorado Sake Co. marks eight years in RiNo with a free-to-attend Japanese Grill & Chill: yakitori and other skewers off the grill, small-batch sake kegs, and a few limited releases poured for the anniversary. Reservations recommended.",
    link: "https://visitdenver.com/event/grill-%26-chill-bbq-8-years-of-sake-anniversary/145854/",
  },
  {
    id: "mas-presents-german-lopez-2026",
    title: "MAS Presents: Germán López",
    date: "2026-11-25",
    time: "Doors 7:00 PM, music 8:00 PM",
    location: "The Savoy Denver, 2700 Arapahoe Street, Denver, CO 80205",
    description:
      "Acclaimed Canarian musician Germán López brings the timple, the five-string traditional instrument of the Canary Islands, to Denver in a performance moving fluidly between folk, jazz, Latin, and contemporary influences. One of the instrument's foremost players, López treats the timple as a living, evolving voice, honoring its cultural roots while exploring its range and nuance. Presented by the Music Appreciation Society. All ages welcome.",
    link: "https://www.maspresents.org/events/german-lopez",
  },
  {
    id: "mas-presents-natalia-bernal-jason-ennis-2026",
    title: "MAS Presents: Natalia Bernal & Jason Ennis",
    date: "2026-12-03",
    time: "Doors 7:00 PM, music 8:00 PM",
    location: "The Savoy Denver, 2700 Arapahoe Street, Denver, CO 80205",
    description:
      "Chilean vocalist, songwriter, and composer Natalia Bernal and acclaimed Canadian guitarist, composer, and arranger Jason Ennis bring nearly two decades of musical collaboration to an intimate evening celebrating the musical traditions of the Americas. Drawing from Latin American folk, Brazilian music, jazz, and repertoire from across North and South America, the duo highlights the warmth and conversational interplay between Bernal's expressive voice and Ennis's lyrical guitar. Presented by the Music Appreciation Society. All ages welcome.",
    link: "https://www.maspresents.org/events/natalia-bernal-jason-ennis",
  },
  {
    id: "harvest-fest-horse-protection-league-2026",
    title: "Harvest Fest at The Horse Protection League",
    date: "2026-10-10",
    time: "2:00-8:00 PM",
    location: "Historic Churches Ranch, 17999 W. 60th Ave., Arvada, CO 80403",
    description:
      "A day at the foot of North Table Mountain with live music, food, local beer and beverages, pumpkin carving, and family activities, plus a chance to explore the ranch and meet the horses. Admission is free, with food, drinks, and activities available for purchase. Proceeds benefit The Horse Protection League and its rescued horses.",
    link: "https://www.thehpl.org",
  },
  {
    id: "mas-presents-kenny-blues-boss-wayne-2026",
    title: "MAS Presents: Kenny \"Blues Boss\" Wayne",
    date: "2026-10-08",
    time: "Doors 7:00 PM, music 8:00 PM",
    location: "The Savoy Denver, 2700 Arapahoe Street, Denver, CO 80205",
    description:
      "Internationally acclaimed pianist, vocalist, and songwriter Kenny \"Blues Boss\" Wayne brings more than five decades of blues and boogie-woogie tradition to an intimate solo performance at The Savoy Denver. A Juno Award winner and Boogie Woogie Piano Hall of Fame inductee, Wayne blends deep roots in blues, jazz, gospel, and soul with joyful, commanding playing that keeps the tradition unmistakably alive. Presented by the Music Appreciation Society. All ages welcome.",
    link: "https://www.maspresents.org/events/kenny-bluesboss-wayne",
  },
  {
    id: "jamming-on-the-jetty-2026",
    title: "Jamming on the Jetty",
    date: "2026-09-19",
    time: "1:00-8:00 PM",
    location: "The Jetty at the Boathouse, North side of Sloan's Lake, Denver",
    description:
      "A community festival benefiting Sloan's Lake, raising awareness of the lake's challenges while celebrating the neighborhood around it. Seven live bands, local food and drinks, a kids zone, and more.",
    link: "https://jammingonthejetty.com",
  },
  {
    id: "lil-bergamot-friends-cake-event-2026",
    title: "Lil Bergamot & Friends: Denver Cake Event",
    date: "2026-10-03",
    time: "1:00 PM",
    location: "Moodswing, 3625 E 48th Ave, Denver, CO 80216",
    description:
      "The Lil Bergamot & Friends cake exchange returns in a new venue with an on-site restaurant and bar, plus pickleball courts and plenty of indoor and outdoor space. Bring a cake and leave with a box full of cake from other bakers. Not a baker? Support a local business or bring one from a trusted bakery instead. A chance to meet local bakers and baking enthusiasts and sample some beautiful creations.",
    link: "https://partiful.com/e/pH0iZS56Ie0d3qv5rEeR",
  },
  {
    id: "the-salty-hispanic-heritage-month-2026",
    title: "Hispanic Heritage Month Specials at The Salty",
    date: "2026-09-14",
    time: "Sept. 14-27",
    location: "The Salty, Tennyson, Denver",
    description:
      "The Salty celebrates Hispanic Heritage Month at its Tennyson shop with two new donut flavors inspired by founder Amanda Pizarro-Rodriguez's Cuban-American roots: Guava and Cheese, a 24-hour brioche filled with swirled guava and cream cheese, and White Chocolate Tres Leches, a 24-hour brioche soaked in a rum-infused three-milk mixture and finished with torched meringue. Both flavors stay on the menu permanently after the celebration. From Sept. 21 through 27, guests can also try a limited-edition flan special.",
  },
  {
    id: "panzano-fall-menu-2026",
    title: "Fall Menu Launch at Panzano",
    date: "2026-09-19",
    location: "Panzano, Denver",
    description:
      "New executive chef Giovanni Lanzante debuts his first seasonal menu overhaul at the downtown Northern Italian restaurant: arancini with pumpkin, ricotta, and roasted red pepper coulis, insalata autunnale with baby spinach, radicchio, gorgonzola, and poached pear, risotto alle verdure with seasonal squash and goat cheese, quaglie alla saltimbocca (Bandera quail with sage and prosciutto), and grilled elk loin with polenta and gremolata.",
    link: "https://panzano-denver.com",
  },
  {
    id: "gattara-patio-series-fridays-2026",
    title: "Gattara Patio Series: Friday Nights",
    date: "2026-09-18",
    time: "Fridays, 5:00-8:00 PM (Sept. 18 & 25)",
    location: "Gattara, Uptown, Denver",
    description:
      "Gattara extends its weekly live music series through September with a new Friday evening slot: live music, Sonoma-Cutrer wine specials, and a full spread of Italian classics from cocktails to Neapolitan-style pizzas.",
    link: "https://gattararestaurant.com",
  },
  {
    id: "gattara-negroni-week-2026",
    title: "Negroni Week at Gattara",
    date: "2026-09-21",
    time: "Sept. 21-24",
    location: "Gattara, Uptown, Denver",
    description:
      "Gattara celebrates Negroni Week, the annual celebration that raises money for a different charitable organization each year, with its classic Negroni (Tanqueray gin, vermouth rosso, and Campari) and a lighter Americano riff (vermouth rosso, Campari, and club soda).",
    link: "https://gattararestaurant.com",
  },
  {
    id: "molino-chido-last-patio-party-2026",
    title: "Last Patio Party of the Season at Molino Chido",
    date: "2026-09-27",
    time: "12:00-4:00 PM",
    location: "Molino Chido, Denver",
    description:
      "Molino Chido closes out the summer season with one last Patio Party: specialty bites off the grill from Chef Michael Diaz de Leon, tacos, quesadillas, tortas, and more, plus two specialty cocktails from Latina-founded Olta Whiskey riffing on the paloma and highball. Reservations encouraged via Resy.",
  },
  {
    id: "bgc-cocktail-class-vodka-gin-2026",
    title: "B&GC Cocktail Class: Vodka + Gin",
    date: "2026-10-05",
    time: "6:00-7:30 PM",
    location: "B&GC, beneath Halcyon, a hotel in Cherry Creek, Denver",
    description:
      "The first installment of B&GC's monthly cocktail class series: an intimate, 20-person hands-on session exploring vodka and gin, from the distinctive qualities of each spirit to the techniques behind some of their most iconic cocktails, led by B&GC bartenders. $60 per ticket.",
  },
  {
    id: "boulder-burgundy-festival-2026",
    title: "Boulder Burgundy Festival",
    date: "2026-10-24",
    time: "Oct. 24-25",
    location: "Flagstaff House and Academy at Mapleton Hill, Boulder, CO",
    description:
      "Founded by master sommelier and Boulder Wine Merchant owner Brett Zimmerman, the Boulder Burgundy Festival celebrates its 15th year, bringing Burgundy producers, leading sommeliers, and wine enthusiasts together for an intimate weekend of discovery. Saturday brings Burgundy Above Boulder, a Paulee-inspired lunch at Flagstaff House from 10:30 a.m. to 2:30 p.m. featuring a journey through the Cote de Beaune poured by leading sommeliers ($375). Sunday at Academy Mapleton Hill opens with Burgundy in Contrast: Chassagne and Volnay, an educational seminar and tasting with producers Sabine Mollard and Nicolas Rossignol from noon to 1:30 p.m. ($175), followed by Burgundy in Full: The Grand Tasting from 2 to 5 p.m., featuring more than 60 wines alongside charcuterie, Riedel stems, and live music ($125). A Complete Sunday Burgundy Experience ticket combines both Sunday events for $250. Proceeds support the festival's nonprofit mission of advancing wine education and community causes.",
    link: "https://boulderburgundyfestival.com/",
  },
  {
    id: "cornerstone-casino-night-2026",
    title: "Casino Night Fundraiser",
    date: "2026-10-28",
    time: "6:00-10:00 PM",
    location: "Mile High Station, 2027 W Colfax Ave, Denver, CO 80204",
    description:
      "Cornerstone Community Outreach presents Casino Night, a fundraiser supporting local individuals rebuilding stable lives after homelessness, addiction, and justice involvement. An evening of blackjack, poker, roulette, food, and a silent auction. Proceeds benefit Cornerstone Community Outreach's programs and services.",
    link: "https://givebutter.com/c/casino-night-ajvbyu",
  },
  {
    id: "unaltered-books-unheard-voices-2026",
    title: "(Un)Altered Books: Unheard Voices, Reception and Artist Talks",
    date: "2026-10-06",
    time: "5:00-7:30 PM",
    location: "Anderson Academic Commons, Room 290, University of Denver, 2150 E. Evans Ave., Denver",
    description:
      "This event is part of the exhibition (Un)Altered Books: Unheard Voices, on view now through November 15 at DU Libraries. More than 30 artists and community members explore censorship, banned books, erased histories, and silenced stories through altered books, sculpture, mixed media, and visual art. The Open Case reception features artist talks and discussion on October 6. The exhibition itself can be viewed anytime during regular library hours: Monday through Friday 8 AM to 8 PM, Saturday 9 AM to 8 PM, and Sunday 10 AM to 8 PM. If the doors are locked but the library is open, call (303) 871-3707. Sponsored by the Women's Caucus for Art, Colorado Chapter, DU Libraries, and the Blair-Caldwell African American Research Library. Free to attend.",
    link: "https://library.du.edu",
  },
  {
    id: "cra-hospy-awards-gala-2026",
    title: "2026 CRA HOSPY Awards Gala",
    date: "2026-11-16",
    time: "6:00 PM",
    location: "Seawell Ballroom, Denver Performing Arts Complex, 1350 Arapahoe St., Denver",
    description:
      "The Colorado Restaurant Association's HOSPY Awards gala celebrates the talent and accomplishments of Colorado's restaurant and hospitality community, honoring 56 statewide finalists, four category awardees, and four new inductees into the Colorado Foodservice Hall of Fame, plus the CRA's four Lifetime Achievement Award honorees. Public voting for finalists is open now through October 30 at cohospyawards.com.",
    link: "https://cohospyawards.com",
  },
  {
    id: "comedy-church-halloween-2026",
    title: "Comedy Church: Halloween",
    date: "2026-10-30",
    time: "8:00 PM",
    location: "RISE Comedy, 1260 22nd St, Denver, CO 80205",
    description:
      "A comedy show with an unholy twist, part stand-up and part fully satirical church service, hosted by former believers turned unapologetic non-believers. For Spooky Season, the Comedy Church crew brings their old expertise in witchcraft and the occult to a special 90-minute set combining classic stand-up with a late-night-style guest interview and musical interludes, all focused on the spooky and satanic. Comedy Church welcomes folks from every religious background and all walks of life.",
    link: "https://risecomedy.com/event/comedy-church-presents-halloween/",
  },
  {
    id: "sorry-gorgeous-the-last-dance-2026",
    title: "The Last Dance at Sorry Gorgeous",
    date: "2026-10-15",
    time: "Oct. 15-31, 3:00-9:00 PM",
    location: "Sorry Gorgeous, RiNo, Denver",
    description:
      "Sorry Gorgeous transforms into a sophisticated, immersive Halloween pop-up: a haunted ballroom suspended somewhere between the living and the dead. Expect a spooky-yet-sophisticated environment, late-night DJs and dancing, an on-theme cocktail menu, and seasonal bites. Reservations strongly encouraged.",
    link: "https://sorrygorgeousrooftop.com",
  },
  {
    id: "four-mile-pumpkin-harvest-festival-2026",
    title: "Pumpkin Harvest Festival at Four Mile",
    date: "2026-10-17",
    time: "Oct. 17-18, 10:00 AM-4:00 PM",
    location: "Four Mile Historic Park, Denver",
    description:
      "A weekend of fall fun at Four Mile Historic Park: a pumpkin patch and accessible pumpkin patch, pumpkin carving and painting, a Fall Marketplace with local vendors, live entertainment and performances, food trucks, and historic demonstrations and tours. The new Signature Experience adds exclusive access to a Torchy Taco snack station, private bars and refreshment stations, and extra crafts and add-ons. Tickets start at $15.",
  },
  {
    id: "four-mile-spirits-and-spirits-2026",
    title: "Spirits & Spirits at Four Mile",
    date: "2026-10-24",
    time: "7:00-11:00 PM",
    location: "Four Mile Historic Park, Denver",
    description:
      "A 21+ after-dark evening at Four Mile Historic Park with craft cocktails and spirit tastings, haunted history, and a shadowy celebration that toasts the macabre, plus entry to Bright Nights. Enjoy live drag performances, old-school ghost stories, demonstrations of Victorian mourning practices, and a film screening while traveling through supersized glowing flora and fauna from across the globe. Tarot readings, face painting, food, and spooky goods are available for purchase at the Metaphysical Marketplace. Tickets are $85.",
  },
  {
    id: "54thirty-costumes-and-cocktails-2026",
    title: "Costumes & Cocktails at 54thirty",
    date: "2026-10-30",
    time: "Oct. 30-Nov. 2",
    location: "54thirty, Le Méridien Denver Downtown",
    description:
      "Downtown Denver's highest open-air rooftop bar celebrates spooky season all Halloweekend long with a special menu, tarot card readers, and a caricature artist, plus globally inspired bites, lively music, and panoramic city and mountain views. Themed cocktails include the Witches Kiss (Don Julio, pineapple, jalapeno, agave), the Graveyard Shift (Ketel One, orange, lemon, honey), the Black Mass (Bulleit, blackberry, lemon, angostura), the Blood Moon (Ketel One, orange, cranberry, lemon, honey), and a Don Julio 70 RN Pour.",
    link: "https://54thirty.com",
  },
  {
    id: "nocturne-hard-bop-halloween-2026",
    title: "Hard Bop Halloween at Nocturne",
    date: "2026-10-31",
    location: "Nocturne, RiNo, Denver",
    description:
      "Celebrate All Hallows' Eve in swinging style with the Matt Smiley Quartet, performing two sets of hard bop jazz with a Halloween twist at RiNo's jazz and supper club. Enjoy the three-course Dinner and a Show with wine or non-alcoholic cocktail pairings, make a night of it with the five-course Ellington Experience, or keep it casual with bar reservations and an a la carte meal or the Jazz History Cocktail Flight. Reservations range from $38 to $238.",
    link: "https://nocturnejazz.com",
  },
  {
    id: "leven-halloween-monster-cookies-2026",
    title: "$1 Halloween Monster Cookies at Leven Supply and Leven Deli Co.",
    date: "2026-10-31",
    location: "Leven Supply and Leven Deli Co., Denver",
    description:
      "For Halloween, Leven offers its signature monster cookies, crammed with M&M's and chocolate chips, for $1 each at both Leven Supply and Leven Deli Co. while supplies last. Stop in for house-made sandwiches, soups, and baked goods too.",
    link: "https://eatleven.com",
  },
  {
    id: "peaking-psychedelics-film-harkins-northfield-2026",
    title: "PEAKING: Psychedelics and the Pursuit of Happiness (Film Screening)",
    date: "2026-10-23",
    time: "Oct. 23-25, daily at 6:30 PM",
    location: "Harkins Northfield, Denver",
    description:
      "The documentary PEAKING: Psychedelics and the Pursuit of Happiness screens at Harkins Northfield for three nights. Directed by 10X Emmy Award winning director Jordan Kronick, the film takes viewers inside the world of psychedelic therapy and healing, capturing intimate experiences as they happen. It explores LSD, psilocybin, ibogaine, MDMA, ayahuasca, and more, following people seeking relief from trauma, addiction, brain injuries, and other life-altering struggles, while leading experts provide context on the science and the evolving psychedelic movement.",
    link: "https://harkins.com/movies/peaking-psychedelics-and-the-pursuit-of-happi/2026-10-23",
  },
  {
    id: "colorado-saves-the-world-parks-and-rec-2026-10-22",
    title: "Colorado Saves the World with Denver Parks & Rec!",
    date: "2026-10-22",
    time: "7:00 PM",
    location: "Dude IDK Studio, Five Points, Denver",
    description:
      "Colorado's only comedy news quiz! Denver's funniest comedians take on current events and regional news, with a special guest interview with Jolon Clark, Director of Denver Parks & Rec.",
    link: "https://denvercomedy.multipass.com/coloradosaves",
  },
  {
    id: "area-5280-halloween-moodswing-2026",
    title: "AREA 5280",
    date: "2026-10-30",
    time: "8:00 PM-1:00 AM",
    location: "Moodswing Denver, 3625 E 48th Ave, Denver, CO 80216",
    description:
      "An immersive Halloween nightlife experience inspired by the strange, mysterious, and unexplained side of Colorado, from UFO sightings and alien encounters to Denver's underground tunnels and local conspiracy theories. AREA 5280 transforms Halloween night into a world where Denver meets Area 51, with high-energy music, specialty drinks, themed décor, immersive activations, photo opportunities, and VIP experiences. Music by Cowboy Cook: expect r&b, reggaeton, hip hop, top 40, and edits. Choose $35 General Admission or a $115 Open Bar experience. Costumes required, 21+ only.",
    link: "https://www.eventbrite.com/e/area-5280-tickets-2003119221514?aff=oddtdtcreator",
  },
  {
    id: "colorado-saves-the-world-comedy-on-colfax-2026-10-29",
    title: "Comedy on Colfax at DNVR Bar with Special Guest Patricia Calhoun of Westword",
    date: "2026-10-29",
    time: "7:00 PM",
    location: "DNVR Bar, 2239 E Colfax Ave, Denver, CO 80206 (York & Colfax)",
    description:
      "Colorado Saves the World! brings a fast-paced comedy news quiz spotlighting the weird, wild, and wonderful happenings in Colorado and the Rocky Mountain region, with a panel of the Centennial State's funniest comedians who source all their material from reputable local media outlets. This episode's special guest interview is Patricia Calhoun, Founder and Editor (emeritus) of Westword, Denver's award-winning independent newspaper, and the show is in collaboration with the Colfax Business Improvement District's Colfax revitalization effort. A night of current events, comedy, and Calhoun, with the inside scoop on journalism in Colorado. Street parking is available around the neighborhood, and the new BOLO bus runs down Colfax.",
    link: "https://www.eventbrite.com/e/comedy-on-colfax-at-dnvr-bar-tickets-2002393372480",
  },
  {
    id: "happy-dollydays-ski-jorts-city-2026",
    title: "Happy Dollydays from Ski Jorts City",
    date: "2026-11-11",
    time: "Nov. 11-Dec. 31, with weekly and special events listed separately",
    location: "Lady Justice Brewing Company, 3242 S Acoma St, Englewood, CO 80110",
    description:
      "Lady Justice Brewing's Ski Jorts City winter pop-up returns for its third year with a new look and themed events celebrating the legacy of Dolly Parton. Englewood's queer, women-owned brewery becomes a ski-lodge-esque winter wonderland with new and familiar Dolly-themed décor, festive activations, beer releases, and community nonprofit partnerships. Happy Dollydays is a celebration of the season rather than any one holiday: in the spirit of Dolly Parton's message of light and love, a warm, welcoming space to make new memories with chosen family. Free and open to all ages, and well-behaved dogs are welcome. See the individual Ski Jorts City events listed throughout November and December.",
    link: "https://www.instagram.com/p/DefbPBclNHE/?img_index=1",
  },
  {
    id: "ski-jorts-city-trivia-with-josie-2026",
    title: "Ski Jorts City: Trivia with Josie",
    date: "2026-11-11",
    time: "Wednesdays, 6:30 PM (starting Nov. 11)",
    location: "Lady Justice Brewing Company, 3242 S Acoma St, Englewood, CO 80110",
    description:
      "Weekly trivia night with Josie, kicking off on opening night of Happy Dollydays from Ski Jorts City, Lady Justice Brewing's Dolly Parton-themed winter pop-up.",
    link: "https://www.instagram.com/p/DefbPBclNHE/?img_index=1",
  },
  {
    id: "ski-jorts-city-run-club-2026",
    title: "Ski Jorts City: Run Club",
    date: "2026-11-12",
    time: "Thursdays, 6:00 PM",
    location: "Lady Justice Brewing Company, 3242 S Acoma St, Englewood, CO 80110",
    description:
      "Weekly Thursday run club at Lady Justice Brewing during Happy Dollydays from Ski Jorts City, the brewery's Dolly Parton-themed winter pop-up.",
    link: "https://www.instagram.com/p/DefbPBclNHE/?img_index=1",
  },
  {
    id: "ski-jorts-city-bingo-with-libby-2026-11-19",
    title: "Ski Jorts City: Bingo with Libby",
    date: "2026-11-19",
    time: "6:30 PM",
    location: "Lady Justice Brewing Company, 3242 S Acoma St, Englewood, CO 80110",
    description:
      "Bingo night with Libby at Happy Dollydays from Ski Jorts City, Lady Justice Brewing's Dolly Parton-themed winter pop-up.",
    link: "https://www.instagram.com/p/DefbPBclNHE/?img_index=1",
  },
  {
    id: "ski-jorts-city-makers-market-2026-11-21",
    title: "Ski Jorts City: Makers Market",
    date: "2026-11-21",
    time: "12:00-4:00 PM",
    location: "Lady Justice Brewing Company, 3242 S Acoma St, Englewood, CO 80110",
    description:
      "A makers market at Happy Dollydays from Ski Jorts City, Lady Justice Brewing's Dolly Parton-themed winter pop-up.",
    link: "https://www.instagram.com/p/DefbPBclNHE/?img_index=1",
  },
  {
    id: "ski-jorts-city-adult-book-fair-2026-11-22",
    title: "Ski Jorts City: Adult Book Fair with Second Star to the Right",
    date: "2026-11-22",
    time: "1:00-4:00 PM",
    location: "Lady Justice Brewing Company, 3242 S Acoma St, Englewood, CO 80110",
    description:
      "An adult book fair with Second Star to the Right at Happy Dollydays from Ski Jorts City, Lady Justice Brewing's Dolly Parton-themed winter pop-up.",
    link: "https://www.instagram.com/p/DefbPBclNHE/?img_index=1",
  },
  {
    id: "ski-jorts-city-fun-run-2026-11-22",
    title: "Fourth Annual Ski Jorts Fun Run",
    date: "2026-11-22",
    time: "4:00 PM",
    location: "Lady Justice Brewing Company, 3242 S Acoma St, Englewood, CO 80110",
    description:
      "The fourth annual Ski Jorts Fun Run, part of Happy Dollydays from Ski Jorts City. Dolly-inspired outfits encouraged.",
    link: "https://www.instagram.com/p/DefbPBclNHE/?img_index=1",
  },
  {
    id: "ski-jorts-city-adult-drag-trivia-2026-11-23",
    title: "Ski Jorts City: Adult Drag Trivia with Jessica L'Whor",
    date: "2026-11-23",
    time: "5:00 PM",
    location: "Lady Justice Brewing Company, 3242 S Acoma St, Englewood, CO 80110",
    description:
      "Adult drag trivia with Jessica L'Whor at Happy Dollydays from Ski Jorts City, Lady Justice Brewing's Dolly Parton-themed winter pop-up.",
    link: "https://www.instagram.com/p/DefbPBclNHE/?img_index=1",
  },
  {
    id: "ski-jorts-city-awkward-family-photos-2026-11-28",
    title: "Ski Jorts City: Awkward Family Photos",
    date: "2026-11-28",
    time: "4:00-8:00 PM",
    location: "Lady Justice Brewing Company, 3242 S Acoma St, Englewood, CO 80110",
    description:
      "Awkward Family Photos at Happy Dollydays from Ski Jorts City, Lady Justice Brewing's Dolly Parton-themed winter pop-up.",
    link: "https://www.instagram.com/p/DefbPBclNHE/?img_index=1",
  },
  {
    id: "ski-jorts-city-lips-and-laughs-2026-12-04",
    title: "Ski Jorts City: \"Lips and Laughs\" Dolly-Themed Drag Comedy",
    date: "2026-12-04",
    time: "7:00 PM",
    location: "Lady Justice Brewing Company, 3242 S Acoma St, Englewood, CO 80110",
    description:
      "\"Lips and Laughs,\" a Dolly-themed drag comedy show with Talia Tucker and Lulu Krystals, part of Happy Dollydays from Ski Jorts City.",
    link: "https://www.instagram.com/p/DefbPBclNHE/?img_index=1",
  },
  {
    id: "ski-jorts-city-makers-market-2026-12-05",
    title: "Ski Jorts City: Makers Market",
    date: "2026-12-05",
    time: "12:00-4:00 PM",
    location: "Lady Justice Brewing Company, 3242 S Acoma St, Englewood, CO 80110",
    description:
      "A makers market at Happy Dollydays from Ski Jorts City, Lady Justice Brewing's Dolly Parton-themed winter pop-up.",
    link: "https://www.instagram.com/p/DefbPBclNHE/?img_index=1",
  },
  {
    id: "ski-jorts-city-karaoke-2026-12-05",
    title: "Ski Jorts City: Karaoke",
    date: "2026-12-05",
    time: "6:00-10:00 PM",
    location: "Lady Justice Brewing Company, 3242 S Acoma St, Englewood, CO 80110",
    description:
      "Karaoke night at Happy Dollydays from Ski Jorts City, Lady Justice Brewing's Dolly Parton-themed winter pop-up.",
    link: "https://www.instagram.com/p/DefbPBclNHE/?img_index=1",
  },
  {
    id: "ski-jorts-city-adult-drag-trivia-2026-12-07",
    title: "Ski Jorts City: Adult Drag Trivia with Jessica L'Whor",
    date: "2026-12-07",
    time: "5:00 PM",
    location: "Lady Justice Brewing Company, 3242 S Acoma St, Englewood, CO 80110",
    description:
      "Adult drag trivia with Jessica L'Whor at Happy Dollydays from Ski Jorts City, Lady Justice Brewing's Dolly Parton-themed winter pop-up.",
    link: "https://www.instagram.com/p/DefbPBclNHE/?img_index=1",
  },
  {
    id: "ski-jorts-city-canadian-tuxedo-2026-12-12",
    title: "Ski Jorts City: Canadian Tuxedo Semi-Formal",
    date: "2026-12-12",
    time: "5:00-9:00 PM",
    location: "Lady Justice Brewing Company, 3242 S Acoma St, Englewood, CO 80110",
    description:
      "A Canadian Tuxedo semi-formal with a Jorts Catwalk Competition, Awkward Family Photos, and DJ Seductive Mango, part of Happy Dollydays from Ski Jorts City.",
    link: "https://www.instagram.com/p/DefbPBclNHE/?img_index=1",
  },
  {
    id: "ski-jorts-city-music-video-bingo-2026-12-17",
    title: "Ski Jorts City: Music Video Bingo with Libby",
    date: "2026-12-17",
    time: "6:30 PM",
    location: "Lady Justice Brewing Company, 3242 S Acoma St, Englewood, CO 80110",
    description:
      "Music video bingo with Libby at Happy Dollydays from Ski Jorts City, Lady Justice Brewing's Dolly Parton-themed winter pop-up.",
    link: "https://www.instagram.com/p/DefbPBclNHE/?img_index=1",
  },
  {
    id: "ski-jorts-city-dolly-parton-party-2026-12-20",
    title: "Ski Jorts City: Dolly Parton Party with Live Music from Jon Ham",
    date: "2026-12-20",
    time: "5:00-7:00 PM",
    location: "Lady Justice Brewing Company, 3242 S Acoma St, Englewood, CO 80110",
    description:
      "A Dolly Parton party with live music from the one and only Jon Ham, part of Happy Dollydays from Ski Jorts City.",
    link: "https://www.instagram.com/p/DefbPBclNHE/?img_index=1",
  },
  {
    id: "ski-jorts-city-nye-brewsy-brunch-2026-12-31",
    title: "Ski Jorts City: NYE Brewsy Brunch",
    date: "2026-12-31",
    time: "12:00-5:00 PM",
    location: "Lady Justice Brewing Company, 3242 S Acoma St, Englewood, CO 80110",
    description:
      "A New Year's Eve brewsy brunch to close out Happy Dollydays from Ski Jorts City, Lady Justice Brewing's Dolly Parton-themed winter pop-up.",
    link: "https://www.instagram.com/p/DefbPBclNHE/?img_index=1",
  },
  {
    id: "skip-the-small-talk-night-town-hall-2026-10-27",
    title: "Skip the Small Talk Night at Town Hall Collaborative",
    date: "2026-10-27",
    time: "6:30-8:30 PM",
    location: "Town Hall Collaborative, 525 Santa Fe Dr, Denver, CO 80204",
    description:
      "An evening for talking to actual human beings. You pair up with the other nice people who showed up and switch partners every so often, kind of like speed-dating without the speed or the dating. A host leads the whole night so it never gets awkward, and question cards guide conversation a few notches deeper than usual so you don't talk about your job six times in a row. Come alone, as most people do, or bring a friend.",
    link: "https://www.skipthesmalltalk.com/store/skip-the-small-talk-night-at-town-hall-collaborative-tuesday-october-27-2026",
  },
  {
    id: "skip-the-small-talk-night-town-hall-2026-11-17",
    title: "Skip the Small Talk Night at Town Hall Collaborative",
    date: "2026-11-17",
    time: "6:30-8:30 PM",
    location: "Town Hall Collaborative, 525 Santa Fe Dr, Denver, CO 80204",
    description:
      "An evening for talking to actual human beings. You pair up with the other nice people who showed up and switch partners every so often, kind of like speed-dating without the speed or the dating. A host leads the whole night so it never gets awkward, and question cards guide conversation a few notches deeper than usual so you don't talk about your job six times in a row. Come alone, as most people do, or bring a friend.",
    link: "https://www.skipthesmalltalk.com/store/skip-the-small-talk-night-at-town-hall-collaborative-tuesday-november-17-2026",
  },
  {
    id: "cwhf-women-in-stem-2026",
    title: "Colorado Women's Hall of Fame: Women in STEM 2026",
    date: "2026-11-05",
    time: "5:30 PM",
    location: "Tivoli Turnhalle, 900 Auraria Pkwy, Denver, CO 80204",
    description:
      "A panel discussion celebrating the women breaking barriers in STEM. The featured keynote is CWHF Inductee Lt. Gen. (Ret.) Susan Helms, a former NASA astronaut and U.S. Air Force officer who flew five Space Shuttle missions, spent more than six months aboard the International Space Station, and holds the world record for the longest spacewalk ever completed: 8 hours and 56 minutes. The annual Colorado Women's Hall of Fame Women in STEM event celebrates influential Colorado women in science and technology, and this year spotlights distinguished MSU Denver faculty alongside industry pioneers, offering real-world role models for the next generation of young women entering STEM fields.",
    link: "https://stemstars.eventbrite.com/",
  },
  {
    id: "camera-world-creepatorium-2026-11-29",
    title: "Camera World",
    date: "2026-11-29",
    time: "7:00 PM",
    location: "Creepatorium, 1974 S Acoma St, Denver, CO 80223",
    description:
      "An immersive sci-fi comedy experience in a retro dystopia full of surprises, starring Camera Man.",
    link: "https://entercameraworld.com/shows",
  },
  {
    id: "camera-world-creepatorium-2026-11-30",
    title: "Camera World",
    date: "2026-11-30",
    time: "7:00 PM",
    location: "Creepatorium, 1974 S Acoma St, Denver, CO 80223",
    description:
      "An immersive sci-fi comedy experience in a retro dystopia full of surprises, starring Camera Man.",
    link: "https://entercameraworld.com/shows",
  },
  {
    id: "get-your-flirt-on-attraction-101-2026-11-12",
    title: "Get Your Flirt On: An Attraction 101 Workshop",
    date: "2026-11-12",
    time: "Evening (two-hour workshop)",
    location: "Blackbird Public House, 305 S Downing St, Denver, CO 80209",
    description:
      "Dating apps are awesome, and they are just one way to meet people. You can meet people in real life, out in the wild. Join dating and breakup coach Janice Formichella, host of the Sex and the Solo Girl podcast, for an evening of learning how to get your flirt on: a flirting-style assessment, gritty conversations about the ins and outs of flirting, top flirting tips from an experienced dating coach, a live dating Q&A (ask anything), and drinks and mingling. Tickets include a drink on arrival. Food available for purchase, including oysters.",
    link: "https://www.eventbrite.com/e/get-your-flirt-on-an-attraction-101-workshop-tickets-2003313877736",
  },
  {
    id: "science-riot-popup-cerebral-brewing-2026-11-05",
    title: "Science Riot Pop-Up: Comedy on Colfax!",
    date: "2026-11-05",
    time: "7:00 PM",
    location: "Cerebral Brewing, Congress Park, Denver",
    description:
      "Laugh along as real-life scientists do stand-up comedy about their work. It's real science, and it's really funny.",
    link: "https://cerebralbrewing.com/event/science-riot-2026-11-05/",
  },
  {
    id: "fox-and-the-hen-weenie-wednesday-2026-11-04",
    title: "Weenie Wednesday at Fox and the Hen",
    date: "2026-11-04",
    time: "4:00 PM (first Wednesday of every month)",
    location: "Fox and the Hen, Denver",
    description:
      "The best doggie happy hour in Denver is back at Fox and the Hen, with hot dogs, wiener dogs, and happy hour specials. Dogs of all shapes and sizes are welcome, and people, too. Happens on the first Wednesday of every month.",
    link: "https://foxandthehen.com",
  },
  {
    id: "harrys-whistlepig-pairing-dinner-2026-12-10",
    title: "Harry's x WhistlePig Four-Course Pairing Dinner",
    date: "2026-12-10",
    time: "5:00 PM",
    location: "Harry's at Magnolia Hotel Denver, A Tribute Portfolio Hotel",
    description:
      "Harry's teams up with WhistlePig Whiskey for a four-course dinner paired with handcrafted WhistlePig cocktails, with dishes like seared scallop with blackberry gastrique and grilled pork tenderloin in a whiskey glaze. The highlight: the WhistlePig team brings a bottle of The Boss Hog, a rare expression retailing for approximately $700, giving guests a chance to taste one of their most celebrated whiskeys.",
  },
  {
    id: "a5-kumoya-kaiseki-collab-dinner-2026-11-12",
    title: "A5 and Kumoya Kaiseki Collab Dinner",
    date: "2026-11-12",
    location: "Kumoya, LoHi, Denver",
    description:
      "For one night only, four-time Michelin recognized steak house A5 and Kumoya Japanese kitchen collaborate on an epic surf and turf dinner. Chef Anthony Mills of A5 and Corey Baker of Kumoya combine the bold flavors of A5 with the meticulous precision of Kumoya for a six-course, kaiseki-inspired dinner featuring 45-day aged bluefin tuna, marbled wagyu, oysters, uni, truffle, and more. Tickets are $150 per guest.",
  },
  {
    id: "rare-bird-alpine-village-grand-opening-2026-11-14",
    title: "Rare Bird Alpine Village Grand Opening Celebration",
    date: "2026-11-14",
    location: "Rare Bird at Halcyon, a hotel in Cherry Creek, Denver",
    description:
      "Winter takes over the rooftop at Rare Bird with Alpine Village, Halcyon's newest seasonal rooftop experience: a cozy, mountain-inspired escape with intimate alpine-style cabins, seasonal cocktails, and comforting bites. The grand opening features extended happy hour specials all day, live DJ entertainment, and special activations. Free to attend, RSVPs encouraged.",
  },
  {
    id: "osteria-marco-2000s-pop-icons-drag-bingo-brunch-2026-11-22",
    title: "2000s Pop Icons Drag Bingo Brunch at Osteria Marco",
    date: "2026-11-22",
    time: "Two shows: 11:00 AM and 1:00 PM",
    location: "Osteria Marco, Denver",
    description:
      "Shirley Delta Blow and friends celebrate 2000s pop icons, from Britney Spears, Beyoncé, Xtina, and Lady Gaga to more, with drag bingo and bottomless mimosas. Tickets are $25 per person.",
  },
  {
    id: "edible-beats-thanksgiving-at-home-2026",
    title: "Chef Justin Cucci & Edible Beats Thanksgiving at Home",
    date: "2026-11-24",
    time: "Order by Sun. Nov. 22; pickup Tues. Nov. 24 or Wed. Nov. 25",
    location: "Pickup at Root Down, Denver, or delivery via DoorDash",
    description:
      "Orders are open for the seventh annual Thanksgiving at Home from Chef Justin Cucci and Edible Beats, with culinary remixes from the employee-owned EB Universe: Root Down, Linger, El Five, Vital Root, and soon-to-open Pip. Pricing is holding steady for another year. The traditional dinner ($68 per person, plus leftovers) features fresh turkey two ways, garlic mashed potatoes, green bean casserole, delicata squash, marble rye stuffing, whipped sweet potatoes, and cranberry relish. Everything But the Turkey ($95, serves four) packs the sides by the quart with cranberry relish and six sweet potato rolls. Vital Root offers a fully vegan and gluten-free dinner ($48 per person) built around a mushroom Wellington. Scratch-baked 10-inch holiday pies run $30 to $37, including a layered pumpkin and whiskey pecan pie and a vegan sweet potato and pumpkin pie. Order deadline is Sunday, Nov. 22.",
  },
  {
    id: "santas-factory-little-man-2026",
    title: "Santa's Factory at Little Man Ice Cream",
    date: "2026-11-27",
    time: "Nov. 27-Jan. 3, daily 3:00-9:30 PM (closed Christmas Day)",
    location: "Little Man Ice Cream Factory, 4411 W Colfax Ave, Denver, CO 80204",
    description:
      "Santa's Factory returns to Little Man Ice Cream Factory for its fifth year of holiday magic, with festive décorations, seasonal ice cream flavors, holiday treats, visits with Santa, live music, and events for all ages. Admission is free, with select ticketed experiences. The holiday flavor collection debuted Nov. 6 at all Little Man locations: White Chocolate Candy Cane (peppermint ice cream with white chocolate chips and candy cane pieces), Gingersnap (a spiced seasonal favorite), and Vegan Frosty Cocoa (rich cocoa ice cream with vegan mini marshmallows). Throughout the run, Little Man collects new or gently used coats, hats, gloves, scarves, and socks benefiting Dry Bones Denver, with a collection bin near the exit and a donation QR code. See the individual Santa's Factory events listed throughout the season.",
    link: "https://www.eventbrite.com/e/save-the-date-santas-factory-at-little-man-ice-cream-tickets-2003942037579?aff=odcleoeventsincollection",
  },
  {
    id: "santas-factory-bingo-with-mrs-claus-2026-12-01",
    title: "Santa's Factory: Bingo with Mrs. Claus",
    date: "2026-12-01",
    time: "6:00-8:00 PM",
    location: "Little Man Ice Cream Factory, 4411 W Colfax Ave, Denver, CO 80204",
    description:
      "Festive bingo and fun for the whole family at Santa's Factory, Little Man Ice Cream's holiday pop-up.",
    link: "https://www.eventbrite.com/e/save-the-date-santas-factory-at-little-man-ice-cream-tickets-2003942037579?aff=odcleoeventsincollection",
  },
  {
    id: "santas-factory-bingo-with-mrs-claus-2026-12-08",
    title: "Santa's Factory: Bingo with Mrs. Claus",
    date: "2026-12-08",
    time: "6:00-8:00 PM",
    location: "Little Man Ice Cream Factory, 4411 W Colfax Ave, Denver, CO 80204",
    description:
      "Festive bingo and fun for the whole family at Santa's Factory, Little Man Ice Cream's holiday pop-up.",
    link: "https://www.eventbrite.com/e/save-the-date-santas-factory-at-little-man-ice-cream-tickets-2003942037579?aff=odcleoeventsincollection",
  },
  {
    id: "santas-factory-bingo-with-mrs-claus-2026-12-15",
    title: "Santa's Factory: Bingo with Mrs. Claus",
    date: "2026-12-15",
    time: "6:00-8:00 PM",
    location: "Little Man Ice Cream Factory, 4411 W Colfax Ave, Denver, CO 80204",
    description:
      "Festive bingo and fun for the whole family at Santa's Factory, Little Man Ice Cream's holiday pop-up.",
    link: "https://www.eventbrite.com/e/save-the-date-santas-factory-at-little-man-ice-cream-tickets-2003942037579?aff=odcleoeventsincollection",
  },
  {
    id: "santas-factory-bingo-with-mrs-claus-2026-12-22",
    title: "Santa's Factory: Bingo with Mrs. Claus",
    date: "2026-12-22",
    time: "6:00-8:00 PM",
    location: "Little Man Ice Cream Factory, 4411 W Colfax Ave, Denver, CO 80204",
    description:
      "Festive bingo and fun for the whole family at Santa's Factory, Little Man Ice Cream's holiday pop-up.",
    link: "https://www.eventbrite.com/e/save-the-date-santas-factory-at-little-man-ice-cream-tickets-2003942037579?aff=odcleoeventsincollection",
  },
  {
    id: "santas-factory-bingo-with-mrs-claus-2026-12-29",
    title: "Santa's Factory: Bingo with Mrs. Claus",
    date: "2026-12-29",
    time: "6:00-8:00 PM",
    location: "Little Man Ice Cream Factory, 4411 W Colfax Ave, Denver, CO 80204",
    description:
      "Festive bingo and fun for the whole family at Santa's Factory, Little Man Ice Cream's holiday pop-up.",
    link: "https://www.eventbrite.com/e/save-the-date-santas-factory-at-little-man-ice-cream-tickets-2003942037579?aff=odcleoeventsincollection",
  },
  {
    id: "santas-factory-community-caroling-2026-12-02",
    title: "Santa's Factory: Community Caroling",
    date: "2026-12-02",
    time: "6:00-7:00 PM",
    location: "Little Man Ice Cream Factory, 4411 W Colfax Ave, Denver, CO 80204",
    description:
      "Community caroling at Santa's Factory, Little Man Ice Cream's holiday pop-up.",
    link: "https://www.eventbrite.com/e/save-the-date-santas-factory-at-little-man-ice-cream-tickets-2003942037579?aff=odcleoeventsincollection",
  },
  {
    id: "santas-factory-community-caroling-2026-12-16",
    title: "Santa's Factory: Community Caroling",
    date: "2026-12-16",
    time: "6:00-7:00 PM",
    location: "Little Man Ice Cream Factory, 4411 W Colfax Ave, Denver, CO 80204",
    description:
      "Community caroling at Santa's Factory, Little Man Ice Cream's holiday pop-up.",
    link: "https://www.eventbrite.com/e/save-the-date-santas-factory-at-little-man-ice-cream-tickets-2003942037579?aff=odcleoeventsincollection",
  },
  {
    id: "santas-factory-community-caroling-2026-12-23",
    title: "Santa's Factory: Community Caroling",
    date: "2026-12-23",
    time: "6:00-7:00 PM",
    location: "Little Man Ice Cream Factory, 4411 W Colfax Ave, Denver, CO 80204",
    description:
      "Community caroling at Santa's Factory, Little Man Ice Cream's holiday pop-up.",
    link: "https://www.eventbrite.com/e/save-the-date-santas-factory-at-little-man-ice-cream-tickets-2003942037579?aff=odcleoeventsincollection",
  },
  {
    id: "santas-factory-hanukkah-celebration-2026-12-09",
    title: "Santa's Factory: Oiy to the World: Hanukkah Celebration",
    date: "2026-12-09",
    time: "6:30-9:00 PM",
    location: "Little Man Ice Cream Factory, 4411 W Colfax Ave, Denver, CO 80204",
    description:
      "Celebrate the Festival of Lights with the Hebrew Educational Alliance at Santa's Factory, Little Man Ice Cream's holiday pop-up, featuring a sixth-night menorah lighting, music, and holiday treats.",
    link: "https://www.eventbrite.com/e/save-the-date-santas-factory-at-little-man-ice-cream-tickets-2003942037579?aff=odcleoeventsincollection",
  },
  {
    id: "santas-factory-moonlight-holiday-market-2026-12-03",
    title: "Santa's Factory: Moonlight Holiday Market",
    date: "2026-12-03",
    time: "6:00-9:00 PM",
    location: "Little Man Ice Cream Factory, 4411 W Colfax Ave, Denver, CO 80204",
    description:
      "Shop gifts, crafts, and festive finds from local makers at Santa's Factory, Little Man Ice Cream's holiday pop-up.",
    link: "https://www.eventbrite.com/e/save-the-date-santas-factory-at-little-man-ice-cream-tickets-2003942037579?aff=odcleoeventsincollection",
  },
  {
    id: "santas-factory-falala-live-music-2026-11-27",
    title: "Santa's Factory: FaLaLa Live Music",
    date: "2026-11-27",
    time: "6:00-9:00 PM",
    location: "Little Man Ice Cream Factory, 4411 W Colfax Ave, Denver, CO 80204",
    description:
      "Live music and festive sounds at Santa's Factory, Little Man Ice Cream's holiday pop-up.",
    link: "https://www.eventbrite.com/e/save-the-date-santas-factory-at-little-man-ice-cream-tickets-2003942037579?aff=odcleoeventsincollection",
  },
  {
    id: "santas-factory-falala-live-music-2026-12-04",
    title: "Santa's Factory: FaLaLa Live Music",
    date: "2026-12-04",
    time: "6:00-9:00 PM",
    location: "Little Man Ice Cream Factory, 4411 W Colfax Ave, Denver, CO 80204",
    description:
      "Live music and festive sounds at Santa's Factory, Little Man Ice Cream's holiday pop-up.",
    link: "https://www.eventbrite.com/e/save-the-date-santas-factory-at-little-man-ice-cream-tickets-2003942037579?aff=odcleoeventsincollection",
  },
  {
    id: "santas-factory-falala-live-music-2026-12-11",
    title: "Santa's Factory: FaLaLa Live Music",
    date: "2026-12-11",
    time: "6:00-9:00 PM",
    location: "Little Man Ice Cream Factory, 4411 W Colfax Ave, Denver, CO 80204",
    description:
      "Live music and festive sounds at Santa's Factory, Little Man Ice Cream's holiday pop-up.",
    link: "https://www.eventbrite.com/e/save-the-date-santas-factory-at-little-man-ice-cream-tickets-2003942037579?aff=odcleoeventsincollection",
  },
  {
    id: "santas-factory-falala-live-music-2026-12-18",
    title: "Santa's Factory: FaLaLa Live Music",
    date: "2026-12-18",
    time: "6:00-9:00 PM",
    location: "Little Man Ice Cream Factory, 4411 W Colfax Ave, Denver, CO 80204",
    description:
      "Live music and festive sounds at Santa's Factory, Little Man Ice Cream's holiday pop-up.",
    link: "https://www.eventbrite.com/e/save-the-date-santas-factory-at-little-man-ice-cream-tickets-2003942037579?aff=odcleoeventsincollection",
  },
  {
    id: "santas-factory-falala-live-music-2027-01-01",
    title: "Santa's Factory: FaLaLa Live Music",
    date: "2027-01-01",
    time: "6:00-9:00 PM",
    location: "Little Man Ice Cream Factory, 4411 W Colfax Ave, Denver, CO 80204",
    description:
      "Live music and festive sounds at Santa's Factory, Little Man Ice Cream's holiday pop-up.",
    link: "https://www.eventbrite.com/e/save-the-date-santas-factory-at-little-man-ice-cream-tickets-2003942037579?aff=odcleoeventsincollection",
  },
  {
    id: "santas-factory-saturdays-with-santa-2026-11-28",
    title: "Santa's Factory: Saturdays with Santa",
    date: "2026-11-28",
    time: "2:00-5:00 PM",
    location: "Little Man Ice Cream Factory, 4411 W Colfax Ave, Denver, CO 80204",
    description:
      "Bring the family for a little holiday magic and a visit with Santa at Santa's Factory, Little Man Ice Cream's holiday pop-up.",
    link: "https://www.eventbrite.com/e/save-the-date-santas-factory-at-little-man-ice-cream-tickets-2003942037579?aff=odcleoeventsincollection",
  },
  {
    id: "santas-factory-saturdays-with-santa-2026-12-05",
    title: "Santa's Factory: Saturdays with Santa",
    date: "2026-12-05",
    time: "2:00-5:00 PM",
    location: "Little Man Ice Cream Factory, 4411 W Colfax Ave, Denver, CO 80204",
    description:
      "Bring the family for a little holiday magic and a visit with Santa at Santa's Factory, Little Man Ice Cream's holiday pop-up.",
    link: "https://www.eventbrite.com/e/save-the-date-santas-factory-at-little-man-ice-cream-tickets-2003942037579?aff=odcleoeventsincollection",
  },
  {
    id: "santas-factory-saturdays-with-santa-2026-12-12",
    title: "Santa's Factory: Saturdays with Santa",
    date: "2026-12-12",
    time: "2:00-5:00 PM",
    location: "Little Man Ice Cream Factory, 4411 W Colfax Ave, Denver, CO 80204",
    description:
      "Bring the family for a little holiday magic and a visit with Santa at Santa's Factory, Little Man Ice Cream's holiday pop-up.",
    link: "https://www.eventbrite.com/e/save-the-date-santas-factory-at-little-man-ice-cream-tickets-2003942037579?aff=odcleoeventsincollection",
  },
  {
    id: "santas-factory-saturdays-with-santa-2026-12-19",
    title: "Santa's Factory: Saturdays with Santa",
    date: "2026-12-19",
    time: "2:00-5:00 PM",
    location: "Little Man Ice Cream Factory, 4411 W Colfax Ave, Denver, CO 80204",
    description:
      "Bring the family for a little holiday magic and a visit with Santa at Santa's Factory, Little Man Ice Cream's holiday pop-up.",
    link: "https://www.eventbrite.com/e/save-the-date-santas-factory-at-little-man-ice-cream-tickets-2003942037579?aff=odcleoeventsincollection",
  },
  {
    id: "santas-factory-letters-to-santa-2026-11-29",
    title: "Santa's Factory: Letters to Santa",
    date: "2026-11-29",
    time: "During business hours",
    location: "Little Man Ice Cream Factory, 4411 W Colfax Ave, Denver, CO 80204",
    description:
      "Stop by the holiday craft station at Santa's Factory, Little Man Ice Cream's holiday pop-up to write and send your wish list to the North Pole.",
    link: "https://www.eventbrite.com/e/save-the-date-santas-factory-at-little-man-ice-cream-tickets-2003942037579?aff=odcleoeventsincollection",
  },
  {
    id: "santas-factory-letters-to-santa-2026-12-06",
    title: "Santa's Factory: Letters to Santa",
    date: "2026-12-06",
    time: "During business hours",
    location: "Little Man Ice Cream Factory, 4411 W Colfax Ave, Denver, CO 80204",
    description:
      "Stop by the holiday craft station at Santa's Factory, Little Man Ice Cream's holiday pop-up to write and send your wish list to the North Pole.",
    link: "https://www.eventbrite.com/e/save-the-date-santas-factory-at-little-man-ice-cream-tickets-2003942037579?aff=odcleoeventsincollection",
  },
  {
    id: "santas-factory-letters-to-santa-2026-12-13",
    title: "Santa's Factory: Letters to Santa",
    date: "2026-12-13",
    time: "During business hours",
    location: "Little Man Ice Cream Factory, 4411 W Colfax Ave, Denver, CO 80204",
    description:
      "Stop by the holiday craft station at Santa's Factory, Little Man Ice Cream's holiday pop-up to write and send your wish list to the North Pole.",
    link: "https://www.eventbrite.com/e/save-the-date-santas-factory-at-little-man-ice-cream-tickets-2003942037579?aff=odcleoeventsincollection",
  },
  {
    id: "santas-factory-letters-to-santa-2026-12-20",
    title: "Santa's Factory: Letters to Santa",
    date: "2026-12-20",
    time: "During business hours",
    location: "Little Man Ice Cream Factory, 4411 W Colfax Ave, Denver, CO 80204",
    description:
      "Stop by the holiday craft station at Santa's Factory, Little Man Ice Cream's holiday pop-up to write and send your wish list to the North Pole.",
    link: "https://www.eventbrite.com/e/save-the-date-santas-factory-at-little-man-ice-cream-tickets-2003942037579?aff=odcleoeventsincollection",
  },
  {
    id: "santas-factory-gingerbread-house-party-2026-12-13",
    title: "Santa's Factory: Gingerbread House Party",
    date: "2026-12-13",
    time: "11:00 AM-1:00 PM",
    location: "Little Man Ice Cream Factory, 4411 W Colfax Ave, Denver, CO 80204",
    description:
      "Build and décorate a festive gingerbread house at Santa's Factory, Little Man Ice Cream's holiday pop-up. $25 per person. Ticket details to come.",
    link: "https://www.eventbrite.com/e/save-the-date-santas-factory-at-little-man-ice-cream-tickets-2003942037579?aff=odcleoeventsincollection",
  },
  {
    id: "santas-factory-gingerbread-house-party-2026-12-20",
    title: "Santa's Factory: Gingerbread House Party",
    date: "2026-12-20",
    time: "11:00 AM-1:00 PM",
    location: "Little Man Ice Cream Factory, 4411 W Colfax Ave, Denver, CO 80204",
    description:
      "Build and décorate a festive gingerbread house at Santa's Factory, Little Man Ice Cream's holiday pop-up. $25 per person. Ticket details to come.",
    link: "https://www.eventbrite.com/e/save-the-date-santas-factory-at-little-man-ice-cream-tickets-2003942037579?aff=odcleoeventsincollection",
  },
  {
    id: "winter-lodge-peaks-lounge-2026",
    title: "Winter Lodge at Peaks Lounge",
    date: "2027-01-02",
    time: "Nov. 1-Jan. 2, daily 4:00 PM-midnight",
    location: "Peaks Lounge, Hyatt Regency Denver (27th floor)",
    description:
      "Now in its third year, Winter Lodge turns Peaks Lounge into a cozy, alpine-inspired retreat above downtown Denver, with skyline and Rocky Mountain views, antler chandeliers, glowing lanterns, and faux-fur armchairs. The seasonal menu includes a frosted cranberry margarita, après old fashioned, N/A Grinch's remedy, ale onion soup with raclette, prost bratwurst, and spiced sweet potato hummus. Open to the public through Jan. 2, 2027. The Mile High Holiday Suite can be booked Dec. 1-30.",
  },
  {
    id: "alpine-village-rare-bird-2026",
    title: "Alpine Village at Rare Bird",
    date: "2027-03-31",
    time: "Nov. 6-March 31, 2027: Mon-Thu 4:00-10:00 PM, Fri-Sun 3:00-10:00 PM",
    location: "Rare Bird at Halcyon, a hotel in Cherry Creek, Denver",
    description:
      "Rare Bird's rooftop becomes Alpine Village for the winter, with twinkling lights, skyline views, and festive cocktails like the Peppermint Bark Martini and S'more Please, plus bites like bison carpaccio and imported gruyère fondue. Guests can also rent intimate alpine-inspired cabins with fireplaces, plush seating, and cozy blankets ($200 for 2.5 hours). Daily happy hour runs from open to 6 p.m.",
  },
  {
    id: "ugly-christmas-sweater-pop-up-punch-bowl-social-2026",
    title: "Ugly Christmas Sweater Shop Pop-Up at Punch Bowl Social",
    date: "2026-12-27",
    time: "Now through Dec. 27",
    location: "Punch Bowl Social, Denver",
    description:
      "Punch Bowl Social brings back its collaboration with Dallas-based Ugly Christmas Sweater Shop, with upcycled and new holiday garb in kids and adult sizes priced from $14.99 to $39.99. A limited-edition holiday cocktail menu features Santa Pants, Baked Apple Old Fashioned, The Ho-Ho-Ho, and Peppermint Mocha Espresso Martini.",
  },
  {
    id: "mile-high-drone-show-54thirty-2026",
    title: "Mile High Drone Show at 54thirty",
    date: "2026-11-20",
    time: "Nov. 20-Dec. 31, nightly at 7:00 PM ($25 cover 6:00-7:30 PM)",
    location: "54thirty, Le Méridien Denver Downtown (20th floor)",
    description:
      "Watch Visit Denver's inaugural Mile High Drone Show from downtown Denver's highest open-air rooftop bar. Every night at 7 p.m., 600 drones light up the skyline, with unobstructed views from 54thirty. There is a $25 cover charge per person from 6 to 7:30 p.m.",
    link: "https://54thirty.com/things-to-do-downtown-denver-night",
  },
  {
    id: "papi-noel-ay-papi-2026",
    title: "Papi Noel Holiday Pop-Up at Ay Papi",
    date: "2026-11-25",
    time: "Nov. 25-Dec. 26 (DJs Fri and Sat nights; holiday market Dec. 3)",
    location: "Ay Papi, Cherry Creek, Denver",
    description:
      "Ay Papi, Cherry Creek's Latin cocktail bar, transforms into Papi Noel: a tropics-inspired holiday escape with playful seasonal décor and nostalgic Latin music. Expect cocktails like the Gingerbread Coffee Colada, Cranberry-Rosemary Winter G&T, and Peppermint-Chocolate Espresso Martini, plus tropical frozen drinks, warm beverages, and zero-proof options. DJs spin live on Friday and Saturday nights, and a special holiday market on Dec. 3 makes shopping easy. Reservations are available.",
  },
  {
    id: "polar-bear-express-senor-bear-2026",
    title: "Polar Bear Express Holiday Takeover at Señor Bear",
    date: "2026-11-25",
    time: "Nov. 25-Dec. 26 (holiday brunches Dec. 6 and 13)",
    location: "Señor Bear, Denver",
    description:
      "All aboard the Polar Bear Express! Señor Bear becomes a nostalgic, snow-covered holiday escape inspired by train travel, with festive cocktails, chef-driven dishes inspired by Latin America, and a special holiday edition of the Bear Basket chef's tasting experience. Themed holiday brunches are Dec. 6 and 13. Reservations are available.",
  },
  {
    id: "wassail-days-frisco-2026",
    title: "Wassail Days in Frisco",
    date: "2026-11-28",
    time: "Nov. 28-Dec. 6",
    location: "Main Street, Frisco, CO",
    description:
      "Frisco's beloved Wassail Days return with a winter wonderland along Main Street. Local businesses serve thousands of complimentary samples of wassail, a warm, spiced apple cider, and anyone who completes a 12 Sips of Wassail Card earns a commemorative mug. The festivities kick off with a tree lighting and fireworks, followed by free gift wrapping, Santa's calling sign-ups, caroling, Santa visits, and breakfast and story time with Santa.",
  },
  {
    id: "winter-on-the-rooftop-54thirty-2026",
    title: "Winter on the Rooftop at 54thirty",
    date: "2026-12-01",
    time: "Dec. 1-30",
    location: "54thirty, Le Méridien Denver Downtown (20th floor)",
    description:
      "Downtown Denver's highest open-air rooftop bar turns into a winter wonderland on Dec. 1, with silver, gold, white, and icy blue accents, lush garlands, shimmering ornaments, and twinkling lights. Seasonal cocktail specials include the Golden Christmas (Tanqueray, apple cider, ginger, lemon), Crimson & Thyme (Ketel One, spiced cranberry, thyme, lemon), and Holiday Mist (Hennessy, orange, lemon, and an atomized holiday spice spray).",
    link: "https://54thirty.com/things-to-do-downtown-denver-night",
  },
  {
    id: "turkey-day-5k-frisco-2026",
    title: "Turkey Day 5K in Frisco",
    date: "2026-11-26",
    time: "9:30 AM",
    location: "Old Frisco Community Center, Frisco, CO",
    description:
      "The Town of Frisco hosts its 13th annual Turkey Day 5K on Thanksgiving morning. All ages are welcome, including strollers and leashed dogs. After the finish line, enjoy sweet treats from Butterhorn Bakery, mini pies from Saved by the Wine, and warm drinks like coffee and cocoa. Registration is available.",
  },
  {
    id: "ramble-hotel-holiday-bazaar-2026-11-28",
    title: "The Ramble Hotel Holiday Bazaar",
    date: "2026-11-28",
    time: "11:00 AM-3:00 PM",
    location: "The Ramble Hotel, RiNo, Denver",
    description:
      "The Ramble Hotel's annual Holiday Bazaar returns on Small Business Saturday with handicrafts and goods from local makers like Topo Designs, TI-A Woven Goods, Ordinary Evelyn's, Bellavista Goods, Joon, and Permission Poetry. Sip Death & Co holiday cocktails while you shop. In the lobby, the hotel unveils its third annual ArtistTree, an 18-foot holiday tree trimmed by typewriter poet Crista Reid of Permission Poetry, who will type short bespoke poems for guests each week in December. Courtesy of the RiNo BID, Santa and Mrs. Claus pose for pictures and hand out complimentary hot cocoa.",
  },
  {
    id: "weenie-wednesday-santa-dogs-fox-and-the-hen-2026-12-02",
    title: "Weenie Wednesday: Santa + Dogs Edition at Fox and the Hen",
    date: "2026-12-02",
    time: "4:00-7:00 PM",
    location: "Fox and the Hen, Denver",
    description:
      "Bring your pup and your holiday spirit to a festive Weenie Wednesday, with chef-driven takes on creative glizzies, cocktails, and holiday hits performed by Lauren Joy. Your four-legged best friend and your family can pose for a photo with Santa.",
    link: "https://foxandthehen.com",
  },
  {
    id: "charlie-brown-goes-to-the-nutcracker-st-julien-2026-12-05",
    title: "Charlie Brown Goes to The Nutcracker at St Julien",
    date: "2026-12-05",
    time: "6:00-9:00 PM",
    location: "St Julien Hotel & Spa, Boulder, CO",
    description:
      "Boulder's Ron LeGault Trio performs this annual tradition, blending Vince Guaraldi's music from A Charlie Brown Christmas with jazz versions of The Nutcracker by Duke Ellington. The performance is complimentary. Curl up by the lobby fireplace, sip a seasonal cocktail, and enjoy the holiday cheer. Also Dec. 5, 12, and 18.",
  },
  {
    id: "charlie-brown-goes-to-the-nutcracker-st-julien-2026-12-12",
    title: "Charlie Brown Goes to The Nutcracker at St Julien",
    date: "2026-12-12",
    time: "6:00-9:00 PM",
    location: "St Julien Hotel & Spa, Boulder, CO",
    description:
      "Boulder's Ron LeGault Trio performs this annual tradition, blending Vince Guaraldi's music from A Charlie Brown Christmas with jazz versions of The Nutcracker by Duke Ellington. The performance is complimentary. Curl up by the lobby fireplace, sip a seasonal cocktail, and enjoy the holiday cheer. Also Dec. 5, 12, and 18.",
  },
  {
    id: "charlie-brown-goes-to-the-nutcracker-st-julien-2026-12-18",
    title: "Charlie Brown Goes to The Nutcracker at St Julien",
    date: "2026-12-18",
    time: "6:00-9:00 PM",
    location: "St Julien Hotel & Spa, Boulder, CO",
    description:
      "Boulder's Ron LeGault Trio performs this annual tradition, blending Vince Guaraldi's music from A Charlie Brown Christmas with jazz versions of The Nutcracker by Duke Ellington. The performance is complimentary. Curl up by the lobby fireplace, sip a seasonal cocktail, and enjoy the holiday cheer. Also Dec. 5, 12, and 18.",
  },
  {
    id: "st-julien-gingerbread-tea-2026-12-06",
    title: "Gingerbread Tea at St Julien",
    date: "2026-12-06",
    time: "Two seatings: 11:00-11:30 AM and 2:00-3:00 PM",
    location: "St Julien Hotel & Spa, Boulder, CO",
    description:
      "A cherished holiday tradition benefiting There With Care, a nonprofit supporting children and families facing critical illness. Guests are invited to bring an unwrapped toy for the hotel's holiday toy drive. Kids décorate gingerbread cookies, complete with a chef hat and apron, while adults unwind to live holiday jazz. Tea service includes fresh-baked scones, tea sandwiches, and gourmet teas. $59 per adult, $39 for children 12 and under. Also Dec. 6, 13, and 20. Reservations are available.",
  },
  {
    id: "st-julien-gingerbread-tea-2026-12-13",
    title: "Gingerbread Tea at St Julien",
    date: "2026-12-13",
    time: "Two seatings: 11:00-11:30 AM and 2:00-3:00 PM",
    location: "St Julien Hotel & Spa, Boulder, CO",
    description:
      "A cherished holiday tradition benefiting There With Care, a nonprofit supporting children and families facing critical illness. Guests are invited to bring an unwrapped toy for the hotel's holiday toy drive. Kids décorate gingerbread cookies, complete with a chef hat and apron, while adults unwind to live holiday jazz. Tea service includes fresh-baked scones, tea sandwiches, and gourmet teas. $59 per adult, $39 for children 12 and under. Also Dec. 6, 13, and 20. Reservations are available.",
  },
  {
    id: "st-julien-gingerbread-tea-2026-12-20",
    title: "Gingerbread Tea at St Julien",
    date: "2026-12-20",
    time: "Two seatings: 11:00-11:30 AM and 2:00-3:00 PM",
    location: "St Julien Hotel & Spa, Boulder, CO",
    description:
      "A cherished holiday tradition benefiting There With Care, a nonprofit supporting children and families facing critical illness. Guests are invited to bring an unwrapped toy for the hotel's holiday toy drive. Kids décorate gingerbread cookies, complete with a chef hat and apron, while adults unwind to live holiday jazz. Tea service includes fresh-baked scones, tea sandwiches, and gourmet teas. $59 per adult, $39 for children 12 and under. Also Dec. 6, 13, and 20. Reservations are available.",
  },
  {
    id: "holiday-wreath-making-gattara-2026-12-10",
    title: "Holiday Wreath Making at Gattara",
    date: "2026-12-10",
    time: "6:00 PM",
    location: "Gattara, Uptown, Denver",
    description:
      "Gattara brings back its holiday wreath making class with Lily & The Bee Floral Design. Learn the basics of wreath design and create your own festive arrangement with dried and fresh florals, feathers, ribbons, and holiday charm. The $150 ticket includes wreath materials, complimentary valet parking, a holiday cocktail or mocktail, a festive bruschetta bar, and Neapolitan pizza.",
    link: "https://gattararestaurant.com",
  },
  {
    id: "winterskol-aspen-snowmass-2026",
    title: "Wintersköl in Aspen and Snowmass",
    date: "2026-12-10",
    time: "Dec. 10-13 (Holiday Market Dec. 11-12; Torchlight Parade Dec. 12)",
    location: "Aspen and Snowmass Village, CO",
    description:
      "The 75th annual Wintersköl, the ultimate toast to winter, brings four days of local tradition to Aspen and Snowmass: on-mountain activities, snow sculptures, a soup contest, a beer festival, live music, a bonfire, a torchlight descent, and fireworks over Aspen Mountain, plus a holiday market in Snowmass Village on Dec. 11-12 and the Torchlight Parade on Dec. 12. A special drone show marks three milestones: Wintersköl's 75th, Aspen Snowmass' 80th, and Colorado's 150th.",
  },
  {
    id: "brunch-with-father-christmas-four-mile-2026-12-12",
    title: "Brunch with Father Christmas at Four Mile",
    date: "2026-12-12",
    time: "Brunch seatings at 8:30 AM and 11:30 AM; general admission opens at 10:00 AM",
    location: "Four Mile Historic Park, Denver",
    description:
      "A seated brunch with baked goods (coffee cakes, muffins, croissants), a breakfast cereal bar, cheddar egg bites, crispy smashed potatoes with green chile, breakfast sausage meatballs with gravy, bacon, fruit, and salad, plus a roving photo booth with Father Christmas. General admission opens at 10 a.m., and all guests enjoy The North Pole Passport (new this year, presented by KinderCare and complimentary for all) with five activity stops including a candy cane station, decorating a sugar plum, a Christmas craft, and visiting the farm animals, plus tractor rides, a sugar plum donut station, Victorian Christmas crafts, a yule log hunt, Four Mile House tours, and marketplace access. Pictures with Father Christmas are not included in general admission. Tickets start at $12 for general admission; the brunch experience, which includes a photo with Father Christmas, is $45-$55.",
    link: "https://www.fourmilepark.org/event/brunch-with-father-christmas/",
  },
  {
    id: "nocturne-holiday-sessions-2026-12-18",
    title: "Nocturne Holiday Sessions",
    date: "2026-12-18",
    time: "Two shows: 6:30 PM and 9:00 PM",
    location: "Nocturne, RiNo, Denver",
    description:
      "A Nocturne holiday tradition: the Peter Sommer Septet presents a book of holiday favorites, including I'll Be Home for Christmas, Winter Wonderland, and A Christmas Song. Enjoy the live music with a three-course Dinner and a Show reservation or a la carte bar seating, ranging from $42 to $165. Holiday Sessions run Dec. 18-20 and 22-23.",
    link: "https://nocturnejazz.com",
  },
  {
    id: "nocturne-holiday-sessions-2026-12-19",
    title: "Nocturne Holiday Sessions",
    date: "2026-12-19",
    time: "Two shows: 6:30 PM and 9:00 PM",
    location: "Nocturne, RiNo, Denver",
    description:
      "A Nocturne holiday tradition: the Peter Sommer Septet presents a book of holiday favorites, including I'll Be Home for Christmas, Winter Wonderland, and A Christmas Song. Enjoy the live music with a three-course Dinner and a Show reservation or a la carte bar seating, ranging from $42 to $165. Holiday Sessions run Dec. 18-20 and 22-23.",
    link: "https://nocturnejazz.com",
  },
  {
    id: "nocturne-holiday-sessions-2026-12-20",
    title: "Nocturne Holiday Sessions",
    date: "2026-12-20",
    time: "Two shows: 6:30 PM and 9:00 PM",
    location: "Nocturne, RiNo, Denver",
    description:
      "A Nocturne holiday tradition: the Peter Sommer Septet presents a book of holiday favorites, including I'll Be Home for Christmas, Winter Wonderland, and A Christmas Song. Enjoy the live music with a three-course Dinner and a Show reservation or a la carte bar seating, ranging from $42 to $165. Holiday Sessions run Dec. 18-20 and 22-23.",
    link: "https://nocturnejazz.com",
  },
  {
    id: "nocturne-holiday-sessions-2026-12-22",
    title: "Nocturne Holiday Sessions",
    date: "2026-12-22",
    time: "Two shows: 6:30 PM and 9:00 PM",
    location: "Nocturne, RiNo, Denver",
    description:
      "A Nocturne holiday tradition: the David Mesquitic Quintet performs nostalgic arrangements of holiday classics from the '50s, '60s, and '70s, plus select songs from Vince Guaraldi's Charlie Brown Christmas. Enjoy the live music with a three-course Dinner and a Show reservation or a la carte bar seating, ranging from $42 to $165. Holiday Sessions run Dec. 18-20 and 22-23.",
    link: "https://nocturnejazz.com",
  },
  {
    id: "nocturne-holiday-sessions-2026-12-23",
    title: "Nocturne Holiday Sessions",
    date: "2026-12-23",
    time: "Two shows: 6:30 PM and 9:00 PM",
    location: "Nocturne, RiNo, Denver",
    description:
      "A Nocturne holiday tradition: the David Mesquitic Quintet performs nostalgic arrangements of holiday classics from the '50s, '60s, and '70s, plus select songs from Vince Guaraldi's Charlie Brown Christmas. Enjoy the live music with a three-course Dinner and a Show reservation or a la carte bar seating, ranging from $42 to $165. Holiday Sessions run Dec. 18-20 and 22-23.",
    link: "https://nocturnejazz.com",
  },
  {
    id: "holiday-sing-along-brunch-bar-dough-2026-12-19",
    title: "Holiday Sing-Along Brunch at Bar Dough",
    date: "2026-12-19",
    time: "10:00 AM-2:00 PM",
    location: "Bar Dough, LoHi, Denver",
    description:
      "Brunch meets a full-on sing-along at LoHi's Bar Dough, with crowd-pleasing holiday hits and lyrics on screen. Singing along is highly encouraged as you enjoy the signature breakfast pizza, avocado toast, and bottomless Aperol spritz or mimosas.",
    link: "https://bardoughdenver.com",
  },
  {
    id: "st-julien-breakfast-with-santa-2026-12-19",
    title: "Breakfast with Santa at St Julien",
    date: "2026-12-19",
    time: "Two seatings: 9:00 AM and 11:30 AM",
    location: "St Julien Hotel & Spa, Boulder, CO",
    description:
      "Gather family and friends for a lavish breakfast buffet of holiday favorites, from fluffy pancakes and farm-fresh eggs to sweet pastries and seasonal delights. Kids can meet Santa and share their Christmas wishes amid cheerful holiday music and sparkling décor. $65 for adults, $35 for children 12 and under. Reservations are available.",
  },
  {
    id: "holiday-succulent-bar-aviano-st-paul-2026-12-20",
    title: "Holiday Succulent Bar at Aviano Coffee St. Paul",
    date: "2026-12-20",
    time: "11:00 AM-1:00 PM",
    location: "Aviano Coffee St. Paul, Cherry Creek, Denver",
    description:
      "A last-minute gift or a bit of creative rest amid the holiday bustle: enjoy Aviano's festive drinks menu and a DIY succulent bar where you build a mini arrangement with your choice of succulent, pot, clay charms, and crystal. RSVPs are encouraged but not required.",
  },
  {
    id: "snowmass-new-years-eve-torchlight-parade-2026",
    title: "Torchlight Parade in Snowmass",
    date: "2026-12-31",
    time: "6:00 PM",
    location: "Snowmass Village, CO",
    description:
      "On New Year's Eve, Snowmass hosts its annual Torchlight Parade, with skiers and snowboarders making wide turns down the mountain with red flares that light up the night sky and snow. Participants must be intermediate or advanced skiers with a valid ski pass or day pass, and must sign up in advance.",
  },
  {
    id: "sing-along-brunch-bar-dough-2026-11-21",
    title: "Sing-Along Brunch at Bar Dough",
    date: "2026-11-21",
    time: "10:00 AM-2:00 PM",
    location: "Bar Dough, LoHi, Denver",
    description:
      "New at Bar Dough: brunch meets a full-on sing-along, with crowd-pleasing hits and lyrics on screen. Singing along is highly encouraged as you enjoy breakfast pizza, avocado toast, and bottomless Aperol spritz or mimosas. A holiday-themed edition follows on Dec. 19.",
    link: "https://bardoughdenver.com",
  },
  {
    id: "live-painting-cocktail-pairings-the-lobbyist-2026-12-04",
    title: "Live Painting and Cocktail Pairings at The Lobbyist",
    date: "2026-12-04",
    time: "4:00-7:00 PM",
    location: "The Lobbyist, Le Méridien Denver Downtown",
    description:
      "Local artist Ariana Barnstable of Lazy Cowgirl transforms the hotel's lobby bar into a live painting experience. Sip custom cocktail pairings and shop original works and prints, then head up to 54thirty for an evening at Winter on the Rooftop.",
  },
  {
    id: "mizuna-annual-truffle-dinner-2026-12-06",
    title: "Mizuna Sunday Supper Club Truffle Dinner",
    date: "2026-12-06",
    time: "5:00 PM",
    location: "Mizuna, Denver",
    description:
      "Mizuna's annual truffle dinner returns as the final Sunday Supper Club of the year, led by Chefs Frank Bonanno and Michael Dunning. Each ticket gets you nine decadent courses featuring Alba (white) and Périgord (black) truffles. Tickets are $350 per person, with a sommelier-curated wine pairing available for an additional $145. Reservations are available via OpenTable.",
  },
  {
    id: "hop-alley-wine-bar-pop-up-2026-12-13",
    title: "Hop Alley Wine Bar Pop-Up",
    date: "2026-12-13",
    time: "3:00-7:00 PM",
    location: "Hop Alley, Denver",
    description:
      "For one night only, Hop Alley raids its cellar and becomes a wine bar. Award-winning Sommelier Jacob Roadhouse pours hard-to-find wines by the glass, with a focus on Old World, low-intervention, small-batch bottles and selections from young producers. Chef Doug Ranking of Petit Chelou, currently in residence at Hop Alley's Chef's Counter, provides snacks and bites. Tickets are $50 per guest and include snacks and admission; wines are available a la carte. This is a wine-focused hangout, not a traditional dinner: no assigned seating, mingling encouraged, and the regular Hop Alley menu will not be available.",
  },
  {
    id: "santa-paws-yappy-hour-magnolia-hotel-2026-12-18",
    title: "Santa Paws Yappy Hour at Magnolia Hotel Denver",
    date: "2026-12-18",
    time: "3:00 PM",
    location: "Magnolia Lounge, Magnolia Hotel Denver, A Tribute Portfolio Hotel",
    description:
      "Bring your four-legged best friend for an afternoon of holiday cheer with photos with Santa, live music, giveaways, and festive fun, plus seasonal cocktails for humans available for purchase. Admission is complimentary and RSVPs are requested.",
    link: "http://www.magnoliahotels.com/denver/experiences/?eventId=santa-paws-a-holiday-yappy-hour-",
  },
  {
    id: "the-salty-x-tache-limited-menu-2026-11-13",
    title: "The Salty x Táche Limited Edition Menu",
    date: "2026-11-13",
    time: "Nov. 13-22",
    location: "The Salty, Denver",
    description:
      "To celebrate Táche, the original pistachio milk, joining The Salty's permanent menu, The Salty launches a limited-time collab menu: a Pistachio Orgeat Latte ($8, espresso or matcha, with house-made pistachio and orgeat syrup, pistachio and vanilla swirled whip, and pistachio crunch) and a Pistachio Tres Leches Donut ($5.25, the 24-hour brioche donut soaked in Táche, bottom dipped in pistachio white chocolate and topped with torched vanilla bean meringue and caramelized pistachios). Friday, Nov. 13 through Sunday, Nov. 15, the first 10 guests to order a Táche x Salty drink or donut get an exclusive keychain or bandana.",
  },
  {
    id: "girl-dinner-gattara-2026-11-17",
    title: "Girl Dinner at Gattara",
    date: "2026-11-17",
    time: "5:00-9:00 PM (Tuesdays through Nov. 24)",
    location: "Gattara, Uptown, Denver",
    description:
      "Gattara gives the girl dinner trend an Italian American twist for $28 per person: a choice of sip (Aperol spritz, Sonoma-Cutrer rosé, or prosecco) paired with three bites from petite Caesar salad, bruschetta classica, parmesan truffle fries, salmon cake, roasted carrot agnolotti, chocolate truffles, and lemon ricotta zeppoles. Offered every Tuesday through Nov. 24. Reservations are available.",
    link: "https://gattararestaurant.com",
  },
  {
    id: "girl-dinner-gattara-2026-11-24",
    title: "Girl Dinner at Gattara",
    date: "2026-11-24",
    time: "5:00-9:00 PM (Tuesdays through Nov. 24)",
    location: "Gattara, Uptown, Denver",
    description:
      "Gattara gives the girl dinner trend an Italian American twist for $28 per person: a choice of sip (Aperol spritz, Sonoma-Cutrer rosé, or prosecco) paired with three bites from petite Caesar salad, bruschetta classica, parmesan truffle fries, salmon cake, roasted carrot agnolotti, chocolate truffles, and lemon ricotta zeppoles. Offered every Tuesday through Nov. 24. Reservations are available.",
    link: "https://gattararestaurant.com",
  },
  {
    id: "leven-supply-november-pizza-of-the-month-2026",
    title: "November Pizza of the Month at Leven Supply",
    date: "2026-11-30",
    time: "All of November",
    location: "Leven Supply, Wash Park, Denver",
    description:
      "Leven Supply's November pizza of the month is the Chicken Piccata ($20): house-made, naturally leavened dough with a white wine and lemon sauce, shredded mozzarella, breaded chicken, lemon slices, fresh parsley, fried capers, and shaved parmesan.",
    link: "https://eatleven.com/supply",
  },
  {
    id: "founder-series-05-laura-zaspel-2026-12-02",
    title: "Founder Series No. 05: A Founder Talk with Laura Zaspel",
    date: "2026-12-02",
    time: "4:30 PM",
    location: "The Reserve, 1820 Blake St, Dairy Block, LoDo, Denver",
    description:
      "A founder talk with Laura Zaspel, President and CEO of Serendipity Catering and executive producer and host of FARM HERO, the only TV series focused on regenerative agriculture. Zaspel holds two master's degrees from the University of Denver, spent years at the US Department of Energy's Office of Energy Efficiency and Renewable Energy Technology, bought her first business and commercial real estate at 25, and started an events company at 30. She tells her story first, then everyone stays for a happy hour with food by Serendipity Catering. The Founder Series is built so founders can meet other founders. Presented by RG Syndicate and produced by Ninth Degree. Space is limited and the invitation closes when full. RSVP on Evite; you are welcome to bring one guest.",
    link: "https://evite.me/RPPHS5P4hp",
  },
  {
    id: "jingles-and-jackpots-2026-12-05",
    title: "2nd Annual Jingles & Jackpots",
    date: "2026-12-05",
    location: "Denver, CO",
    description:
      "A casino-themed holiday fundraiser from Denver&CO benefiting the Volo Kids Foundation, which provides free access to sports programs for kids locally and nationally. The first Jingles & Jackpots in 2025 drew 225 people and raised $4,500, and this year the goal is to double the impact. Every ticket includes a complimentary first drink and two raffle tickets, and $10 from every ticket sold goes to the foundation, along with 100% of the silent auction proceeds. Use code REALGOOD15 for 15% off tickets.",
    link: "https://events.humanitix.com/jingles-and-jackpots-2026?discountcode=REALGOOD15",
  },
  {
    id: "secret-comedy-show-on-colfax-2026-12-05",
    title: "Secret Comedy Show on Colfax!!",
    date: "2026-12-05",
    time: "8:00 PM",
    location: "Cap Hill Confidential, 1526 E Colfax Ave, Denver, CO 80218",
    description:
      "Anything can happen on Colfax! One of comedy's biggest names comes to Colfax for one night only. Grab tickets while you can!",
    link: "https://www.zeffy.com/en-US/ticketing/anything-can-happen-on-colfax-comedy-night-ach-show",
  },
  {
    id: "dessert-christmas-audacious-immersive-2026-12-04",
    title: "Dessert Christmas by Audacious Immersive",
    date: "2026-12-04",
    time: "8:00 PM",
    location: "The Audacious Space, 1373 N Grant St, Denver",
    description:
      "New for 2026: Dessert Christmas, a special non-alcoholic version of Audacious Immersive's holiday hit. Swap pints for peppermint with festive mocktails, a hot cocoa bar, seasonal sweets, and all the hilarious audience interaction of Drunk Christmas, a retelling of Dickens' A Christmas Carol. Perfect for families, non-drinkers, and anyone who likes their Christmas spirits with extra sugar. Every performance supports Audacious Immersive's artists and future theatrical adventures.",
    link: "https://www.audaciousimmersive.com/drunk-christmas-2026",
  },
  {
    id: "drunk-christmas-audacious-immersive-2026-12-05",
    title: "Drunk Christmas by Audacious Immersive",
    date: "2026-12-05",
    time: "8:00 PM",
    location: "River North Brewery, 3400 Blake St, Denver",
    description:
      "Audacious Immersive's award-winning, raucous, short-and-tipsy adaptation of Charles Dickens' A Christmas Carol returns for its tenth year. Winner of Westword's Best Holiday Show (2024), this one-hour interactive performance brings the classic to life with outrageous antics, audience participation, improvisation, interactive prop bags, and an optional drinking game, as a merrily tipsy cast guides Ebenezer Scrooge through Christmas Past, Present, and Future. Every performance supports Audacious Immersive's artists and future theatrical adventures as part of its annual holiday fundraiser.",
    link: "https://www.audaciousimmersive.com/drunk-christmas-2026",
  },
  {
    id: "drunk-christmas-audacious-immersive-2026-12-06",
    title: "Drunk Christmas by Audacious Immersive",
    date: "2026-12-06",
    time: "7:00 PM",
    location: "Hudson Gardens, Littleton, CO",
    description:
      "Audacious Immersive's award-winning, raucous, short-and-tipsy adaptation of Charles Dickens' A Christmas Carol returns for its tenth year. Winner of Westword's Best Holiday Show (2024), this one-hour interactive performance brings the classic to life with outrageous antics, audience participation, improvisation, interactive prop bags, and an optional drinking game, as a merrily tipsy cast guides Ebenezer Scrooge through Christmas Past, Present, and Future. Every performance supports Audacious Immersive's artists and future theatrical adventures as part of its annual holiday fundraiser.",
    link: "https://www.audaciousimmersive.com/drunk-christmas-2026",
  },
  {
    id: "drunk-christmas-audacious-immersive-2026-12-11",
    title: "Drunk Christmas by Audacious Immersive",
    date: "2026-12-11",
    time: "8:00 PM",
    location: "Ratio Beerworks, 2030 S Cherokee St, Denver",
    description:
      "Audacious Immersive's award-winning, raucous, short-and-tipsy adaptation of Charles Dickens' A Christmas Carol returns for its tenth year. Winner of Westword's Best Holiday Show (2024), this one-hour interactive performance brings the classic to life with outrageous antics, audience participation, improvisation, interactive prop bags, and an optional drinking game, as a merrily tipsy cast guides Ebenezer Scrooge through Christmas Past, Present, and Future. Every performance supports Audacious Immersive's artists and future theatrical adventures as part of its annual holiday fundraiser.",
    link: "https://www.audaciousimmersive.com/drunk-christmas-2026",
  },
  {
    id: "drunk-christmas-audacious-immersive-2026-12-12",
    title: "Drunk Christmas by Audacious Immersive",
    date: "2026-12-12",
    time: "8:00 PM",
    location: "Ratio Beerworks, 2030 S Cherokee St, Denver",
    description:
      "Audacious Immersive's award-winning, raucous, short-and-tipsy adaptation of Charles Dickens' A Christmas Carol returns for its tenth year. Winner of Westword's Best Holiday Show (2024), this one-hour interactive performance brings the classic to life with outrageous antics, audience participation, improvisation, interactive prop bags, and an optional drinking game, as a merrily tipsy cast guides Ebenezer Scrooge through Christmas Past, Present, and Future. Every performance supports Audacious Immersive's artists and future theatrical adventures as part of its annual holiday fundraiser.",
    link: "https://www.audaciousimmersive.com/drunk-christmas-2026",
  },
  {
    id: "drunk-christmas-audacious-immersive-2026-12-18",
    title: "Drunk Christmas by Audacious Immersive",
    date: "2026-12-18",
    time: "8:00 PM",
    location: "Renegade Brewing, 925 W 9th Ave, Denver",
    description:
      "Audacious Immersive's award-winning, raucous, short-and-tipsy adaptation of Charles Dickens' A Christmas Carol returns for its tenth year. Winner of Westword's Best Holiday Show (2024), this one-hour interactive performance brings the classic to life with outrageous antics, audience participation, improvisation, interactive prop bags, and an optional drinking game, as a merrily tipsy cast guides Ebenezer Scrooge through Christmas Past, Present, and Future. Every performance supports Audacious Immersive's artists and future theatrical adventures as part of its annual holiday fundraiser.",
    link: "https://www.audaciousimmersive.com/drunk-christmas-2026",
  },
  {
    id: "drunk-christmas-audacious-immersive-2026-12-19",
    title: "Drunk Christmas by Audacious Immersive",
    date: "2026-12-19",
    time: "8:00 PM",
    location: "Renegade Brewing, 925 W 9th Ave, Denver",
    description:
      "Audacious Immersive's award-winning, raucous, short-and-tipsy adaptation of Charles Dickens' A Christmas Carol returns for its tenth year. Winner of Westword's Best Holiday Show (2024), this one-hour interactive performance brings the classic to life with outrageous antics, audience participation, improvisation, interactive prop bags, and an optional drinking game, as a merrily tipsy cast guides Ebenezer Scrooge through Christmas Past, Present, and Future. Every performance supports Audacious Immersive's artists and future theatrical adventures as part of its annual holiday fundraiser.",
    link: "https://www.audaciousimmersive.com/drunk-christmas-2026",
  },
  {
    id: "drunk-christmas-audacious-immersive-2026-12-26",
    title: "Drunk Christmas by Audacious Immersive",
    date: "2026-12-26",
    time: "8:00 PM",
    location: "The Audacious Space, 1373 N Grant St, Denver",
    description:
      "Audacious Immersive's award-winning, raucous, short-and-tipsy adaptation of Charles Dickens' A Christmas Carol returns for its tenth year. Winner of Westword's Best Holiday Show (2024), this one-hour interactive performance brings the classic to life with outrageous antics, audience participation, improvisation, interactive prop bags, and an optional drinking game, as a merrily tipsy cast guides Ebenezer Scrooge through Christmas Past, Present, and Future. Every performance supports Audacious Immersive's artists and future theatrical adventures as part of its annual holiday fundraiser.",
    link: "https://www.audaciousimmersive.com/drunk-christmas-2026",
  },
  {
    id: "yuletide-creature-christmas-2026-12-13",
    title: "Yuletide Creature Christmas: Krampus",
    date: "2026-12-13",
    time: "1:00 PM",
    location: "The Audacious Space, 1373 N Grant St, Denver",
    description:
      "An interactive, family-friendly holiday experience from Audacious Immersive, set inside the fantastical headquarters of the Van Helsing Society. Santa has a surplus of elves this Christmas, and they're looking for other magical holiday figures who could use a little extra help. Each Sunday, meet a different legendary character from holiday folklore for interactive storytelling, character encounters, photo opportunities, and themed activities inspired by traditions from around the world. Festive treats and specialty holiday mocktails are available for purchase. At the end of each visit, help Santa's elves decide whether their special guest deserves some extra Christmas assistance. A magical alternative to the traditional Santa visit. This week's guest: Krampus, the infamous horned creature of Alpine folklore who keeps naughty children in check.",
    link: "https://www.audaciousimmersive.com/yuletide-creature-christmas",
  },
  {
    id: "yuletide-creature-christmas-2026-12-20",
    title: "Yuletide Creature Christmas: La Befana",
    date: "2026-12-20",
    time: "1:00 PM",
    location: "The Audacious Space, 1373 N Grant St, Denver",
    description:
      "An interactive, family-friendly holiday experience from Audacious Immersive, set inside the fantastical headquarters of the Van Helsing Society. Santa has a surplus of elves this Christmas, and they're looking for other magical holiday figures who could use a little extra help. Each Sunday, meet a different legendary character from holiday folklore for interactive storytelling, character encounters, photo opportunities, and themed activities inspired by traditions from around the world. Festive treats and specialty holiday mocktails are available for purchase. At the end of each visit, help Santa's elves decide whether their special guest deserves some extra Christmas assistance. A magical alternative to the traditional Santa visit. This week's guest: La Befana, Italy's beloved Christmas witch who delivers gifts to children on her flying broomstick.",
    link: "https://www.audaciousimmersive.com/yuletide-creature-christmas",
  },
  {
    id: "yuletide-creature-christmas-2026-12-27",
    title: "Yuletide Creature Christmas: Ded Moroz & Snegurochka",
    date: "2026-12-27",
    time: "1:00 PM",
    location: "The Audacious Space, 1373 N Grant St, Denver",
    description:
      "An interactive, family-friendly holiday experience from Audacious Immersive, set inside the fantastical headquarters of the Van Helsing Society. Santa has a surplus of elves this Christmas, and they're looking for other magical holiday figures who could use a little extra help. Each Sunday, meet a different legendary character from holiday folklore for interactive storytelling, character encounters, photo opportunities, and themed activities inspired by traditions from around the world. Festive treats and specialty holiday mocktails are available for purchase. At the end of each visit, help Santa's elves decide whether their special guest deserves some extra Christmas assistance. A magical alternative to the traditional Santa visit. This week's guests: Ded Moroz and Snegurochka, Grandfather Frost and his granddaughter the Snow Maiden, who bring winter magic and gifts in Slavic holiday traditions.",
    link: "https://www.audaciousimmersive.com/yuletide-creature-christmas",
  },
  {
    id: "yuletide-creature-christmas-2027-01-03",
    title: "Yuletide Creature Christmas: Kallikantzaros",
    date: "2027-01-03",
    time: "1:00 PM",
    location: "The Audacious Space, 1373 N Grant St, Denver",
    description:
      "An interactive, family-friendly holiday experience from Audacious Immersive, set inside the fantastical headquarters of the Van Helsing Society. Santa has a surplus of elves this Christmas, and they're looking for other magical holiday figures who could use a little extra help. Each Sunday, meet a different legendary character from holiday folklore for interactive storytelling, character encounters, photo opportunities, and themed activities inspired by traditions from around the world. Festive treats and specialty holiday mocktails are available for purchase. At the end of each visit, help Santa's elves decide whether their special guest deserves some extra Christmas assistance. A magical alternative to the traditional Santa visit. This week's guest: the Kallikantzaros, a mischievous Greek Christmas goblin who emerges during the twelve days of Christmas to cause holiday mayhem.",
    link: "https://www.audaciousimmersive.com/yuletide-creature-christmas",
  },
  {
    id: "the-salty-hanukkah-sufganiyot-2026",
    title: "The Salty's Hanukkah Sufganiyot",
    date: "2026-12-04",
    time: "Dec. 4-13",
    location: "The Salty, Denver",
    description:
      "For Hanukkah, The Salty offers limited-time sufganiyot: its signature 24-hour brioche dough, fried, filled with strawberry jam, and tossed in powdered sugar. $3.50 each. Available for catering and large orders through The Salty's website.",
  },
  {
    id: "the-salty-11th-birthday-flan-donut-2026",
    title: "The Salty's 11th Birthday: Flan Donut",
    date: "2026-12-14",
    time: "Dec. 14-20",
    location: "The Salty, Denver",
    description:
      "The Salty celebrates its birthday with a special donut that harkens to the brand's Cuban American roots. The Flan Donut, its most popular seasonal donut, is made with 24-hour brioche and a salted caramel glaze, layered with flan cream and topped with a slice of house-made flan. $4.95.",
  },
  {
    id: "the-salty-christmas-cookie-donuts-2026",
    title: "The Salty's Christmas Cookie Donuts",
    date: "2026-12-21",
    time: "Dec. 21-27 (pre-orders Dec. 4-17)",
    location: "The Salty, Denver",
    description:
      "A limited-time lineup inspired by classic Christmas cookie flavors: a gingerbread cookie donut (gingerbread brioche, vanilla bean icing, white chocolate drizzle, sanding sugar), a chocolate crinkle cookie donut (chocolate cake donut with powdered sugar), a sugar cookie donut (sugar cookie ganache, buttercream frosting, sprinkles), and a mixed berry cheesecake cookie donut (raspberry and strawberry jam, shortbread cookie, cream cheese glaze). $7 each. Pre-orders are open Dec. 4 through 17 on The Salty's website.",
  },
  {
    id: "the-salty-new-years-eve-donuts-2026",
    title: "The Salty's New Year's Eve Donut and Drink",
    date: "2026-12-31",
    time: "Dec. 31-Jan. 1 only",
    location: "The Salty, Denver",
    description:
      "Ring in 2027 with a limited-time Espresso Martini Donut (a mini 24-hour brioche dipped in espresso glaze, filled with whipped coffee cream, and topped with espresso bean-shaped chocolate) and a New Year's Drink of espresso, vanilla bean syrup, and Strangewater shaken over ice and topped with espresso bean-shaped chocolate.",
  },
  {
    id: "the-salty-december-seasonal-lattes-donuts-2026",
    title: "The Salty's December Seasonal Lattes and Donuts",
    date: "2026-12-07",
    time: "Lattes Dec. 7-Jan. 3; Caramel Apple Donut through Jan. 3",
    location: "The Salty, Denver",
    description:
      "Two seasonal lattes, each available as espresso or matcha for $8.50: the Starlight Apple Pie Latte (salted caramel, caramelized apple syrup, milk, melted ice cream soft top, and puff pastry stars) and the Honey & Cardamom Bun Latte (honey and cardamom syrup, milk, honey whip, and bee pollen). Also the Caramel Apple Donut (24-hour brioche with green apple and salted caramel glazes and a leaf-shaped cookie topping), through Jan. 3. The Café Con Leche Donut, filled with whipped coffee cream, dipped in milk glaze, and topped with coffee cake crumbs, is back as a permanent menu item.",
  },
  {
    id: "progressive-whiskey-beer-tasting-curated-barrel-odyssey-2026-12-11",
    title: "Progressive Whiskey & Beer Tasting",
    date: "2026-12-11",
    location: "The Curated Barrel Project, 5525 W 56th Ave Ste 400, Arvada, CO 80002",
    description:
      "Two of Arvada's craft beverage producers share a parking lot, so The Curated Barrel Project and Odyssey Beerwerks team up for a progressive tasting that starts with whiskey and ends with beer. For $10: at CBP, a guided tasting with Master Curator Jake Norris of the 7-year high-rye bourbon alongside a specialty barrel-finished expression, then at Odyssey, a full pour of any beer on the menu. Big Belly Brothers BBQ will be on-site for supper. For holiday gift shopping, CBP offers 10% off all bottle purchases and full memberships (local pickup), and Odyssey offers 10% off four-packs and six-packs to-go.",
    link: "https://www.tickettailor.com/events/thecuratedbarrelproject/2536322",
  },
  {
    id: "little-blue-pigeon-thousand-little-wishes-2026",
    title: "A Thousand Little Wishes at Little Blue Pigeon",
    date: "2026-12-31",
    time: "Dec. 1-31",
    location: "Little Blue Pigeon, Larimer Square, Denver",
    description:
      "Little Blue Pigeon invites the Larimer Square community to take part in a holiday installation celebrating hopes and dreams for the new year. Throughout December, customers can write down a wish, hope, or dream for 2027, which gets added to the bookstore's front windows with the goal of collecting 1,000 wishes before the new year. The display features cascading cream-colored cards, blue ribbons, greenery, and twinkling lights.",
  },
  {
    id: "little-blue-pigeon-christmas-post-office-2026",
    title: "The Little Blue Pigeon Christmas Post Office",
    date: "2026-12-31",
    time: "Dec. 1-31",
    location: "Little Blue Pigeon, Larimer Square, Denver",
    description:
      "A cozy Christmas writing station at Little Blue Pigeon throughout December, inviting customers to slow down and share a heartfelt note with someone special. The bookstore provides festive stationery for holiday letters and will mail a limited number of letters on guests' behalf.",
  },
  {
    id: "warwick-denver-gattara-holiday-market-2026-12-03",
    title: "Holiday Market at Warwick Denver",
    date: "2026-12-03",
    time: "5:30-8:00 PM",
    location: "Warwick Denver, Denver",
    description:
      "Warwick Denver and its on-site restaurant Gattara host a holiday market in the hotel lobby with gifts from local artisans, including succulents from Eleph Succulent Events, plant-based bath and body care from Laced by Lucid, permanent jewelry from Jewelry by AB, and hand-poured coconut wax candles from SEQNTL. Gattara offers a complimentary charcuterie board, with festive cocktails and mocktails for purchase. Tickets and parking are free, and guests are encouraged to reserve a spot via Eventbrite.",
  },
  {
    id: "papi-noel-holiday-market-ay-papi-aviano-2026-12-03",
    title: "Ay Papi and Aviano's Papi Noel Holiday Market",
    date: "2026-12-03",
    time: "5:00-9:00 PM",
    location: "Ay Papi, Cherry Creek, Denver",
    description:
      "Holiday shopping gets a tropical makeover at Ay Papi's Papi Noel Holiday Market, with local merchandise vendors, festive drinks, live music, and food. A charitable component benefits Servicios de la Raza: bring a toy to donate to support families in need.",
    link: "https://aypapidenver.com",
  },
  {
    id: "local-jones-holiday-tea-2026-12-05",
    title: "Holiday Tea at Local Jones",
    date: "2026-12-05",
    time: "12:00-5:00 PM (limited seating)",
    location: "Local Jones, Denver",
    description:
      "A timeless afternoon tea tradition for friends and family, with a selection of teas, savory bites, and sweet treats. $70 for adults and $30 for children. Offered Dec. 5-6, 12-13, and 19-20. Reservations are highly encouraged.",
  },
  {
    id: "local-jones-holiday-tea-2026-12-06",
    title: "Holiday Tea at Local Jones",
    date: "2026-12-06",
    time: "12:00-5:00 PM (limited seating)",
    location: "Local Jones, Denver",
    description:
      "A timeless afternoon tea tradition for friends and family, with a selection of teas, savory bites, and sweet treats. $70 for adults and $30 for children. Offered Dec. 5-6, 12-13, and 19-20. Reservations are highly encouraged.",
  },
  {
    id: "local-jones-holiday-tea-2026-12-12",
    title: "Holiday Tea at Local Jones",
    date: "2026-12-12",
    time: "12:00-5:00 PM (limited seating)",
    location: "Local Jones, Denver",
    description:
      "A timeless afternoon tea tradition for friends and family, with a selection of teas, savory bites, and sweet treats. $70 for adults and $30 for children. Offered Dec. 5-6, 12-13, and 19-20. Reservations are highly encouraged.",
  },
  {
    id: "local-jones-holiday-tea-2026-12-13",
    title: "Holiday Tea at Local Jones",
    date: "2026-12-13",
    time: "12:00-5:00 PM (limited seating)",
    location: "Local Jones, Denver",
    description:
      "A timeless afternoon tea tradition for friends and family, with a selection of teas, savory bites, and sweet treats. $70 for adults and $30 for children. Offered Dec. 5-6, 12-13, and 19-20. Reservations are highly encouraged.",
  },
  {
    id: "local-jones-holiday-tea-2026-12-19",
    title: "Holiday Tea at Local Jones",
    date: "2026-12-19",
    time: "12:00-5:00 PM (limited seating)",
    location: "Local Jones, Denver",
    description:
      "A timeless afternoon tea tradition for friends and family, with a selection of teas, savory bites, and sweet treats. $70 for adults and $30 for children. Offered Dec. 5-6, 12-13, and 19-20. Reservations are highly encouraged.",
  },
  {
    id: "local-jones-holiday-tea-2026-12-20",
    title: "Holiday Tea at Local Jones",
    date: "2026-12-20",
    time: "12:00-5:00 PM (limited seating)",
    location: "Local Jones, Denver",
    description:
      "A timeless afternoon tea tradition for friends and family, with a selection of teas, savory bites, and sweet treats. $70 for adults and $30 for children. Offered Dec. 5-6, 12-13, and 19-20. Reservations are highly encouraged.",
  },
  {
    id: "polar-bear-express-holiday-brunch-singalong-senor-bear-2026-12-06",
    title: "Polar Bear Express Holiday Brunch & Singalong at Señor Bear",
    date: "2026-12-06",
    time: "Brunch 10:00 AM-2:00 PM; singalong 11:00 AM-1:00 PM",
    location: "Señor Bear, Denver",
    description:
      "Put on your favorite holiday pajamas for a festive brunch with seasonal cocktails like eggnog, coquito, and horchata, plus live piano from Jon Herman for singing along (requests welcome). Dogs are welcome on the patio. Señor Bear is collecting donation items for Servicios de La Raza: bring a requested item and get a holiday beverage. Reservations are available on OpenTable.",
    link: "https://senorbeardenver.com",
  },
  {
    id: "aviano-champagne-lounge-detroit-street-2026-12-11",
    title: "Champagne Lounge at Aviano Coffee Detroit Street",
    date: "2026-12-11",
    time: "Dec. 11-13, 4:00-9:00 PM",
    location: "Aviano Coffee, Detroit Street, Denver",
    description:
      "Coffee meets Champagne at Aviano's three-day Champagne Lounge, with champagne, espresso martinis, holiday drinks, pastries, and music for a bit of evening sparkle.",
    link: "https://avianocoffee.com",
  },
  {
    id: "hot-cocoa-holiday-chapters-little-blue-pigeon-2026-12-19",
    title: "Hot Cocoa & Holiday Chapters at Little Blue Pigeon",
    date: "2026-12-19",
    time: "Dec. 19-20",
    location: "Little Blue Pigeon, Larimer Square, Denver",
    description:
      "A cozy last-minute shopping weekend with thoughtful gifts, bookseller recommendations, and literary-inspired stocking stuffers. Browse a curated selection of books and unique finds with personalized recommendations from the team, and warm up at a hot cocoa station made in collaboration with Huckleberry Roasters.",
  },
  {
    id: "national-brownie-day-leven-2026-12-08",
    title: "National Brownie Day at Leven",
    date: "2026-12-08",
    location: "Leven Deli Co. and Leven Supply, Denver",
    description:
      "Leven's legendary brownie is baked fresh daily in-house: massive, chewy, and chocolatey, studded with malted milk cookies and drizzled with tahini. At Leven Supply, enjoy vanilla soft-serve ice cream topped with brownie crumbs. Celebrate National Brownie Day at both Leven and Leven Supply.",
    link: "https://eatleven.com",
  },
  {
    id: "leven-supply-december-pizza-of-the-month-2026",
    title: "December Pizza of the Month at Leven Supply",
    date: "2026-12-31",
    time: "All of December",
    location: "Leven Supply, Wash Park, Denver",
    description:
      "Leven Supply's December pizza of the month is the Rosemary Apple Ricotta: house-made sourdough crust with rosemary oil, shredded mozzarella, creamy lemon ricotta, prosciutto, thinly sliced apples, tart cranberries, fresh arugula, and shaved parmesan.",
    link: "https://eatleven.com/supply",
  },
  {
    id: "nye-2026-hickory-and-ash",
    title: "New Year's Eve Dinner at Hickory & Ash",
    date: "2026-12-31",
    location: "Hickory & Ash, Denver",
    description:
      "Ring in 2027 with a six-course dinner and curated cocktail, wine, and Champagne pairings. The menu opens with a Potato Leek \"Hashbrown\" topped with smoked salmon, sour cream and onion dip, and American caviar, then Ahi Tuna Crudo with blood orange, Calabrian chili oil, and avocado mousse, plus Lump Crab Gnocchi with lobster butter and pumpkin seed pesto, Berkshire Pork Tenderloin with cranberry apple butter and goat Gouda fondue, and American Wagyu Strip Loin and Braised Beef Cheek with French onion potato gratin and bordelaise. A New Year Glitter Cake paired with Taittinger Champagne ends the night. Vegetarian alternatives are available throughout. $250 per person, inclusive of tax and gratuity. For reservations, call (720) 390-4400.",
  },
  {
    id: "nye-2026-nocturne",
    title: "New Year's Eve Dinner & A Show at Nocturne",
    date: "2026-12-31",
    time: "Seatings at 6:00 PM and 9:00 PM",
    location: "Nocturne, RiNo, Denver",
    description:
      "Celebrate New Year's Eve at RiNo's modern jazz and supper club. Dinner and a Show includes a live jazz performance and a four-course dinner: early seatings at 6 p.m. are $281 per person, and late seatings at 9 p.m. are $342 per person and include a glass of Champagne for a midnight toast. Bar seats are $85 at 6 p.m. (with a welcome cocktail) and $120 at 9 p.m. (with a welcome cocktail and a glass of Champagne for the midnight toast).",
    link: "https://nocturnejazz.com",
  },
  {
    id: "nye-2026-corinne",
    title: "New Year's Eve Prix Fixe at Corinne",
    date: "2026-12-31",
    location: "Corinne, downtown Denver",
    description:
      "Corinne serves a special prix fixe menu with a celebratory glass of bubbles. Starters are a choice of French onion soup or cherrywood salad. Entrees include a 14 oz ribeye with black truffle butter ($85), an 18 oz 90-day dry aged bourbon ribeye ($95), or pan-seared halibut ($75), with sides of asparagus, baked mac and cheese, and mushrooms. Finish with raspberry chocolate mousse or a crunchy hazelnut mousse bar.",
    link: "https://corinnedenver.com/happenings",
  },
  {
    id: "nye-2026-soda-club",
    title: "New Year's Eve at Soda Club",
    date: "2026-12-31",
    time: "Reservations begin at 4:00 PM",
    location: "Soda Club, The Ramble Hotel, Denver",
    description:
      "Toast the new year with a family-style tasting menu: a multi-course meal featuring Soda Club's elevated, plant-based spin on Sicilian classics. $125 per guest plus tax and tip, with an optional beverage pairing including a vintage wine flight and a vintage Champagne flight. Reservations are available online via Resy.",
  },
  {
    id: "nye-2026-jills-restaurant",
    title: "New Year's Eve Dinner at Jill's Restaurant",
    date: "2026-12-31",
    time: "Seatings 5:00-9:30 PM",
    location: "Jill's Restaurant, St Julien Hotel & Spa, Boulder, CO",
    description:
      "Celebrate the arrival of 2027 with an exclusive four-course prix fixe menu handcrafted by executive chef Rich Byers. $119 per person.",
  },
  {
    id: "nye-2026-gattara",
    title: "New Year's Eve Dinner at Gattara",
    date: "2026-12-31",
    time: "4:00-9:00 PM",
    location: "Gattara, Uptown, Denver",
    description:
      "A $95 per person prix fixe tasting menu: a Shigoku oyster with miso, Colorado bison carpaccio with roasted green chili aioli and sourdough, seared diver scallops with pickled watermelon radishes, beef wellington au jus with asparagus cream, and chocolate mousse with raspberry mille-feuilles. After 9 p.m., watch the ball drop on a projector screen in the dining room and enjoy a midnight toast with bubbles. Reservations are required and available on OpenTable.",
    link: "https://gattararestaurant.com",
  },
  {
    id: "nye-2026-mizuna",
    title: "New Year's Eve at Mizuna",
    date: "2026-12-31",
    location: "Mizuna, Denver",
    description:
      "Mizuna, the flagship of Bonanno Concepts and Denver's fine-dining beacon since 2001, serves a special prix fixe menu of contemporary American cuisine steeped in French technique for $150 per person. Add a sommelier wine pairing for $110. Reservations are available via OpenTable.",
  },
  {
    id: "nye-2026-luca",
    title: "Cheers to La Dolce Vita at Luca",
    date: "2026-12-31",
    location: "Luca, Governor's Park, Denver",
    description:
      "Ring in the new year with a five-course feast of Italian elegance for $115 per person: fritto misto with fried rock shrimp and calamari; burrata with spinach, blood orange, pistachio, and citrus vinaigrette; cacio e pepe garganelli with winter black truffle; a choice of wagyu striploin with mascarpone whipped potatoes and crispy leeks or grilled ahi tuna with garlic creamed kale and gremolata; and an espresso torta with vanilla crema and shaved chocolate. Reservations are available via OpenTable.",
  },
  {
    id: "nye-2026-romyo",
    title: "New Year's Eve Kaiseki at Rōmyō",
    date: "2026-12-31",
    location: "Rōmyō, Larimer Square, Denver",
    description:
      "Rōmyō, Denver's first dedicated itameshi restaurant, rings in the new year with a special kaiseki experience: a two-hour, guided, seven-course menu curated by Chef Frank Bonanno, with guests seated at the kaiseki counter directly in front of the open kitchen. Reservations are available via OpenTable.",
  },
  {
    id: "nye-2026-summit-steak-bar",
    title: "New Year's Eve at Summit Steak Bar",
    date: "2026-12-31",
    location: "Summit Steak Bar, Littleton, CO",
    description:
      "A four-course New Year's Eve menu for $89 per person. Course one: half-dozen oysters, shrimp cocktail, Kobe-fried chicken, or steak fondue. Course two: wedge or Caesar salad. Course three: seven-ounce filet, Denver wagyu steak, or halibut. Course four: bread pudding or banana Napoleon.",
    link: "https://summitsteakbar.com",
  },
  {
    id: "nye-2026-la-vie-en-rose",
    title: "Fête de L'Année at La Vie En Rose",
    date: "2026-12-31",
    time: "9:00 PM",
    location: "La Vie En Rose, Denver",
    description:
      "The inaugural Fête de L'Année brings Parisian style to New Year's Eve. A reservation ($214 per person) includes a buffet of small bites, a live gypsy jazz trio, and a proper Champagne toast to welcome 2027. The full wine and cocktail menu is available for purchase, with a few very special Champagnes by the glass. Dress up and celebrate La Vie En Rose's first holiday season.",
  },
  {
    id: "nye-2026-halcyon-midnight-fever",
    title: "Midnight Fever at Halcyon",
    date: "2026-12-31",
    time: "Starts 9:00 PM, ends 1:00 AM",
    location: "Halcyon, a hotel in Cherry Creek, Denver",
    description:
      "A 21+ disco-meets-jungle New Year's Eve party in the hotel ballroom with DJ Buddy Bravo, dancing, casino games with prizes, cocktails, heavy hors d'oeuvres, and a midnight Champagne toast. Tickets start at $175, with an upgraded ticket including the premium open bar at $250. Dress code: disco jungle, think sequins, metallics, bold tropical prints, and statement pieces.",
  },
  {
    id: "nye-2026-sorry-gorgeous",
    title: "New Year's Eve at Sorry Gorgeous",
    date: "2026-12-31",
    location: "Sorry Gorgeous, Denver",
    description:
      "Ring in 2027 high above Denver at the rooftop bar, with music, a welcome cocktail, and a festive atmosphere to close out the year. Additional details will be announced soon.",
    link: "https://sorrygorgeousrooftop.com",
  },
  {
    id: "nye-2026-54thirty",
    title: "New Year's Eve at 54thirty",
    date: "2026-12-31",
    time: "$25 cover per person through the afternoon and night",
    location: "54thirty, Le Méridien Denver Downtown (20th floor)",
    description:
      "Ring in the new year at downtown Denver's highest open-air rooftop bar, with panoramic city and mountain views. Cocktail specials include the Espresso Noir (Belvedere and cold brew) and Holiday Mist (Hennessy VS, orange, lemon, and winter spiced simple), plus neat pours of Don Julio 70 and Hennessy Paradis. A special Champagne menu features Moët Brut, Ruinart 375ML, Moët Rosé, Veuve Rosé, and Dom Pérignon.",
    link: "https://54thirty.com/things-to-do-downtown-denver-night",
  },
  {
    id: "nye-2026-tipsy-putt",
    title: "Tipsy Putt's New Year's Eve Celebration",
    date: "2026-12-31",
    location: "Tipsy Putt, LoDo, Denver",
    description:
      "LoDo's brand new golf social club offers a no-cover NYE celebration with a live DJ and a bubbles toast at midnight. Enjoy interactive mini golf, local beer, and delicious eats.",
    link: "https://tipsyputt.com",
  },
  {
    id: "nye-2026-st-julien-hollywood",
    title: "St Julien Hollywood New Year's Eve Party",
    date: "2026-12-31",
    location: "St Julien Hotel & Spa, Boulder, CO",
    description:
      "Roll out the red carpet for a glamorous New Year's Eve with live entertainment by Top Shelf 5280, an open premium bar, tray-passed hors d'oeuvres, a decadent dessert station, and a midnight Champagne toast. Dress to dazzle; black tie is encouraged. Tickets start at $149. An overnight room package includes St Julien accommodations and two tickets to the party.",
  },
  {
    id: "nye-2026-punch-bowl-midnight-rodeo",
    title: "Midnight Rodeo NYE Celebration at Punch Bowl Social",
    date: "2026-12-31",
    location: "Punch Bowl Social, Denver",
    description:
      "Send off 2026 with one last rodeo: the Midnight Rodeo NYE Bash brings Music Bingo, themed cocktails, pop-up vendors, and a Champagne toast at midnight. DJ Staralis spins, and flash tattoos from Little Black Church are available for purchase. Tickets are $30 in advance or $35 at the door and include a welcome cocktail. 21+.",
  },
  {
    id: "nye-2026-punch-bowl-noon-years",
    title: "Family-Friendly Noon Year's Eve at Punch Bowl Social",
    date: "2026-12-31",
    time: "11:00 AM-1:00 PM",
    location: "Punch Bowl Social, Denver",
    description:
      "A kid-friendly countdown to noon with music, festive vendors, interactive activities, DIY crafts, free bowling, party favors, and a ginger ale toast to 2027. Tickets are $7 per guest, and kids under two are free.",
  },
  {
    id: "fox-meets-the-bear-brunch-takeover-mister-oso-boulder-2026-12-05",
    title: "The Fox Meets the Bear Brunch Takeover at Mister Oso Boulder",
    date: "2026-12-05",
    time: "8:00 AM-2:00 PM (Dec. 5 and 6 only)",
    location: "Mister Oso Boulder, Moxy Hotel, Boulder, CO",
    description:
      "Chef Carrie Baird, a \"Top Chef\" season 15 finalist, \"Beat Bobby Flay\" champion, and James Beard Award semifinalist, brings the brunch favorites of Denver's Fox and the Hen to four-time Michelin Bib Gourmand winner Mister Oso Boulder for a one-weekend pop-up, Dec. 5 and 6. The menu includes the Beat Bobby Flay-Vos (pork green chile huevos rancheros), Fancy Toast (smashed avocado, pickled onion and radish, poached egg, chili crunch, griddled sourdough), Stuffed French Toast (apple butter, cinnamon-maple whipped cream cheese, candied pecans), Tacos Con Huevos, and Hashbrowns, Animal Style. Boozy brunch drinks include the Foxy Mary + Carrie (with string cheese, bacon, and a mini Miller High Life), a Breakfast Shot with whiskey, Frangelico, orange juice, and bacon, and the house-favorite Spaghett (Miller High Life with Aperol and lemon). Reservations are available on OpenTable.",
    link: "https://misteroso.com",
  },
  {
    id: "fox-meets-the-bear-brunch-takeover-mister-oso-boulder-2026-12-06",
    title: "The Fox Meets the Bear Brunch Takeover at Mister Oso Boulder",
    date: "2026-12-06",
    time: "8:00 AM-2:00 PM (Dec. 5 and 6 only)",
    location: "Mister Oso Boulder, Moxy Hotel, Boulder, CO",
    description:
      "Chef Carrie Baird, a \"Top Chef\" season 15 finalist, \"Beat Bobby Flay\" champion, and James Beard Award semifinalist, brings the brunch favorites of Denver's Fox and the Hen to four-time Michelin Bib Gourmand winner Mister Oso Boulder for a one-weekend pop-up, Dec. 5 and 6. The menu includes the Beat Bobby Flay-Vos (pork green chile huevos rancheros), Fancy Toast (smashed avocado, pickled onion and radish, poached egg, chili crunch, griddled sourdough), Stuffed French Toast (apple butter, cinnamon-maple whipped cream cheese, candied pecans), Tacos Con Huevos, and Hashbrowns, Animal Style. Boozy brunch drinks include the Foxy Mary + Carrie (with string cheese, bacon, and a mini Miller High Life), a Breakfast Shot with whiskey, Frangelico, orange juice, and bacon, and the house-favorite Spaghett (Miller High Life with Aperol and lemon). Reservations are available on OpenTable.",
    link: "https://misteroso.com",
  },
  {
    id: "fezziwigs-christmas-party-hotel-monaco-2026-12-03",
    title: "Fezziwig's Christmas Party at Kimpton Hotel Monaco",
    date: "2026-12-03",
    time: "5:00-9:00 PM",
    location: "Kimpton Hotel Monaco Denver",
    description:
      "A Christmas Carol-inspired holiday pop-up named for the jolly host of Dickens' famous Christmas Eve ball, with candlelit Victorian London décor, a Victorian-inspired cocktail menu (The Three Spirits espresso martini flight, The Counting House winter mule, Ghost of Christmas Present margarita, Tiny Tim's Treat), and hot drinks including Fezziwig's Fireside (hot buttered Bulleit Bourbon), The Smoking Bishop (the mulled wine Scrooge offers Bob Cratchit), and Tiny Tim's Cocoa, served zero proof or with a shot of Baileys. Small bites from Panzano Executive Chef Giovanni Lanzante include pumpkin arancini, Calabrian quail knots, a poached pear and gorgonzola tart, and winter bruschetta, with zeppole to finish. Pose for photos at a recreation of Scrooge's desk. Open Tuesday through Saturday, 5-9 p.m., through Dec. 31, including Christmas Day. Throughout the run, Fezziwig's gives away tickets to DCPA's A Christmas Carol, a few blocks away, and cast-signed copies of the book from Little Blue Pigeon.",
    link: "https://www.monaco-denver.com/",
  },
  {
    id: "fezziwigs-christmas-party-hotel-monaco-2026-12-04",
    title: "Fezziwig's Christmas Party at Kimpton Hotel Monaco",
    date: "2026-12-04",
    time: "5:00-9:00 PM",
    location: "Kimpton Hotel Monaco Denver",
    description:
      "A Christmas Carol-inspired holiday pop-up named for the jolly host of Dickens' famous Christmas Eve ball, with candlelit Victorian London décor, a Victorian-inspired cocktail menu (The Three Spirits espresso martini flight, The Counting House winter mule, Ghost of Christmas Present margarita, Tiny Tim's Treat), and hot drinks including Fezziwig's Fireside (hot buttered Bulleit Bourbon), The Smoking Bishop (the mulled wine Scrooge offers Bob Cratchit), and Tiny Tim's Cocoa, served zero proof or with a shot of Baileys. Small bites from Panzano Executive Chef Giovanni Lanzante include pumpkin arancini, Calabrian quail knots, a poached pear and gorgonzola tart, and winter bruschetta, with zeppole to finish. Pose for photos at a recreation of Scrooge's desk. Open Tuesday through Saturday, 5-9 p.m., through Dec. 31, including Christmas Day. Throughout the run, Fezziwig's gives away tickets to DCPA's A Christmas Carol, a few blocks away, and cast-signed copies of the book from Little Blue Pigeon.",
    link: "https://www.monaco-denver.com/",
  },
  {
    id: "fezziwigs-christmas-party-hotel-monaco-2026-12-05",
    title: "Fezziwig's Christmas Party at Kimpton Hotel Monaco",
    date: "2026-12-05",
    time: "5:00-9:00 PM",
    location: "Kimpton Hotel Monaco Denver",
    description:
      "A Christmas Carol-inspired holiday pop-up named for the jolly host of Dickens' famous Christmas Eve ball, with candlelit Victorian London décor, a Victorian-inspired cocktail menu (The Three Spirits espresso martini flight, The Counting House winter mule, Ghost of Christmas Present margarita, Tiny Tim's Treat), and hot drinks including Fezziwig's Fireside (hot buttered Bulleit Bourbon), The Smoking Bishop (the mulled wine Scrooge offers Bob Cratchit), and Tiny Tim's Cocoa, served zero proof or with a shot of Baileys. Small bites from Panzano Executive Chef Giovanni Lanzante include pumpkin arancini, Calabrian quail knots, a poached pear and gorgonzola tart, and winter bruschetta, with zeppole to finish. Pose for photos at a recreation of Scrooge's desk. Open Tuesday through Saturday, 5-9 p.m., through Dec. 31, including Christmas Day. Throughout the run, Fezziwig's gives away tickets to DCPA's A Christmas Carol, a few blocks away, and cast-signed copies of the book from Little Blue Pigeon.",
    link: "https://www.monaco-denver.com/",
  },
  {
    id: "fezziwigs-christmas-party-hotel-monaco-2026-12-08",
    title: "Fezziwig's Christmas Party at Kimpton Hotel Monaco",
    date: "2026-12-08",
    time: "5:00-9:00 PM",
    location: "Kimpton Hotel Monaco Denver",
    description:
      "A Christmas Carol-inspired holiday pop-up named for the jolly host of Dickens' famous Christmas Eve ball, with candlelit Victorian London décor, a Victorian-inspired cocktail menu (The Three Spirits espresso martini flight, The Counting House winter mule, Ghost of Christmas Present margarita, Tiny Tim's Treat), and hot drinks including Fezziwig's Fireside (hot buttered Bulleit Bourbon), The Smoking Bishop (the mulled wine Scrooge offers Bob Cratchit), and Tiny Tim's Cocoa, served zero proof or with a shot of Baileys. Small bites from Panzano Executive Chef Giovanni Lanzante include pumpkin arancini, Calabrian quail knots, a poached pear and gorgonzola tart, and winter bruschetta, with zeppole to finish. Pose for photos at a recreation of Scrooge's desk. Open Tuesday through Saturday, 5-9 p.m., through Dec. 31, including Christmas Day. Throughout the run, Fezziwig's gives away tickets to DCPA's A Christmas Carol, a few blocks away, and cast-signed copies of the book from Little Blue Pigeon.",
    link: "https://www.monaco-denver.com/",
  },
  {
    id: "fezziwigs-christmas-party-hotel-monaco-2026-12-09",
    title: "Fezziwig's Christmas Party at Kimpton Hotel Monaco",
    date: "2026-12-09",
    time: "5:00-9:00 PM",
    location: "Kimpton Hotel Monaco Denver",
    description:
      "A Christmas Carol-inspired holiday pop-up named for the jolly host of Dickens' famous Christmas Eve ball, with candlelit Victorian London décor, a Victorian-inspired cocktail menu (The Three Spirits espresso martini flight, The Counting House winter mule, Ghost of Christmas Present margarita, Tiny Tim's Treat), and hot drinks including Fezziwig's Fireside (hot buttered Bulleit Bourbon), The Smoking Bishop (the mulled wine Scrooge offers Bob Cratchit), and Tiny Tim's Cocoa, served zero proof or with a shot of Baileys. Small bites from Panzano Executive Chef Giovanni Lanzante include pumpkin arancini, Calabrian quail knots, a poached pear and gorgonzola tart, and winter bruschetta, with zeppole to finish. Pose for photos at a recreation of Scrooge's desk. Open Tuesday through Saturday, 5-9 p.m., through Dec. 31, including Christmas Day. Throughout the run, Fezziwig's gives away tickets to DCPA's A Christmas Carol, a few blocks away, and cast-signed copies of the book from Little Blue Pigeon.",
    link: "https://www.monaco-denver.com/",
  },
  {
    id: "fezziwigs-christmas-party-hotel-monaco-2026-12-10",
    title: "Fezziwig's Christmas Party at Kimpton Hotel Monaco",
    date: "2026-12-10",
    time: "5:00-9:00 PM",
    location: "Kimpton Hotel Monaco Denver",
    description:
      "A Christmas Carol-inspired holiday pop-up named for the jolly host of Dickens' famous Christmas Eve ball, with candlelit Victorian London décor, a Victorian-inspired cocktail menu (The Three Spirits espresso martini flight, The Counting House winter mule, Ghost of Christmas Present margarita, Tiny Tim's Treat), and hot drinks including Fezziwig's Fireside (hot buttered Bulleit Bourbon), The Smoking Bishop (the mulled wine Scrooge offers Bob Cratchit), and Tiny Tim's Cocoa, served zero proof or with a shot of Baileys. Small bites from Panzano Executive Chef Giovanni Lanzante include pumpkin arancini, Calabrian quail knots, a poached pear and gorgonzola tart, and winter bruschetta, with zeppole to finish. Pose for photos at a recreation of Scrooge's desk. Open Tuesday through Saturday, 5-9 p.m., through Dec. 31, including Christmas Day. Throughout the run, Fezziwig's gives away tickets to DCPA's A Christmas Carol, a few blocks away, and cast-signed copies of the book from Little Blue Pigeon.",
    link: "https://www.monaco-denver.com/",
  },
  {
    id: "fezziwigs-christmas-party-hotel-monaco-2026-12-11",
    title: "Fezziwig's Christmas Party at Kimpton Hotel Monaco",
    date: "2026-12-11",
    time: "5:00-9:00 PM",
    location: "Kimpton Hotel Monaco Denver",
    description:
      "A Christmas Carol-inspired holiday pop-up named for the jolly host of Dickens' famous Christmas Eve ball, with candlelit Victorian London décor, a Victorian-inspired cocktail menu (The Three Spirits espresso martini flight, The Counting House winter mule, Ghost of Christmas Present margarita, Tiny Tim's Treat), and hot drinks including Fezziwig's Fireside (hot buttered Bulleit Bourbon), The Smoking Bishop (the mulled wine Scrooge offers Bob Cratchit), and Tiny Tim's Cocoa, served zero proof or with a shot of Baileys. Small bites from Panzano Executive Chef Giovanni Lanzante include pumpkin arancini, Calabrian quail knots, a poached pear and gorgonzola tart, and winter bruschetta, with zeppole to finish. Pose for photos at a recreation of Scrooge's desk. Open Tuesday through Saturday, 5-9 p.m., through Dec. 31, including Christmas Day. Throughout the run, Fezziwig's gives away tickets to DCPA's A Christmas Carol, a few blocks away, and cast-signed copies of the book from Little Blue Pigeon.",
    link: "https://www.monaco-denver.com/",
  },
  {
    id: "fezziwigs-christmas-party-hotel-monaco-2026-12-12",
    title: "Fezziwig's Christmas Party at Kimpton Hotel Monaco",
    date: "2026-12-12",
    time: "5:00-9:00 PM",
    location: "Kimpton Hotel Monaco Denver",
    description:
      "A Christmas Carol-inspired holiday pop-up named for the jolly host of Dickens' famous Christmas Eve ball, with candlelit Victorian London décor, a Victorian-inspired cocktail menu (The Three Spirits espresso martini flight, The Counting House winter mule, Ghost of Christmas Present margarita, Tiny Tim's Treat), and hot drinks including Fezziwig's Fireside (hot buttered Bulleit Bourbon), The Smoking Bishop (the mulled wine Scrooge offers Bob Cratchit), and Tiny Tim's Cocoa, served zero proof or with a shot of Baileys. Small bites from Panzano Executive Chef Giovanni Lanzante include pumpkin arancini, Calabrian quail knots, a poached pear and gorgonzola tart, and winter bruschetta, with zeppole to finish. Pose for photos at a recreation of Scrooge's desk. Open Tuesday through Saturday, 5-9 p.m., through Dec. 31, including Christmas Day. Throughout the run, Fezziwig's gives away tickets to DCPA's A Christmas Carol, a few blocks away, and cast-signed copies of the book from Little Blue Pigeon.",
    link: "https://www.monaco-denver.com/",
  },
  {
    id: "fezziwigs-christmas-party-hotel-monaco-2026-12-15",
    title: "Fezziwig's Christmas Party at Kimpton Hotel Monaco",
    date: "2026-12-15",
    time: "5:00-9:00 PM",
    location: "Kimpton Hotel Monaco Denver",
    description:
      "A Christmas Carol-inspired holiday pop-up named for the jolly host of Dickens' famous Christmas Eve ball, with candlelit Victorian London décor, a Victorian-inspired cocktail menu (The Three Spirits espresso martini flight, The Counting House winter mule, Ghost of Christmas Present margarita, Tiny Tim's Treat), and hot drinks including Fezziwig's Fireside (hot buttered Bulleit Bourbon), The Smoking Bishop (the mulled wine Scrooge offers Bob Cratchit), and Tiny Tim's Cocoa, served zero proof or with a shot of Baileys. Small bites from Panzano Executive Chef Giovanni Lanzante include pumpkin arancini, Calabrian quail knots, a poached pear and gorgonzola tart, and winter bruschetta, with zeppole to finish. Pose for photos at a recreation of Scrooge's desk. Open Tuesday through Saturday, 5-9 p.m., through Dec. 31, including Christmas Day. Throughout the run, Fezziwig's gives away tickets to DCPA's A Christmas Carol, a few blocks away, and cast-signed copies of the book from Little Blue Pigeon.",
    link: "https://www.monaco-denver.com/",
  },
  {
    id: "fezziwigs-christmas-party-hotel-monaco-2026-12-16",
    title: "Fezziwig's Christmas Party at Kimpton Hotel Monaco",
    date: "2026-12-16",
    time: "5:00-9:00 PM",
    location: "Kimpton Hotel Monaco Denver",
    description:
      "A Christmas Carol-inspired holiday pop-up named for the jolly host of Dickens' famous Christmas Eve ball, with candlelit Victorian London décor, a Victorian-inspired cocktail menu (The Three Spirits espresso martini flight, The Counting House winter mule, Ghost of Christmas Present margarita, Tiny Tim's Treat), and hot drinks including Fezziwig's Fireside (hot buttered Bulleit Bourbon), The Smoking Bishop (the mulled wine Scrooge offers Bob Cratchit), and Tiny Tim's Cocoa, served zero proof or with a shot of Baileys. Small bites from Panzano Executive Chef Giovanni Lanzante include pumpkin arancini, Calabrian quail knots, a poached pear and gorgonzola tart, and winter bruschetta, with zeppole to finish. Pose for photos at a recreation of Scrooge's desk. Open Tuesday through Saturday, 5-9 p.m., through Dec. 31, including Christmas Day. Throughout the run, Fezziwig's gives away tickets to DCPA's A Christmas Carol, a few blocks away, and cast-signed copies of the book from Little Blue Pigeon.",
    link: "https://www.monaco-denver.com/",
  },
  {
    id: "fezziwigs-christmas-party-hotel-monaco-2026-12-17",
    title: "Fezziwig's Christmas Party at Kimpton Hotel Monaco",
    date: "2026-12-17",
    time: "5:00-9:00 PM",
    location: "Kimpton Hotel Monaco Denver",
    description:
      "A Christmas Carol-inspired holiday pop-up named for the jolly host of Dickens' famous Christmas Eve ball, with candlelit Victorian London décor, a Victorian-inspired cocktail menu (The Three Spirits espresso martini flight, The Counting House winter mule, Ghost of Christmas Present margarita, Tiny Tim's Treat), and hot drinks including Fezziwig's Fireside (hot buttered Bulleit Bourbon), The Smoking Bishop (the mulled wine Scrooge offers Bob Cratchit), and Tiny Tim's Cocoa, served zero proof or with a shot of Baileys. Small bites from Panzano Executive Chef Giovanni Lanzante include pumpkin arancini, Calabrian quail knots, a poached pear and gorgonzola tart, and winter bruschetta, with zeppole to finish. Pose for photos at a recreation of Scrooge's desk. Open Tuesday through Saturday, 5-9 p.m., through Dec. 31, including Christmas Day. Throughout the run, Fezziwig's gives away tickets to DCPA's A Christmas Carol, a few blocks away, and cast-signed copies of the book from Little Blue Pigeon.",
    link: "https://www.monaco-denver.com/",
  },
  {
    id: "fezziwigs-christmas-party-hotel-monaco-2026-12-18",
    title: "Fezziwig's Christmas Party at Kimpton Hotel Monaco",
    date: "2026-12-18",
    time: "5:00-9:00 PM",
    location: "Kimpton Hotel Monaco Denver",
    description:
      "A Christmas Carol-inspired holiday pop-up named for the jolly host of Dickens' famous Christmas Eve ball, with candlelit Victorian London décor, a Victorian-inspired cocktail menu (The Three Spirits espresso martini flight, The Counting House winter mule, Ghost of Christmas Present margarita, Tiny Tim's Treat), and hot drinks including Fezziwig's Fireside (hot buttered Bulleit Bourbon), The Smoking Bishop (the mulled wine Scrooge offers Bob Cratchit), and Tiny Tim's Cocoa, served zero proof or with a shot of Baileys. Small bites from Panzano Executive Chef Giovanni Lanzante include pumpkin arancini, Calabrian quail knots, a poached pear and gorgonzola tart, and winter bruschetta, with zeppole to finish. Pose for photos at a recreation of Scrooge's desk. Open Tuesday through Saturday, 5-9 p.m., through Dec. 31, including Christmas Day. Throughout the run, Fezziwig's gives away tickets to DCPA's A Christmas Carol, a few blocks away, and cast-signed copies of the book from Little Blue Pigeon.",
    link: "https://www.monaco-denver.com/",
  },
  {
    id: "fezziwigs-christmas-party-hotel-monaco-2026-12-19",
    title: "Fezziwig's Christmas Party at Kimpton Hotel Monaco",
    date: "2026-12-19",
    time: "5:00-9:00 PM",
    location: "Kimpton Hotel Monaco Denver",
    description:
      "A Christmas Carol-inspired holiday pop-up named for the jolly host of Dickens' famous Christmas Eve ball, with candlelit Victorian London décor, a Victorian-inspired cocktail menu (The Three Spirits espresso martini flight, The Counting House winter mule, Ghost of Christmas Present margarita, Tiny Tim's Treat), and hot drinks including Fezziwig's Fireside (hot buttered Bulleit Bourbon), The Smoking Bishop (the mulled wine Scrooge offers Bob Cratchit), and Tiny Tim's Cocoa, served zero proof or with a shot of Baileys. Small bites from Panzano Executive Chef Giovanni Lanzante include pumpkin arancini, Calabrian quail knots, a poached pear and gorgonzola tart, and winter bruschetta, with zeppole to finish. Pose for photos at a recreation of Scrooge's desk. Open Tuesday through Saturday, 5-9 p.m., through Dec. 31, including Christmas Day. Throughout the run, Fezziwig's gives away tickets to DCPA's A Christmas Carol, a few blocks away, and cast-signed copies of the book from Little Blue Pigeon.",
    link: "https://www.monaco-denver.com/",
  },
  {
    id: "fezziwigs-christmas-party-hotel-monaco-2026-12-22",
    title: "Fezziwig's Christmas Party at Kimpton Hotel Monaco",
    date: "2026-12-22",
    time: "5:00-9:00 PM",
    location: "Kimpton Hotel Monaco Denver",
    description:
      "A Christmas Carol-inspired holiday pop-up named for the jolly host of Dickens' famous Christmas Eve ball, with candlelit Victorian London décor, a Victorian-inspired cocktail menu (The Three Spirits espresso martini flight, The Counting House winter mule, Ghost of Christmas Present margarita, Tiny Tim's Treat), and hot drinks including Fezziwig's Fireside (hot buttered Bulleit Bourbon), The Smoking Bishop (the mulled wine Scrooge offers Bob Cratchit), and Tiny Tim's Cocoa, served zero proof or with a shot of Baileys. Small bites from Panzano Executive Chef Giovanni Lanzante include pumpkin arancini, Calabrian quail knots, a poached pear and gorgonzola tart, and winter bruschetta, with zeppole to finish. Pose for photos at a recreation of Scrooge's desk. Open Tuesday through Saturday, 5-9 p.m., through Dec. 31, including Christmas Day. Throughout the run, Fezziwig's gives away tickets to DCPA's A Christmas Carol, a few blocks away, and cast-signed copies of the book from Little Blue Pigeon.",
    link: "https://www.monaco-denver.com/",
  },
  {
    id: "fezziwigs-christmas-party-hotel-monaco-2026-12-23",
    title: "Fezziwig's Christmas Party at Kimpton Hotel Monaco",
    date: "2026-12-23",
    time: "5:00-9:00 PM",
    location: "Kimpton Hotel Monaco Denver",
    description:
      "A Christmas Carol-inspired holiday pop-up named for the jolly host of Dickens' famous Christmas Eve ball, with candlelit Victorian London décor, a Victorian-inspired cocktail menu (The Three Spirits espresso martini flight, The Counting House winter mule, Ghost of Christmas Present margarita, Tiny Tim's Treat), and hot drinks including Fezziwig's Fireside (hot buttered Bulleit Bourbon), The Smoking Bishop (the mulled wine Scrooge offers Bob Cratchit), and Tiny Tim's Cocoa, served zero proof or with a shot of Baileys. Small bites from Panzano Executive Chef Giovanni Lanzante include pumpkin arancini, Calabrian quail knots, a poached pear and gorgonzola tart, and winter bruschetta, with zeppole to finish. Pose for photos at a recreation of Scrooge's desk. Open Tuesday through Saturday, 5-9 p.m., through Dec. 31, including Christmas Day. Throughout the run, Fezziwig's gives away tickets to DCPA's A Christmas Carol, a few blocks away, and cast-signed copies of the book from Little Blue Pigeon.",
    link: "https://www.monaco-denver.com/",
  },
  {
    id: "fezziwigs-christmas-party-hotel-monaco-2026-12-24",
    title: "Fezziwig's Christmas Party at Kimpton Hotel Monaco",
    date: "2026-12-24",
    time: "5:00-9:00 PM",
    location: "Kimpton Hotel Monaco Denver",
    description:
      "A Christmas Carol-inspired holiday pop-up named for the jolly host of Dickens' famous Christmas Eve ball, with candlelit Victorian London décor, a Victorian-inspired cocktail menu (The Three Spirits espresso martini flight, The Counting House winter mule, Ghost of Christmas Present margarita, Tiny Tim's Treat), and hot drinks including Fezziwig's Fireside (hot buttered Bulleit Bourbon), The Smoking Bishop (the mulled wine Scrooge offers Bob Cratchit), and Tiny Tim's Cocoa, served zero proof or with a shot of Baileys. Small bites from Panzano Executive Chef Giovanni Lanzante include pumpkin arancini, Calabrian quail knots, a poached pear and gorgonzola tart, and winter bruschetta, with zeppole to finish. Pose for photos at a recreation of Scrooge's desk. Open Tuesday through Saturday, 5-9 p.m., through Dec. 31, including Christmas Day. Throughout the run, Fezziwig's gives away tickets to DCPA's A Christmas Carol, a few blocks away, and cast-signed copies of the book from Little Blue Pigeon.",
    link: "https://www.monaco-denver.com/",
  },
  {
    id: "fezziwigs-christmas-party-hotel-monaco-2026-12-25",
    title: "Fezziwig's Christmas Party at Kimpton Hotel Monaco",
    date: "2026-12-25",
    time: "5:00-9:00 PM",
    location: "Kimpton Hotel Monaco Denver",
    description:
      "A Christmas Carol-inspired holiday pop-up named for the jolly host of Dickens' famous Christmas Eve ball, with candlelit Victorian London décor, a Victorian-inspired cocktail menu (The Three Spirits espresso martini flight, The Counting House winter mule, Ghost of Christmas Present margarita, Tiny Tim's Treat), and hot drinks including Fezziwig's Fireside (hot buttered Bulleit Bourbon), The Smoking Bishop (the mulled wine Scrooge offers Bob Cratchit), and Tiny Tim's Cocoa, served zero proof or with a shot of Baileys. Small bites from Panzano Executive Chef Giovanni Lanzante include pumpkin arancini, Calabrian quail knots, a poached pear and gorgonzola tart, and winter bruschetta, with zeppole to finish. Pose for photos at a recreation of Scrooge's desk. Open Tuesday through Saturday, 5-9 p.m., through Dec. 31, including Christmas Day. Throughout the run, Fezziwig's gives away tickets to DCPA's A Christmas Carol, a few blocks away, and cast-signed copies of the book from Little Blue Pigeon.",
    link: "https://www.monaco-denver.com/",
  },
  {
    id: "fezziwigs-christmas-party-hotel-monaco-2026-12-26",
    title: "Fezziwig's Christmas Party at Kimpton Hotel Monaco",
    date: "2026-12-26",
    time: "5:00-9:00 PM",
    location: "Kimpton Hotel Monaco Denver",
    description:
      "A Christmas Carol-inspired holiday pop-up named for the jolly host of Dickens' famous Christmas Eve ball, with candlelit Victorian London décor, a Victorian-inspired cocktail menu (The Three Spirits espresso martini flight, The Counting House winter mule, Ghost of Christmas Present margarita, Tiny Tim's Treat), and hot drinks including Fezziwig's Fireside (hot buttered Bulleit Bourbon), The Smoking Bishop (the mulled wine Scrooge offers Bob Cratchit), and Tiny Tim's Cocoa, served zero proof or with a shot of Baileys. Small bites from Panzano Executive Chef Giovanni Lanzante include pumpkin arancini, Calabrian quail knots, a poached pear and gorgonzola tart, and winter bruschetta, with zeppole to finish. Pose for photos at a recreation of Scrooge's desk. Open Tuesday through Saturday, 5-9 p.m., through Dec. 31, including Christmas Day. Throughout the run, Fezziwig's gives away tickets to DCPA's A Christmas Carol, a few blocks away, and cast-signed copies of the book from Little Blue Pigeon.",
    link: "https://www.monaco-denver.com/",
  },
  {
    id: "fezziwigs-christmas-party-hotel-monaco-2026-12-29",
    title: "Fezziwig's Christmas Party at Kimpton Hotel Monaco",
    date: "2026-12-29",
    time: "5:00-9:00 PM",
    location: "Kimpton Hotel Monaco Denver",
    description:
      "A Christmas Carol-inspired holiday pop-up named for the jolly host of Dickens' famous Christmas Eve ball, with candlelit Victorian London décor, a Victorian-inspired cocktail menu (The Three Spirits espresso martini flight, The Counting House winter mule, Ghost of Christmas Present margarita, Tiny Tim's Treat), and hot drinks including Fezziwig's Fireside (hot buttered Bulleit Bourbon), The Smoking Bishop (the mulled wine Scrooge offers Bob Cratchit), and Tiny Tim's Cocoa, served zero proof or with a shot of Baileys. Small bites from Panzano Executive Chef Giovanni Lanzante include pumpkin arancini, Calabrian quail knots, a poached pear and gorgonzola tart, and winter bruschetta, with zeppole to finish. Pose for photos at a recreation of Scrooge's desk. Open Tuesday through Saturday, 5-9 p.m., through Dec. 31, including Christmas Day. Throughout the run, Fezziwig's gives away tickets to DCPA's A Christmas Carol, a few blocks away, and cast-signed copies of the book from Little Blue Pigeon.",
    link: "https://www.monaco-denver.com/",
  },
  {
    id: "fezziwigs-christmas-party-hotel-monaco-2026-12-30",
    title: "Fezziwig's Christmas Party at Kimpton Hotel Monaco",
    date: "2026-12-30",
    time: "5:00-9:00 PM",
    location: "Kimpton Hotel Monaco Denver",
    description:
      "A Christmas Carol-inspired holiday pop-up named for the jolly host of Dickens' famous Christmas Eve ball, with candlelit Victorian London décor, a Victorian-inspired cocktail menu (The Three Spirits espresso martini flight, The Counting House winter mule, Ghost of Christmas Present margarita, Tiny Tim's Treat), and hot drinks including Fezziwig's Fireside (hot buttered Bulleit Bourbon), The Smoking Bishop (the mulled wine Scrooge offers Bob Cratchit), and Tiny Tim's Cocoa, served zero proof or with a shot of Baileys. Small bites from Panzano Executive Chef Giovanni Lanzante include pumpkin arancini, Calabrian quail knots, a poached pear and gorgonzola tart, and winter bruschetta, with zeppole to finish. Pose for photos at a recreation of Scrooge's desk. Open Tuesday through Saturday, 5-9 p.m., through Dec. 31, including Christmas Day. Throughout the run, Fezziwig's gives away tickets to DCPA's A Christmas Carol, a few blocks away, and cast-signed copies of the book from Little Blue Pigeon.",
    link: "https://www.monaco-denver.com/",
  },
  {
    id: "fezziwigs-christmas-party-hotel-monaco-2026-12-31",
    title: "Fezziwig's Christmas Party at Kimpton Hotel Monaco",
    date: "2026-12-31",
    time: "5:00-9:00 PM",
    location: "Kimpton Hotel Monaco Denver",
    description:
      "A Christmas Carol-inspired holiday pop-up named for the jolly host of Dickens' famous Christmas Eve ball, with candlelit Victorian London décor, a Victorian-inspired cocktail menu (The Three Spirits espresso martini flight, The Counting House winter mule, Ghost of Christmas Present margarita, Tiny Tim's Treat), and hot drinks including Fezziwig's Fireside (hot buttered Bulleit Bourbon), The Smoking Bishop (the mulled wine Scrooge offers Bob Cratchit), and Tiny Tim's Cocoa, served zero proof or with a shot of Baileys. Small bites from Panzano Executive Chef Giovanni Lanzante include pumpkin arancini, Calabrian quail knots, a poached pear and gorgonzola tart, and winter bruschetta, with zeppole to finish. Pose for photos at a recreation of Scrooge's desk. Open Tuesday through Saturday, 5-9 p.m., through Dec. 31, including Christmas Day. Throughout the run, Fezziwig's gives away tickets to DCPA's A Christmas Carol, a few blocks away, and cast-signed copies of the book from Little Blue Pigeon.",
    link: "https://www.monaco-denver.com/",
  },
];
