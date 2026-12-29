// Words on Marble: Opeyemi's daily note, published Monday to Friday.
//
// To finish setting it up:
//   - whatsapp: the WhatsApp channel or group invite link. There is no group
//     yet, so it is empty and no "Join on WhatsApp" button shows; paste a link
//     here and the buttons appear.
//   - Social links live in data/site.js (siteConfig.socials); every platform
//     with a URL there shows up on the Words on Marble page automatically.
//
// Adding an edition: put it at the TOP of `editions` (the first is the
// latest). Leave out greetings and sign-offs ("Good morning", "Have a
// blessed day"); the page adds its own signature. The body is a list of
// blocks, each one of:
//   { type: "p", text, label? }         a paragraph, with an optional bold lead-in
//   { type: "verse", text, ref }        scripture, set as a pull quote
//   { type: "lines", lines: [] }        short lines read as one beat
//   { type: "list", intro, items: [{ title, body? }] }  numbered points
//   { type: "areas", intro, items: [{ title, body }] }  unnumbered pairs
//   { type: "close", lines: [] }        the closing line, set large
//   { type: "h", text }                 a subheading inside the note
// `line` is the edition's one quotable sentence, in his words; the
// homepage sets the latest ones as "Principles worth living by".
// List items may carry `verse: { text, ref }`, or just `ref`, and `after`: a
// sentence of his that follows the verse; a "p" may
// carry `ref` for a scripture cited without its words. In "p" and "lines" text,
// **word** sets that word in bold. `subtitle` shows under the title.

export const wordsOnMarble = {
  name: "Words on Marble",
  author: "Opeyemi T. Ojurongbe",
  cadence: "Monday to Friday",
  tagline: "Words worth carving.",
  summary:
    "A principle from scripture every weekday, for life, leadership and work, written to be read in a minute and kept for a lifetime.",
  why: "Marble is what people carve when they mean for words to last. Each note is written to that standard: brief enough to read in a minute, true enough to keep.",

  // The page's own explanation, in the questions a new reader asks.
  faq: [
    {
      q: "What is Words on Marble?",
      a: "A short note from Opeyemi T. Ojurongbe, published daily from Monday to Friday. Each edition names one principle, grounds it in scripture, and turns it into something you can act on that same day: how to start your morning, how to finish your week, how to give thanks before the battle is won.",
    },
    {
      q: "What is in each edition?",
      a: "A title that names the principle, the scripture it stands on, a short reflection in plain words, and a closing line worth remembering. It takes about a minute to read.",
    },
    {
      q: "Who is it for?",
      a: "Anyone building something: a career, a business, a family, a calling. It is written to give you one clear, true thought to carry into the day.",
    },
    {
      q: "How do I receive it?",
      a: "By email, Monday to Friday. Add your address at the bottom of this page. Every edition is also published here, free to read.",
    },
    {
      q: "Why “marble”?",
      a: "Marble is what people carve when they mean for words to last. Every note is held to that standard: few words, each one chosen to be kept.",
    },
  ],

  whatsapp: "",
  platforms: ["youtube", "instagram", "tiktok", "linkedin"],

  editions: [
    {
      slug: "the-grasshopper-principle",
      line: "You will never take a land you feel too small for.",
      date: "2026-12-29",
      title: "The Grasshopper Principle",
      subtitle: "You will never take a land you feel too small for.",
      summary: "You will never take a land you feel too small for.",
      body: [
        { type: "p", text: "Moses sent 12 men to spy out Canaan." },
        { type: "p", text: "Same land. Same 40 days. Same giants." },
        { type: "p", text: "10 came back and said, “We be not able.”" },
        { type: "p", text: "Caleb, with Joshua beside him, said:" },
        {
          type: "verse",
          text: "Let us go up at once, and possess it; for we are well able to overcome it.",
          ref: "Numbers 13:30",
        },
        { type: "p", text: "They all saw the giants. The difference was how they saw THEMSELVES." },
        {
          type: "verse",
          text: "...and we were in our own sight as grasshoppers, and so we were in their sight.",
          ref: "Numbers 13:33",
        },
        {
          type: "p",
          text: "**The 10 measured the giants against themselves. Joshua and Caleb measured the giants against God.**",
        },
        {
          type: "list",
          intro: "Before you call anything impossible:",
          items: [
            {
              title: "Separate the fact from the verdict",
              body: "“There are giants” is a fact. “We cannot” is a verdict. Never submit your fear as a fact.",
            },
            {
              title: "Check the size you gave yourself",
              body: "If you walk into the room as a grasshopper, you will price, speak and negotiate like one.",
            },
            {
              title: "Choose who interprets for you",
              body: "10 voices made a whole nation weep in one night. The majority can be sincere and still be WRONG.",
            },
          ],
        },
        {
          type: "p",
          text: "In business, two people will study the same hard market. One closes the file. The other opens shop.",
        },
        {
          type: "p",
          text: "In leadership, your people will borrow your eyes. Be careful what you show them.",
        },
        { type: "p", text: "Now see how it ended." },
        {
          type: "p",
          text: "45 years later, Caleb was 85. He asked for the same mountain where the giants lived:",
        },
        { type: "verse", text: "Now therefore give me this mountain...", ref: "Joshua 14:12" },
        { type: "p", text: "And he drove them out." },
        { type: "p", text: "**What 10 men used as an excuse, Caleb collected as an ADDRESS.**" },
        { type: "close", lines: ["2027 is 3 days away.", "What report are you carrying into it?"] },
      ],
    },
    {
      slug: "the-ye-are-gods-principle",
      line: "Know who you are, or you will live like who you are not.",
      date: "2026-12-28",
      title: "The “Ye Are Gods” Principle",
      subtitle: "Your identity is your authority.",
      summary: "Your identity is your authority.",
      body: [
        {
          type: "verse",
          text: "I have said, Ye are gods; and all of you are children of the most High.",
          ref: "Psalm 82:6",
        },
        { type: "p", text: "God didn’t say “ye will be.” He said “ye ARE.”" },
        { type: "p", text: "Jesus confirmed it:" },
        {
          type: "verse",
          text: "...If he called them gods, unto whom the word of God came, and the scripture cannot be broken.",
          ref: "John 10:35",
        },
        {
          type: "p",
          label: "Note:",
          text: "“unto whom the word of God came.” The Word is what makes the difference.",
        },
        {
          type: "list",
          items: [
            { title: "You were made to rule", verse: { text: "...let them have dominion...", ref: "Genesis 1:26" } },
            {
              title: "Rule the way God rules",
              verse: {
                text: "Defend the poor and fatherless: do justice to the afflicted and needy.",
                ref: "Psalm 82:3",
              },
              after: "Authority is not for show. It is for solving problems.",
            },
            {
              title: "Stay in the light",
              verse: {
                text: "They know not, neither will they understand; they walk on in darkness...",
                ref: "Psalm 82:5",
              },
              after: "Ignorance takes people out of their position.",
            },
            {
              title: "Don’t live below your identity",
              verse: { text: "But ye shall die like men...", ref: "Psalm 82:7" },
              after: "Those who forget who they are end up living like everyone else.",
            },
          ],
        },
        { type: "lines", lines: ["Know who you are, or you will live like who you are not."] },
        {
          type: "verse",
          text: "For as many as are led by the Spirit of God, they are the sons of God.",
          ref: "Romans 8:14",
        },
        { type: "close", lines: ["As 2026 ends, step into 2027 knowing who you are."] },
      ],
    },
    {
      slug: "the-word-made-flesh-principle",
      line: "The spiritual became physical. That is God’s pattern.",
      date: "2026-12-15",
      title: "The Word Made Flesh Principle",
      subtitle: "Converting spiritual wealth into physical wealth.",
      summary: "Converting spiritual wealth into physical wealth.",
      body: [
        { type: "verse", text: "And the Word was made flesh, and dwelt among us...", ref: "John 1:14" },
        { type: "p", text: "The spiritual became physical. That is God’s pattern." },
        { type: "p", text: "You are already rich in the spirit." },
        {
          type: "verse",
          text: "...blessed us with all spiritual blessings in heavenly places in Christ.",
          ref: "Ephesians 1:3",
        },
        { type: "p", text: "The conversion mechanism is REVELATION (LIGHT)." },
        {
          type: "verse",
          text: "...the spirit of wisdom and revelation... The eyes of your understanding being enlightened...",
          ref: "Ephesians 1:17–18",
        },
        {
          type: "p",
          text: "Peter had the same lake and the same net, but one Word changed everything.",
        },
        { type: "verse", text: "...at thy word I will let down the net...", ref: "Luke 5:5" },
        { type: "p", text: "God gives you the POWER to get wealth.", ref: "Deuteronomy 8:18" },
        {
          type: "list",
          intro: "How to convert:",
          boldIntro: true,
          items: [
            { title: "Receive the Word", ref: "Psalm 119:130" },
            { title: "Ask for revelation", ref: "Jeremiah 33:3" },
            { title: "Act on it", ref: "James 1:22" },
          ],
        },
        {
          type: "close",
          lines: ["Let the Word become flesh in your business, your career and your home."],
        },
      ],
    },
    {
      slug: "the-nehemiah-principle",
      line: "Not every invitation is an opportunity. Some distractions come dressed as meetings.",
      date: "2026-12-14",
      title: "The Nehemiah Principle",
      subtitle: "Don’t come down from your wall.",
      summary: "Don’t come down from your wall.",
      body: [
        {
          type: "p",
          text: "Nehemiah rebuilt the broken walls of Jerusalem. His enemies couldn’t stop the work, so they tried to stop the worker.",
        },
        { type: "p", text: "They invited him to a “meeting.” Four times." },
        {
          type: "verse",
          text: "I am doing a great work, so that I cannot come down: why should the work cease, whilst I leave it, and come down to you?",
          ref: "Nehemiah 6:3",
        },
        {
          type: "list",
          items: [
            {
              title: "He was moved by a problem",
              verse: { text: "...I sat down and wept... and prayed before the God of heaven.", ref: "Nehemiah 1:4" },
            },
            {
              title: "He asked for the assignment",
              verse: { text: "...send me unto Judah... that I may build it.", ref: "Nehemiah 2:5" },
            },
            {
              title: "He gave everyone a part",
              verse: { text: "...for the people had a mind to work.", ref: "Nehemiah 4:6" },
            },
            {
              title: "He refused distraction",
              verse: {
                text: "Yet they sent unto me four times after this sort; and I answered them after the same manner.",
                ref: "Nehemiah 6:4",
              },
            },
          ],
        },
        {
          type: "lines",
          lines: ["Not every invitation is an opportunity.", "Some distractions come dressed as meetings."],
        },
        { type: "p", text: "The result:" },
        { type: "verse", text: "...they perceived that this work was wrought of our God.", ref: "Nehemiah 6:16" },
        { type: "close", lines: ["This week, know your wall.", "Stay on it."] },
      ],
    },
    {
      slug: "the-jesus-principle",
      line: "How you start your day decides who directs your day.",
      date: "2026-12-07",
      title: "The Jesus Principle",
      subtitle: "How Jesus started His day.",
      summary: "How Jesus started His day.",
      body: [
        {
          type: "verse",
          text: "And in the morning, rising up a great while before day, he went out, and departed into a solitary place, and there prayed.",
          ref: "Mark 1:35",
        },
        {
          type: "list",
          items: [
            { title: "He rose early", verse: { text: "...those that seek me early shall find me.", ref: "Proverbs 8:17" } },
            { title: "He went alone", verse: { text: "And he withdrew himself into the wilderness, and prayed.", ref: "Luke 5:16" } },
            { title: "He prayed", verse: { text: "...he wakeneth morning by morning, he wakeneth mine ear to hear...", ref: "Isaiah 50:4" } },
            {
              title: "He got His direction",
              verse: { text: "The Son can do nothing of himself, but what he seeth the Father do...", ref: "John 5:19" },
            },
          ],
        },
        { type: "p", text: "The crowd wanted Him to stay. His morning with the Father told Him to move." },
        { type: "verse", text: "Let us go into the next towns... for therefore came I forth.", ref: "Mark 1:38" },
        {
          type: "close",
          lines: ["How you start your day decides who directs your day.", "This week, start your day like Jesus."],
        },
      ],
    },
    {
      slug: "the-finishers-principle",
      line: "The world doesn’t reward ideas started. It rewards work finished.",
      date: "2026-12-04",
      title: "The Finisher’s Principle",
      subtitle: "Don’t just start well. Finish well.",
      summary: "Don’t just start well. Finish well.",
      body: [
        {
          type: "lines",
          lines: ["It’s Friday. The week is ending.", "The question is not what you started. It’s what you FINISHED."],
        },
        { type: "p", text: "On the sixth day, God finished His work, and He reviewed it." },
        { type: "verse", text: "And God saw every thing that he had made, and, behold, it was very good.", ref: "Genesis 1:31" },
        { type: "p", text: "Then He rested." },
        { type: "p", text: "On the day before the Sabbath, Jesus hung on the cross and said:" },
        { type: "verse", text: "It is finished.", ref: "John 19:30" },
        { type: "p", text: "Not “I tried.” Not “I started.” FINISHED." },
        { type: "p", text: "Nehemiah faced mockery and threats, and he still finished." },
        { type: "verse", text: "So the wall was finished... in fifty and two days.", ref: "Nehemiah 6:15" },
        { type: "p", text: "Jesus warned about the man who only started:" },
        { type: "verse", text: "This man began to build, and was not able to finish.", ref: "Luke 14:30" },
        { type: "p", text: "The world doesn’t reward ideas started. It rewards work finished." },
        {
          type: "list",
          intro: "Your Friday assignment:",
          boldIntro: true,
          items: [
            { title: "Review", body: "Look back at your week like God did. What was good? What needs fixing?" },
            {
              title: "Close",
              body: "Finish one open task before the weekend. Send the email. Make the call. Submit the proposal.",
            },
            { title: "Rest", body: "Then rest with a clear mind, ready for Monday." },
          ],
        },
        { type: "verse", text: "Better is the end of a thing than the beginning thereof.", ref: "Ecclesiastes 7:8" },
        { type: "close", lines: ["Finish this week strong."] },
      ],
    },
    {
      slug: "the-mystery-of-thanksgiving",
      line: "Complaining shuts the door. Thanksgiving opens it.",
      date: "2026-12-03",
      title: "The Mystery of Thanksgiving",
      subtitle: "The door to increase.",
      summary: "The door to increase.",
      body: [
        { type: "verse", text: "O give thanks unto the LORD; for he is good: for his mercy endureth for ever.", ref: "Psalm 136:1" },
        { type: "p", text: "Thanksgiving is not a reaction. It is a STRATEGY." },
        { type: "h", text: "MOSES – Thanks AFTER the win" },
        { type: "p", text: "Pharaoh’s army behind. The Red Sea in front. No way out." },
        { type: "verse", text: "The LORD shall fight for you, and ye shall hold your peace.", ref: "Exodus 14:14" },
        { type: "p", text: "The sea opened. Israel crossed. The enemy drowned." },
        { type: "p", text: "Then Moses sang:" },
        { type: "verse", text: "I will sing unto the LORD, for he hath triumphed gloriously...", ref: "Exodus 15:1" },
        { type: "p", text: "He didn’t take the credit. He gave it to God, and the victory was sealed." },
        { type: "h", text: "JEHOSHAPHAT – Thanks BEFORE the win" },
        { type: "p", text: "Three armies came against Judah. He had no strength and no plan." },
        { type: "verse", text: "...neither know we what to do: but our eyes are upon thee.", ref: "2 Chronicles 20:12" },
        { type: "p", text: "God answered:" },
        { type: "verse", text: "...the battle is not yours, but God’s.", ref: "2 Chronicles 20:15" },
        { type: "p", text: "So he put singers in front of the army, not soldiers." },
        {
          type: "verse",
          text: "And when they began to sing and to praise, the LORD set ambushments...",
          ref: "2 Chronicles 20:22",
        },
        { type: "p", text: "The enemies destroyed each other. Judah didn’t fight." },
        {
          type: "verse",
          text: "...they were three days in gathering of the spoil, it was so much.",
          ref: "2 Chronicles 20:25",
        },
        { type: "p", text: "Thanksgiving didn’t just win the battle. It brought the INCREASE." },
        { type: "h", text: "The principle of winning:" },
        {
          type: "lines",
          lines: [
            "Praise God BEFORE the battle, because you trust Him.",
            "Thank God AFTER the battle, so you never forget who won it.",
          ],
        },
        { type: "h", text: "It works everywhere:" },
        {
          type: "lines",
          weight: "normal",
          lines: [
            "In your **business**, appreciated customers return.",
            "In your **career**, a grateful heart gets trusted with more.",
            "In your **family**, a “thank you” heals what a complaint breaks.",
          ],
        },
        {
          type: "verse",
          text: "And out of them shall proceed thanksgiving... and I will multiply them, and they shall not be few.",
          ref: "Jeremiah 30:19",
        },
        {
          type: "close",
          lines: ["Complaining shuts the door. Thanksgiving opens it.", "He is good. His mercy endureth for ever."],
        },
      ],
    },
    {
      slug: "change-and-the-benefit-of-a-new-season",
      line: "Don’t fear change. The real fear is remaining the same when God is calling you to move.",
      date: "2026-11-30",
      title: "Change and the Benefit of a New Season",
      summary: "Change is not punishment, it is preparation.",
      body: [
        { type: "verse", text: "To every thing there is a season...", ref: "Ecclesiastes 3:1" },
        {
          type: "p",
          label: "The Principle:",
          text: "Nothing grows without changing seasons. Change is not punishment, it is preparation.",
        },
        { type: "p", text: "Tomorrow, December begins. A fresh start to go again." },
        {
          type: "areas",
          intro: "The Benefit touches every area:",
          items: [
            { title: "Spiritually", body: "fresh grace." },
            { title: "Personally", body: "refreshment." },
            { title: "Career & Business", body: "new strategies." },
            { title: "Relationships", body: "forgiveness & recommitment." },
            { title: "Finance & Health", body: "new discipline." },
          ],
        },
        {
          type: "list",
          intro: "What do you do in a new season?",
          boldIntro: true,
          items: [
            { title: "Let go of November." },
            { title: "Renew your mind." },
            { title: "Recommit to purpose." },
            { title: "Move with faith." },
          ],
        },
        {
          type: "p",
          text: "Don’t fear change. The real fear is remaining the same when God is calling you to move.",
        },
        { type: "close", lines: ["Fresh start. Fresh grace. Fresh fire.", "Welcome to your New Season."] },
      ],
    },
    {
      slug: "the-rest-principle",
      line: "Rest is not stopping. Rest is trusting.",
      date: "2026-11-27",
      title: "The Rest Principle",
      summary: "Rest is not stopping. Rest is trusting: do your part, then trust God with the rest.",
      body: [
        { type: "verse", text: "And on the seventh day God ended His work… and He rested.", ref: "Genesis 2:2" },
        { type: "verse", text: "Come to Me… and I will give you rest.", ref: "Matthew 11:28" },
        { type: "verse", text: "He restores my soul.", ref: "Psalm 23:3" },
        { type: "p", text: "Rest is putting your trust in God." },
        { type: "p", text: "It is saying, “Lord, I have done my part, I trust You with the rest.”" },
        { type: "lines", lines: ["This weekend, take the weekend off.", "Pause. Breathe. Refuel."] },
        {
          type: "p",
          text: "Don’t carry the worry into the new week. Rest now, so you can start Monday fully recharged and fully energised.",
        },
        { type: "close", lines: ["Rest is not stopping.", "Rest is trusting."] },
      ],
    },
    {
      slug: "the-zacchaeus-principle",
      line: "When your platform is high enough, Heaven will stop for you.",
      date: "2026-11-26",
      title: "The Zacchaeus Principle",
      reading: "Luke 19:1–10",
      summary: "Don’t complain about where you started. Build a platform, or stand on another’s, and position yourself to be seen.",
      body: [
        { type: "p", text: "Zacchaeus was short, and the crowd was large. He didn’t complain about his height; he climbed a tree." },
        { type: "p", text: "That tree was his platform. A platform so high that Jesus had to stop and see him." },
        { type: "verse", text: "Zacchaeus, come down, for today I must stay at your house.", ref: "Luke 19:5" },
        { type: "p", text: "Don’t complain about your background, your origin, your locality." },
        {
          type: "list",
          intro: "You have two options:",
          items: [
            { title: "Build your own platform", body: "Learn, grow, show up, be consistent." },
            { title: "Leverage another’s platform", body: "Serve, connect, collaborate, partner." },
          ],
        },
        { type: "p", text: "Either way, position yourself to be seen." },
        { type: "p", text: "Because when your platform is high enough, Heaven will stop for you." },
        {
          type: "verse",
          text: "For the eyes of the Lord run to and fro throughout the whole earth, to show Himself strong on behalf of those whose heart is loyal to Him.",
          ref: "2 Chronicles 16:9",
        },
        { type: "close", lines: ["You will be seen.", "You will be called.", "You will be chosen."] },
      ],
    },
    {
      slug: "competence-sets-you-apart",
      line: "Be so good at what you do, you cannot be ignored; competence sets you apart.",
      date: "2026-11-25",
      title: "Competence Sets You Apart",
      summary: "Be so good at what you do, you cannot be ignored.",
      body: [
        { type: "p", text: "Be so good at what you do, you cannot be ignored; competence sets you apart." },
        { type: "verse", text: "Daniel was excellent in spirit, knowledge and understanding.", ref: "Daniel 5:12" },
        { type: "verse", text: "Joseph was discerning and wise.", ref: "Genesis 41:39" },
        { type: "verse", text: "Do you see a man who excels in his work? He will stand before kings.", ref: "Proverbs 22:29" },
        { type: "close", lines: ["Competence sets you apart."] },
      ],
    },
  ],
};

export const editionBySlug = (slug) => wordsOnMarble.editions.find((e) => e.slug === slug);

// "27 November 2026", or "" for an undated edition.
export function editionDate(edition) {
  if (!edition?.date) return "";
  return new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(
    new Date(`${edition.date}T00:00:00Z`),
  );
}

// Every scripture reference in an edition, in order: "Luke 19:5 · 2 Chronicles 16:9".
export function editionRefs(edition) {
  const refs = edition.body.filter((b) => b.ref && (b.type === "verse" || b.type === "p")).map((b) => b.ref);
  return edition.reading ? [edition.reading, ...refs.filter((r) => !r.startsWith(edition.reading.split(":")[0]))] : refs;
}

// The whole edition as plain text, in reading order: for search and the feed.
export function editionText(edition) {
  const strip = (t = "") => t.replace(/\*\*/g, "");
  const parts = [edition.title, edition.subtitle, edition.summary];
  for (const b of edition.body) {
    if (b.type === "verse") parts.push(`“${b.text}” (${b.ref})`);
    else if (b.type === "lines" || b.type === "close") parts.push(...b.lines.map(strip));
    else if (b.type === "list" || b.type === "areas") {
      parts.push(b.intro);
      for (const it of b.items)
        parts.push([it.title, it.body, it.verse && `“${it.verse.text}” (${it.verse.ref})`, it.ref, it.after].filter(Boolean).join(": "));
    } else parts.push([b.label, strip(b.text), b.ref && `(${b.ref})`].filter(Boolean).join(" "));
  }
  return parts.filter(Boolean).join("\n");
}

// "1 minute read", at an unhurried 180 words a minute.
export function editionReadTime(edition) {
  const minutes = Math.max(1, Math.round(editionText(edition).split(/\s+/).length / 180));
  return `${minutes} minute read`;
}

// At most `max` references, then "+N more", for one-line summaries.
export function editionRefsShort(edition, max = 3) {
  const refs = editionRefs(edition);
  return refs.length > max ? [...refs.slice(0, max), `+${refs.length - max} more`] : refs;
}
