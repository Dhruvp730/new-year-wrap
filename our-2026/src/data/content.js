export const siteContent = {
  names: {
    me: 'Dhruv',
    her: 'Charul',
    nicknames: ['Beboo', 'Madam Ji'],
  },

  opening: {
    eyebrow: 'For New Year',
    greeting: 'Hey, Charul.',
    subtitle: 'I put our whole 2026 together in one place before the new year starts.',
    tagline: '12 months, our photos, video calls, and you.',
    buttonLabel: 'Open note',
    letterContent: `Hey Charul,

I made this little site just to keep our 2026 together — our photos, the video call screenshots from when we couldn't meet, and a few small notes.

Nothing fancy. Just something you can open whenever you want to look back at our year.

Every month mattered because you were in it.

— Dhruv`,
  },

  firstDate: {
    label: 'First Date',
    title: 'Where it started',
    subtitle: 'Dream Catchers Cafe, Delhi',
    photo: '/assets/first-date.jpeg',
    location: 'Dream Catchers Cafe, Delhi',
    message: `I had to put this photo right at the start.

It always reminds me of that day and how nice it felt just sitting there with you.

If I could go back to one day from the start, it would easily be this one.`,
    hiddenNote: 'I was honestly pretty nervous that day, but you made it feel really easy.',
  },

  months: [
    {
      id: 'january',
      number: '01',
      name: 'January',
      title: 'Starting the year with you',
      kind: 'photos',
      quote: 'Good way to start a new year.',
      photos: [
        { src: '/assets/January-1.jpeg', caption: 'Our first trip together' },
        { src: '/assets/January-2.jpeg', caption: 'January memories' },
      ],
      paragraph:
        'Our first trip together. Nothing too planned, just laughing at random things, taking way too many photos, and having a really good time.',
      hiddenNote: 'Even the ride back felt nice with you there.',
      interaction: 'stack',
    },
    {
      id: 'february',
      number: '02',
      name: 'February',
      title: 'Couldn’t meet this month',
      kind: 'videocall',
      quote: 'No photos together, just this video call.',
      photos: [
        {
          src: '/assets/February-screenshot-1.jpeg',
          caption: 'Video call',
          note: 'We didn’t get to meet in February, so I saved this screenshot from our call. Still made my day.',
          isVideoCall: true,
        },
      ],
      paragraph:
        'We didn’t meet in February, so there are no photos of us together from this month. Just this screenshot from our video call — talking to you still made the month feel better.',
      hiddenNote: 'Just seeing your face on call used to fix my mood.',
      interaction: 'videocall',
    },
    {
      id: 'march',
      number: '03',
      name: 'March',
      title: 'More video calls',
      kind: 'videocall',
      quote: 'Still talked almost every day.',
      photos: [
        {
          src: '/assets/March-screenshot-1.jpeg',
          caption: 'Video call 1',
          note: 'Saved this one from one of our calls in March.',
          isVideoCall: true,
        },
        {
          src: '/assets/March-screenshot-2.jpeg',
          caption: 'Video call 2',
          note: 'Another call screenshot — glad I kept it.',
          isVideoCall: true,
        },
      ],
      paragraph:
        'Two video call screenshots from March. Even when we couldn’t meet in person, we still found time to talk and stay close.',
      hiddenNote: 'I keep more screenshots than I tell you.',
      interaction: 'videocall',
    },
    {
      id: 'april',
      number: '04',
      name: 'April',
      title: 'Our first stay together',
      kind: 'photos',
      quote: 'First time actually staying together.',
      photos: [{ src: '/assets/APRIL-1.jpeg', caption: 'Our first stay together' }],
      paragraph:
        'April was our first stay together. Nothing big happening, just hanging out, slow mornings, and being comfortable around each other.',
      hiddenNote: 'Definitely one of my favourite days from 2026.',
      interaction: 'flip',
    },
    {
      id: 'may',
      number: '05',
      name: 'May',
      title: 'A good day in May',
      kind: 'photos',
      quote: 'Simple month, nice memory.',
      photos: [{ src: '/assets/May-1.jpeg', caption: 'May 2026' }],
      paragraph:
        'May felt easy and calm. Just one photo here, and looking at it still makes me smile.',
      hiddenNote: 'I still remember how much we laughed that day.',
      interaction: 'film',
    },
    {
      id: 'june',
      number: '06',
      name: 'June',
      title: 'Just a normal call',
      kind: 'videocall',
      quote: 'No photo this month either, just this screenshot.',
      photos: [
        {
          src: '/assets/June-Screenshot.jpeg',
          caption: 'June video call',
          note: 'Took this during our June call. Even regular days were nice because of you.',
          isVideoCall: true,
        },
      ],
      paragraph:
        'No photo of us from June, so I added this video call screenshot instead. Small reminder that you were still a big part of my normal days too.',
      hiddenNote: 'Even boring days felt better after talking to you.',
      interaction: 'videocall',
    },
    {
      id: 'july',
      number: '07',
      name: 'July',
      title: 'Half a year done',
      kind: 'photos',
      quote: 'Six months in, still my favourite person.',
      photos: [{ src: '/assets/July-1.jpeg', caption: 'July memory' }],
      paragraph:
        'Halfway through 2026. Nothing too dramatic this month, just glad it was still us.',
      hiddenNote: 'Bairan always reminds me of this time.',
      interaction: 'tilted',
    },
    {
      id: 'august',
      number: '08',
      name: 'August',
      title: 'My birthday with you',
      kind: 'photos',
      quote: 'Best part of my birthday was spending it with you.',
      photos: [{ src: '/assets/August-1.jpeg', caption: 'My birthday' }],
      paragraph:
        'Usually my birthday feels like any other day. Having you there made it feel actually special.',
      hiddenNote: 'Thanks for making my day so nice.',
      interaction: 'reveal',
      revealPrompt: 'Tap to open',
      revealTitle: 'My birthday with you',
    },
    {
      id: 'september',
      number: '09',
      name: 'September',
      title: 'A quiet month',
      kind: 'photos',
      quote: 'Nothing huge, just a nice month together.',
      photos: [{ src: '/assets/September-1.jpeg', caption: 'September' }],
      paragraph:
        'September went by pretty fast. No big events, just normal days, good talks, and being there for each other.',
      hiddenNote: 'Didn’t need big plans — just spending time with you was enough.',
      interaction: 'pressed',
    },
    {
      id: 'october',
      number: '10',
      name: 'October',
      title: 'Madam Ji’s birthday',
      kind: 'photos',
      quote: '8th October — your birthday.',
      photos: [
        { src: '/assets/October-1.jpeg', caption: 'Sunset on your birthday' },
        { src: '/assets/Birthday.jpeg', caption: 'Your birthday surprise' },
      ],
      paragraph:
        'The sunset was really pretty that evening, and planning your surprise was so much fun. Seeing your smile made the whole thing worth it.',
      hiddenNote: 'I was so happy when you liked the surprise.',
      interaction: 'double-reveal',
    },
    {
      id: 'november',
      number: '11',
      name: 'November',
      title: 'Almost end of the year',
      kind: 'photos',
      quote: 'Right before December hit.',
      photos: [{ src: '/assets/November-1.jpeg', caption: 'November' }],
      paragraph:
        'The year was almost over by now. Good evenings, good talks, and one more photo before our December trip.',
      hiddenNote: 'Glad we made it to the end of the year together.',
      interaction: 'flip',
    },
    {
      id: 'december',
      number: '12',
      name: 'December',
      title: 'Our December trip',
      kind: 'photos',
      quote: 'My favourite memory of all of 2026.',
      photos: [{ src: '/assets/December-1.jpeg', caption: 'December trip' }],
      paragraph:
        'Easily the best part of the whole year. Just us away from everything for a few days — good food, random talks, laughing a lot, and not wanting to come back.',
      hiddenNote: 'I honestly didn’t want that trip to end.',
      interaction: 'finale',
    },
  ],

  soundtrack: {
    title: 'Our song',
    subtitle: 'The one song that always reminds me of us.',
    song: {
      title: 'Bairan',
      artist: 'Banjare',
      audioFile: '/assets/bairan.mp3',
      note: 'Whenever this plays, I think of you.',
      spotifyUrl: 'https://open.spotify.com/search/Bairan%20Banjare',
      youtubeUrl: 'https://www.youtube.com/results?search_query=Bairan+Banjare',
    },
  },

  littleThings: {
    title: 'Things I like about you',
    subtitle: 'Tap a card to open it.',
items: [
  'I love how even an ordinary day becomes something worth remembering when I get to share it with you.',

  'You have a place in my everyday life that nobody else could ever fill. You are the person I want to tell everything to, big or small.',

  'I hope you never doubt how much your happiness means to me. Seeing you happy is something I will never get tired of.',

  'Even when we cannot be in the same place, you somehow remain such a big part of my everyday life. Distance never makes you any less special.',

  'I wish I could pause some of our simplest moments and keep them forever. Someday, I know those ordinary days will become our favourite memories.',

  'I love having someone whose messages can make me smile without even knowing what the rest of my day has been like.',

  'I want to be there for your dreams, your achievements, your little celebrations and all the moments when you need someone beside you.',

  'More than anything, I want us to keep growing together, understanding each other better and making a life full of moments we will always be grateful for.'
],
  },

  wrapped: {
    title: 'Our 2026 recap',
    subtitle: 'All 16 photos and screenshots in one place.',
    favouritePhoto: '/assets/December-1.jpeg',
    firstDatePhoto: '/assets/first-date.jpeg',
    stats: [
      { label: 'Photos together', value: 'Thousands', detail: 'From our first date to December' },
      { label: 'Calls', value: 'Uncountable', detail: 'Feb, Mar, and Jun' },
      { label: 'Best month', value: 'Dec', detail: 'Our trip together' },
      { label: 'Our song', value: 'Bairan', detail: 'By Banjare' },
    ],
    collagePhotos: [
      { src: '/assets/first-date.jpeg', label: 'First Date', type: 'photo' },
      { src: '/assets/January-1.jpeg', label: 'January', type: 'photo' },
      { src: '/assets/January-2.jpeg', label: 'January', type: 'photo' },
      { src: '/assets/February-screenshot-1.jpeg', label: 'Feb Call', type: 'videocall' },
      { src: '/assets/March-screenshot-1.jpeg', label: 'Mar Call', type: 'videocall' },
      { src: '/assets/March-screenshot-2.jpeg', label: 'Mar Call', type: 'videocall' },
      { src: '/assets/APRIL-1.jpeg', label: 'April', type: 'photo' },
      { src: '/assets/May-1.jpeg', label: 'May', type: 'photo' },
      { src: '/assets/June-Screenshot.jpeg', label: 'June Call', type: 'videocall' },
      { src: '/assets/July-1.jpeg', label: 'July', type: 'photo' },
      { src: '/assets/August-1.jpeg', label: 'August', type: 'photo' },
      { src: '/assets/September-1.jpeg', label: 'September', type: 'photo' },
      { src: '/assets/October-1.jpeg', label: 'Oct 8th', type: 'photo' },
      { src: '/assets/Birthday.jpeg', label: 'Surprise', type: 'photo' },
      { src: '/assets/November-1.jpeg', label: 'November', type: 'photo' },
      { src: '/assets/December-1.jpeg', label: 'December', type: 'photo' },
    ],
    finalMessage: '2026 was a good one because of you.',
  },

  secretNotes: [
    {
      id: 1,
      title: 'When you have a bad day',
      message: 'You don’t have to handle everything alone. I’m always here for you.',
    },
    {
      id: 2,
      title: 'When you miss me',
      message: 'Look back at these photos and calls. I’ll be right here soon.',
    },
    {
      id: 3,
      title: 'Just because',
      message: 'You’re still my favourite person. Simple as that.',
    },
    {
      id: 4,
      title: 'For 2027',
      message: 'More days together, more trips, more photos, and less fighting.',
    },
  ],

  receipt: {
    heading: 'Your 2026 bill',
    subheading: 'Check everything below and stamp it if you agree.',
    title: '2026 MEMORY RECEIPT',
    subtitle: 'CHARUL & DHRUV · EDITION 2027',
    items: [
      { label: 'Chapters Logged', value: '12 / 12 Months' },
      { label: 'Laughs Shared', value: '∞' },
      { label: 'Late-Night Talks', value: '1,000+ hrs' },
      { label: 'Fav Notification', value: 'Charul ♡' },
      { label: 'Comfort Level', value: '1000%' },
      { label: 'Best Decision', value: 'Choosing You' },
    ],
    total: 'PRICELESS',
    finePrint: 'NO RETURNS · VALID FOREVER · TAP TO STAMP',
    stampTitle: 'APPROVED',
    stampSub: 'CHARUL ♡ · VALID 2027',
    miniPhotos: [
      { src: '/assets/first-date.jpeg', caption: 'First date', rotate: -7 },
      { src: '/assets/October-1.jpeg', caption: 'Oct 8th', rotate: 4 },
      { src: '/assets/December-1.jpeg', caption: 'Dec trip', rotate: -4 },
    ],
  },

  finalLetter: {
    title: 'One last note',
    envelopeText: 'For Charul',
    content: `Hey Charul,

If someone asked me what the best part of 2026 was, I wouldn’t pick just one day.

It was everything — the trips, the photos, the birthdays, the video calls when we couldn’t meet, and even the rough days we got through.

I know we aren’t perfect, and not every day is going to be great either.

Thanks for being part of my 2026. I hope 2027 gives us more time together, more fun days, more photos, and more reasons to smile.

If I get to pick again, I’d still pick you.

Things will change. Jo kharab hua hai, sab theek hoga. I hope we stay happy, understand each other better, make good memories, and have a much better year together.

Let’s leave the stress of 2026 behind and look forward to better days together.

Love,
Dhruv`,
  },

  finalScratch: {
    title: 'One last thing',
    prompt: 'Scratch here',
    hiddenMessage: 'You were the best part of my 2026. Can’t wait for 2027 with you.',
    signature: '— Dhruv',
  },
};

export default siteContent;
