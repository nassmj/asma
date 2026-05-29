/* ============================================================================
 *  ✦  BECAUSE YOU ARE ASMAA — CONTENT FILE  ✦
 * ----------------------------------------------------------------------------
 *  THIS IS THE ONLY FILE YOU NEED TO EDIT TO PERSONALIZE THE EXPERIENCE.
 *
 *  The artwork is drawn as hand-made DOODLES (see components/ui/Doodles.tsx).
 *  Each item has a `doodle` key choosing which doodle to draw.
 *
 *  Available doodle keys:
 *   cake, balloon, gift, sparkle, star, heart, confetti, music, vinyl,
 *   cassette, headphones, guitar, boombox, book, horse, sun, sunset, wave,
 *   tennis, mountain, flower, moon, bird, cloud, teacup, leaf
 *
 *  WANT A REAL PHOTO INSTEAD OF A DOODLE?
 *   Add an `image` (or `cover`) field with a URL or a /public path, e.g.
 *     cover: "/songs/cover1.jpg"
 *   If present, the photo is shown instead of the doodle.
 *
 *  Look for the  // 👉 EDIT  markers.
 * ==========================================================================*/

export type Song = {
  title: string;
  artist: string;
  doodle: string; // doodle key
  youtubeId?: string; // YouTube video id — plays inline when tapped
  audio?: string; // OR a direct mp3 url (used only if no youtubeId)
  cover?: string; // optional photo to override the doodle
};

export type Artwork = {
  title: string;
  artist?: string; // painter
  description: string; // short poetic line
  doodle: string; // doodle key (fallback if no image)
  image?: string; // photo/painting URL — shown instead of the doodle
};

/* ----------------------------------------------------------------------------
 *  CARD 1 — OPENING
 * --------------------------------------------------------------------------*/
export const opening = {
  greeting: "Happy Birthday", // 👉 EDIT
  name: "Asma'ai", // 👉 EDIT
  kicker: "to someone impossibly, effortlessly lovely", // 👉 EDIT — small handwritten line on top

  // 👉 EDIT — heartfelt message under the title
  message:
    "Everything beautiful in this world has a quiet way of reminding me of you — every perfect, golden, breathtaking thing. And I think it's simply because you are all of them at once: beautiful and brilliant, gentle and strong, with a heart and a mind I feel lucky just to be near.",

  // 👉 EDIT — short intro explaining the experience
  intro:
    "So today I'm not only celebrating the day you were born — I'm celebrating you. Here's to a year as radiant as you are: a successful year, a soft year, a beautiful year, overflowing with every good thing you so easily give to everyone else. You deserve all of it, and more.",

  // 👉 EDIT — tiny note inside the speech bubble
  bubble: "p.s. — you are perfect, exactly as you are. ✦",
};

/* ----------------------------------------------------------------------------
 *  CARD 2 — MUSIC  (5 songs)
 * --------------------------------------------------------------------------*/
export const music = {
  title: "Because you love the extraordinary things…",
  subtitle: "I chose the right music for you.",

  // 👉 EDIT — titles, artists, doodles. `youtubeId` is the part of a YouTube
  // link after "v=" (e.g. youtube.com/watch?v=WjCX_3Pp8sk → "WjCX_3Pp8sk").
  songs: [
    {
      title: "Hazel",
      artist: "Haux",
      doodle: "vinyl",
      youtubeId: "WjCX_3Pp8sk",
    },
    {
      title: "Garden",
      artist: "Maria Somerville",
      doodle: "cassette",
      youtubeId: "2sJyviKcJ0s",
    },
    {
      title: "Clover",
      artist: "Billie Marten",
      doodle: "headphones",
      youtubeId: "2GuIlLlAhU4",
    },
    {
      title: "Center of the Universe",
      artist: "Hunter Metts",
      doodle: "boombox",
      youtubeId: "cT9XB7hUU64",
    },
    {
      title: "Days Incomplete",
      artist: "Fine",
      doodle: "guitar",
      youtubeId: "ZSeDtqtmLGY",
    },
  ] as Song[],
};

/* ----------------------------------------------------------------------------
 *  CARD 3 — BEAUTY & ART  (8 artworks)
 * --------------------------------------------------------------------------*/
export const gallery = {
  title: "Because you are beautiful, and you love everything beautiful.",
  subtitle: "A small exhibition of blue, moonlight, and water — curated only for you.",

  // 👉 EDIT — each painting can use an `image` URL (shown) and a `doodle` (fallback).
  artworks: [
    {
      title: "Nocturne: The Lagoon, Venice",
      artist: "James McNeill Whistler",
      description:
        "Venice dissolving into pure blue-silver mist. Whistler called these “nocturnes” because he wanted them to feel like music.",
      doodle: "moon",
      image:
        "https://upload.wikimedia.org/wikipedia/commons/thumb/3/35/James_Abbott_McNeill_Whistler_-_Nocturne_in_Blue_and_Silver-_The_Lagoon%2C_Venice_-_Google_Art_Project.jpg/1280px-James_Abbott_McNeill_Whistler_-_Nocturne_in_Blue_and_Silver-_The_Lagoon%2C_Venice_-_Google_Art_Project.jpg",
    },
    {
      title: "The Table at Dusk, Gerberoy",
      artist: "Henri Le Sidaner",
      description:
        "A quiet table in a flowering garden at dusk — no people, just the sense that someone has only just left, or is about to arrive.",
      doodle: "flower",
      image:
        "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2a/Henri_Le_Sidaner_-_La_table_sur_le_jardin_fleuri_au_cr%C3%A9puscule%2C_Gerberoy.jpg/1280px-Henri_Le_Sidaner_-_La_table_sur_le_jardin_fleuri_au_cr%C3%A9puscule%2C_Gerberoy.jpg",
    },
    {
      title: "Blue Water Lilies",
      artist: "Claude Monet",
      description:
        "Monet's most saturated blue-and-green pond — floating, shimmering, with no horizon at all. The dreamiest painting ever made.",
      doodle: "flower",
      image:
        "https://upload.wikimedia.org/wikipedia/commons/thumb/a/aa/Claude_Monet_-_Blue_Water_Lilies_-_Google_Art_Project.jpg/1280px-Claude_Monet_-_Blue_Water_Lilies_-_Google_Art_Project.jpg",
    },
    {
      title: "The Thames by Moonlight",
      artist: "John Atkinson Grimshaw",
      description:
        "Misty docks, wet streets, a silvery-blue glow. Melancholic and cinematic — like a held breath at night.",
      doodle: "moon",
      image:
        "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d9/Reflections_on_the_Thames%2C_Westminster_-_Grimshaw%2C_John_Atkinson.jpg/1280px-Reflections_on_the_Thames%2C_Westminster_-_Grimshaw%2C_John_Atkinson.jpg",
    },
    {
      title: "Moonlit Night on the Dnieper",
      artist: "Arkhip Kuindzhi",
      description:
        "A single path of moonlight across a dark river — so luminous that crowds once lined up, sure a light was hidden behind the canvas.",
      doodle: "moon",
      image:
        "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2b/Kuindzhi_Moonlit_night_on_the_Dnieper_1880_grm_x2.jpg/1280px-Kuindzhi_Moonlit_night_on_the_Dnieper_1880_grm_x2.jpg",
    },
    {
      title: "Moonlight on the Bosphorus",
      artist: "Ivan Aivazovsky",
      description:
        "The greatest painter of sea and moonlight. Cool, serene, vast — moonlight shimmering across calm water.",
      doodle: "wave",
      image:
        "https://upload.wikimedia.org/wikipedia/commons/8/85/%D0%90%D0%B9%D0%B2%D0%B0%D0%B7%D0%BE%D0%B2%D1%81%D0%BA%D0%B8%D0%B9_%28%D0%93%D0%B0%D0%B9%D0%B2%D0%B0%D0%B7%D0%BE%D0%B2%D1%81%D0%BA%D0%B8%D0%B9%29_%D0%98%D0%B2%D0%B0%D0%BD_%28%D0%9E%D0%B3%D0%B0%D0%BD%D0%B5%D1%81%29_%D0%9A%D0%BE%D0%BD%D1%81%D1%82%D0%B0%D0%BD%D1%82%D0%B8%D0%BD%D0%BE%D0%B2%D0%B8%D1%87_%D0%9B%D1%83%D0%BD%D0%BD%D0%B0%D1%8F_%D0%BD%D0%BE%D1%87%D1%8C_%D0%BD%D0%B0_%D0%91%D0%BE%D1%81%D1%84%D0%BE%D1%80%D0%B5.jpg",
    },
    {
      title: "The Water Garden",
      artist: "Childe Hassam",
      description:
        "Soft impressionist florals and water in cool greens and blues — light, airy, and tender.",
      doodle: "flower",
      image:
        "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7e/Childe_Hassam_The_Water_Garden_1909.jpg/1280px-Childe_Hassam_The_Water_Garden_1909.jpg",
    },
    {
      title: "Summer's Day",
      artist: "Berthe Morisot",
      description:
        "Two women drifting in a rowboat, in feathery blue-green strokes that feel more like a memory than a scene.",
      doodle: "wave",
      image:
        "https://upload.wikimedia.org/wikipedia/commons/thumb/1/12/Berthe_Morisot_-_Jour_d%27%C3%A9t%C3%A9%2C_1879.jpg/1280px-Berthe_Morisot_-_Jour_d%27%C3%A9t%C3%A9%2C_1879.jpg",
    },
  ] as Artwork[],
};

/* ----------------------------------------------------------------------------
 *  CARD 4 — BOOK
 * --------------------------------------------------------------------------*/
export type Book = {
  heading: string; // the themed "Because…" line at the top of the card
  kicker: string; // small handwritten line
  title: string; // the story's title
  author: string;
  source: string; // where it's from
  doodle: string;
  note: string; // a short "why I chose this" note
  paragraphs: string[]; // the full story, one entry per paragraph
};

export const book: Book = {
  heading: "Because a beautiful mind deserves a story that makes it laugh.",
  kicker: "a short story, for the nights sleep won't come",

  // 👉 EDIT
  title: "My Long Crawl in the Dark",
  author: "Mark Twain",
  source: "from A Tramp Abroad · 1880",
  doodle: "moon",
  note: "I chose this because it's the funniest thing ever written about a sleepless night — and because anyone who has ever lain awake at 3 a.m., furious at one tiny mouse, deserves to laugh about it. May your nights be far kinder than poor Mr. Twain's.",

  paragraphs: [
    "When we got back to the hotel I wound and set the pedometer and put it in my pocket, for I was to carry it next day and keep record of the miles we made. The work which we had given the instrument to do during the day which had just closed had not fatigued it perceptibly.",
    "We were in bed by ten, for we wanted to be up and away on our tramp homeward with the dawn. I hung fire, but Harris went to sleep at once. I hate a man who goes to sleep at once; there is a sort of indefinable something about it which is not exactly an insult, and yet is an insolence; and one which is hard to bear, too. I lay there fretting over this injury, and trying to go to sleep; but the harder I tried, the wider awake I grew. I got to feeling very lonely in the dark, with no company but an undigested dinner. My mind got a start by and by, and began to consider the beginning of every subject which has ever been thought of; but it never went further than the beginning; it was touch and go; it fled from topic to topic with a frantic speed. At the end of an hour my head was in a perfect whirl and I was dead tired, fagged out.",
    "The fatigue was so great that it presently began to make some head against the nervous excitement; while imagining myself wide awake, I would really doze into momentary unconsciousness, and come suddenly out of it with a physical jerk which nearly wrenched my joints apart — the delusion of the instant being that I was tumbling backward over a precipice. After I had fallen over eight or nine precipices and thus found out that one half of my brain had been asleep eight or nine times without the wide-awake, hard-working other half suspecting it, the periodical unconsciousnesses began to extend their spell gradually over more of my brain-territory, and at last I sank into a drowse which grew deeper and deeper and was doubtless just on the very point of being a solid, blessed dreamless stupor, when — what was that?",
    "My dulled faculties dragged themselves partly back to life and took a receptive attitude. Now out of an immense, a limitless distance, came a something which grew and grew, and approached, and presently was recognizable as a sound — it had rather seemed to be a feeling, before. This sound was a mile away, now — perhaps it was the murmur of a storm; and now it was nearer — not a quarter of a mile away; was it the muffled rasping and grinding of distant machinery? No, it came still nearer; was it the measured tramp of a marching troop? But it came nearer still, and still nearer — and at last it was right in the room: it was merely a mouse gnawing the woodwork. So I had held my breath all that time for such a trifle.",
    "Well, what was done could not be helped; I would go to sleep at once and make up the lost time. That was a thoughtless thought. Without intending it — hardly knowing it — I fell to listening intently to that sound, and even unconsciously counting the strokes of the mouse's nutmeg-grater. Presently I was deriving exquisite suffering from this employment, yet maybe I could have endured it if the mouse had attended steadily to his work; but he did not do that; he stopped every now and then, and I suffered more while waiting and listening for him to begin again than I did while he was gnawing. Along at first I was mentally offering a reward of five — six — seven — ten — dollars for that mouse; but toward the last I was offering rewards which were entirely beyond my means. I close-reefed my ears — that is to say, I bent the flaps of them down and furled them into five or six folds, and pressed them against the hearing-orifice — but it did no good: the faculty was so sharpened by nervous excitement that it was become a microphone and could hear through the overlays without trouble.",
    "My anger grew to a frenzy. I finally did what all persons before me have done, clear back to Adam, — resolved to throw something. I reached down and got my walking-shoes, then sat up in bed and listened, in order to exactly locate the noise. But I couldn't do it; it was as unlocatable as a cricket's noise; and where one thinks that that is, is always the very place where it isn't. So I presently hurled a shoe at random, and with a vicious vigor. It struck the wall over Harris's head and fell down on him; I had not imagined I could throw so far. It woke Harris, and I was glad of it until I found he was not angry; then I was sorry. He soon went to sleep again, which pleased me; but straightway the mouse began again, which roused my temper once more. I did not want to wake Harris a second time, but the gnawing continued until I was compelled to throw the other shoe. This time I broke a mirror — there were two in the room — I got the largest one, of course. Harris woke again, but did not complain, and I was sorrier than ever. I resolved that I would suffer all possible torture before I would disturb him a third time.",
    "The mouse eventually retired, and by and by I was sinking to sleep, when a clock began to strike; I counted till it was done, and was about to drowse again when another clock began; I counted; then the two great RATHHAUS clock angels began to send forth soft, rich, melodious blasts from their long trumpets. I had never heard anything that was so lovely, or weird, or mysterious — but when they got to blowing the quarter-hours, they seemed to me to be overdoing the thing. Every time I dropped off for the moment, a new noise woke me. Each time I woke I missed my coverlet, and had to reach down to the floor and get it again.",
    "At last all sleepiness forsook me. I recognized the fact that I was hopelessly and permanently wide awake. Wide awake, and feverish and thirsty. When I had lain tossing there as long as I could endure it, it occurred to me that it would be a good idea to dress and go out in the great square and take a refreshing wash in the fountain, and smoke and reflect there until the remnant of the night was gone.",
    "I believed I could dress in the dark without waking Harris. I had banished my shoes after the mouse, but my slippers would do for a summer night. So I rose softly, and gradually got on everything — down to one sock. I couldn't seem to get on the track of that sock, any way I could fix it. But I had to have it; so I went down on my hands and knees, with one slipper on and the other in my hand, and began to paw gently around and rake the floor, but with no success. I enlarged my circle, and went on pawing and raking. With every pressure of my knee, how the floor creaked! and every time I chanced to rake against any article, it seemed to give out thirty-five or thirty-six times more noise than it would have done in the daytime. In those cases I always stopped and held my breath till I was sure Harris had not awakened — then I crept along again. I moved on and on, but I could not find the sock; I could not seem to find anything but furniture. I could not remember that there was much furniture in the room when I went to bed, but the place was alive with it now — especially chairs — chairs everywhere — had a couple of families moved in, in the mean time? And I never could seem to GLANCE on one of those chairs, but always struck it full and square with my head. My temper rose, by steady and sure degrees, and as I pawed on and on, I fell to making vicious comments under my breath.",
    "Finally, with a venomous access of irritation, I said I would leave without the sock; so I rose up and made straight for the door — as I supposed — and suddenly confronted my dim spectral image in the unbroken mirror. It startled the breath out of me, for an instant; it also showed me that I was lost, and had no sort of idea where I was. When I realized this, I was so angry that I had to sit down on the floor and take hold of something to keep from lifting the roof off with an explosion of opinion. If there had been only one mirror, it might possibly have helped to locate me; but there were two, and two were as bad as a thousand; besides, these were on opposite sides of the room. I could see the dim blur of the windows, but in my turned-around condition they were exactly where they ought not to be, and so they only confused me instead of helping me.",
    "I started to get up, and knocked down an umbrella; it made a noise like a pistol-shot when it struck that hard, slick, carpetless floor; I grated my teeth and held my breath — Harris did not stir. I set the umbrella slowly and carefully on end against the wall, but as soon as I took my hand away, its heel slipped from under it, and down it came again with another bang. I shrunk together and listened a moment in silent fury — no harm done, everything quiet. With the most painstaking care and nicety, I stood the umbrella up once more, took my hand away, and down it came again.",
    "I have been strictly reared, but if it had not been so dark and solemn and awful there in that lonely, vast room, I do believe I should have said something then which could not be put into a Sunday-school book without injuring the sale of it. If my reasoning powers had not been already sapped dry by my harassments, I would have known better than to try to set an umbrella on end on one of those glassy German floors in the dark; it can't be done in the daytime without four failures to one success. I had one comfort, though — Harris was yet still and silent — he had not stirred.",
    "The umbrella could not locate me — there were four standing around the room, and all alike. I thought I would feel along the wall and find the door in that way. I rose up and began this operation, but raked down a picture. It was not a large one, but it made noise enough for a panorama. Harris gave out no sound, but I felt that if I experimented any further with the pictures I should be sure to wake him. Better give up trying to get out. Yes, I would find King Arthur's Round Table once more — I had already found it several times — and use it for a base of departure on an exploring tour for my bed; if I could find my bed I could then find my water pitcher; I would quench my raging thirst and turn in. So I started on my hands and knees, because I could go faster that way, and with more confidence, too, and not knock down things. By and by I found the table — with my head — rubbed the bruise a little, then rose up and started, with hands abroad and fingers spread, to balance myself. I found a chair; then a wall; then another chair; then a sofa; then an alpenstock, then another sofa; this confounded me, for I had thought there was only one sofa. I hunted up the table again and took a fresh start; found some more chairs.",
    "It occurred to me, now, as it ought to have done before, that as the table was round, it was therefore of no value as a base to aim from; so I moved off once more, and at random among the wilderness of chairs and sofas — wandering off into unfamiliar regions, and presently knocked a candlestick and knocked off a lamp, grabbed at the lamp and knocked off a water pitcher with a rattling crash, and thought to myself, “I've found you at last — I judged I was close upon you.” Harris shouted “murder,” and “thieves,” and finished with “I'm absolutely drowned.”",
    "The crash had roused the house. Mr. X pranced in, in his long night-garment, with a candle, young Z after him with another candle; a procession swept in at another door, with candles and lanterns — landlord and two German guests in their nightgowns and a chambermaid in hers.",
    "I looked around; I was at Harris's bed, a Sabbath-day's journey from my own. There was only one sofa; it was against the wall; there was only one chair where a body could get at it — I had been revolving around it like a planet, and colliding with it like a comet half the night.",
    "I explained how I had been employing myself, and why. Then the landlord's party left, and the rest of us set about our preparations for breakfast, for the dawn was ready to break. I glanced furtively at my pedometer, and found I had made 47 miles. But I did not care, for I had come out for a pedestrian tour anyway.",
  ],
};

/* ----------------------------------------------------------------------------
 *  CARD 5 — FINAL SONG & LYRICS
 * --------------------------------------------------------------------------*/
export type Finale = {
  title: string;
  song: string;
  artist: string;
  doodle: string;
  youtubeId?: string; // YouTube video id — plays inline
  audio?: string; // OR a direct mp3 url (used only if no youtubeId)
  lyrics: string[];
  cover?: string; // optional photo to override the doodle
};

export const finale: Finale = {
  title: "as always, forever",

  // 👉 EDIT
  song: "Slide Away",
  artist: "Oasis · Noel Gallagher (acoustic)",
  doodle: "guitar",
  youtubeId: "RHcKcAzjlYA",

  // 👉 EDIT — write the lyrics line by line (each string is one line, "" = gap)
  lyrics: [
    "Now that you're mine",
    "We'll find a way",
    "Of chasing the sun",
    "Let me be the one who shines with you",
    "",
    "In the morning we don't know what to do",
    "Two of a kind",
    "We'll find a way",
    "To do what we've done",
    "Let me be the one who shines with you.",
  ],
};

/* ----------------------------------------------------------------------------
 *  FINAL CLOSING MESSAGE
 * --------------------------------------------------------------------------*/
export const closing = {
  // 👉 EDIT — ties the "Because…" sections together
  lines: [
    "Because you love the extraordinary,",
    "because you are beautiful,",
    "because your mind is its own kind of art,",
    "because you make ordinary days feel like songs —",
  ],
  finalMessage:
    "One last thing. Let this new year be exactly like you — and it can't help but turn out beautiful, and bright, and quietly extraordinary. Because you are a reflection of everything lovely and breathtaking in this world; the year doesn't make you shine — you make the year worth living. Happy birthday, Asma'ai.",
  signature: "Yours, always —", // 👉 EDIT
  signname: "Nasser", // 👉 EDIT (e.g. your name)
};
