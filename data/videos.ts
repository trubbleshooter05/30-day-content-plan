import type { Video } from "./types";

// All 30 videos live here. Written from the 30-day plan (source of truth),
// in a plain, dry, technical, honest voice. Receipts, not hype.
// Content is added in batches of 5 so it can be reviewed as it's written.

export const videos: Video[] = [
  // ───────────────────────────────────────────────────────────────
  // WEEK 1 — CardSnap (current primary focus)
  // ───────────────────────────────────────────────────────────────
  {
    number: 1,
    week: "Week 1 — CardSnap",
    workingTitle:
      "I'm building a tool that tells you if your sports card is worth grading.",
    titleOptions: [
      "I built an app that tells you NOT to grade your card",
      "The $20 question every card collector gets wrong",
      "Grading a card costs $20. My app tells you if it's worth it.",
      "I'm not building a grading company. Here's the reframe that changed everything.",
      "Should you grade that card? I built the tool. Day 1.",
    ],
    hook: "Grading a sports card costs about twenty bucks and takes two months. Most cards that get sent in were never worth grading in the first place. So I built a tool that tells you — before you spend the money — whether yours is. Here's day one.",
    script: `[TALKING HEAD — just me, no screen yet]

Okay. Quick context so this makes sense.

I've been in IT for twenty years. Sysadmin, infrastructure, the unglamorous stuff that keeps companies running. For the last while I've been building small software products on the side — solo, no team, no funding — and I'm going to show all of it on this channel. The wins, the failures, the actual data. Not the highlight reel.

This first week is about the thing I'm working on right now: CardSnap.

So here's the problem CardSnap solves. If you collect sports cards — or you found a shoebox of them in your parents' attic — at some point you wonder: should I get this graded? Grading is when you send a card to a company like PSA, they put it in a sealed slab, give it a number one through ten, and that grade can multiply the value. A raw card worth ten dollars might be worth two hundred in a PSA 10.

[SHOW EXAMPLE: a raw card next to the same card in a graded slab, with the price difference]

But here's the catch. Grading costs money — call it twenty dollars a card by the time you're done — and it takes weeks, sometimes months. And most cards people send in come back at a grade where the card is worth less than what they paid to grade it. You spent twenty dollars to learn your card is worth eight.

So the reframe I landed on — and I want to be honest, I went back and forth on this for a while — is this:

[SHOW ON SCREEN, big text: "We don't grade your card. We tell you if it's worth grading."]

I am not competing with PSA. I am not a grading company. I'm the step before. I'm the gut-check that saves you the twenty bucks and the two-month wait. "We don't grade your card. We tell you if it's worth grading."

That one sentence changed the whole product for me. Let me explain why it matters.

When I thought I was building a "grading predictor," everything got complicated. I'm competing with the actual graders. I'm promising an accuracy I can't guarantee. People would compare my number to PSA's number and I'd lose every time.

But the moment I framed it as "is this worth your time and money" — a yes-or-no, a should-you-bother — the bar changed. I don't have to be perfect. I have to be useful. I have to be better than a coin flip and faster than mailing a card across the country.

[SHOW the CardSnap landing page or the scan screen]

So the basic flow is: you take a photo of your card. The app identifies it, pulls what comparable cards have sold for, looks at the condition, and gives you a verdict — worth grading, or not, and roughly why. That's it. That's the product.

Now, am I done? No. Not even close. The whole point of this channel is that I'm building this in public, in real time. There are things that don't work yet. There's a paywall decision I agonized over — that's tomorrow's video. There's a model doing the heavy lifting that's genuinely shaky in some spots — I'll show you exactly where. And there are two integrations that are blocking conversions right now that I haven't finished.

[SHOW a quick glimpse of GSC or the dashboard — even if it's near zero]

I'll show you the Search Console data this week too. It might be near zero. That's fine. That's the honest starting line, and I'd rather you watch the number climb — or not climb — than have me tell you it's already working.

So that's the premise. Twenty years in IT, building AI SaaS solo, showing the receipts. CardSnap is first because it's what I'm actually touching this week.

If "we don't grade your card, we tell you if it's worth grading" makes sense to you as a product — that reframe, that step-before angle — let me know. And subscribe, because tomorrow I'm going to walk through the single hardest decision so far: where to put the paywall. I put it at scan number five. Not one, not ten. Five. And I'll tell you why.

That's day one.`,
    thumbnailText: "WORTH GRADING?",
    thumbnailDirection:
      "Split frame: left side a raw sports card, right side the same card in a graded slab with a big price tag. My face bottom-left corner, neutral/skeptical expression. Teal accent bar across the top with the text 'WORTH GRADING?' in bold. Consistent template: bold 2-word punch, my real face, one product visual. No AI avatar.",
    youtubeDescription: `Grading a sports card costs around $20 and takes weeks — and most cards people send in were never worth grading. So I'm building CardSnap: a tool that tells you, before you spend the money, whether your card is worth grading. This is day one of building it in public.

I've spent 20 years in IT and I build AI SaaS products solo. On this channel I show the real thing — the Google Search Console data, the failures, and exactly when to quit. No gurus, no "passive income," just receipts. This week is all CardSnap, the product I'm actively working on right now.

In this one I cover the origin and the reframe that changed everything: "We don't grade your card. We tell you if it's worth grading." Tomorrow — the paywall decision.

———
🔗 More in the build: [link to videos page]
📬 The validation checklist I use to decide what to build, scale, or kill: [newsletter link]

#buildinpublic #saas #sportscards #cardgrading #solofounder`,
    reposts: {
      tiktok:
        "Grading a sports card costs $20 and most cards aren't worth it. So I built an app that tells you BEFORE you waste the money. Day 1 of building it in public. 👇",
      linkedin:
        "The biggest unlock on my new product wasn't a feature — it was one sentence.\n\nI'm building CardSnap, a tool for sports card collectors. For weeks I framed it as a \"grading predictor\" and everything felt hard: I was implicitly competing with PSA, promising an accuracy I couldn't guarantee.\n\nThen I reframed it: \"We don't grade your card. We tell you if it's worth grading.\"\n\nThe bar changed instantly. I don't need to be perfect. I need to be useful — better than a coin flip, faster than mailing a card across the country. Positioning before features.\n\nBuilding this in public, 20 years in IT, solo. Sharing the real data and the real failures as I go.",
      twitter:
        "Grading a sports card costs ~$20 and takes 2 months.\n\nMost cards sent in were never worth grading.\n\nSo I'm building a tool that tells you BEFORE you spend the money.\n\nThe reframe that unlocked it 🧵",
    },
    hashtags: {
      youtube: ["#buildinpublic", "#saas", "#sportscards", "#cardgrading", "#solofounder", "#indiehackers"],
      tiktok: ["#sportscards", "#buildinpublic", "#cardtok", "#saas", "#startup"],
      linkedin: ["#buildinpublic", "#productmanagement", "#saas", "#solofounder"],
      twitter: ["#buildinpublic", "#indiehackers", "#sportscards"],
    },
    viralAngle:
      "The counter-intuitive reframe — a 'grading' tool whose whole pitch is talking you OUT of grading — flips the expected business model and makes people stop scrolling.",
    seoKeywords: [
      "is my card worth grading",
      "should I grade my sports card",
      "PSA grading worth it",
      "card grading calculator",
      "sports card grading tool",
    ],
  },

  {
    number: 2,
    week: "Week 1 — CardSnap",
    workingTitle: "The 5-free-scans paywall decision.",
    titleOptions: [
      "Where do you put the paywall? I picked scan #5. Here's why.",
      "I gave away 5 free scans. Not 1. Not 10. Here's the math.",
      "The paywall decision every SaaS founder gets wrong",
      "Why scan #5 is where I charge (and what I tested)",
      "Free vs. paid: the line I drew in my own product",
    ],
    hook: "Everyone asks where to put the paywall in a freemium app. I put Stripe at scan number five. Not one, not ten. Five. Let me walk you through the actual logic — because I went back and forth on this more than I'd like to admit.",
    script: `[TALKING HEAD, then screen-share of the scan flow]

Yesterday I told you what CardSnap is — the tool that tells you if your card is worth grading. Today: the single decision I spent the most time on. The paywall.

A paywall is just the point where the app stops being free and asks you to pay. Sounds trivial. It is not. Where you put it basically decides whether your product lives or dies, because it sits right on the line between "let people taste the value" and "stop giving away the thing that costs me money."

[SHOW the scan screen — a card being scanned]

Here's my constraint. Every scan costs me money. The app sends an image to an AI model, it pulls comparable sales data, it does work. That's real money per scan, fractions of a dollar but it adds up. So I can't give away unlimited scans. Someone would point a script at it and burn my budget in an afternoon.

So the question is: how many free scans before I ask for payment?

Let me walk through the options I actually considered.

[SHOW a simple list on screen: Paywall at scan 1 / 3 / 5 / 10]

Option one: paywall at scan number one. Pay before you scan anything. The problem is obvious — nobody's paying for a tool they've never seen do anything. The whole value of CardSnap is the verdict, and you can't trust the verdict until you've watched it be right at least once, on a card you know. Charging at scan one kills trust before it starts.

Option two: ten free scans. This is the "be generous" instinct. And honestly the collector community is the kind of audience where generosity earns goodwill. But ten free scans is enough for most casual users to never hit the wall. The guy with a shoebox of forty cards — he scans the ten he cares about, gets his answers, and leaves. I've paid for ten scans worth of API calls and gotten zero dollars. The cost is real and the conversion is near zero.

Option three — what I landed on — five free scans.

Here's the logic. Five is enough to build trust. You scan a card you already know the value of, you watch CardSnap get it basically right, now you believe it. Then you scan a couple cards you're actually unsure about — the whole reason you came. By scan four or five, you've felt the value and you've got more cards you want answers on. That's the moment to ask for payment. You're not asking a stranger. You're asking someone who's already gotten value and wants more.

[SHOW the paywall screen appearing at scan 5 with Stripe checkout]

And five caps my cost. Five API calls per free user is a number I can absorb. If they convert, great. If they don't, I've spent very little.

Now — full honesty, because that's the deal on this channel. I do not have months of conversion data proving five is the perfect number. I have the logic, and I have early behavior. Five is my hypothesis. It might be wrong. It's entirely possible the right answer is three, or seven, and the only way I'll know is by watching the data over the next few weeks.

[SHOW Stripe dashboard or a near-empty conversion number]

This is the part most "build a SaaS" videos skip. They tell you the answer like it's settled. I'm telling you it's a bet. An informed bet — trust first, cost capped, ask at the moment of demonstrated value — but a bet.

So here's the principle, if you take one thing from this: don't put the paywall where it protects you. Put it right after the moment the user first feels the value, and not a scan later. For CardSnap, that moment is around scan five.

Tomorrow I'll open up the actual brain of this thing — GPT-4o doing the grading verdict. I'll run a real scan and show you exactly what the model is doing, and more importantly, where it's shaky. Because it is shaky in places, and I'd rather show you than pretend.

If you've shipped a freemium product and landed on a different number, I genuinely want to hear it — drop it in the comments. That's day two.`,
    thumbnailText: "SCAN #5",
    thumbnailDirection:
      "Center: a large '5' with a Stripe/lock icon. A faint row of card scan thumbnails 1–5 behind it, the 5th glowing teal. My face bottom-left, slightly intense 'here's the call' expression. Top teal bar: 'SCAN #5'. Same template as video 1.",
    youtubeDescription: `Where do you put the paywall in a freemium app? I put Stripe at scan #5 — not 1, not 10 — and in this video I walk through the actual logic: trust first, cost capped, ask at the moment of demonstrated value.

I'm a 20-year IT admin building AI SaaS solo, in public. Real decisions, real data, real failures — receipts, not hype. This is CardSnap, the tool that tells you whether your sports card is worth grading.

I'm honest about the fact that 5 is a hypothesis, not a proven number. Tomorrow: GPT-4o as the grading brain, including where it's shaky.

———
🔗 Watch the full build: [link to videos page]
📬 My validation checklist (build / scale / kill): [newsletter link]

#buildinpublic #saas #pricing #stripe #solofounder`,
    reposts: {
      tiktok:
        "Where do you put the paywall? I tested the logic for 1, 3, 5, and 10 free scans. I picked 5. Here's the 30-second reason. 👇 #buildinpublic #saas",
      linkedin:
        "Pricing advice that's actually portable: don't put the paywall where it protects you. Put it right after the moment the user first feels the value — and not a step later.\n\nFor my new product (CardSnap, tells you if a sports card is worth grading), every scan costs me real money in API calls. So I had to choose how many free scans before Stripe.\n\n• Scan 1: nobody pays for a tool they've never seen work. Kills trust.\n• 10 free: most casual users never hit the wall. I pay for the calls, convert near zero.\n• 5 free: enough to build trust on a known card, then answer the cards they actually care about — and they hit the paywall right when they want more.\n\nIt's a hypothesis, not proven. But the framing — value first, ask second — holds up across products. Building this in public.",
      twitter:
        "Where to put your paywall:\n\nNot scan 1 (no trust)\nNot scan 10 (you pay, they leave)\n\nScan 5.\n\nEnough to feel the value. Right when they want more. Cost capped.\n\nIt's a bet, not gospel — here's the logic 🧵",
    },
    hashtags: {
      youtube: ["#buildinpublic", "#saas", "#pricing", "#stripe", "#solofounder", "#indiehackers"],
      tiktok: ["#saas", "#buildinpublic", "#pricing", "#startup", "#stripe"],
      linkedin: ["#pricing", "#saas", "#buildinpublic", "#productstrategy"],
      twitter: ["#buildinpublic", "#saas", "#pricing"],
    },
    viralAngle:
      "A specific, contrarian number (scan #5) with transparent reasoning gives a concrete, debatable answer to a question every founder argues about — it invites comments and 'I'd pick 3' replies.",
    seoKeywords: [
      "where to put paywall",
      "freemium pricing strategy",
      "how many free uses before paywall",
      "saas paywall placement",
      "freemium conversion",
    ],
  },

  {
    number: 3,
    week: "Week 1 — CardSnap",
    workingTitle: "GPT-4o as the grading brain.",
    titleOptions: [
      "I let GPT-4o grade a sports card. Here's what it actually does.",
      "What's really happening when AI 'grades' your card",
      "GPT-4o is the brain of my app — and here's where it's shaky",
      "Real scan, real verdict: AI grading, unedited",
      "The AI behind my card app — and the parts I don't trust yet",
    ],
    hook: "I let GPT-4o look at a sports card and tell me whether it's worth grading. I'm going to run a real scan, show you the verdict, and then show you exactly where the model gets shaky — because it does, and pretending otherwise would be the opposite of the point of this channel.",
    script: `[SCREEN-SHARE primary — CardSnap open, ready to scan]

So CardSnap's verdict — the "worth grading or not" call — that's powered by GPT-4o. GPT-4o is OpenAI's multimodal model, which just means it can look at an image and reason about it, not just text. Today I want to demystify what that actually means, because "AI grades your card" sounds like magic and it is not magic. It's a few specific things, and some of them are shaky.

Let me run a real one.

[SHOW: scanning an actual card — pick a real card, scan it live]

Okay. So when I submit this card, here's the chain of what happens, step by step.

[SHOW a simple diagram or just narrate over the loading state]

Step one: identify the card. The model looks at the image and tries to read what it is — player, year, set, card number. This part is genuinely good. Modern multimodal models are strong at reading text and recognizing layouts. It nails the identification most of the time.

Step two: assess condition. This is where it gets interesting and where I want to be careful. The model is looking at corners, edges, centering, surface. A human grader uses a loupe and good lighting and years of training. The model is looking at one photo from someone's phone, possibly with glare, possibly slightly out of focus. So the condition read is an estimate. A rough one. I treat it as "rough condition band," not "this is a 9."

[SHOW the verdict screen with the ROI / worth-grading output]

Step three: the ROI verdict. This is the part that matters and the part I actually trust more than the condition read, and here's why. The verdict isn't really "what grade will this get." It's "given roughly what this card sells for raw, and roughly what it sells for graded, is the spread big enough to justify twenty dollars and two months." That's a money question, and money questions are more forgiving than grade questions. I don't need to nail PSA 9 versus PSA 10. I need to know if there's enough room between raw and graded that it's worth your while.

Now — where is it shaky. I promised I'd show you, so here it is.

[SHOW a scan where the model is uncertain or wrong]

One: glare and bad photos wreck the condition estimate. Garbage photo in, garbage condition out. I'm working on guiding people to take better photos, but it's a real limitation today.

Two: obscure cards. For a big rookie card with tons of sales data, the comps are solid. For some weird regional parallel from 1991 with five recorded sales, the model is reasoning on thin air, and the verdict gets soft. It'll still give you an answer, and that's actually a danger — it sounds confident either way.

Three: the model does not actually know live market prices on its own. That's why the comps and the sales data matter — and that's exactly the integration that's still missing, which is tomorrow's video. Right now there's a gap between what the model assumes and what the market is actually doing this week.

[SHOW GSC or usage data briefly]

So the honest summary: identification, strong. ROI framing, trustworthy because it's a money question not a grade question. Condition from a phone photo, rough. Obscure cards, soft. And the live-price gap is real.

This is the thing I want you to take away. When someone tells you "AI does X," the useful question is never "does it work." It's "where does it break, and does the product survive those breaks." CardSnap survives the breaks because the core promise — should you bother grading this — tolerates a rough condition read. If I'd promised exact grades, every one of these shaky spots would be a broken promise.

Tomorrow, the two things actively blocking conversions: the eBay Browse API and PSA population data, neither of which is wired in yet. That's the "what's broken right now" episode. Day three, done.`,
    thumbnailText: "AI GRADED IT",
    thumbnailDirection:
      "A sports card with a glowing scan overlay / bounding box, and a verdict bubble reading 'WORTH IT?' My face bottom-left looking at the screen skeptically. Teal scan-line effect. Top bar: 'AI GRADED IT'. Same template.",
    youtubeDescription: `What's really happening when an app uses AI to "grade" your sports card? I run a real scan through CardSnap, show you GPT-4o's verdict step by step — identify, assess condition, ROI call — and then I show you exactly where the model gets shaky.

20 years in IT, building AI SaaS solo and in public. No hype, just receipts — including the parts that don't work yet. The big takeaway: the useful question about any AI feature isn't "does it work," it's "where does it break, and does the product survive those breaks."

Tomorrow: the two integrations blocking conversions right now (eBay Browse API + PSA pop data).

———
🔗 Full build: [link to videos page]
📬 Validation checklist: [newsletter link]

#buildinpublic #ai #gpt4o #saas #sportscards`,
    reposts: {
      tiktok:
        "I let GPT-4o grade a real sports card. It nailed the ID, the price call was solid — but here's where it gets shaky. 👇 #ai #sportscards #buildinpublic",
      linkedin:
        "When someone says \"our product uses AI to do X,\" the useful question is never \"does it work.\" It's \"where does it break — and does the product survive those breaks?\"\n\nMy card app uses GPT-4o for the core verdict. Honest breakdown:\n• Card identification: strong. Multimodal models read text/layouts well.\n• ROI verdict (is it worth grading): trustworthy — because it's a money question, not an exact-grade question, and money questions are more forgiving.\n• Condition from a single phone photo: rough. Glare and focus wreck it.\n• Obscure cards with thin sales data: soft, and dangerously confident-sounding.\n\nThe product survives because the core promise tolerates a rough condition read. If I'd promised exact grades, every shaky spot would be a broken promise. Positioning protects you from your model's weaknesses. Building in public.",
      twitter:
        "\"AI grades your card\" sounds like magic.\n\nIt's not. It's:\n1. Identify card — strong\n2. Estimate condition — rough\n3. Is the raw→graded spread worth $20 — trustworthy\n\nThe trick: build the promise around what the model is GOOD at 🧵",
    },
    hashtags: {
      youtube: ["#buildinpublic", "#ai", "#gpt4o", "#saas", "#sportscards", "#machinelearning"],
      tiktok: ["#ai", "#sportscards", "#buildinpublic", "#gpt4o", "#tech"],
      linkedin: ["#ai", "#buildinpublic", "#productstrategy", "#saas"],
      twitter: ["#buildinpublic", "#ai", "#gpt4o"],
    },
    viralAngle:
      "Showing an AI feature failing on camera — voluntarily — is rare and trust-building; the 'where it breaks' honesty is the hook in a space full of overclaiming AI demos.",
    seoKeywords: [
      "gpt-4o image analysis",
      "ai sports card grading",
      "how ai grades cards",
      "gpt-4o vision real example",
      "ai card condition",
    ],
  },

  {
    number: 4,
    week: "Week 1 — CardSnap",
    workingTitle: "The two things blocking conversions right now.",
    titleOptions: [
      "The 2 things breaking my app's conversions right now",
      "Why my app isn't converting yet — the honest version",
      "eBay + PSA data: the two integrations I haven't finished",
      "What's broken in CardSnap today (and why I'm showing you)",
      "My app has a hole in it. Here's exactly where.",
    ],
    hook: "My app is live, people are scanning cards, and conversions are not where they need to be. I know exactly why. There are two integrations I haven't finished, and until they're in, the verdict has a hole in it. Let me show you the actual broken part.",
    script: `[SCREEN-SHARE — CardSnap, then API docs / dashboard]

This is the episode people tell me they like the most, and I think it's because nobody else does it. This is the "what's broken right now" video. Not broken six months ago and fixed. Broken today, while you watch.

So: CardSnap is live. People scan cards. But the conversion — the step from "scanned a few cards" to "paid" — is soft. And I'm not going to hand-wave it. I know the two specific reasons, and they're both integrations I haven't finished wiring in.

[SHOW the verdict screen, point to where the price data goes]

Reason one: the eBay Browse API is not connected yet.

Here's why that matters. Remember from yesterday — the model gives a rough condition read, but the actual verdict depends on real market prices. What does this card sell for raw? What does it sell for graded? That spread is the whole decision. And the best source of "what's it actually selling for this week" is recent sold listings — eBay is the deepest pool of that data.

[SHOW eBay Browse API docs]

The eBay Browse API lets me pull current listings programmatically. Until that's wired in, my verdict is leaning on estimates instead of this-week reality. So the app gives an answer, but it's not as sharp as it needs to be to make someone confidently pull out a credit card. A soft answer doesn't convert. People can feel when a number is hand-wavy.

Reason two: PSA population data is not connected.

[SHOW a PSA pop report page]

PSA publishes "population reports" — how many of a given card exist at each grade. This matters more than it sounds. If a card already has fifty thousand copies graded at PSA 10, grading another one adds nothing special — the market's flooded. But if there are only forty in existence at a 10, scarcity drives the price and grading might be very worth it. Population data turns "is the spread big" into "is the spread big AND is this grade scarce." That's the difference between a decent verdict and a verdict someone trusts enough to pay for.

So those are the two holes. eBay for live prices, PSA pop for scarcity. Together they take the verdict from "educated guess" to "I'd bet money on this," and "I'd bet money on this" is what converts.

Now here's the part I want to be straight about, because there's a temptation when you're building to go quiet during the unglamorous middle. The integrations aren't done because integrations are tedious. eBay's API has auth and rate limits and data you have to clean. PSA pop data isn't handed to you in a neat feed. This is the boring plumbing that doesn't feel like progress and doesn't make a good demo — and it's exactly the work that determines whether the product makes money.

[SHOW GSC / conversion numbers — even if low]

And I'll show you the numbers. Here's where conversions sit right now. [narrate the real number.] That's not a number I'm proud of. It's a number with a known cause. Those are very different things. A bad number with an unknown cause means you're lost. A bad number with a known cause means you have a to-do list.

So the to-do list is: wire in eBay Browse, wire in PSA pop, re-test the verdict quality, then watch if conversions move. That's a clean experiment. If I connect real price and scarcity data and conversions still don't move, then I've learned something much harder — that the problem isn't the verdict, it's the demand. But I have to fix the known hole before I can trust that signal.

That's the honest state of CardSnap mid-week. Tomorrow we shift gears to something I'm actually good at and genuinely enjoy — my keyword strategy, the four-tier hierarchy I use to decide what content to build. Day four.`,
    thumbnailText: "WHAT'S BROKEN",
    thumbnailDirection:
      "The app screenshot with a red 'crack' graphic over the price area, and two labels: 'eBay API ❌' and 'PSA pop ❌'. My face bottom-left, honest/slightly frustrated. Top bar in amber (the 'failure/problem' color): 'WHAT'S BROKEN'. Same template, amber instead of teal to flag a problem episode.",
    youtubeDescription: `My app is live and conversions are soft — and I know exactly why. Two integrations aren't finished: the eBay Browse API (live sold prices) and PSA population data (scarcity). Until they're in, the grading verdict has a hole in it. In this one I show you the actual broken parts and the real conversion number.

20 years in IT, building AI SaaS solo and in public. The "what's broken right now" episodes are the whole point of this channel — receipts, not hype. A bad number with a known cause isn't a crisis, it's a to-do list.

Tomorrow: my 4-tier keyword strategy for programmatic SEO.

———
🔗 Full build: [link to videos page]
📬 Validation checklist: [newsletter link]

#buildinpublic #saas #api #ebay #solofounder`,
    reposts: {
      tiktok:
        "My app's conversions are soft and I know EXACTLY why — two integrations I haven't finished. Showing you the broken part, no hand-waving. 👇 #buildinpublic #saas",
      linkedin:
        "A bad metric with an unknown cause means you're lost. A bad metric with a known cause is just a to-do list. Very different situations.\n\nMy card app's conversions are soft right now. I'm not hand-waving it — there are two specific holes:\n\n1. eBay Browse API not connected → the verdict leans on price estimates instead of this-week sold data. Soft numbers don't convert; people feel when a number is hand-wavy.\n2. PSA population data not connected → I can tell you the raw-to-graded spread, but not whether the grade is scarce. Scarcity is half the decision.\n\nBoth are tedious plumbing — auth, rate limits, messy data — the unglamorous middle that doesn't demo well but decides whether the product earns money. Fix the known hole first, THEN trust the signal. Building in public.",
      twitter:
        "My app's conversions are soft. I know exactly why:\n\n1. eBay API not wired in → prices are estimates\n2. PSA pop data not wired in → no scarcity signal\n\nA bad number with a known cause isn't a crisis. It's a to-do list 🧵",
    },
    hashtags: {
      youtube: ["#buildinpublic", "#saas", "#api", "#ebay", "#solofounder", "#indiehackers"],
      tiktok: ["#buildinpublic", "#saas", "#startup", "#coding", "#tech"],
      linkedin: ["#buildinpublic", "#saas", "#productdevelopment", "#metrics"],
      twitter: ["#buildinpublic", "#saas", "#indiehackers"],
    },
    viralAngle:
      "Voluntarily showing a live, unfixed conversion problem with the real number on screen is the opposite of every polished SaaS demo — the vulnerability plus the clear diagnosis is the hook.",
    seoKeywords: [
      "ebay browse api integration",
      "psa population report data",
      "saas conversion problem",
      "why isn't my saas converting",
      "card pricing api",
    ],
  },

  {
    number: 5,
    week: "Week 1 — CardSnap",
    workingTitle: "My keyword strategy in 4 tiers.",
    titleOptions: [
      "My 4-tier keyword strategy (the one that actually ranks)",
      "How I pick keywords: 4 tiers, not a giant list",
      "Why 'should I grade [specific card]' beats 'card grading'",
      "The keyword hierarchy I use for every SEO project",
      "Long-tail keywords: the 4-tier system I swear by",
    ],
    hook: "Most people do keywords as one giant flat list and then wonder why they never rank. I use four tiers. And the tier that actually wins — the one that brings people ready to act — is the one most people ignore because the search volume looks too small. Let me show you the whole hierarchy.",
    script: `[SCREEN-SHARE / whiteboard — draw or show the 4 tiers]

Today's the fun one for me. Keyword strategy. This is genuinely something I'm good at, and it's the part of CardSnap I'm most confident about, even while the integrations are half-done.

Here's the mistake almost everyone makes. They open a keyword tool, dump out a list of every term related to their product, sort by search volume, and start at the top. Top of the list for me would be something like "sports cards" or "card grading." Massive volume. And completely useless to me, and here's why: I will never rank for "card grading" — I'm competing with PSA, Beckett, eBay, every card site on earth — and even if I did, the person typing "card grading" isn't ready to do anything. They're browsing. Wrong person, impossible to reach.

So instead I think in four tiers. Let me draw it.

[SHOW the 4-tier pyramid]

Tier 1 — the broad head terms. "Card grading." "Sports card value." Enormous volume, brutal competition, vague intent. I do not target these to rank. I'm aware of them for context, but they are not the plan. Most people spend all their energy here and lose.

Tier 2 — category mid-tail. "Is PSA grading worth it." "How much does card grading cost." More specific, real questions, still competitive but reachable, and the intent is warmer — this person is actively weighing a decision. These are worth content, and they're where I build authority pages.

Tier 3 — the action long-tail. This is the tier that wins for me. "Should I grade my [specific card]." "Is [specific rookie card] worth grading." Lower volume per term — maybe a handful of searches a month each — but look at the intent. That person has a specific card in their hand and they are one click from exactly what CardSnap does. They're not browsing. They're deciding. And there are thousands of these terms, one for every card that matters.

[SHOW an example: "should I grade umbreon vmax 215"]

Tier 4 — the entity-specific pages. This is Tier 3 taken all the way down: a page for one specific card. The Umbreon VMAX page. The exact card, the exact question, the exact answer. Individually tiny traffic. Collectively — across hundreds or thousands of cards — that's the whole game. This is programmatic SEO, and it's tomorrow's video where I show you one of these pages I actually built.

So why do the small tiers beat the big one? Two reasons.

[SHOW: intent vs volume tradeoff]

One, intent. A thousand people searching "card grading" might give me one person who's actually about to grade something. Ten people searching "should I grade this specific card" are ten people about to grade something. The long-tail concentrates intent.

Two, winnability. I can't beat PSA for "card grading." But for "should I grade this one specific 1999 parallel"? There might be no good page on the entire internet. I can own that. And if I own ten thousand of those, I've built something no single broad term could give me.

Here's the principle, portable to any project: don't chase the biggest number, chase the warmest reachable intent. The keyword you can rank for, where the searcher is ready to act, beats the keyword with a hundred times the volume that you'll never rank for and that converts nobody.

[SHOW GSC briefly — which queries are actually showing up]

And I'll back this with data later in the week when we look at Search Console — you'll see that the queries actually bringing impressions are the specific ones, not the broad ones. The data agrees with the strategy. That's the only reason I trust the strategy.

Tomorrow: I take Tier 4 and make it real. I'll walk through the SEO content page I built for one single Pokémon card — the Umbreon VMAX — and show you the structure of programmatic SEO in miniature. That's day five, and that wraps the first stretch of week one.`,
    thumbnailText: "4 TIERS",
    thumbnailDirection:
      "A 4-level pyramid, top level greyed out ('too broad'), bottom level glowing teal ('this wins'). My face bottom-left pointing up at the pyramid. Top bar: '4 TIERS'. Same template.",
    youtubeDescription: `Most people build keywords as one giant flat list sorted by volume — and then never rank. I use four tiers, and the tier that actually wins is the one people ignore because the volume looks too small. In this video I draw the whole hierarchy and explain why "should I grade [specific card]" beats "card grading" every time.

20 years in IT, building AI SaaS solo and in public. The portable principle: don't chase the biggest number, chase the warmest reachable intent. Receipts, not hype — I'll back this with real Search Console data later in the week.

Tomorrow: programmatic SEO in miniature — the page I built for one single Pokémon card.

———
🔗 Full build: [link to videos page]
📬 Validation checklist: [newsletter link]

#buildinpublic #seo #keywords #saas #contentmarketing`,
    reposts: {
      tiktok:
        "Stop sorting keywords by volume. Use 4 tiers. The one that wins is the one everyone ignores because the numbers look 'too small.' 👇 #seo #buildinpublic",
      linkedin:
        "The keyword mistake I see constantly: dump every term into a list, sort by search volume, start at the top. Then wonder why you never rank.\n\nI use four tiers:\n1. Head terms (\"card grading\") — huge volume, brutal competition, vague intent. Aware of them; never target them.\n2. Category mid-tail (\"is PSA grading worth it\") — warmer, reachable, good for authority pages.\n3. Action long-tail (\"should I grade [specific card]\") — low volume each, but the searcher has the item in hand and is one click from converting.\n4. Entity-specific pages — one page per specific item. Tiny traffic each; collectively, the whole game. (This is programmatic SEO.)\n\nThe portable principle: don't chase the biggest number, chase the warmest reachable intent. Building in public, and I back it with real Search Console data.",
      twitter:
        "Keyword strategy in 4 tiers:\n\n1. Head terms — you'll never rank\n2. Mid-tail questions — reachable\n3. \"should I grade THIS card\" — buyer intent\n4. One page per specific item — the whole game\n\nDon't chase volume. Chase warm, reachable intent 🧵",
    },
    hashtags: {
      youtube: ["#buildinpublic", "#seo", "#keywords", "#saas", "#contentmarketing", "#programmaticseo"],
      tiktok: ["#seo", "#buildinpublic", "#marketing", "#startup", "#saas"],
      linkedin: ["#seo", "#contentstrategy", "#buildinpublic", "#marketing"],
      twitter: ["#seo", "#buildinpublic", "#marketing"],
    },
    viralAngle:
      "A clear, drawable framework (the 4-tier pyramid) that contradicts the common 'sort by volume' instinct is highly shareable and saveable — frameworks travel.",
    seoKeywords: [
      "long tail keyword strategy",
      "keyword tiers",
      "programmatic seo keywords",
      "buyer intent keywords",
      "how to pick keywords that rank",
    ],
  },

  {
    number: 6,
    week: "Week 1 — CardSnap",
    workingTitle: "I made an SEO content page for one Pokémon card.",
    titleOptions: [
      "I built a whole webpage for ONE Pokémon card. Here's why.",
      "Programmatic SEO, explained with one Umbreon card",
      "One card, one page, 10,000 times — the SEO play",
      "Why I made a page for a single Umbreon VMAX",
      "The page structure I copy-paste across thousands of cards",
    ],
    hook: "Yesterday I told you the bottom tier of my keyword strategy is one page per specific card. Today I'm going to show you an actual one — the page I built for a single Umbreon VMAX — because 'programmatic SEO' sounds like a buzzword until you see one real page and go, oh, that's it?",
    script: `[SCREEN-SHARE — the Umbreon VMAX page open]

Okay, real quick recap so this lands. Yesterday, the 4-tier keyword thing. The bottom tier — Tier 4 — was "one page for one specific card." I said collectively that's the whole game. Today I'm just going to show you one of those pages so it stops being a concept.

This is the Umbreon VMAX page.

[SHOW the page, scroll slowly from top]

And I'll be honest about why I picked Umbreon to build first — it wasn't strategy, it was that people genuinely search for it a lot and I wanted a card where, if the page worked, I'd actually see something in the data. Pick your first test where you'll get a signal. Don't build your first programmatic page for a card nobody searches.

So here's the structure, top to bottom, and this is the template I reuse for every card.

[SHOW each section as you describe it]

Top: the exact question as a heading. "Is the Umbreon VMAX worth grading?" Not "Umbreon VMAX" — the question. Because that's what people actually type. I learned this the slow way — my first version just had the card name as the title and it went nowhere. The question is the keyword.

Then: a direct answer in the first sentence or two. No throat-clearing. If someone lands here, they get the verdict immediately. This matters more than it used to — when an AI search engine pulls an answer, it grabs the clear one near the top. Bury the answer and you lose both the human and the robot.

Then the supporting stuff: rough value raw versus graded, what condition factors matter for this specific card, the spread. The actual reason behind the answer.

And then — and this is the part that ties it back to the product — a path into CardSnap. "Want this checked on your actual copy? Scan it." The page answers the general question; the app answers it for their specific card in their hand.

[SHOW the template / data structure behind it]

Now here's what makes it "programmatic" and not just "a page I wrote." The structure is fixed. The card-specific data slots in. So in theory I can generate this for the Umbreon, then Charizard, then a thousand others, from the same template plus a data source.

And — receipts, not hype — this is exactly where I have to be careful, and it's the cliffhanger for next week. Generating a thousand pages from one template is powerful and it is also the single thing that nearly killed a different project of mine. There's a line between "programmatic" and "thin templated spam that Google nukes," and I have walked directly off that cliff before. We'll get to that crash — with the real graph — in Week 2.

[SHOW GSC for this page if there's any data]

So the CardSnap lesson: one page, one question, one card, answer first.

But here's the lesson for any SaaS or any content site, because most of you aren't building card tools: programmatic SEO is just "find a question that repeats across thousands of specific things, build one great template, fill it with real data." Cards, cities, job titles, software comparisons, whatever your thing is. The template is easy. The trap — and I'll show you the scar tissue next week — is doing it with thin, samey content and getting flagged.

Tomorrow's the Week 1 recap, and I'm pulling up actual Search Console. It might be near zero. That's still the receipt. Day six.`,
    thumbnailText: "ONE CARD",
    thumbnailDirection:
      "An Umbreon VMAX card on the left, an arrow to a webpage wireframe on the right with 'x1,000' stamped over it. My face bottom-left, slight 'watch this' look. Top bar teal: 'ONE CARD'. Same template.",
    youtubeDescription: `"Programmatic SEO" sounds like a buzzword until you see one real page. So I'm showing you an actual one: the page I built for a single Umbreon VMAX. Question as the headline, answer in the first sentence, real data underneath, and a path into the product — a template I can reuse across thousands of cards.

20 years in IT, building AI SaaS solo and in public. The lesson that applies to any site: programmatic SEO is just one great template filled with real data across thousands of specific questions. The trap is thin, samey content — and I walked off that cliff before. The crash (with the real graph) is next week.

Tomorrow: Week 1 recap with actual Search Console data.

———
🔗 Full build: [link to videos page]
📬 Validation checklist: [newsletter link]

#buildinpublic #seo #programmaticseo #pokemon #saas`,
    reposts: {
      tiktok:
        "I built an entire webpage for ONE Pokémon card. Sounds insane. It's called programmatic SEO and here's the whole structure in 60 seconds. 👇 #seo #pokemon",
      linkedin:
        "\"Programmatic SEO\" is a buzzword until you see one real page. Here's the structure I use for a single specific item (in my case, one Pokémon card):\n\n• The question as the headline — not the item name. \"Is X worth grading?\" is what people type. My first version used just the card name and went nowhere.\n• The answer in the first sentence. No throat-clearing. AI search engines grab the clear answer near the top; bury it and you lose the human AND the robot.\n• The reasoning + real data underneath.\n• A path into the product for their specific case.\n\nThen you template it and fill it with real data across thousands of items. The template is easy. The trap is thin, samey content that gets flagged — I've walked off that cliff before, and I'll show the crash next week. Building in public.",
      twitter:
        "I made a whole webpage for ONE Pokémon card.\n\nNot crazy — it's programmatic SEO:\n\n• Question as the H1 (not the card name)\n• Answer in sentence 1\n• Real data underneath\n• Path into the product\n\nTemplate it x1,000.\n\nThe trap that nearly killed me 🧵",
    },
    hashtags: {
      youtube: ["#buildinpublic", "#seo", "#programmaticseo", "#pokemon", "#saas", "#contentmarketing"],
      tiktok: ["#seo", "#pokemon", "#buildinpublic", "#marketing", "#pokemoncards"],
      linkedin: ["#seo", "#programmaticseo", "#contentstrategy", "#buildinpublic"],
      twitter: ["#seo", "#buildinpublic", "#programmaticseo"],
    },
    viralAngle:
      "The absurd-sounding premise ('I built a webpage for ONE card') is a pattern-interrupt hook, and the cliffhanger about a past crash pulls viewers into the next week.",
    seoKeywords: [
      "programmatic seo example",
      "umbreon vmax worth grading",
      "seo page structure",
      "programmatic seo template",
      "single keyword landing page",
    ],
  },

  {
    number: 7,
    week: "Week 1 — CardSnap",
    workingTitle: "Week 1 recap + what GSC is telling me so far.",
    titleOptions: [
      "7 days of real Search Console data (the honest number)",
      "Week 1 recap: here's what the data actually says",
      "My app's first week of Google data — unfiltered",
      "What 7 days in Search Console really looks like",
      "Near-zero traffic week 1 — and why that's fine",
    ],
    hook: "It's been seven days. Time to pull up Google Search Console and show you the real number — not a curated highlight, the actual graph. And I want to set expectations before I even click: week-one data for a brand new site is almost always near zero, and that is exactly the point of showing it.",
    script: `[SCREEN-SHARE — Google Search Console]

End of week one. Let me open Search Console and we'll look at it together. No prep, no cherry-picking — whatever's on the screen is what you get.

[SHOW the GSC dashboard — impressions, clicks, queries]

For anyone new to this: Google Search Console, GSC, is the free tool that shows you what Google's actually doing with your site — how many times you showed up in search (impressions), how many people clicked, and what they searched. It's the closest thing to ground truth you get for SEO. No guessing.

So here's where CardSnap sits after seven days. [Narrate the real number — impressions, clicks.]

And look, I'll just say it: if you were hoping I'd reveal some hockey-stick first week, that's not this channel. That number is small. Brand new site, Google barely knows it exists, the pages I told you about this week are still getting crawled and considered. That's normal. A brand new site ranking for nothing in week one isn't a failure — it's physics. The clock starts when Google decides to pay attention, not when you hit publish.

[SHOW the Queries tab]

Here's the part I actually care about, and it surprised me a little. Look at the queries that are showing up. [Point them out.] They're the specific, long-tail ones — the Tier 3 and Tier 4 stuff from the keyword video. Not "card grading." The specific questions. So even at near-zero volume, the data is already agreeing with the strategy: the warm, specific, reachable terms are the ones surfacing first. That's a real signal hiding inside a small number, and I'd have missed it if I only looked at the headline impressions.

[SHOW the Pages tab if useful]

So let me recap the whole week honestly, wins and holes.

What's working: the positioning is sharp — "we don't grade your card, we tell you if it's worth grading." The keyword strategy is sound and the early query data backs it. The Umbreon page exists and is the template for scaling.

What's not done: the eBay API and PSA pop data still aren't wired in, so the verdict is softer than it needs to be, so conversions are soft. That's the honest blocker and it hasn't magically fixed itself in a week.

What surprised me: how fast the specific queries showed up versus how completely invisible the broad ones are. It's a tidy little confirmation that chasing volume would've been a waste.

So the CardSnap lesson for week one: don't read the headline number, read the queries. The story's in the detail.

And the lesson for anyone building anything: week one data is almost always too small to mean what you want it to mean — but it's not too small to check direction. Don't ask "is it big yet." Ask "is it pointed the right way." Direction in week one, magnitude later.

Next week we change gears completely, and it's the week I'm honestly most nervous and most excited to show you: movieslike.app. A site I scaled to thousands of pages — and then watched Google wipe out ninety-two percent of its impressions. Real graph, real crash, real root cause. That's the best story I've got. See you day eight.`,
    thumbnailText: "DAY 7 DATA",
    thumbnailDirection:
      "A real-looking GSC line graph (low/flat) filling the frame. My face bottom-left, calm/matter-of-fact — NOT hyped, NOT disappointed. Top bar teal: 'DAY 7 DATA'. A small caption: 'the honest number'. Same template.",
    youtubeDescription: `It's been 7 days, so I'm pulling up the real Google Search Console data for my new app — the actual graph, not a curated highlight. Spoiler: it's a small number, and that's exactly why I'm showing it. A brand new site ranking for almost nothing in week one isn't failure, it's physics.

20 years in IT, building AI SaaS solo and in public. The detail that matters: the queries already showing up are the specific long-tail ones from my keyword strategy — direction is right even when magnitude is tiny. Receipts, not hype.

Next week: movieslike.app — the site I scaled to thousands of pages and then watched Google cut 92% of impressions. Real graph, real crash.

———
🔗 Full build: [link to videos page]
📬 Validation checklist: [newsletter link]

#buildinpublic #seo #searchconsole #saas #solofounder`,
    reposts: {
      tiktok:
        "7 days of real Google data for my new app. The number's tiny — and that's the whole point. Here's the signal hiding inside it. 👇 #buildinpublic #seo",
      linkedin:
        "End of week one for my new app, so I pulled up Search Console and showed the real number on camera. It's small. A brand new site ranking for almost nothing in week one isn't failure — it's physics. The clock starts when Google decides to pay attention, not when you hit publish.\n\nThe part that matters: don't read the headline impressions, read the queries. The terms already surfacing are the specific, long-tail ones from my keyword strategy — not the broad head terms. Tiny volume, but the direction confirms the strategy.\n\nThe portable lesson: week-one data is too small to tell you magnitude, but not too small to tell you direction. Don't ask \"is it big yet.\" Ask \"is it pointed the right way.\" Building in public.",
      twitter:
        "7 days of real Search Console data on my new app.\n\nThe number's tiny. That's fine — week 1 ranking for nothing is physics, not failure.\n\nThe signal: the queries showing up are the SPECIFIC ones I targeted.\n\nDirection now, magnitude later 🧵",
    },
    hashtags: {
      youtube: ["#buildinpublic", "#seo", "#searchconsole", "#saas", "#solofounder", "#indiehackers"],
      tiktok: ["#buildinpublic", "#seo", "#startup", "#saas", "#google"],
      linkedin: ["#seo", "#buildinpublic", "#searchconsole", "#metrics"],
      twitter: ["#buildinpublic", "#seo", "#saas"],
    },
    viralAngle:
      "Showing a deliberately unimpressive real number and reframing it as 'direction over magnitude' is contrarian honesty that builds trust and teases the dramatic crash story next week.",
    seoKeywords: [
      "google search console first week",
      "new website no traffic",
      "how long to rank on google",
      "reading search console queries",
      "seo week one results",
    ],
  },

  // ───────────────────────────────────────────────────────────────
  // WEEK 2 — movieslike.app (the rise-and-fall story)
  // ───────────────────────────────────────────────────────────────
  {
    number: 8,
    week: "Week 2 — movieslike.app",
    workingTitle: "I scaled a site from 10 to 3,600 pages with one automation.",
    titleOptions: [
      "How I went from 10 to 3,600 pages with one script",
      "I automated a site to 3,600 pages. Here's the pipeline.",
      "One automation, 3,600 pages — the setup (before it broke)",
      "Scaling a content site the lazy-genius way",
      "3,600 pages, one person, one pipeline",
    ],
    hook: "I took a website from about ten pages to three thousand six hundred pages using one automation pipeline. One. And next episode I'm going to show you how Google then destroyed it — but today is the rise, before the fall, because you can't understand the crash until you see how the machine that caused it actually worked.",
    script: `[SCREEN-SHARE — movieslike.app, then the pipeline]

This week is a different project: movieslike.app. The idea is simple and honestly kind of great — you loved a movie, you want movies like it, the site gives you a page of similar films with reasons why. "If you liked Heat, here's what to watch next."

And the thing about that idea is it's infinitely repeatable. Every movie is a page. "Movies like X" for thousands of X's. Which is catnip for someone like me, because I don't want to write three thousand pages by hand — I want to build one machine that writes them.

[SHOW the architecture, simply]

So here's the pipeline at a high level — no code dump, just the shape of it. This is part of my Hermes setup, which I'll go deep on in Week 3. For now: there's a list of movies. For each movie, the automation pulls the data, finds similar films, generates a page with the recommendations and the reasoning, and publishes it. Run it across the catalog and you go from ten pages to thousands without me touching each one.

[SHOW the page count / sitemap growing]

And it worked. Mechanically, it absolutely worked. I went from a handful of pages to about three thousand six hundred. The machine did exactly what I built it to do.

Here's where I have to be honest, because this is the setup for the whole crash. At the time, I was thrilled. I thought page count was the win. More pages, more shots on goal, more ways to show up in search. I was watching the number go up and feeling like a genius.

[SHOW your face / talking head briefly]

What I did not appreciate yet — and I'll show you the brutal graph next episode — is that I'd optimized for the wrong number. I built a machine that produced quantity, and I assumed quantity was the goal, and I let it rip across thousands of pages before I'd validated whether even ten of them were good enough to earn their place. I scaled before I validated. Write that one down, because it's the whole mistake in four words.

[SHOW the pipeline output — a generated page]

Look at one of the generated pages. It's... fine. It's got the movie, the recommendations, a "why it fits" blurb for each. And when you look at one page, your brain goes "yeah, that's reasonable." The problem — spoiler — is what happens when three thousand of these pages look structurally identical to a search engine. But I'm getting ahead of myself. That's tomorrow.

So the movieslike lesson: building the automation was the easy and fun part, and being able to do it made me dangerous, because I aimed it before I'd checked the target.

The lesson for anyone building anything: automation multiplies whatever you point it at. If you point it at something validated and good, it multiplies good. If you point it at something thin and unproven — which is what I did — it multiplies the problem three thousand times and hands the bill to Google to deliver. The power to scale is not the same as permission to scale.

Tomorrow is the one I've been building toward. The graph where ninety-two percent of the impressions disappear. It's the best receipt I own. Day eight, done.`,
    thumbnailText: "10 → 3,600",
    thumbnailDirection:
      "Big bold '10 → 3,600' with an upward arrow / stacked pages graphic. My face bottom-left looking pleased-but-ominous. Teal top bar: '10 → 3,600'. Tiny foreshadow caption in amber: 'before the crash'. Same template.",
    youtubeDescription: `I scaled a website from ~10 pages to 3,600 using one automation pipeline. This is the rise — how the machine worked — before next episode's fall, when Google wiped out 92% of the site's impressions.

20 years in IT, building AI SaaS solo and in public. The honest confession: I optimized for page count and assumed quantity was the goal. I scaled before I validated. Automation multiplies whatever you point it at — point it at something thin and it multiplies the problem thousands of times. Receipts, not hype.

Next episode: the 92% crash, with the real Search Console graph.

———
🔗 Full build: [link to videos page]
📬 Validation checklist: [newsletter link]

#buildinpublic #seo #automation #programmaticseo #saas`,
    reposts: {
      tiktok:
        "I scaled a website from 10 pages to 3,600 with ONE automation. It worked perfectly. Then Google destroyed it. This is the 'before.' 👇 #buildinpublic #seo",
      linkedin:
        "I took a site from ~10 pages to 3,600 with one automation pipeline. Mechanically, it worked flawlessly. I was thrilled — I thought page count was the win.\n\nIt wasn't. I'd optimized for the wrong number. I scaled before I validated — built a machine that produced quantity and assumed quantity was the goal, then let it run across thousands of pages before confirming even ten of them were good enough to earn their place.\n\nThe portable lesson: automation multiplies whatever you point it at. Point it at something validated and it multiplies good. Point it at something thin and unproven and it multiplies the problem thousands of times. The power to scale is not the same as permission to scale.\n\nNext: the 92% impression crash, with the real graph. Building in public — failures included.",
      twitter:
        "I scaled a site 10 → 3,600 pages with one automation.\n\nIt worked perfectly.\n\nThat was the problem.\n\nI scaled before I validated. Automation multiplies whatever you point it at — and I pointed it at something thin.\n\nThe 92% crash is next 🧵",
    },
    hashtags: {
      youtube: ["#buildinpublic", "#seo", "#automation", "#programmaticseo", "#saas", "#indiehackers"],
      tiktok: ["#buildinpublic", "#seo", "#automation", "#startup", "#coding"],
      linkedin: ["#buildinpublic", "#automation", "#seo", "#productstrategy"],
      twitter: ["#buildinpublic", "#seo", "#automation"],
    },
    viralAngle:
      "The 'rise before the fall' framing plus the explicit cliffhanger to the 92% crash creates a two-part narrative hook that pulls viewers into the next video.",
    seoKeywords: [
      "programmatic seo automation",
      "scale website pages automation",
      "how to generate thousands of pages",
      "content automation pipeline",
      "movies like app seo",
    ],
  },

  {
    number: 9,
    week: "Week 2 — movieslike.app",
    workingTitle: "Then Google crushed it — 92% impression drop.",
    titleOptions: [
      "Google cut my traffic 92% overnight. Here's the graph.",
      "I lost 92% of my impressions. The real Search Console data.",
      "92% GONE — what a Google penalty actually looks like",
      "The day Google killed my site (with receipts)",
      "From 3,600 pages to 92% gone — the crash, unedited",
    ],
    hook: "This is the graph. Ninety-two percent of my impressions, gone. Not down a bit — gone. I'm going to put the real Search Console screen up and just let the line speak, because almost nobody in this space will show you a failure with actual numbers, and this is the most important thing I'll show you all month.",
    script: `[SCREEN-SHARE — Google Search Console, the crash graph front and center]

Here it is. The one I've been building toward. Let me just put it on screen and stop talking for a second.

[SHOW the GSC impressions graph with the cliff]

That's movieslike.app. See that line? It climbs — that's the 3,600 pages from yesterday doing their thing, impressions building, Google showing my pages to people. And then see that cliff? That's it. That's a ninety-two percent drop in impressions. The site went from being shown in search a lot to being shown almost not at all. Effectively overnight in SEO terms.

Let me sit in that for a second because I think the honesty matters. That was my work. Months of it. The automation, the pipeline I was so proud of, the page count I bragged about to myself — that line going off the cliff is the market's verdict on all of it. And the first time I saw it, my stomach dropped. I genuinely thought something had broken technically — a server issue, a tracking bug, something I could fix. I refreshed it like five times hoping the data was wrong.

It wasn't wrong. The data was fine. The site was the problem.

[SHOW zooming into the date range / the drop]

Now, what a drop like this is NOT: it's usually not a manual "you're banned" hammer from a person at Google. It's an algorithm update deciding that a huge chunk of your pages no longer deserve to be shown. Google pushes these updates regularly, and when one lands on a site full of pages that share a weakness — like, say, three thousand pages built from one template — it doesn't ding a few. It reassesses the whole site. The cliff is Google re-rating everything at once.

[SHOW the affected pages]

And I'll show you — it's not random. It's the programmatic pages. The ones the machine made. My handful of original, hand-made pages held up comparatively. The thousands of auto-generated ones are what cratered. That's a fingerprint. That's Google telling me, in the only language it speaks, exactly which decision was the mistake.

I'm going to save the precise root cause for tomorrow, because it deserves its own episode — "thin and templated content" and what that actually means in practice, beyond the buzzwords. But I didn't want to soften today by jumping straight to the lesson. Today is just the receipt. The crash. The 92%.

[Back to talking head]

Here's what I'll say about why I'm even showing you this. Every other video about building a content site or programmatic SEO shows you the up-and-to-the-right. The launch, the wins, the "here's how I made it work." Almost nobody shows you the cliff. And the cliff is the most useful thing I have. You will learn more from this one graph than from ten success stories, because success has a hundred causes you can't copy and failure usually has one or two you can absolutely avoid.

So the movieslike lesson, the short version, full one tomorrow: I scaled thin content and Google corrected me, hard.

And the lesson for anyone building anything on Google's rails: you are a tenant, not an owner. Your traffic exists at the discretion of an algorithm you don't control, and a single update can take 92% of it in a day. That's not a reason to not build — it's a reason to build things good enough to survive an update, and to never bet the whole company on a channel you rent.

Tomorrow: the root cause. What "templated content got flagged as spam" actually means, and the specific thing I did that triggered it. Day nine — the big one — done.`,
    thumbnailText: "92% GONE",
    thumbnailDirection:
      "The real GSC graph with the dramatic cliff, a bold red downward arrow tracing the drop. My face bottom-left, genuinely stunned/serious expression (not performative — real). Top bar in AMBER (problem episode): '92% GONE'. This is the flagship thumbnail — make it the cleanest of the set. Same template.",
    youtubeDescription: `This is the graph. 92% of my website's impressions — gone, effectively overnight. I put the real Google Search Console screen on camera and let the line speak. Almost nobody in this space shows you a failure with actual numbers. This is the most important thing I'll show you all month.

20 years in IT, building AI SaaS solo and in public. What the crash was: an algorithm update re-rating my entire site, and it was the thousands of auto-generated programmatic pages that cratered while my handful of hand-made pages held up. That fingerprint told me exactly which decision was the mistake.

The portable lesson: on Google's rails you're a tenant, not an owner — build things good enough to survive an update, and never bet everything on a channel you rent. Root cause tomorrow.

———
🔗 Full build: [link to videos page]
📬 Validation checklist: [newsletter link]

#buildinpublic #seo #googlepenalty #searchconsole #saas`,
    reposts: {
      tiktok:
        "This is what losing 92% of your traffic looks like. Real graph, real site, my actual Search Console. Nobody shows you the cliff. Here it is. 👇 #seo #buildinpublic",
      linkedin:
        "This is the graph I've been building toward. 92% of my site's impressions — gone, effectively overnight.\n\nThe first time I saw it, my stomach dropped and I assumed something had broken technically. I refreshed it five times hoping the data was wrong. It wasn't. The data was fine. The site was the problem.\n\nWhat it was: an algorithm update re-rating my whole site at once. And it wasn't random — the thousands of auto-generated programmatic pages cratered, while my handful of hand-made pages held up. That fingerprint told me exactly which decision was the mistake (root cause in my next post).\n\nThe portable lesson: on Google's rails you're a tenant, not an owner. A single update can take 92% of your traffic in a day. Build things good enough to survive an update, and never bet the company on a channel you rent.\n\nMost people only show the up-and-to-the-right. The cliff is more useful. Building in public — failures included.",
      twitter:
        "This is the graph.\n\n92% of my impressions. Gone. Overnight.\n\nI refreshed Search Console 5 times hoping it was a bug. It wasn't. The site was the problem.\n\nAlgorithm update re-rated everything. The auto-generated pages cratered.\n\nYou're a tenant, not an owner 🧵",
    },
    hashtags: {
      youtube: ["#buildinpublic", "#seo", "#googlepenalty", "#searchconsole", "#saas", "#programmaticseo"],
      tiktok: ["#seo", "#buildinpublic", "#google", "#startup", "#fail"],
      linkedin: ["#seo", "#buildinpublic", "#lessonslearned", "#google"],
      twitter: ["#buildinpublic", "#seo", "#googlepenalty"],
    },
    viralAngle:
      "A real, dramatic failure graph (92% drop) shown unedited is the rarest content in the AI/SEO space — the vulnerability is inherently shareable and the '92% GONE' thumbnail is pure stop-scroll.",
    seoKeywords: [
      "google impression drop",
      "92 percent traffic drop",
      "google algorithm update penalty",
      "programmatic seo penalty",
      "site traffic dropped overnight",
    ],
  },

  {
    number: 10,
    week: "Week 2 — movieslike.app",
    workingTitle: "The root cause: my templated copy got flagged as spam.",
    titleOptions: [
      "Why Google flagged my site as spam (the real reason)",
      "'Thin content' — what it actually means, with my example",
      "The exact mistake that triggered my 92% crash",
      "My 'Why it fits' blurb is what killed the site",
      "Templated content: the line between scale and spam",
    ],
    hook: "Yesterday I showed you the 92% crash. Today, the autopsy. The root cause was 'thin, templated content' — and I hate that phrase, because it's a buzzword that doesn't tell you what to actually avoid. So I'm going to show you the specific thing on my pages that did it, in plain English.",
    script: `[SCREEN-SHARE — a movieslike.app generated page, focused on the repeated copy]

Yesterday was the crash. The 92% cliff. Today is the autopsy, and I want to do it properly, because "your content was thin and templated" is the kind of explanation that sounds smart and teaches you nothing. Let me show you what it actually meant on my site.

[SHOW a generated page, point at the "Why it fits" section]

Here's the smoking gun. On every movie page, for each recommendation, there's a little blurb — "Why it fits." That was supposed to be the value. The reasoning. Why "Heat" leads to "Sicario" or whatever.

Now watch what happens when I open three different movie pages side by side.

[SHOW 2-3 pages with structurally identical "Why it fits" copy]

See it? The "Why it fits" blurbs are basically the same shape every time. Same sentence structure, same rhythm, the movie titles and a couple words swapped in and out. To me, building it, each one felt fine — I looked at one page and went "yeah, that reads okay." And that's the trap. You evaluate one page at a time. Google evaluates the pattern across all of them.

And here's the thing that actually surprised me when I dug in: it's not that the content was wrong. The recommendations were mostly reasonable. It's that the content was empty of anything unique. There was no actual reason for those specific pages to exist beyond filling a slot in a template. Three thousand pages, and you could predict what any of them said before reading it. That predictability — that's what "thin" means. Not short. Not inaccurate. Predictable and interchangeable.

[SHOW the contrast — a hand-made page that survived]

Compare it to the pages that survived the crash — the few I made by hand. They've got specific takes, an actual opinion, stuff you couldn't generate from a formula. Google kept those. It dumped the formula ones. The difference isn't effort-per-page in some abstract sense — it's whether the page contains something that exists nowhere else.

So what "templated spam" actually means, in plain English, stripped of the buzzword: a bunch of pages where a machine swapped a few variables into the same skeleton, and none of them say anything a human couldn't have predicted. Google's entire job is to surface the best answer. A page that's interchangeable with three thousand others is, by definition, not the best answer to anything.

[Talking head]

And I'll own the deeper mistake, because it's the real one. The templated copy was a symptom. The disease was that I let the automation write the part that was supposed to be the value. The "Why it fits" reasoning was the entire point of the site — and I handed the most important part to a formula because it was the easiest part to scale. I automated the wrong thing. I should have automated the boring scaffolding and kept the reasoning genuinely varied and real. I did it backwards.

So the movieslike lesson: don't let your automation generate the one thing that's supposed to be your unique value. Scaffold with the machine, but the value has to be real, varied, and worth existing.

And the lesson for anyone building anything with AI right now — and this is more relevant today than when it happened to me, because everyone's mass-generating content with LLMs: if a machine can produce your content by swapping variables into a template, so can everyone else's machine, and the thing has no reason to rank or exist. The bar isn't "is it correct." The bar is "is it unique enough to deserve to exist." AI makes it trivial to produce interchangeable content at scale — which means interchangeable content is now worthless, and the only moat is the part the machine can't fake.

Tomorrow: what I'd actually do differently building programmatic SEO today, knowing all this. The authority episode. I've earned that opinion the expensive way. Day ten, done.`,
    thumbnailText: "WHY IT FIT",
    thumbnailDirection:
      "Three near-identical webpage blurbs side by side with a red circle around the repeated 'Why it fits' text and a 'SPAM?' flag. My face bottom-left, 'here's the culprit' expression. Top bar amber: 'THIN CONTENT'. Same template.",
    youtubeDescription: `Yesterday I showed the 92% crash. Today, the autopsy. The root cause was "thin, templated content" — but that phrase teaches you nothing, so I show you the exact thing on my pages that triggered it: a "Why it fits" blurb that was structurally identical across thousands of pages.

20 years in IT, building AI SaaS solo and in public. The real mistake underneath: I let the automation generate the one thing that was supposed to be the site's unique value, because it was the easiest part to scale. I automated the wrong thing.

The lesson for anyone using AI today: if a machine can produce your content by swapping variables into a template, so can everyone else's — and it has no reason to exist. The only moat is the part the machine can't fake.

Tomorrow: what I'd do differently building programmatic SEO today.

———
🔗 Full build: [link to videos page]
📬 Validation checklist: [newsletter link]

#buildinpublic #seo #aicontent #contentmarketing #saas`,
    reposts: {
      tiktok:
        "Why Google flagged my site as 'spam': every page's key blurb was the SAME shape with words swapped. Looked fine one at a time. Deadly across 3,000. 👇 #seo #ai",
      linkedin:
        "Yesterday: my site lost 92% of impressions. Today: the autopsy.\n\n\"Thin, templated content\" is the official cause — but that phrase teaches you nothing. Here's what it actually meant: every page had a \"Why it fits\" blurb that was structurally identical, with the movie titles swapped in and out. Each page looked fine on its own. Google doesn't evaluate one page — it evaluates the pattern across all of them.\n\n\"Thin\" doesn't mean short or inaccurate. It means predictable and interchangeable. You could guess what any of 3,000 pages said before reading it.\n\nThe real mistake: I let the automation generate the one thing that was supposed to be the value — the reasoning — because it was the easiest part to scale. I automated the wrong thing.\n\nThe lesson, more relevant now than ever: if a machine can produce your content by swapping variables into a template, so can everyone else's machine. AI makes interchangeable content trivial — which makes it worthless. The only moat is the part the machine can't fake. Building in public.",
      twitter:
        "Why Google flagged my site:\n\nEvery page's key blurb was the same shape, words swapped.\n\nLooked fine one at a time. Google sees the pattern across all 3,000.\n\n\"Thin\" = predictable & interchangeable.\n\nI automated the one thing that was supposed to be the value 🧵",
    },
    hashtags: {
      youtube: ["#buildinpublic", "#seo", "#aicontent", "#contentmarketing", "#saas", "#programmaticseo"],
      tiktok: ["#seo", "#ai", "#buildinpublic", "#aicontent", "#google"],
      linkedin: ["#seo", "#aicontent", "#buildinpublic", "#contentstrategy"],
      twitter: ["#seo", "#buildinpublic", "#aicontent"],
    },
    viralAngle:
      "It decodes a vague, widely-feared phrase ('thin templated content') into a concrete visual example, and ties directly to the 2026 anxiety about mass AI-generated content being worthless — highly relevant and saveable.",
    seoKeywords: [
      "what is thin content",
      "templated content google penalty",
      "ai content spam google",
      "why google flagged my content",
      "programmatic seo thin content",
    ],
  },

  {
    number: 11,
    week: "Week 2 — movieslike.app",
    workingTitle: "What I'd do differently building programmatic SEO today.",
    titleOptions: [
      "Programmatic SEO in 2026: what I'd do differently now",
      "If I rebuilt my 3,600-page site today, here's the plan",
      "The programmatic SEO rules I learned the $0 way",
      "How to do programmatic SEO without getting nuked",
      "Scale content without triggering Google — my new playbook",
    ],
    hook: "I scaled a site to 3,600 pages and Google deleted 92% of it. So I've earned the right to have an opinion on how to do programmatic SEO without blowing yourself up. Here's exactly what I'd do differently if I started that same project today.",
    script: `[TALKING HEAD, then screen-share examples]

Quick context if you're just landing here: last few videos, I scaled movieslike.app to 3,600 pages with one automation, Google wiped out 92% of the impressions, and the root cause was thin templated content. Go watch those two if you haven't, the graph tells the story.

Today is the other side. The authority episode. Because I didn't just lose traffic — I bought an opinion, and it cost me months. So here's what I'd actually do differently, starting that exact project over today.

[SHOW a list as you go]

One: validate ten pages before you build three thousand. This is the big one. The whole disaster was that I scaled before I knew if even a handful of pages were good enough to earn their spot. If I did it again, I'd hand-make ten pages, put them up, and wait. Two weeks in Search Console. Do they get impressions? Do they hold? Only then do I let the machine loose. Prove the unit, then multiply the unit. I had this backwards and it's the entire lesson.

Two: automate the scaffolding, write the value. Last video's confession — I let the automation generate the "why it fits" reasoning, which was supposed to be the whole point. Backwards. Today I'd use the machine for the boring stuff — pulling data, building the page structure, the metadata, the internal links — and I'd keep the actual unique insight genuinely varied. Even if that means fewer pages. A hundred pages that each say something beats three thousand that say nothing.

[SHOW a before/after of a page]

Three: every page has to justify its own existence. The test I use now is brutal and simple: if I deleted this page, would anyone or anything be worse off? If the answer's no — if it's interchangeable with a thousand others — it shouldn't exist. Google's asking the same question. I'm just asking it before they do.

Four: stagger the rollout. I dumped 3,600 pages live in a short window. To Google that looks like exactly what it was — a content firehose. Today I'd release in batches, watch each batch's data, and let Google digest. Slower, but you find out you're wrong at page 200 instead of page 3,000.

Five — and this surprised me looking back — I'd build less on rented land in the first place. More on that tomorrow, the SEO-first versus ads-first thing, but the short version is the whole site was a bet on one channel I didn't control.

[Talking head]

Here's the honest meta-point. None of these are clever. They're all just "slow down and validate," dressed up five different ways. The reason I didn't do them isn't that I didn't know better in the abstract — it's that scaling felt like progress and validating felt like waiting, and I have a documented weakness for the dopamine of building over the patience of checking. The automation made it easy to indulge that. Power plus impatience is how you get a 92% cliff.

So the movieslike lesson: prove the unit, then multiply the unit. In that order. Always.

And the lesson for anyone building anything: the constraint that saves you is almost never technical — I could build 3,600 pages, that was easy. The constraint that saves you is the discipline to not use the capability until you've earned the right to. Capability without validation is just a faster way to be wrong.

Tomorrow: the revenue model I'd planned for that site — the AdSense to Mediavine ladder at 50,000 sessions — and whether content-site monetization is even worth chasing. Day eleven, done.`,
    thumbnailText: "DO IT RIGHT",
    thumbnailDirection:
      "Split: left a greyed crashed graph labeled 'what I did', right a healthy stepped graph labeled 'what I'd do'. My face bottom-left, slightly wiser/wry. Teal top bar: 'DO IT RIGHT'. Same template.",
    youtubeDescription: `I scaled a site to 3,600 pages and Google deleted 92% of it — so I've earned an opinion on how to do programmatic SEO without blowing yourself up. Here's exactly what I'd do differently today: validate 10 pages before building 3,000, automate the scaffolding not the value, make every page justify its existence, and stagger the rollout.

20 years in IT, building AI SaaS solo and in public. The honest meta-point: none of these are clever — they're all "slow down and validate." I didn't do them because scaling felt like progress and validating felt like waiting. Capability without validation is just a faster way to be wrong.

Tomorrow: content-site monetization, the AdSense → Mediavine ladder.

———
🔗 Full build: [link to videos page]
📬 Validation checklist: [newsletter link]

#buildinpublic #seo #programmaticseo #saas #contentmarketing`,
    reposts: {
      tiktok:
        "I scaled a site to 3,600 pages and Google deleted 92% of it. Here's what I'd do differently now — rule #1: validate 10 pages before you build 3,000. 👇 #seo",
      linkedin:
        "I scaled a site to 3,600 pages and Google deleted 92% of it. That earns an opinion. Here's what I'd do differently starting that project today:\n\n1. Validate 10 pages before building 3,000. Prove the unit, then multiply it. I had this exactly backwards.\n2. Automate the scaffolding, write the value. I let the machine generate the reasoning — the one thing that was supposed to be unique. Backwards.\n3. Every page must justify its existence: if I deleted it, would anything be worse off? If no, it shouldn't exist.\n4. Stagger the rollout. 3,600 pages at once is a firehose. Batches let you find out you're wrong at page 200, not 3,000.\n\nThe meta-point: none of these are clever. They're all \"slow down and validate.\" I didn't do them because scaling feels like progress and validating feels like waiting. Capability without validation is just a faster way to be wrong. Building in public.",
      twitter:
        "I scaled a site to 3,600 pages. Google deleted 92%.\n\nWhat I'd do differently:\n\n1. Validate 10 pages before building 3,000\n2. Automate scaffolding, WRITE the value\n3. Every page must justify existing\n4. Stagger the rollout\n\nProve the unit, then multiply it 🧵",
    },
    hashtags: {
      youtube: ["#buildinpublic", "#seo", "#programmaticseo", "#saas", "#contentmarketing", "#indiehackers"],
      tiktok: ["#seo", "#buildinpublic", "#marketing", "#startup", "#programmaticseo"],
      linkedin: ["#seo", "#programmaticseo", "#buildinpublic", "#lessonslearned"],
      twitter: ["#seo", "#buildinpublic", "#programmaticseo"],
    },
    viralAngle:
      "The credibility comes from the scar — 'I lost 92%, so here's the playbook' is far more compelling than generic SEO advice, and the rules are saveable/actionable.",
    seoKeywords: [
      "programmatic seo best practices",
      "how to do programmatic seo safely",
      "avoid google penalty programmatic",
      "validate before scaling seo",
      "programmatic seo 2026",
    ],
  },

  {
    number: 12,
    week: "Week 2 — movieslike.app",
    workingTitle: "The revenue model: AdSense → Mediavine at 50K sessions.",
    titleOptions: [
      "How content sites actually make money (the ad ladder)",
      "AdSense to Mediavine: the monetization ladder explained",
      "The 50,000-session threshold that changes everything",
      "What I planned to earn from 3,600 pages",
      "Content site money, honestly: the ad revenue ladder",
    ],
    hook: "Everyone assumes a content site with thousands of pages is a money machine. Let me walk you through the actual monetization ladder I'd planned for movieslike — AdSense, then Mediavine at 50,000 sessions — and the honest math on whether it's even worth chasing. Useful even though, spoiler, I never got there.",
    script: `[SCREEN-SHARE — explainer, ad network pages]

So the plan for movieslike.app was always to monetize with ads. Not a product, not a subscription — display ads against content traffic. And I want to walk through that ladder honestly, because a lot of people building content sites have a fuzzy idea that "traffic equals money" without knowing the actual steps. I'll also tell you why this is partly why the crash hurt — and partly why it didn't hurt as much as you'd think.

[SHOW the ladder as a simple diagram]

Rung one: Google AdSense. This is where basically everyone starts. Low bar to get in, you paste a code snippet, Google fills your pages with ads, you get paid per thousand views. The catch is the pay is low. AdSense RPM — that's revenue per thousand visits — is often just a few dollars. So to make real money on AdSense you need a lot of traffic, and the early money is genuinely tiny. Like, "this won't buy lunch" tiny for a long time.

Rung two: a premium ad network. The big one people aim for is Mediavine. And here's the number that matters and that I had taped to my brain: Mediavine's threshold has historically been around 50,000 sessions a month. A session is basically a visit. Hit roughly 50,000 sessions in a month and you qualify for the premium network, and the RPM jumps a lot — often several times what AdSense pays for the same traffic. Same visitors, multiples more money, just by graduating networks.

[SHOW the math]

So the whole game of a content site like this is: claw your way to 50,000 sessions on the weak AdSense money, then flip to Mediavine and the same traffic suddenly pays properly. That threshold is the milestone the entire business plan orbits around. Everything before 50K is basically building inventory at a loss of your time.

[Talking head]

Now here's the honest part. I never hit 50K. The crash took 92% of impressions, which means the traffic that was supposed to climb toward that threshold went the other way. So in pure "did I make ad money" terms — no, barely anything.

But here's what surprised me about my own reaction, and I think it's the actually useful bit: I wasn't as gutted about the money as you'd expect, and it's because I'd never been counting on it. The ad money was always going to be a someday-maybe. The thing I lost wasn't revenue — it was the traffic on the way to maybe-revenue. And that reframed how I think about content monetization entirely.

So the movieslike lesson: the ad-revenue ladder is real but the bottom rungs pay almost nothing, and there's a hard threshold — call it 50K sessions — before it's worth anything. If your plan is "build content, get ads," you are signing up for a long climb where you make basically nothing until a milestone that most sites never reach.

And the lesson for anyone building anything: be honest about how far away your revenue actually is, and how much has to go right to reach it. My content site's revenue was three things deep — get traffic, hold the traffic, then cross a threshold I didn't control — and every one of those could fail independently. Compare that to a product where someone pays you on day one. Distance-to-revenue is a real risk metric, and ad-funded content is about as far from the money as it gets.

Tomorrow, the natural follow-up: why despite all this I still build SEO-first instead of ads-first or paid-traffic-first — and how that ties to projects that died on distribution, not product. Day twelve, done.`,
    thumbnailText: "50K = $$$",
    thumbnailDirection:
      "A two-rung ladder graphic: bottom rung 'AdSense (pennies)', top rung 'Mediavine (50K sessions)'. A dollar sign at the top. My face bottom-left, explaining. Teal top bar: '50K = $$$'. Same template.",
    youtubeDescription: `Everyone assumes a content site with thousands of pages prints money. Here's the actual monetization ladder I planned for movieslike.app — AdSense at the bottom (pennies), Mediavine at ~50,000 sessions/month (multiples more for the same traffic) — and the honest math on whether it's worth chasing. Spoiler: I never hit 50K because of the crash.

20 years in IT, building AI SaaS solo and in public. The portable lesson: distance-to-revenue is a real risk metric. My ad money was three things deep — get traffic, hold it, cross a threshold I didn't control — and each could fail on its own. Ad-funded content is about as far from the money as it gets.

Tomorrow: why I still build SEO-first anyway.

———
🔗 Full build: [link to videos page]
📬 Validation checklist: [newsletter link]

#buildinpublic #seo #adsense #mediavine #contentmarketing`,
    reposts: {
      tiktok:
        "How content sites ACTUALLY make money: AdSense pays pennies until you hit ~50K sessions and graduate to Mediavine. Most sites never get there. 👇 #seo #blogging",
      linkedin:
        "Everyone assumes a content site with thousands of pages is a money machine. The real monetization ladder:\n\n• AdSense: low bar, paste a snippet — but RPM (revenue per 1,000 visits) is often just a few dollars. The early money is tiny.\n• Mediavine (premium network): historically ~50,000 sessions/month to qualify, then RPM jumps several times for the SAME traffic.\n\nSo the whole game is: climb to 50K on weak AdSense money, then flip networks. Everything before 50K is building inventory at a loss of your time. I never hit it — the crash sent traffic the wrong way.\n\nThe portable lesson: distance-to-revenue is a risk metric. My ad money was three things deep — get traffic, hold it, cross a threshold I didn't control — each able to fail alone. Compare that to a product someone pays for on day one. Building in public.",
      twitter:
        "How content sites actually make money:\n\nAdSense = pennies per 1,000 views\nMediavine = ~50K sessions to qualify, then multiples more\n\nThe whole game is clawing to 50K on weak money first.\n\nMost sites never get there. I didn't.\n\nDistance-to-revenue is a risk metric 🧵",
    },
    hashtags: {
      youtube: ["#buildinpublic", "#seo", "#adsense", "#mediavine", "#contentmarketing", "#blogging"],
      tiktok: ["#seo", "#blogging", "#buildinpublic", "#sidehustle", "#marketing"],
      linkedin: ["#contentmarketing", "#seo", "#buildinpublic", "#monetization"],
      twitter: ["#seo", "#buildinpublic", "#blogging"],
    },
    viralAngle:
      "Demystifying the '50K sessions to Mediavine' threshold gives a concrete, search-relevant number that aspiring content creators actively look up — strong evergreen search intent.",
    seoKeywords: [
      "adsense to mediavine",
      "mediavine 50000 sessions",
      "content site monetization",
      "adsense rpm content site",
      "how content sites make money",
    ],
  },

  {
    number: 13,
    week: "Week 2 — movieslike.app",
    workingTitle: "Why I build SEO-first instead of ads-first.",
    titleOptions: [
      "Why I build SEO-first, not ads-first (after years of failing)",
      "Paid traffic vs SEO: the choice I keep making",
      "The reason my projects die on distribution, not product",
      "SEO-first: my throughline after 5 products",
      "Why I don't pay for traffic (and what I do instead)",
    ],
    hook: "Across five products, I've noticed the same pattern in my failures — they almost never died because the product was bad. They died on distribution. And that one observation is why I build SEO-first instead of ads-first, every time, even after movieslike crashed. Let me explain the throughline.",
    script: `[TALKING HEAD]

This is a step back from movieslike specifically. This is the throughline that connects all five of my products, and honestly it's the most important thing I've figured out about my own pattern of building. It's about distribution.

Let me start with the uncomfortable observation. I've shipped a handful of products now — CardSnap, movieslike, SpamScore, FursBliss, others. And when I look at the ones that didn't work, here's the thing that surprised me when I was honest about it: almost none of them failed because the product was bad. The tech was usually solid. The thing worked. They failed because not enough of the right people ever found out they existed. They died on distribution, not on product.

[SHOW a simple "product vs distribution" framing]

That's a hard thing to internalize, because building is the fun part and it's the part I'm good at. As an IT guy, I can make the thing work. Making the thing work is not my bottleneck. My bottleneck is getting it in front of people, reliably, without burning money. Once I admitted that, the whole question changed from "what should I build" to "how will anyone find this."

So now to the SEO-first versus ads-first choice. There are basically two ways to get people to find you: you rent attention with ads, or you earn it with content that ranks. Ads — Google Ads, Meta, whatever — give you instant traffic, and the second you stop paying, it stops. It's a faucet. SEO is slow, compounding, and a pain, but once a page ranks it brings people for months or years without you paying per click.

And here's why I keep choosing SEO-first despite getting burned by it on movieslike. With ads, for my kind of niche products, the math almost never worked — the cost to acquire a customer was higher than what the customer was worth. I'll go deep on that with SpamScore in a couple weeks, because that's the clearest example. Paid traffic just doesn't fit a low-price niche tool. SEO, when it works, gives you a stream of people who were already searching for exactly your thing, at zero marginal cost.

[Talking head]

Now — you might reasonably say, "but SEO is what just cost you 92% on movieslike." Fair. And here's the nuance, because I've thought about this a lot. The movieslike crash wasn't SEO failing me. It was me doing SEO badly — thin content, no validation. The channel was right for the business. My execution was wrong. Those are different failures, and I'd be drawing the wrong lesson if I concluded "SEO bad, do ads instead." The lesson is "SEO done right," not "abandon SEO."

So the movieslike lesson, connected forward: I build SEO-first because my failures have consistently been distribution failures, and for niche products the paid-traffic math doesn't work, so earned traffic is the only sustainable door. CardSnap is being built SEO-first for exactly this reason — the keyword strategy, the one-page-per-card play, all of it.

And the lesson for anyone building anything: figure out your actual bottleneck before you pick your strategy. Mine is distribution, not product — so I optimize relentlessly for distribution and I refuse to fund growth with paid ads I can't sustain. Your bottleneck might be different. But most builders, especially technical ones, default to polishing the product because it's comfortable, while the real thing killing them is that nobody can find it. Be honest about which problem is actually yours.

Tomorrow: the Week 2 recap — what the whole movieslike rise-and-fall taught me, and how it's directly changing the way I'm building CardSnap right now. Day thirteen, done.`,
    thumbnailText: "DISTRIBUTION",
    thumbnailDirection:
      "Left a glowing product box labeled 'PRODUCT ✓', right a dim crowd labeled 'NOBODY KNOWS', with a big gap between. My face bottom-left, pointed/serious. Teal top bar: 'IT'S DISTRIBUTION'. Same template.",
    youtubeDescription: `Across five products, I noticed the same pattern: my failures almost never died because the product was bad. They died on distribution — not enough of the right people ever found out they existed. That observation is why I build SEO-first instead of ads-first, every time.

20 years in IT, building AI SaaS solo and in public. The nuance on the movieslike crash: that wasn't SEO failing me, it was me doing SEO badly. The channel was right; my execution was wrong. Don't draw "SEO bad" from a bad-execution story.

The portable lesson: figure out your actual bottleneck before you pick your strategy. Most technical builders polish the product because it's comfortable, while the real killer is that nobody can find it.

Tomorrow: Week 2 recap.

———
🔗 Full build: [link to videos page]
📬 Validation checklist: [newsletter link]

#buildinpublic #seo #distribution #saas #marketing`,
    reposts: {
      tiktok:
        "Across 5 products my failures had one thing in common: the product worked, but nobody found it. They died on distribution. That's why I go SEO-first. 👇 #buildinpublic",
      linkedin:
        "Uncomfortable pattern across five products I've shipped: almost none failed because the product was bad. The tech was solid. They failed because not enough of the right people found out they existed. They died on distribution, not product.\n\nThat's hard to internalize when building is the fun part and the part you're good at. As an IT guy, making the thing work isn't my bottleneck — getting it in front of people reliably, without burning money, is.\n\nSo I build SEO-first. For niche products, paid-ad math rarely works (CAC > LTV). SEO is slow and compounding, but earned traffic brings people who were already searching for exactly your thing, at zero marginal cost.\n\nAnd yes — SEO is what cost me 92% on another project. But that was bad execution, not the channel failing. \"SEO done right,\" not \"abandon SEO.\"\n\nThe portable lesson: identify your real bottleneck before picking a strategy. Most technical builders polish the product while the actual killer is discoverability. Building in public.",
      twitter:
        "5 products. Same pattern in the failures:\n\nThe product worked. Nobody found it.\n\nThey died on distribution, not product.\n\nThat's why I build SEO-first — for niche tools, paid ad math doesn't work.\n\nFind your real bottleneck before you pick a strategy 🧵",
    },
    hashtags: {
      youtube: ["#buildinpublic", "#seo", "#distribution", "#saas", "#marketing", "#solofounder"],
      tiktok: ["#buildinpublic", "#seo", "#startup", "#marketing", "#saas"],
      linkedin: ["#distribution", "#seo", "#buildinpublic", "#startups"],
      twitter: ["#buildinpublic", "#seo", "#startups"],
    },
    viralAngle:
      "The blunt admission that products fail on distribution, not quality, challenges the builder ego and resonates hard with technical founders who over-invest in product — a comment-magnet take.",
    seoKeywords: [
      "seo first vs ads first",
      "why startups fail distribution",
      "product vs distribution",
      "organic vs paid traffic startup",
      "distribution problem startup",
    ],
  },

  {
    number: 14,
    week: "Week 2 — movieslike.app",
    workingTitle: "Week 2 recap: what the crash taught me about scaling.",
    titleOptions: [
      "Week 2 recap: the 92% crash, and what it changed",
      "What a 92% crash actually taught me about scaling",
      "The crash is over — here's what I'm doing differently now",
      "Connecting the failure forward to CardSnap",
      "Everything Week 2 taught me, in one video",
    ],
    hook: "Week two was the crash week — the 92% drop, the root cause, the rebuild plan. So let me tie it all together and, more importantly, show you the specific ways this failure is changing how I'm building CardSnap right now. A crash you don't learn from is just a loss. This one's paying off.",
    script: `[TALKING HEAD, occasional screen-share]

End of week two. This was the heavy one — the movieslike rise and fall. Let me recap it tight, and then I want to do the thing that actually matters, which is connect it forward to what I'm building today. Because a failure you don't apply is just a sad story, and I'm not interested in sad stories.

[SHOW a quick recap list]

The arc, fast: I scaled movieslike to 3,600 pages with one automation. I was proud of the page count. Google ran an update, re-rated the whole site, and 92% of the impressions vanished. Root cause: thin, templated content — I'd automated the one part that was supposed to be the unique value. And then I laid out what I'd do differently: validate before scaling, automate scaffolding not value, every page justifies its existence.

That's the week. Now here's the part I care about — what's actually different in CardSnap because of it.

[SHOW CardSnap]

One. Remember the Umbreon page, the one-page-per-card play? Before movieslike, I'd have built the automation first and generated a thousand card pages this week and felt great. After movieslike, I built one page, by hand, and I'm watching the data on that single page before I let any automation near it. That's the "validate the unit before multiplying" lesson, applied directly, this week, to real decisions. The crash literally changed my behavior, not just my vocabulary.

Two. The CardSnap card pages — the value on them is the actual ROI verdict for that specific card, which is genuinely different per card because the numbers are different. That's not a templated "why it fits" blurb. I deliberately made sure the unique value is actually unique this time. Directly because of the movieslike autopsy.

Three. I'm being patient with the GSC data instead of force-scaling. Week one I showed you a near-zero number and didn't panic and didn't dump a thousand pages to juice it. Six months ago, pre-crash, I absolutely would have. The discipline is new and it's bought with movieslike's blood.

[Talking head]

Here's what surprised me most about the whole thing, looking back. The crash didn't make me more cautious in some vague "be careful" way. It gave me a specific, mechanical checklist that I now run before I scale anything. Fear makes you cautious. A good post-mortem makes you precise. Those are really different, and only one of them is useful.

So the movieslike lesson, the whole week in one line: I optimized for quantity, Google corrected me, and I converted that correction into a validation discipline I now apply everywhere.

And the lesson for anyone building anything: your failures are only tuition if you actually extract the lesson and change a behavior. Most people feel bad about a failure, wait for the feeling to pass, and then repeat the exact same pattern with a new project. The crash only pays off if the next thing you build is provably different because of it. Look at your own last failure and ask: what specifically do I do differently now? If the answer is "nothing, but I feel worse," you paid tuition and skipped the class.

Next week is a complete change of energy and honestly my favorite week to show — Hermes, the automation stack. Two Macs, agents running overnight, a Telegram bot that texts me, the whole rig that lets one person run all of this. Most founders literally can't show you this. I can. Day fourteen, done — see you in Week 3.`,
    thumbnailText: "WHAT IT TAUGHT",
    thumbnailDirection:
      "The crash graph faded in the background, foreground a checklist with 3 ticked items. My face bottom-left, reflective/resolved. Teal top bar (recovery, so back to teal not amber): 'WHAT IT TAUGHT'. Same template.",
    youtubeDescription: `Week 2 was the crash week — the 92% drop, the root cause, the rebuild plan. Here I tie it together and show the specific ways this failure is changing how I build CardSnap right now: validating one page before automating thousands, making sure the unique value is actually unique, and staying patient with early data instead of force-scaling.

20 years in IT, building AI SaaS solo and in public. What surprised me most: the crash didn't make me vaguely "more careful" — it gave me a mechanical checklist I run before scaling anything. Fear makes you cautious; a good post-mortem makes you precise.

The portable lesson: failures are only tuition if you change a behavior. If your answer to "what do I do differently now" is "nothing, but I feel worse," you paid tuition and skipped the class.

Next week: the Hermes automation stack.

———
🔗 Full build: [link to videos page]
📬 Validation checklist: [newsletter link]

#buildinpublic #seo #lessonslearned #saas #solofounder`,
    reposts: {
      tiktok:
        "A 92% crash only pays off if you change something. Here are the 3 things I do differently in my new app because of it. 👇 #buildinpublic #seo",
      linkedin:
        "End of my \"crash week\" recap (the site that lost 92% of impressions). The part that matters isn't the post-mortem — it's what actually changed in the product I'm building now:\n\n1. Before, I'd have auto-generated 1,000 pages and felt great. Now I built ONE page by hand and I'm watching its data before any automation touches it. Validate the unit before multiplying it — applied this week, to real decisions.\n2. The unique value on each page is genuinely unique this time (real per-item data, not a templated blurb). Directly from the autopsy.\n3. I'm patient with near-zero early data instead of force-scaling to juice it. New discipline, bought with the crash.\n\nWhat surprised me: the crash didn't make me vaguely \"more careful\" — it gave me a mechanical checklist. Fear makes you cautious; a good post-mortem makes you precise.\n\nThe portable lesson: failures are only tuition if you change a behavior. \"Nothing, but I feel worse\" means you paid and skipped the class. Building in public.",
      twitter:
        "A 92% crash only pays off if you change something.\n\n3 things I now do differently in my new app:\n\n1. Validate 1 page before automating 1,000\n2. Make the unique value actually unique\n3. Stay patient with early data\n\nFear makes you cautious. A post-mortem makes you precise 🧵",
    },
    hashtags: {
      youtube: ["#buildinpublic", "#seo", "#lessonslearned", "#saas", "#solofounder", "#indiehackers"],
      tiktok: ["#buildinpublic", "#seo", "#startup", "#saas", "#lessons"],
      linkedin: ["#lessonslearned", "#buildinpublic", "#seo", "#productstrategy"],
      twitter: ["#buildinpublic", "#seo", "#startups"],
    },
    viralAngle:
      "The 'fear makes you cautious, a post-mortem makes you precise' line is a quotable, screenshot-worthy distinction that elevates a recap into a shareable insight.",
    seoKeywords: [
      "learning from startup failure",
      "post mortem startup",
      "what seo crash taught me",
      "scaling lessons saas",
      "validation discipline",
    ],
  },

  // ───────────────────────────────────────────────────────────────
  // WEEK 3 — Hermes & the automation stack
  // ───────────────────────────────────────────────────────────────
  {
    number: 15,
    week: "Week 3 — Hermes & automation",
    workingTitle: "I run my whole operation from two Macs.",
    titleOptions: [
      "I run my entire SaaS operation from 2 Macs",
      "The 2-Mac setup that builds my products while I sleep",
      "One MacBook, one Mac mini — my whole automation rig",
      "How a solo founder runs 5 products from two computers",
      "My two-Mac automation stack, explained simply",
    ],
    hook: "I run my entire operation — multiple products, content generation, monitoring, the works — off two Macs sitting in my house. A MacBook Air and a Mac mini. That's the whole rig. Today I'll show you the architecture, simply, because this is the part most solo founders can't show you and it's genuinely my unfair advantage.",
    script: `[SCREEN-SHARE / diagram — the two-Mac setup]

New week, completely different energy. The last two weeks were product and SEO. This week is the machine behind all of it: Hermes, my automation stack. And I'm excited about this one because, honestly, this is the most uniquely-me thing I can show you. A solo IT guy running a multi-agent automation rig out of his house is rare footage. Most founders talk about automation. I can actually open the hood.

Let me start with the hardware, because it's almost comically simple.

[SHOW a simple diagram: MacBook Air + Mac mini]

Two computers. One MacBook Air — that's where Hermes lives, Hermes being the name I gave my agent setup, the brain that does the thinking and the heavy lifting. And one Mac mini — that one mostly handles scheduling, the stuff that has to run on a clock whether I'm awake or not. That's it. No cloud servers I'm paying a fortune for, no Kubernetes cluster, no data center. Two consumer Macs and my home internet.

[SHOW the division of labor]

Here's how I think about the split, and this is the useful mental model. The Mac mini is the heartbeat — it runs on a schedule, reliably, always on. Cron jobs, which I'll explain properly tomorrow, but for now just think "tasks that fire at set times." The MacBook Air is the brain — it does the actual work when triggered, the generation, the reasoning, the decisions.

Why two machines instead of one? Honestly, partly it just evolved that way, and I'll be straight about that rather than pretend it was a grand design. But it landed on a real principle: separate the thing that keeps time from the thing that does the work. The mini being always-on and dumb-reliable means my schedule never depends on whether my laptop is open or I'm using it for something else. The laptop being the brain means I can upgrade or fiddle with the smart part without breaking the heartbeat. Reliability and flexibility, split across two boxes.

[Talking head]

And let me kill the intimidation factor, because "multi-agent automation rig" sounds like you need a CS degree and a budget. You don't. The thing that makes this work isn't fancy hardware — it's twenty years of IT instinct about how to make boring infrastructure reliable. Same instincts I used keeping company systems running. The magic isn't the Macs. It's treating my own little operation with the same "it has to just work while I'm not looking" discipline I'd apply to a server room.

Here's what surprised me about building it: the hard part was never the AI. The AI part is almost easy now. The hard part was all the unglamorous plumbing around it — making sure jobs actually run, that failures alert me, that one broken thing doesn't silently take down the rest. That's not AI work. That's sysadmin work. And it turns out sysadmin work is the thing that's actually scarce among people building with AI right now.

So the Hermes lesson: you can run a real multi-product operation on two consumer Macs if you treat it like infrastructure — separate your heartbeat from your brain, and make it reliable before you make it clever.

And the lesson for anyone building anything: the unsexy operational discipline is often the actual moat. Everyone has access to the same AI models I do. Not everyone has the instinct to make a system run unattended without falling over. Your boring skills — the ones you discount because they come easy to you — are frequently your most defensible advantage. Mine is twenty years of "make the unreliable thing reliable."

Tomorrow I open up an actual cron job — what Hermes literally does at night while I'm asleep. Page generation, trend detection, the real tasks. We demystify "AI agents" completely. Day fifteen, done.`,
    thumbnailText: "2 MACS",
    thumbnailDirection:
      "A MacBook Air and a Mac mini side by side with glowing connection lines and small labels 'brain' / 'heartbeat'. My face bottom-left, slightly proud. Teal top bar: '2 MACS'. Subtle 'while I sleep' caption. Same template.",
    youtubeDescription: `I run my entire operation — multiple products, content generation, monitoring — off two Macs in my house: a MacBook Air (the brain, where my Hermes agent setup lives) and a Mac mini (the heartbeat, always-on scheduling). Here's the architecture, explained simply.

20 years in IT, building AI SaaS solo and in public. The mental model: separate the thing that keeps time from the thing that does the work. Reliability on one box, flexibility on the other. And the honest surprise — the hard part was never the AI, it was the unglamorous plumbing: making jobs actually run, alerting on failure, isolating breakage. That's sysadmin work, and it's what's actually scarce among people building with AI.

The portable lesson: your boring skills are often your most defensible moat.

Tomorrow: an actual cron job, opened up.

———
🔗 Full build: [link to videos page]
📬 Validation checklist: [newsletter link]

#buildinpublic #automation #aiagents #solofounder #saas`,
    reposts: {
      tiktok:
        "I run my whole SaaS operation off TWO Macs in my house. A MacBook Air (brain) and a Mac mini (heartbeat). No cloud, no cluster. Here's the rig. 👇 #automation #ai",
      linkedin:
        "I run my entire operation — multiple products, content generation, monitoring — off two consumer Macs in my house. A MacBook Air where my agent setup (Hermes) lives, and an always-on Mac mini for scheduling. No cloud cluster, no data center.\n\nThe mental model that makes it work: separate the thing that keeps time from the thing that does the work. The mini is the heartbeat — dumb-reliable, always on. The laptop is the brain — does the work when triggered. Reliability on one box, flexibility on the other.\n\nThe honest surprise: the hard part was never the AI. The AI is almost easy now. The hard part was the unglamorous plumbing — making jobs actually run, alerting on failure, making sure one broken thing doesn't silently take down the rest. That's sysadmin work, and it turns out it's exactly what's scarce among people building with AI.\n\nThe portable lesson: the boring operational discipline you discount because it comes easy to you is frequently your most defensible moat. Everyone has the same AI models. Not everyone can make a system run unattended without falling over. Building in public.",
      twitter:
        "I run my whole operation off 2 Macs:\n\n• MacBook Air = the brain (agents, generation)\n• Mac mini = the heartbeat (always-on scheduling)\n\nNo cloud cluster. No data center.\n\nThe hard part was never the AI. It was the sysadmin plumbing. That's the moat 🧵",
    },
    hashtags: {
      youtube: ["#buildinpublic", "#automation", "#aiagents", "#solofounder", "#saas", "#indiehackers"],
      tiktok: ["#automation", "#ai", "#buildinpublic", "#tech", "#macmini"],
      linkedin: ["#automation", "#aiagents", "#buildinpublic", "#solofounder"],
      twitter: ["#buildinpublic", "#automation", "#aiagents"],
    },
    viralAngle:
      "The 'I run everything on two Macs in my house' reveal is concrete, tangible, and slightly improbable — it makes ambitious automation feel achievable, which is inherently shareable.",
    seoKeywords: [
      "solo founder automation setup",
      "run saas from home server",
      "mac mini automation",
      "ai agent home setup",
      "indie hacker automation stack",
    ],
  },

  {
    number: 16,
    week: "Week 3 — Hermes & automation",
    workingTitle: "What Hermes actually does every night while I sleep.",
    titleOptions: [
      "What my AI agent does at 3am while I'm asleep",
      "I open up a real cron job — here's the nightly work",
      "My computer builds my business overnight. Here's how.",
      "'AI agents' demystified — a real nightly job, opened up",
      "What actually runs while I sleep (no magic)",
    ],
    hook: "Everyone throws around 'AI agents running while you sleep' like it's magic. It's not magic. So I'm going to open up an actual cron job — a real thing that runs on my Mac at night — and show you exactly what it does, step by step, until the word 'agent' stops sounding mysterious.",
    script: `[SCREEN-SHARE — a terminal / cron job, then the output]

Yesterday I showed you the two-Mac setup. Today I want to open the hood on what actually happens overnight, because "I have AI agents that work while I sleep" is the kind of sentence that sounds like a flex and explains nothing. Let me make it boring and concrete, which is the whole point of this channel.

First, the word "cron." A cron job is just a task your computer runs automatically on a schedule. That's it. "Every night at 3am, run this." It's a decades-old, deeply un-sexy piece of Unix plumbing, and it is the actual heartbeat of my whole operation. Not AI. A scheduler from the 1970s.

[SHOW the crontab or the schedule]

Here's a real one. At a set time overnight, the Mac mini wakes up this job. And the job does a sequence of plain, knowable steps. Let me walk one through.

[SHOW the steps in the script or narrate over the output]

Step one: it goes and gathers fresh data. Depending on the job, that's trends, search data, new content sources — it pulls in what's changed since yesterday. Step two: it hands that to the brain — the Hermes side, the AI part — to actually do something with it. Generate a page. Score an opportunity. Summarize what's worth my attention. Step three: it saves the result somewhere I'll see it. And step four, the one people skip and the one that actually matters: it reports whether it worked or blew up.

[SHOW an example output — a generated page or a log]

So when I wake up, the work is already done. Not because anything magical happened — because at 3am a scheduler ran a script that pulled data, asked a model to process it, and saved the result. If you strip the buzzwords, "AI agent working while I sleep" is "a scheduled script that happens to call an AI model in the middle." The AI is one step in a boring pipeline. The pipeline is the product.

[Talking head]

And I want to be honest about where the difficulty actually is, because I think people imagine the hard part is some clever AI prompt. It isn't. The hard part is everything around the AI step. What happens when the data source is down? What happens when the model returns garbage? What happens when step two fails — does step three run anyway and save nothing, or does the whole thing stop cleanly and tell me? I learned this the annoying way: my early jobs would fail silently, and I'd find out three days later that I had three days of empty output and no idea why. Now every job shouts when it breaks. That's tomorrow's video, actually — the Telegram bot that does the shouting.

Here's the bit that surprised me when I really looked at it. The AI is maybe 10% of the code in these jobs. The other 90% is error handling, retries, checking that the thing actually did what it was supposed to, and logging. The unsexy 90% is what makes it reliable enough to trust unattended. Anyone can write the 10%. The 90% is the job.

So the Hermes lesson: "agents that run while you sleep" is just scheduled scripts that call a model, wrapped in a lot of boring reliability code. Demystify it and you realize you can build it.

And the lesson for anyone building anything with AI: the model is the easy, commoditized part. The durable work — the part that's actually yours — is the plumbing around it that makes it dependable. Everybody can call the same API. Almost nobody wraps it in something that runs unattended for months without quietly breaking. Build the boring 90%. That's where the value hides.

Tomorrow: the Telegram bot that texts me when these jobs run — and when they break. A tangible "the robot pings my phone" moment. Day sixteen, done.`,
    thumbnailText: "WHILE I SLEEP",
    thumbnailDirection:
      "A dark room with a glowing Mac screen showing a terminal/clock at 3:00 AM, code running. My face bottom-left, low-key. Teal top bar: 'WHILE I SLEEP'. Same template.",
    youtubeDescription: `"AI agents running while you sleep" sounds like magic. It isn't. I open up an actual cron job — a task my Mac runs on a schedule overnight — and walk through exactly what it does: gather fresh data, hand it to the AI to process, save the result, and report whether it worked.

20 years in IT, building AI SaaS solo and in public. The honest reveal: the AI is maybe 10% of the code. The other 90% is error handling, retries, checks, and logging — the boring reliability work that makes it trustworthy unattended. My early jobs failed silently and I'd find out days later. Now every job shouts when it breaks.

The portable lesson: the model is the commoditized part. The durable, defensible work is the plumbing around it. Build the boring 90%.

Tomorrow: the Telegram bot that pings my phone.

———
🔗 Full build: [link to videos page]
📬 Validation checklist: [newsletter link]

#buildinpublic #aiagents #automation #cron #saas`,
    reposts: {
      tiktok:
        "What my 'AI agent' actually does while I sleep: a 1970s scheduler runs a script that calls a model and saves the result. That's it. No magic. 👇 #ai #automation",
      linkedin:
        "\"I have AI agents that run while I sleep\" sounds like a flex and explains nothing. Let me make it boring and concrete.\n\nIt's a cron job — a task your computer runs on a schedule (a decades-old Unix tool, not AI). At 3am it: gathers fresh data → hands it to the model to process → saves the result → reports whether it worked or broke.\n\nStrip the buzzwords and \"AI agent working while I sleep\" is \"a scheduled script that calls an AI model in the middle.\" The AI is one step in a boring pipeline. The pipeline is the product.\n\nThe honest part: the AI is ~10% of the code. The other 90% is error handling, retries, validation, and logging. My early jobs failed silently — I'd discover days of empty output with no idea why. Now every job shouts when it breaks.\n\nThe portable lesson: the model is commoditized. The durable work is the plumbing that makes it dependable unattended. Everyone calls the same API. Almost nobody wraps it so it runs for months without quietly breaking. Build the boring 90%. Building in public.",
      twitter:
        "\"AI agents that run while you sleep\" demystified:\n\nA cron job (1970s scheduler) runs a script that:\n1. Gathers data\n2. Calls a model\n3. Saves result\n4. Reports if it broke\n\nThe AI is ~10% of the code. The other 90% is boring reliability plumbing.\n\nThat's the moat 🧵",
    },
    hashtags: {
      youtube: ["#buildinpublic", "#aiagents", "#automation", "#cron", "#saas", "#coding"],
      tiktok: ["#ai", "#automation", "#buildinpublic", "#coding", "#tech"],
      linkedin: ["#aiagents", "#automation", "#buildinpublic", "#engineering"],
      twitter: ["#buildinpublic", "#aiagents", "#automation"],
    },
    viralAngle:
      "Demystifying the overhyped 'AI agents while you sleep' claim with a real, mundane cron job is both contrarian and educational — it makes viewers feel let in on a secret.",
    seoKeywords: [
      "what are ai agents really",
      "cron job automation",
      "ai agent example",
      "automate tasks while you sleep",
      "scheduled ai scripts",
    ],
  },

  {
    number: 17,
    week: "Week 3 — Hermes & automation",
    workingTitle: "The Telegram bot that reports to me.",
    titleOptions: [
      "I built a bot that texts me when my business does something",
      "My robot pings my phone — here's how and why",
      "The Telegram bot running my solo operation",
      "Why every automation I build texts me",
      "A bot reports to me like an employee. Here's the setup.",
    ],
    hook: "I have a bot that texts me. When one of my overnight jobs runs, it pings my phone. When something breaks, it pings my phone. It's the closest thing I have to an employee giving me a status update, and it's almost embarrassingly simple to build. Let me show you.",
    script: `[SCREEN-SHARE — phone with Telegram messages from the bot]

Yesterday I said the most important step in any of my overnight jobs is the one where it tells me whether it worked. Today that's the whole episode, because it's my favorite tangible piece of the whole rig: the Telegram bot that reports to me.

[SHOW actual messages on your phone from the bot]

Look at this. This is my phone. These messages are from my bot. "Job ran, here's what it did." "Found three things worth your attention." "This broke, here's the error." My computer is texting me. And I'll be honest, the first time it worked, it genuinely felt like having hired someone — like there's a diligent little employee that does the overnight shift and leaves me a note in the morning.

Let me explain why Telegram and why this matters more than it looks.

[SHOW the bot setup, simply]

Why Telegram: because it has a dead-simple way for a program to send messages to you. You make a bot, you get a token — think of it as a password that lets your code send messages — and from then on any script can fire a message to your phone with basically one line of code. No app to build, no notification service to wire up. It's the laziest possible way to get a computer to talk to you, and lazy-but-reliable is exactly what you want.

Now why it matters, because this is the real point. Remember my silent-failure horror story from yesterday — jobs breaking and me not finding out for days? The Telegram bot is the fix. An automation you can't see is an automation you can't trust. If a job runs in the night and nobody hears it, you have no idea if your business is actually functioning or quietly dead. The bot turns invisible background work into something I can glance at on my phone over coffee.

[SHOW different types of messages — success, alert, error]

And I've got it tiered. Routine "everything's fine" messages I can skim or ignore. But a failure — something actually broke — that gets a message that's hard to miss. The signal matters more than the noise. Early on I made everything equally loud and I just started ignoring all of it, which defeats the entire purpose. So now the bot is quiet when things are normal and loud when they're not. That tuning took a while to get right.

[Talking head]

Here's what surprised me about building this. I expected the value to be "convenience" — nice to get updates. The actual value turned out to be "trust." Because I can see the operation reporting in, I'm willing to let it run unattended. Without the visibility, I'd be checking everything manually all the time, which would defeat the whole point of automating it. The bot isn't a nice-to-have notification feature. It's the thing that makes hands-off automation psychologically possible.

So the Hermes lesson: every automation should report to you, loudly when it fails. Visibility is what converts "scary background process I have to babysit" into "trusted employee I can leave alone."

And the lesson for anyone building anything automated: you will not trust a system you can't observe, and if you don't trust it you'll babysit it, and if you're babysitting it you haven't actually automated anything — you've just moved the work. Build the reporting before you build the scale. The feedback loop is the feature.

Tomorrow: the tool I'm most proud of — my viral-early-detector. It watches Reddit, Google Trends, and RSS feeds, scores what it finds, and alerts me when something's about to pop. Day seventeen, done.`,
    thumbnailText: "MY ROBOT TEXTS ME",
    thumbnailDirection:
      "A phone screen showing real Telegram messages from the bot (chat bubbles), one in red flagged as an alert. My face bottom-left, slight grin. Teal top bar: 'IT TEXTS ME'. Same template.",
    youtubeDescription: `I have a bot that texts me. When my overnight jobs run, it pings my phone. When something breaks, it pings my phone — loudly. It's the closest thing I have to an employee leaving me a status note in the morning, and it's almost embarrassingly simple to build with Telegram.

20 years in IT, building AI SaaS solo and in public. Why it matters: an automation you can't see is an automation you can't trust. My early jobs failed silently and I'd find out days later. The bot turns invisible background work into something I glance at over coffee. The tuning that mattered: quiet when normal, loud when broken.

The portable lesson: you won't trust a system you can't observe — and if you don't trust it, you babysit it, which means you didn't actually automate anything. Build the reporting before the scale.

Tomorrow: my viral-early-detector.

———
🔗 Full build: [link to videos page]
📬 Validation checklist: [newsletter link]

#buildinpublic #automation #telegram #aiagents #saas`,
    reposts: {
      tiktok:
        "My computer texts me. Every night my jobs ping my phone — and when something breaks, it yells. Closest thing I have to an employee. 👇 #automation #ai #buildinpublic",
      linkedin:
        "I have a bot that texts me. When an overnight job runs, it pings my phone. When something breaks, it pings loudly. The first time it worked it genuinely felt like I'd hired someone for the night shift.\n\nWhy Telegram: it's the laziest reliable way to get a program to message you — make a bot, get a token, send a message in one line of code. No app to build.\n\nWhy it matters more than it looks: an automation you can't see is an automation you can't trust. I used to have jobs fail silently and not find out for days. Now the operation reports in.\n\nThe tuning that mattered: quiet when normal, loud when broken. Early on I made everything equally loud, so I ignored all of it — which defeated the purpose.\n\nThe surprise: I expected the value to be convenience. It was actually trust. Visibility is what makes me willing to let things run unattended.\n\nThe portable lesson: you won't trust a system you can't observe; if you don't trust it, you babysit it; if you're babysitting it, you didn't automate anything — you moved the work. Build the reporting before the scale. Building in public.",
      twitter:
        "My computer texts me.\n\nEvery overnight job pings my phone. Breakages ping LOUDLY.\n\nWhy it matters: an automation you can't see is one you can't trust. And if you don't trust it, you babysit it — so you never actually automated anything.\n\nBuild the reporting before the scale 🧵",
    },
    hashtags: {
      youtube: ["#buildinpublic", "#automation", "#telegram", "#aiagents", "#saas", "#coding"],
      tiktok: ["#automation", "#ai", "#buildinpublic", "#tech", "#coding"],
      linkedin: ["#automation", "#aiagents", "#buildinpublic", "#engineering"],
      twitter: ["#buildinpublic", "#automation", "#telegram"],
    },
    viralAngle:
      "The tangible, slightly delightful 'my computer texts me' moment is concrete and relatable, and the deeper 'visibility = trust = real automation' insight gives it staying power.",
    seoKeywords: [
      "telegram bot notifications",
      "automation alerts telegram",
      "monitor automation jobs",
      "telegram bot python",
      "self hosted automation alerts",
    ],
  },

  {
    number: 18,
    week: "Week 3 — Hermes & automation",
    workingTitle: "My viral-early-detector tool.",
    titleOptions: [
      "I built a tool that detects viral trends early",
      "How I catch trends before they pop (the scoring logic)",
      "My early-warning system for what's about to blow up",
      "The tool that watches Reddit + Trends so I don't have to",
      "Scoring virality before it happens — my detector",
    ],
    hook: "I built a tool that watches Reddit, Google Trends, and a pile of RSS feeds, scores what it finds, and pings me when something looks like it's about to pop. It's basically an early-warning radar for trends — and the scoring logic is simpler than you'd think. Let me walk through how it decides what's worth my attention.",
    script: `[SCREEN-SHARE — the detector's output / alerts]

This is the tool I'm probably most proud of in the whole stack, so I'm excited to show it. I call it my viral-early-detector. The job it does: watch a bunch of places where trends start, score everything it sees, and tell me when something is heating up early enough that I can actually do something about it.

[SHOW the sources it watches]

Let me start with where it looks, because the sources are half the value. It watches Reddit — specific subreddits where my niches live. It watches Google Trends for rising search interest. And it watches a set of RSS feeds — blogs, news, release feeds. The idea is to catch a signal in more than one place, because one Reddit post spiking could be a fluke, but a Reddit spike plus rising search plus a couple of blog mentions — that's a pattern.

[SHOW the scoring, simply]

Now the scoring, and I'll keep this high-level because the exact formula isn't the point and honestly I tweak it constantly. The detector gives each thing a score based on a few signals. How fast is it moving — velocity matters more than raw size, because something going from 10 to 100 is more interesting than something sitting flat at 500. Is it showing up in more than one source — cross-source confirmation bumps the score a lot. And is it relevant to anything I actually build or care about — a viral thing I can't act on is just noise.

Velocity, confirmation, relevance. Those three. It's not machine learning, it's not fancy — it's three sensible signals multiplied together, and that's enough to be genuinely useful.

[SHOW an example alert]

When something scores high enough, I get a Telegram ping — yesterday's bot, doing its job. "Hey, this is moving, it's showing up in two places, it's relevant to you." And then I, the human, decide if it's worth acting on. That's important: the tool doesn't act. It surfaces. The judgment stays with me.

[Talking head]

Here's the honest limitation, because I'm not going to oversell my own favorite toy. It catches a lot of false positives. Plenty of things spike and then die, and the detector will happily flag those too. It's a radar, not a crystal ball — it tells me where to look, not what's true. And I went through a phase where I trusted it too much, chased a couple of "trends" that were nothing, and wasted time. So now I treat its alerts as "worth a 30-second look," not "drop everything." Calibrating my own trust in the tool was as important as building it.

And here's the thing that surprised me: the biggest value isn't catching the big viral wave. It's the small, early, relevant stuff I'd have completely missed because I wasn't looking at that subreddit at 6am. It's not making me trend-chase — it's making sure I don't miss a quiet signal in my own niche while I'm busy building. It widens my attention without costing my attention. That's the actual win.

So the Hermes lesson: a good detection tool surfaces and scores, but leaves the judgment to you — velocity, cross-source confirmation, and relevance are enough to build something genuinely useful without any fancy ML.

And the lesson for anyone building anything: automate the watching, not the deciding. The highest-leverage automations don't make decisions for you — they make sure the right things reach your attention so your decisions are better-informed. Your judgment is the scarce resource; protect it by pointing automation at the gathering, not the choosing. The moment you let the tool decide, you've outsourced the one thing you're actually there for.

Tomorrow: a real debugging war story — the time OpenRouter kept silently overriding my OpenAI routing and broke things in a way that took me way too long to figure out. Engineers, this one's for you. Day eighteen, done.`,
    thumbnailText: "TREND RADAR",
    thumbnailDirection:
      "A radar-screen graphic with blips, one glowing 'rising' blip circled, small icons for Reddit / Trends / RSS feeding in. My face bottom-left, watchful. Teal top bar: 'TREND RADAR'. Same template.",
    youtubeDescription: `I built a tool that watches Reddit, Google Trends, and RSS feeds, scores what it finds, and pings me when something looks like it's about to pop. Here's the scoring logic — and it's simpler than you'd think: velocity (how fast it's moving), cross-source confirmation (showing up in more than one place), and relevance (can I actually act on it).

20 years in IT, building AI SaaS solo and in public. The honest limitation: it catches false positives — it's a radar, not a crystal ball. I went through a phase of trusting it too much and chasing nothing. The real value isn't catching the big wave; it's not missing the quiet, early, relevant signal in my own niche while I'm busy building.

The portable lesson: automate the watching, not the deciding. Your judgment is the scarce resource — point automation at the gathering, not the choosing.

Tomorrow: the OpenRouter debugging war story.

———
🔗 Full build: [link to videos page]
📬 Validation checklist: [newsletter link]

#buildinpublic #automation #trends #aiagents #saas`,
    reposts: {
      tiktok:
        "I built a 'viral radar' — it watches Reddit, Google Trends + RSS, scores what's heating up, and pings me. The scoring is just 3 signals. 👇 #automation #ai #trends",
      linkedin:
        "The automation I'm most proud of: a viral-early-detector. It watches Reddit, Google Trends, and RSS feeds, scores what it sees, and pings me when something's heating up early enough to act on.\n\nThe scoring is simpler than people expect — three signals:\n• Velocity: how fast it's moving (10→100 beats a flat 500)\n• Cross-source confirmation: showing up in multiple places at once\n• Relevance: can I actually act on it, or is it noise\n\nNot ML, not fancy. Three sensible signals, enough to be genuinely useful.\n\nThe honest limitation: false positives everywhere. It's a radar, not a crystal ball. I went through a phase of over-trusting it and chasing nothing. Now its alerts mean \"worth a 30-second look,\" not \"drop everything.\"\n\nThe surprise: the value isn't catching the big wave — it's not missing the quiet, early signal in my niche while I'm heads-down building.\n\nThe portable lesson: automate the watching, not the deciding. Your judgment is the scarce resource — point automation at gathering, not choosing. The moment the tool decides, you've outsourced the one thing you're there for. Building in public.",
      twitter:
        "I built a 'viral radar.' Watches Reddit + Google Trends + RSS, scores it, pings me.\n\nScoring = 3 signals:\n• velocity\n• cross-source confirmation\n• relevance\n\nNot ML. Just sensible.\n\nThe rule: automate the watching, NOT the deciding 🧵",
    },
    hashtags: {
      youtube: ["#buildinpublic", "#automation", "#trends", "#aiagents", "#saas", "#coding"],
      tiktok: ["#automation", "#ai", "#trends", "#buildinpublic", "#tech"],
      linkedin: ["#automation", "#aiagents", "#buildinpublic", "#trends"],
      twitter: ["#buildinpublic", "#automation", "#trends"],
    },
    viralAngle:
      "A 'tool that predicts what goes viral' is inherently magnetic, and the honest deflation ('radar not crystal ball') plus the 'automate watching not deciding' principle keeps it credible and quotable.",
    seoKeywords: [
      "viral trend detection tool",
      "monitor reddit trends automatically",
      "trend scoring algorithm",
      "early trend detection",
      "google trends automation",
    ],
  },

  {
    number: 19,
    week: "Week 3 — Hermes & automation",
    workingTitle:
      "The debugging war story: OpenRouter kept overriding my OpenAI routing.",
    titleOptions: [
      "The bug that took me days: OpenRouter vs my OpenAI routing",
      "A real debugging war story (OpenRouter silently won)",
      "When your AI calls go to the wrong model and you can't tell",
      "The silent override bug that nearly broke me",
      "How I debugged a problem with no error message",
    ],
    hook: "This is a real debugging war story, and it's an ugly one — the kind with no error message, where everything looks fine and nothing works right. OpenRouter kept silently overriding my OpenAI routing, sending my requests somewhere I didn't intend, and it took me embarrassingly long to figure out. If you write code, you know this specific kind of pain.",
    script: `[SCREEN-SHARE — code, configs, logs]

Today's for the engineers, though I'll keep it understandable for everyone because the lesson is universal. This is a debugging war story. A real one, from the stack, and it's the worst kind of bug: no crash, no error, everything appears to work — it's just subtly wrong, and you can't see why.

Let me set it up. Quick background for the non-engineers: when you build with AI, you're calling models over the internet. You can call OpenAI directly, or you can go through a router — I was using OpenRouter, which is a service that sits in the middle and can send your request to different models from different providers. Useful, normally. The router decides where your request actually goes.

[SHOW the config / routing setup]

Here's what was happening. I had it configured — or thought I had it configured — to use a specific OpenAI model for a specific job. I needed that model. The job was tuned for it. But the results coming back were... off. Not broken. Just not what that model should produce. Slightly different tone, slightly different behavior. The kind of wrong that makes you question yourself before you question the tools.

And here's why it was so nasty: there was no error. Nothing failed. No red text, no exception, no alert from my Telegram bot because nothing technically broke. The request went out, a perfectly valid response came back, everything looked green. It was just the wrong model answering, and a response from the wrong model looks exactly like a response from the right model until you look really closely.

[SHOW the debugging process]

So I did what you do, and I'll be honest that I did it in the wrong order at first. I blamed my prompt. Rewrote it three times. Blamed my own code. Combed through it. Assumed I'd made a dumb mistake somewhere in my logic, because that's usually the safe bet. Wasted a good chunk of time being certain the problem was me.

The thing that finally cracked it: I stopped trusting what I thought was happening and started logging what was actually happening. I logged the real response metadata — and there it was. The model that actually answered was not the model I asked for. OpenRouter was overriding my routing. My intended OpenAI route was getting silently superseded by the router's own logic. The request I sent and the request that got fulfilled were different, and nothing in between told me.

[Talking head]

Once I could see it, the fix was straightforward — be explicit and forceful about the routing so the middleman couldn't reinterpret it. But the fix isn't the lesson. The lesson is how long I spent looking in the wrong place because I assumed the error was mine, and because the system gave me zero signal that anything was wrong.

Here's what surprised me, and it's a little humbling: my Telegram bot, the thing I bragged about two days ago for catching failures — it was useless here, because this wasn't a failure. Nothing broke. My whole monitoring setup is built to catch things that crash, and this was a thing that worked perfectly while being wrong. That's a category of problem my tooling didn't cover, and finding it made me add a new kind of check.

So the Hermes lesson: the worst bugs don't throw errors. A silent override, a wrong-but-valid response — those slip past every alarm built for crashes. When something's subtly off, stop theorizing and log what's actually happening, not what you think is happening.

And the lesson for anyone building anything: assume the layer you don't control can betray you silently. I trusted the router to do what I told it. It didn't, and it didn't warn me. Any middleman — a router, an API, a library, a platform — can quietly do something other than what you intended, and the failure mode isn't a crash, it's a plausible wrong answer. Verify the thing actually did what you asked. Don't assume. And when you're stuck, the fastest way out is almost always to replace your assumptions with logs. Day nineteen, done.`,
    thumbnailText: "NO ERROR",
    thumbnailDirection:
      "A green 'everything's fine' checkmark with a tiny red 'wrong model' tag hidden behind it, code in the background. My face bottom-left, frustrated-but-amused. Amber top bar (problem episode): 'NO ERROR, STILL BROKEN'. Same template.",
    youtubeDescription: `A real debugging war story — the worst kind, with no error message. OpenRouter kept silently overriding my OpenAI routing, sending my requests to a different model than I asked for. Nothing crashed, everything looked green, the responses were just subtly wrong. It took me embarrassingly long because I assumed the mistake was mine.

20 years in IT, building AI SaaS solo and in public. What finally cracked it: I stopped trusting what I thought was happening and logged what was actually happening — the response metadata showed the wrong model answered. Humbling note: my failure-alerting bot was useless here, because nothing failed. It worked perfectly while being wrong.

The portable lesson: assume the layer you don't control can betray you silently. Any middleman can quietly do something other than what you intended, and the failure mode is a plausible wrong answer, not a crash. Verify; don't assume.

———
🔗 Full build: [link to videos page]
📬 Validation checklist: [newsletter link]

#buildinpublic #debugging #openai #openrouter #coding`,
    reposts: {
      tiktok:
        "The worst bug has no error message. OpenRouter was silently sending my requests to the WRONG model. Looked fine, worked fine, was wrong. Days lost. 👇 #coding #ai",
      linkedin:
        "A debugging war story — the worst kind, with no error message.\n\nI was calling AI models through OpenRouter (a router that sits between you and the providers). I'd configured a specific OpenAI model for a specific job. The results were subtly off — wrong tone, wrong behavior — but nothing crashed. No error, no exception, no alert. A valid response came back every time. It was just the wrong model answering, and that looks identical to the right one until you look closely.\n\nWhat I did wrong: I blamed my prompt, then my code, then myself. Wasted hours certain the mistake was mine.\n\nWhat cracked it: I stopped trusting what I thought was happening and logged what was actually happening. The response metadata showed a different model than I'd asked for. The router was silently overriding my routing.\n\nHumbling part: my failure-alerting bot was useless — nothing failed. My monitoring caught crashes; this worked perfectly while being wrong.\n\nThe portable lesson: assume the layer you don't control can betray you silently. Any middleman can do something other than what you intended, and the failure mode is a plausible wrong answer, not a crash. Verify it did what you asked. When stuck, replace assumptions with logs. Building in public.",
      twitter:
        "Worst bug = no error message.\n\nOpenRouter was silently sending my requests to the WRONG model. Looked fine. Worked fine. Subtly wrong.\n\nI blamed my prompt, my code, myself — for hours.\n\nThe fix: log what's ACTUALLY happening, not what you think is 🧵",
    },
    hashtags: {
      youtube: ["#buildinpublic", "#debugging", "#openai", "#openrouter", "#coding", "#softwareengineering"],
      tiktok: ["#coding", "#ai", "#buildinpublic", "#debugging", "#tech"],
      linkedin: ["#debugging", "#softwareengineering", "#buildinpublic", "#ai"],
      twitter: ["#buildinpublic", "#coding", "#debugging"],
    },
    viralAngle:
      "Engineers deeply relate to the 'no error, still broken' nightmare, and the specific OpenRouter/OpenAI detail gives it search relevance and credibility that generic debugging stories lack.",
    seoKeywords: [
      "openrouter overriding model",
      "openrouter vs openai routing",
      "debugging no error message",
      "wrong model openrouter",
      "silent failure ai api",
    ],
  },

  {
    number: 20,
    week: "Week 3 — Hermes & automation",
    workingTitle: "How I do Reddit monitoring without the official API.",
    titleOptions: [
      "How I monitor Reddit without the official API",
      "Reddit's public .json trick (the scrappy way)",
      "Watching Reddit without paying for API access",
      "The scrappy solo-founder way to scrape Reddit",
      "No Reddit API? Here's what I do instead.",
    ],
    hook: "Reddit's official API got expensive and restrictive, which is a problem when half my trend-detection depends on watching Reddit. So I do it without the official API — using public .json endpoints and a spoofed user-agent. It's scrappy, it's a little janky, and it's exactly the kind of resourcefulness solo building is actually about.",
    script: `[SCREEN-SHARE — a Reddit URL with .json appended, the raw data]

Today's a scrappy one, and I love the scrappy ones because they're the truest picture of what solo building actually looks like. The polished version of me has elegant API integrations. The real version of me has a clever workaround because the official path got too expensive. This is that.

The setup: a bunch of my trend detection — the radar tool from a couple days ago — depends on watching Reddit. Specific subreddits where my niches live. The obvious way to do that is Reddit's official API. The problem is Reddit's API became expensive and restrictive a while back — they changed the terms in a way that made casual programmatic access a real cost and a real hassle. For a solo guy watching a handful of subreddits, paying up and jumping through the auth hoops felt like a sledgehammer for a thumbtack.

[SHOW the .json trick]

So here's the workaround, and it's almost funny how simple it is. A lot of Reddit pages will hand you their data as structured JSON if you just add ".json" to the end of the URL. Take a subreddit URL, stick ".json" on it, and instead of the webpage you get the raw data — the posts, the scores, the timestamps — in a format my code can read directly. No official API, no key, no billing. It's a public endpoint that's been there the whole time.

[SHOW the user-agent part]

The one catch: if you hit it with a generic, obviously-a-script request, Reddit will often block you or throttle you hard. So I set a user-agent — that's just a label your request carries saying who's asking. I give it a sensible, identifiable one instead of the default scripty-looking one, and that's usually enough to be treated like a normal request rather than getting walled off.

So the whole thing is: public .json endpoint, plus a reasonable user-agent, plus being polite about how often I hit it. That's the entire "system." It feeds the radar, and it costs nothing.

[Talking head]

Now I want to be honest and responsible about this, because there's a line here. This works because it's public data, accessed gently, in small volumes, for my own monitoring. I'm not hammering their servers, I'm not reselling the data, I'm not pretending to be a browser to do anything sketchy. There's a real difference between scrappy resourcefulness and abuse, and the difference is mostly volume and intent. Be a good citizen — light touch, public data, your own use. If you turn this into a firehose you'll deserve the block you get, and honestly you should just pay for the API at that point.

And here's the thing that surprised me about embracing the scrappy approach. For a long time I felt like the "right" way was always the official, paid, proper integration, and that using a workaround was somehow cheating or beneath a real engineer. That's backwards. The scrappy solution kept a useful tool alive that I'd otherwise have killed over cost. Resourcefulness isn't a compromise you settle for — for a solo founder it's frequently the only reason a thing exists at all. The official path would've ended with me deleting the feature.

So the Hermes lesson: when the official door gets expensive, check if there's a public side door — like Reddit's .json endpoints — and use it gently and responsibly. Scrappy and reliable beats proper and dead.

And the lesson for anyone building anything solo: your constraints are not the same as a funded company's, so your solutions shouldn't be either. A big company should pay for the official API — they have the budget and the liability concerns. You, solo, optimizing for survival, should use the cheapest reliable thing that gets the job done without crossing into abuse. Resourcefulness under constraint is a skill, not a shame. The whole game is staying alive long enough to matter, and that means spending money only where you absolutely have to.

That wraps the front half of Week 3. Tomorrow, the recap: build the machine, then let it run — the philosophy behind automating yourself out of the busywork. Day twenty, done.`,
    thumbnailText: ".JSON TRICK",
    thumbnailDirection:
      "A Reddit URL with '.json' highlighted in teal at the end, raw JSON data behind it. My face bottom-left, sly/scrappy grin. Teal top bar: 'NO API NEEDED'. Same template.",
    youtubeDescription: `Reddit's official API got expensive and restrictive — a problem when half my trend detection depends on watching Reddit. So I do it without the official API: public .json endpoints (add ".json" to a Reddit URL and you get structured data) plus a sensible user-agent so I'm not blocked. Scrappy, cheap, and reliable.

20 years in IT, building AI SaaS solo and in public. The responsible caveat: this works because it's public data, accessed gently, in small volumes, for my own monitoring. There's a real line between scrappy resourcefulness and abuse — it's mostly volume and intent. At firehose scale, just pay for the API.

The portable lesson: your constraints aren't a funded company's, so your solutions shouldn't be either. Resourcefulness under constraint is a skill, not a shame. Scrappy and reliable beats proper and dead.

Tomorrow: Week 3 recap — build the machine, then let it run.

———
🔗 Full build: [link to videos page]
📬 Validation checklist: [newsletter link]

#buildinpublic #reddit #automation #scraping #solofounder`,
    reposts: {
      tiktok:
        "Reddit's API got expensive so I skip it: add '.json' to any Reddit URL and you get the raw data. Add a user-agent so you're not blocked. Done. 👇 #coding #buildinpublic",
      linkedin:
        "Reddit's official API became expensive and restrictive — a problem when half my trend detection depends on watching Reddit. So I do it without the official API.\n\nThe workaround, almost funny how simple: a lot of Reddit pages hand you structured JSON if you just add \".json\" to the URL. Posts, scores, timestamps — readable by my code directly. No key, no billing. The one catch: set a sensible user-agent (a label saying who's asking) so you're treated as a normal request, not a blocked script. Plus be polite about frequency. That's the whole system.\n\nThe responsible line: this works because it's public data, accessed gently, in small volumes, for my own monitoring. Scrappy resourcefulness vs. abuse is mostly volume and intent. At firehose scale, pay for the API.\n\nWhat surprised me: I used to feel the \"proper\" paid integration was the only legitimate way, and a workaround was cheating. That's backwards. The scrappy solution kept a useful tool alive I'd otherwise have killed over cost.\n\nThe portable lesson: your constraints aren't a funded company's, so your solutions shouldn't be either. Resourcefulness under constraint is a skill, not a shame. Building in public.",
      twitter:
        "Reddit's API got expensive. So I skip it:\n\nAdd \".json\" to a Reddit URL → raw structured data, no key.\nSet a sensible user-agent → don't get blocked.\nBe polite about frequency.\n\nPublic data, light touch, my own use.\n\nScrappy + reliable > proper + dead 🧵",
    },
    hashtags: {
      youtube: ["#buildinpublic", "#reddit", "#automation", "#scraping", "#solofounder", "#coding"],
      tiktok: ["#coding", "#reddit", "#buildinpublic", "#tech", "#automation"],
      linkedin: ["#buildinpublic", "#automation", "#solofounder", "#resourcefulness"],
      twitter: ["#buildinpublic", "#reddit", "#coding"],
    },
    viralAngle:
      "A concrete, immediately-usable trick (add .json to Reddit URLs) that bypasses a widely-resented paywall is exactly the kind of practical 'I'm stealing this' tip that gets saved and shared.",
    seoKeywords: [
      "reddit json endpoint",
      "reddit without api",
      "scrape reddit free",
      "reddit api alternative",
      "monitor reddit programmatically",
    ],
  },

  {
    number: 21,
    week: "Week 3 — Hermes & automation",
    workingTitle: "Week 3 recap: build the machine, then let it run.",
    titleOptions: [
      "Week 3 recap: build the machine, then let it run",
      "The philosophy behind automating yourself out of the work",
      "What a week of showing my automation stack taught me",
      "Build the machine that builds the thing",
      "How I automated myself out of the busywork",
    ],
    hook: "Week three was the automation week — two Macs, cron jobs, a bot that texts me, a trend radar, a debugging nightmare. Let me tie it together with the philosophy underneath all of it, because the tools aren't the point. The point is building a machine that does the work so I can spend my limited hours on the things only I can do.",
    script: `[TALKING HEAD, occasional screen-share callbacks]

End of week three. This was the automation week, and honestly the most uniquely-me week — the stuff most solo founders can't show because they haven't built it. Let me recap the pieces fast and then get to the philosophy, because the philosophy is the actual content. The tools are just examples of it.

[SHOW a quick recap montage of the week]

The week: two Macs, a brain and a heartbeat. Cron jobs doing real work overnight. A Telegram bot that reports in and yells when things break. A viral-detector that scores trends across Reddit, Trends, and RSS. An ugly silent-override bug that taught me the worst bugs don't throw errors. And the scrappy Reddit .json workaround. Six tools, one operation.

Now the thing underneath all of it. The philosophy is: build the machine, then let it run.

[SHOW the idea simply]

Here's what I mean, and it's a real mindset shift that took me years to internalize. As an IT person, my instinct for two decades was to do the task. Something needs doing, I do it. Reliable, competent, hands-on. But doing the task doesn't scale, because there's one of me and twenty-four hours. The shift is to stop asking "how do I do this task" and start asking "how do I build a thing that does this task without me." That second question is harder and slower up front and it's the only way one person runs five products.

[Talking head]

And I want to be honest about the cost of this philosophy, because there's a trap in it. Building the machine is itself work — sometimes a lot more work than just doing the task once. There were absolutely times where I spent a day automating something that would've taken me ten minutes a week to do by hand, and the math on that never pays off. So the discipline isn't "automate everything." It's "automate the things you'll do over and over, that are boring, and that don't need your judgment." The repetitive, low-judgment, high-frequency stuff. Page generation, monitoring, data gathering. Those are machine work. Deciding what to build, writing the thing that's supposed to be unique, talking to users — that stays human. I learned that line by crossing it the wrong way a few times.

Here's what surprised me most about the whole approach. I expected automation to free up time, and it did. But the bigger thing it freed up was attention. When the machine handles the overnight busywork and the bot tells me only what needs me, I'm not holding all of it in my head all the time. The mental load drops more than the hours do. And for a solo founder, attention is scarcer than time — you can find another hour, you can't easily find more focus. The machine protects my focus, and that turned out to matter more than the hours saved.

So the Hermes lesson, the whole week in one line: build the machine, then let it run — but only automate the repetitive, low-judgment work, and keep the judgment for yourself.

And the lesson for anyone building anything: the highest-leverage question isn't "how do I do this faster," it's "how do I build something that does this without me." But pair it with the discipline to only automate what's worth automating — because building machines for things you do once is just procrastination with extra steps. Automate the boring repetition. Guard your judgment and your attention like the scarce resources they actually are.

Next week is the hardest and most important week of the whole channel, and the one I've been a little nervous to make. SpamScore. A product I built, shipped, validated, got paying customers for — and then killed, on purpose, because it hit the exact wall that's haunted my other projects. That's the thesis of this entire channel, told straight. Day twenty-one — see you in Week 4.`,
    thumbnailText: "LET IT RUN",
    thumbnailDirection:
      "A clean machine/gears graphic running on its own, small icons of the week's 6 tools feeding into it. My face bottom-left, hands-off/relaxed posture. Teal top bar: 'LET IT RUN'. Same template.",
    youtubeDescription: `Week 3 was the automation week — two Macs, cron jobs, a Telegram bot, a trend radar, a debugging nightmare, a scrappy Reddit workaround. Here I tie it together with the philosophy underneath: build the machine, then let it run.

20 years in IT, building AI SaaS solo and in public. The honest cost: building the machine is itself work, and I've wasted days automating things that took ten minutes by hand. The discipline isn't "automate everything" — it's automate the repetitive, low-judgment, high-frequency stuff and keep the judgment human. The surprise: automation freed up attention even more than time, and for a solo founder attention is the scarcer resource.

The portable lesson: the highest-leverage question isn't "how do I do this faster," it's "how do I build something that does this without me" — paired with the discipline to only automate what's worth it.

Next week: SpamScore — the product I built, validated, and killed on purpose. The channel's thesis, told straight.

———
🔗 Full build: [link to videos page]
📬 Validation checklist: [newsletter link]

#buildinpublic #automation #solofounder #productivity #saas`,
    reposts: {
      tiktok:
        "The mindset shift that lets one person run 5 products: stop asking 'how do I do this task' and start asking 'how do I build a thing that does it without me.' 👇 #buildinpublic",
      linkedin:
        "End of my automation week. Six tools — two Macs, cron jobs, a reporting bot, a trend radar, a debugging war story, a scrappy Reddit workaround. But the tools aren't the point. The philosophy is: build the machine, then let it run.\n\nThe mindset shift (took me years as an IT person): stop asking \"how do I do this task\" and start asking \"how do I build a thing that does this task without me.\" Harder and slower up front — and the only way one person runs five products.\n\nThe honest cost: building the machine is itself work. I've spent a full day automating something that took ten minutes a week by hand. That math never pays off. So the discipline isn't \"automate everything\" — it's automate the repetitive, low-judgment, high-frequency stuff (page generation, monitoring, data gathering) and keep the judgment human (what to build, the unique value, talking to users).\n\nThe surprise: automation freed up attention even more than time. When the machine handles busywork and the bot tells me only what needs me, the mental load drops more than the hours do. For a solo founder, attention is scarcer than time.\n\nThe portable lesson: ask \"how do I build something that does this without me\" — but only automate what's worth automating. Building machines for one-off tasks is procrastination with extra steps. Building in public.",
      twitter:
        "The shift that lets one person run 5 products:\n\nStop asking \"how do I do this task.\"\nStart asking \"how do I build a thing that does it without me.\"\n\nBut only automate repetitive, low-judgment work. Automating one-off tasks is procrastination with extra steps 🧵",
    },
    hashtags: {
      youtube: ["#buildinpublic", "#automation", "#solofounder", "#productivity", "#saas", "#indiehackers"],
      tiktok: ["#buildinpublic", "#automation", "#productivity", "#startup", "#saas"],
      linkedin: ["#automation", "#productivity", "#buildinpublic", "#solofounder"],
      twitter: ["#buildinpublic", "#automation", "#productivity"],
    },
    viralAngle:
      "The reframe 'build the machine, then let it run' plus the counter-intuitive admission that automation freed up attention more than time gives a recap real, quotable depth.",
    seoKeywords: [
      "build the machine that builds",
      "automate yourself out of work",
      "solo founder leverage",
      "what to automate vs not",
      "automation philosophy",
    ],
  },

  // ───────────────────────────────────────────────────────────────
  // WEEK 4 — SpamScore & the distribution problem
  // ───────────────────────────────────────────────────────────────
  {
    number: 22,
    week: "Week 4 — SpamScore",
    workingTitle: "I built an email spam-detection SaaS from zero.",
    titleOptions: [
      "I built a real spam-detection SaaS from scratch",
      "The SaaS I shipped: FastAPI, Redis, Supabase, Stripe",
      "A complete SaaS, built solo — here's the stack",
      "I built and shipped SpamScore. Here's what it was.",
      "The product that worked — and I still killed it",
    ],
    hook: "This week is about SpamScore — a product I built from zero, shipped, and got paying customers for. The tech was genuinely solid. And I killed it anyway. Today is the build — what it was and how it worked — because you need to see that it was a real, working product before I tell you why I shut it down.",
    script: `[SCREEN-SHARE — SpamScore product, then the stack]

New week, and this is the one I've been building toward all month. SpamScore. And I want to be clear up front about why this week matters more than the others: SpamScore is the clearest example of the thing this entire channel is about. It was a real product. It worked. It had paying customers. And I killed it on purpose. That combination — built, validated, killed — is the whole thesis, and this week tells it straight.

But today is just the build. You can't understand why I shut something down until you see that it was actually worth taking seriously. So let me show you what SpamScore was.

[SHOW the product]

The idea: email spam detection as a service. You send an email through it, or your system calls it, and it tells you how likely that email is to be flagged as spam — a score — and ideally why. Useful for anyone sending email at scale who doesn't want to land in the junk folder. Real problem, real audience.

[SHOW the stack]

And here's the stack, because I'm proud of the engineering even though the business didn't make it. FastAPI for the backend — that's a Python framework for building APIs, fast and clean. Redis for caching and speed — so repeated work doesn't get recomputed. Supabase for the database and auth — the place user data and accounts live. And Stripe for payments — the same payment tool I'm using in CardSnap now.

That's a complete, legitimate SaaS architecture. Backend, cache, database, auth, payments. This was not a toy. I built the whole thing, solo, end to end, and it ran.

[SHOW it working — a real spam score]

And it worked. You'd run an email through and get a score back. The detection was sound. People signed up. Some of them paid. By every engineering measure, this was a success — I set out to build a working spam-detection SaaS and I built a working spam-detection SaaS.

[Talking head]

Here's the thing I want to plant now and pay off over the next few days, because it's the uncomfortable core of this whole channel. Everything I just described is the part I'm good at. Building it was, relatively speaking, the easy part. I'm an IT guy with twenty years of instinct — give me a clear problem and a stack and I will build you a solid product. That's not where my projects die. SpamScore proves it: the product was fine. The product was never the issue.

What surprised me, building it, was how confident the building made me feel — and how misleading that confidence was. Shipping a working product feels like winning. The dashboard works, payments come in, the thing does what it's supposed to. It is incredibly easy to mistake "I built a working product" for "I have a working business." They are not the same thing, and the gap between them is exactly where SpamScore died. But that's the next few days.

So the SpamScore lesson for today: I built a complete, working, paid SaaS solo — and I want you to sit with the fact that it worked, because it makes everything I'm about to tell you about why I killed it land harder.

And the lesson for anyone building anything: be very careful about what "it works" is measuring. SpamScore worked as a product and failed as a business, and if you only measure the product you'll feel successful right up until you run out of road. The working demo is the start of the question, not the answer to it. Don't let the satisfaction of building blind you to whether anyone can actually be reached and sold.

Tomorrow: the distribution attempts. Reddit ads, Google Ads, the Meta App Review gauntlet — everything I tried to get SpamScore in front of people, and what I learned about paid channels for a niche tool. Day twenty-two, done.`,
    thumbnailText: "IT WORKED",
    thumbnailDirection:
      "The SpamScore product UI with a clean spam score readout, small stack logos (FastAPI/Redis/Supabase/Stripe) along the bottom. My face bottom-left, neutral. Teal top bar: 'IT WORKED' with a small foreshadow caption in amber: 'I killed it anyway'. Same template.",
    youtubeDescription: `This week is SpamScore — a product I built from zero, shipped, and got paying customers for. Today is the build: an email spam-detection SaaS on FastAPI, Redis, Supabase, and Stripe. A complete, legitimate architecture, built solo, end to end — and it worked.

20 years in IT, building AI SaaS solo and in public. Why this matters: you can't understand why I killed it until you see it was a real, working, paid product. The uncomfortable core of this channel — building is the part I'm good at; it's not where my projects die.

The portable lesson: be careful what "it works" is measuring. SpamScore worked as a product and failed as a business. The working demo is the start of the question, not the answer.

Tomorrow: the distribution attempts — Reddit ads, Google Ads, the Meta App Review gauntlet.

———
🔗 Full build: [link to videos page]
📬 Validation checklist: [newsletter link]

#buildinpublic #saas #fastapi #stripe #solofounder`,
    reposts: {
      tiktok:
        "I built a real spam-detection SaaS solo — FastAPI, Redis, Supabase, Stripe. It worked. Paying customers. And I killed it on purpose. Here's the build. 👇 #saas #coding",
      linkedin:
        "This week I'm telling the SpamScore story — the clearest example of what my whole channel is about. A product I built from zero, shipped, and got paying customers for. And killed on purpose.\n\nToday's just the build. The idea: email spam detection as a service — send an email through, get a score and ideally a reason. Real problem, real audience.\n\nThe stack: FastAPI (backend), Redis (caching/speed), Supabase (database + auth), Stripe (payments). A complete, legitimate SaaS architecture, built solo end to end. It ran. People signed up. Some paid. By every engineering measure, a success.\n\nThe uncomfortable core: everything I just described is the part I'm good at. Building was the easy part. That's not where my projects die — the product was never the issue.\n\nWhat surprised me: how confident building it made me feel, and how misleading that confidence was. It's incredibly easy to mistake \"I built a working product\" for \"I have a working business.\" They're not the same, and the gap is exactly where SpamScore died.\n\nThe portable lesson: be careful what \"it works\" is measuring. The working demo is the start of the question, not the answer. Building in public.",
      twitter:
        "I built a real spam-detection SaaS solo.\n\nFastAPI + Redis + Supabase + Stripe. It worked. Paying customers.\n\nI killed it on purpose.\n\nThe product was never the problem — building is the part I'm good at.\n\nDon't confuse \"I built a product\" with \"I have a business\" 🧵",
    },
    hashtags: {
      youtube: ["#buildinpublic", "#saas", "#fastapi", "#stripe", "#solofounder", "#coding"],
      tiktok: ["#saas", "#coding", "#buildinpublic", "#startup", "#tech"],
      linkedin: ["#saas", "#buildinpublic", "#startups", "#engineering"],
      twitter: ["#buildinpublic", "#saas", "#startups"],
    },
    viralAngle:
      "The tension of 'it worked, had paying customers, and I killed it' is a pattern-interrupt that makes people need to know why — it sets up the week's payoff.",
    seoKeywords: [
      "build a saas from scratch",
      "fastapi saas stack",
      "spam detection api",
      "solo founder saas stack",
      "supabase stripe saas",
    ],
  },

  {
    number: 23,
    week: "Week 4 — SpamScore",
    workingTitle:
      "I ran Reddit ads, Google Ads, Meta App Review gauntlet.",
    titleOptions: [
      "I ran every paid channel for my SaaS. Here's what happened.",
      "Reddit ads, Google ads, Meta review — the distribution grind",
      "What I learned spending on ads for a niche SaaS",
      "The Meta App Review gauntlet (and other distribution pain)",
      "I tried to buy my way to customers. It didn't work.",
    ],
    hook: "After SpamScore worked, I tried to get it in front of people the way everyone says to — paid ads. Reddit ads, Google ads, and the Meta App Review gauntlet, which is its own special kind of pain. Today's the distribution grind, and what it taught me about whether you can buy your way to customers for a niche tool.",
    script: `[SCREEN-SHARE — ad dashboards, Meta review screens]

Yesterday I showed you that SpamScore worked — solid product, real stack, paying customers. So the obvious next move, the thing every playbook tells you, is: get it in front of more people. And the fastest way to do that, supposedly, is to pay for it. Ads. So I ran the gauntlet. Let me walk you through what I actually tried and what actually happened, numbers and all.

[SHOW the channels]

Three main fronts. Reddit ads — because my audience, technical people who send email, lives on Reddit. Google ads — to catch people actively searching for spam solutions. And the Meta side, which meant going through Meta's App Review process to be able to advertise and integrate properly. Three channels, three different flavors of difficulty.

[SHOW the Meta App Review experience]

Let me talk about the Meta App Review gauntlet specifically because it's the one people don't warn you about. To do certain things on Meta's platform, you have to submit your app for review — prove what you are, what data you touch, why you need the permissions. And it is a slog. Back and forth, documentation, waiting, getting bounced for things that feel arbitrary, resubmitting. For a solo founder, that review process is a tax paid in days and sanity before you've reached a single customer. I want to be honest that a real chunk of my distribution energy got eaten by just getting permission to distribute, which is a uniquely demoralizing way to lose time.

[SHOW the ad results / spend]

Now the ads themselves. Here's the honest outcome: the numbers didn't work. I'd spend on Reddit and Google to acquire users, and the cost to acquire a paying customer was higher than what that customer was worth to me. That's the whole ballgame in one sentence — it cost more to get a customer than the customer paid. You cannot run a business that way. Every sale loses money. Scaling that doesn't fix it, it accelerates the bleeding.

[Talking head]

And I want to be careful here not to draw the wrong lesson, because it would be easy to say "ads don't work" and that's not it. Ads work fine for lots of businesses. What I learned is more specific: paid acquisition didn't work for this kind of product — a niche tool at a relatively low price point. The math of paid ads needs either a high price per customer or a massive, cheap-to-reach audience, and SpamScore had neither. Spam-conscious email senders are a narrowish, hard-to-target group, and the price point couldn't absorb the cost of buying their attention.

Here's what surprised me, and it stung a little. I went into the ad spend assuming the problem might be my targeting or my ad copy — fixable things, knobs to turn. I spent real effort tuning those. And tuning helped a little, but it never crossed the line from losing money to making money, and at some point I had to accept that no amount of better ad copy fixes a fundamental mismatch between acquisition cost and customer value. I was optimizing the wrong layer. The problem wasn't the ads. The problem was the economics underneath the ads.

So the SpamScore lesson: paid acquisition only works if the customer is worth more than they cost to acquire, and for a niche, low-priced tool, that math frequently just doesn't close — no matter how good your ads are.

And the lesson for anyone building anything: before you spend a dollar on ads, do the brutal arithmetic — what's a customer worth to you, and what will it cost to get one. If the second number is bigger than the first, ads aren't a growth strategy, they're a way to lose money faster. And no amount of creative tuning fixes broken unit economics. Know your numbers before you fund the channel, because the channel will happily take your money either way.

Tomorrow, the hardest episode: why SpamScore actually plateaued, the brutal diagnosis, and why I chose to kill it instead of bleeding money trying to force it. Day twenty-three, done.`,
    thumbnailText: "ADS LOST $",
    thumbnailDirection:
      "Ad platform logos (Reddit/Google/Meta) with a downward money graph, a red 'CAC > LTV' scribble. My face bottom-left, tired/honest. Amber top bar (problem episode): 'ADS LOST MONEY'. Same template.",
    youtubeDescription: `After SpamScore worked, I tried to grow it the way every playbook says — paid ads. Reddit ads, Google ads, and the Meta App Review gauntlet (a slog nobody warns you about). Today's the distribution grind, with the honest outcome: the cost to acquire a paying customer was higher than what that customer was worth. Every sale lost money.

20 years in IT, building AI SaaS solo and in public. The careful lesson: it's not "ads don't work" — it's that paid acquisition didn't work for THIS kind of product, a niche tool at a low price point. The math needs either a high price per customer or a massive cheap-to-reach audience. SpamScore had neither.

What surprised me: I kept tuning targeting and copy, assuming the problem was fixable there. It wasn't. I was optimizing the wrong layer — the problem was the economics underneath the ads.

The portable lesson: before spending a dollar on ads, do the brutal arithmetic — customer value vs. acquisition cost. No creative tuning fixes broken unit economics.

Tomorrow: why I killed it.

———
🔗 Full build: [link to videos page]
📬 Validation checklist: [newsletter link]

#buildinpublic #saas #ads #marketing #solofounder`,
    reposts: {
      tiktok:
        "I ran Reddit ads, Google ads, and the Meta review gauntlet for my SaaS. The result: every customer cost more to get than they paid. You can't run a business like that. 👇",
      linkedin:
        "After SpamScore worked, I did what every playbook says: tried to grow it with paid ads. Reddit, Google, and the Meta App Review gauntlet (a slog nobody warns you about — you pay days and sanity just to get permission to distribute, before reaching a single customer).\n\nThe honest outcome: the cost to acquire a paying customer was higher than what that customer was worth. Every sale lost money. You can't run a business that way — scaling it just accelerates the bleeding.\n\nThe careful lesson, because \"ads don't work\" is wrong: paid acquisition didn't work for THIS kind of product — a niche tool at a low price point. The math of ads needs either a high price per customer or a massive, cheap-to-reach audience. SpamScore had neither.\n\nWhat surprised me: I kept tuning targeting and ad copy, sure the problem was fixable there. Tuning helped a little but never crossed from losing money to making it. I was optimizing the wrong layer — the problem was the economics underneath the ads, not the ads.\n\nThe portable lesson: before you spend a dollar, do the brutal arithmetic — customer value vs. acquisition cost. If the second is bigger, ads are a way to lose money faster. No creative tuning fixes broken unit economics. Building in public.",
      twitter:
        "I ran Reddit ads, Google ads + the Meta review gauntlet for my SaaS.\n\nResult: every customer cost more to acquire than they paid.\n\n\"Ads don't work\" is wrong. The truth: ads don't fix broken unit economics.\n\nDo the arithmetic BEFORE you spend 🧵",
    },
    hashtags: {
      youtube: ["#buildinpublic", "#saas", "#ads", "#marketing", "#solofounder", "#startups"],
      tiktok: ["#saas", "#marketing", "#buildinpublic", "#ads", "#startup"],
      linkedin: ["#marketing", "#saas", "#buildinpublic", "#uniteconomics"],
      twitter: ["#buildinpublic", "#saas", "#marketing"],
    },
    viralAngle:
      "Concrete numbers on a failed paid-ads experiment (CAC > LTV) plus the under-discussed Meta App Review pain make this relatable and useful where most founders only share wins.",
    seoKeywords: [
      "cac higher than ltv",
      "paid ads for saas",
      "meta app review process",
      "reddit ads saas",
      "why ads didn't work startup",
    ],
  },

  {
    number: 24,
    week: "Week 4 — SpamScore",
    workingTitle: "Why SpamScore plateaued.",
    titleOptions: [
      "Why I killed a working SaaS with paying customers",
      "The brutal diagnosis: good product, bad distribution fit",
      "Why SpamScore plateaued — and why I shut it down",
      "Knowing when to quit: the SpamScore decision",
      "I killed it instead of bleeding money. Here's why.",
    ],
    hook: "This is the hardest episode of the month, and the most important. SpamScore had a good product and paying customers, and it plateaued — and I chose to kill it rather than bleed money trying to force it. This is the brutal diagnosis and the quit decision, which is the single thing this whole channel is really about.",
    script: `[TALKING HEAD — this one's mostly you, direct]

This is the episode the whole channel has been building toward. Knowing when to quit. SpamScore.

Let me recap the setup in two sentences. The product was good — solid stack, real spam detection, paying customers. And the distribution didn't work — paid ads cost more than customers were worth, and organic was slow going for a niche tool. So I had a working product that couldn't find a sustainable way to grow. That's a plateau. Not a crash, not a failure of the product. A plateau. And plateaus are actually harder to deal with than crashes, and I want to explain why.

[SHOW a flat-line metaphor or the metrics]

A crash, like movieslike, is obvious. The graph falls off a cliff, you know something's wrong, the decision makes itself. A plateau is insidious. The product works. You have customers. There's a little revenue. Nothing is screaming at you to stop. You can keep going indefinitely, pouring time and a bit of money in, telling yourself the next marketing idea or the next feature will be the unlock. The plateau doesn't kill you. It just quietly eats your time and attention for as long as you'll let it.

And that's the trap I had to be honest with myself about. SpamScore wasn't failing dramatically. It was succeeding just enough to keep me hooked, while not succeeding enough to be worth it. That's the most dangerous state a project can be in — alive enough to justify continuing, dead enough that continuing is a mistake.

[Talking head]

So here's the diagnosis I made, and it was brutal because it wasn't about the product I was proud of. The problem was a distribution fit problem. Spam-conscious email senders are a narrow, hard-to-reach, price-sensitive audience. There was no channel where I could reliably reach them for less than they were worth. Not paid — the ad math didn't close. Not organic at the speed I needed — the niche was too small and too technical to throw off the search volume. The product was fine. The market-and-channel fit underneath it was not, and no amount of more building fixes that.

And then the decision. I killed it. On purpose. While it still had paying customers. And I want to be honest about how that felt, because it did not feel noble or disciplined in the moment — it felt like quitting on something I'd built and was proud of, and that's genuinely hard for me. But here's the reframe that let me do it: continuing to pour myself into SpamScore wasn't loyalty, it was an opportunity cost. Every hour on a plateaued product is an hour not spent on something with a real path. Killing it wasn't giving up on SpamScore. It was refusing to keep paying for a dead road with the time I could spend finding a live one.

What surprised me: the relief. I expected to feel like a failure when I shut it down. Instead I mostly felt lighter, which told me something — if killing a project is a relief rather than a grief, it was already over and I'd just been refusing to admit it. The feeling was data.

So the SpamScore lesson: a good product with no sustainable distribution fit is a plateau, and a plateau is more dangerous than a crash because nothing forces the decision. Sometimes the disciplined move is to kill a working thing because its road is dead, and free yourself for a road that isn't.

And the lesson for anyone building anything: have kill criteria, and decide them before you're emotionally tangled up in the thing. Know in advance what "this isn't working" looks like, so that when you're in the fog of a plateau — product fine, a trickle of revenue, sunk cost whispering — you have a pre-committed line instead of your own hopeful rationalizations. Quitting the right thing at the right time isn't failure. It's the most underrated skill in building, and almost nobody teaches it because it doesn't make an inspiring tweet.

Tomorrow, the lighter close to a heavy week: what I got right in SpamScore that I'm directly using in CardSnap today. Because killing it didn't waste it. Day twenty-four — the most important one. Done.`,
    thumbnailText: "WHEN TO QUIT",
    thumbnailDirection:
      "A flat plateau line (not a crash — deliberately flat) with a hand on a power switch. My face bottom-left, serious and direct, looking at camera. Amber top bar: 'WHEN TO QUIT'. This is a flagship episode — make it strong. Same template.",
    youtubeDescription: `The hardest and most important episode of the month: knowing when to quit. SpamScore had a good product and paying customers — and it plateaued. I chose to kill it rather than bleed money forcing it.

20 years in IT, building AI SaaS solo and in public. Why a plateau is more dangerous than a crash: a crash forces the decision; a plateau succeeds just enough to keep you hooked while not enough to be worth it — the most dangerous state a project can be in. The diagnosis was a distribution-fit problem: a narrow, price-sensitive audience with no channel to reach them profitably. The product was fine; the market-and-channel fit wasn't, and more building doesn't fix that.

What surprised me: the relief. If killing a project is a relief rather than a grief, it was already over. The feeling was data.

The portable lesson: have kill criteria, decided before you're emotionally tangled up. Quitting the right thing at the right time is the most underrated skill in building.

Tomorrow: what I got right in SpamScore that I'm using in CardSnap now.

———
🔗 Full build: [link to videos page]
📬 Validation checklist: [newsletter link]

#buildinpublic #saas #startups #solofounder #whentoquit`,
    reposts: {
      tiktok:
        "I killed a working SaaS that had paying customers. On purpose. Because a plateau is more dangerous than a crash — it keeps you hooked while quietly eating your life. 👇 #startup",
      linkedin:
        "The hardest, most important thing I've learned building: when to quit.\n\nSpamScore had a good product and paying customers — and it plateaued. I killed it on purpose.\n\nWhy a plateau is more dangerous than a crash: a crash is obvious, the decision makes itself. A plateau is insidious. The product works, there's a little revenue, nothing screams stop. You can keep pouring in time forever, sure the next idea is the unlock. It was succeeding just enough to keep me hooked, not enough to be worth it — the most dangerous state a project can be in.\n\nThe brutal diagnosis: a distribution-fit problem. A narrow, price-sensitive, hard-to-reach audience with no channel to reach them for less than they were worth. The product was fine. The fit underneath wasn't — and no amount of more building fixes that.\n\nHow it felt: not noble. Like quitting something I was proud of. The reframe that let me: continuing wasn't loyalty, it was opportunity cost — every hour on a dead road is an hour not on a live one.\n\nThe surprise: relief, not grief. That told me it was already over and I'd been refusing to admit it. The feeling was data.\n\nThe portable lesson: set kill criteria before you're emotionally tangled. Quitting the right thing at the right time is the most underrated skill in building. Building in public.",
      twitter:
        "I killed a working SaaS with paying customers. On purpose.\n\nA plateau is more dangerous than a crash — it succeeds just enough to keep you hooked while quietly eating your time.\n\nThe surprise when I shut it down: relief, not grief.\n\nThe feeling was data 🧵",
    },
    hashtags: {
      youtube: ["#buildinpublic", "#saas", "#startups", "#solofounder", "#whentoquit", "#entrepreneurship"],
      tiktok: ["#startup", "#buildinpublic", "#saas", "#entrepreneur", "#business"],
      linkedin: ["#startups", "#buildinpublic", "#entrepreneurship", "#lessonslearned"],
      twitter: ["#buildinpublic", "#startups", "#saas"],
    },
    viralAngle:
      "The taboo topic — deliberately killing a working, revenue-generating product — plus the 'relief is data' insight makes this the channel's most distinctive, quotable, and emotionally resonant episode.",
    seoKeywords: [
      "when to quit a startup",
      "killing a saas product",
      "startup plateau",
      "knowing when to shut down",
      "kill criteria startup",
    ],
  },

  {
    number: 25,
    week: "Week 4 — SpamScore",
    workingTitle: "What I got right that I'm using in CardSnap today.",
    titleOptions: [
      "What a dead SaaS taught me that I use every day now",
      "Killing SpamScore wasn't a waste — here's what carried over",
      "The SpamScore habits I brought straight into CardSnap",
      "What I got right (even though I shut it down)",
      "Dead product, living lessons: SpamScore → CardSnap",
    ],
    hook: "I killed SpamScore, but I didn't waste it. A bunch of what I got right there I'm using directly in CardSnap today — the Stripe integration, the clear ROI messaging, the fast feedback loops. Killing a product doesn't delete what it taught you. Today's the lighter close to a heavy week: the stuff that carried over.",
    script: `[SCREEN-SHARE — SpamScore and CardSnap side by side]

Yesterday was heavy — the decision to kill SpamScore. Today I want to close the week on the other side of that, because there's a version of "I killed my product" that's all grief, and that's not honest to how this actually works. The truth is killing SpamScore didn't waste it. A lot of what I got right there walked straight into CardSnap. Let me show you the carryover, concretely.

[SHOW the Stripe integration in both]

One: the Stripe integration. I built payments properly in SpamScore — the whole flow, subscriptions, handling the edge cases. That knowledge didn't die with the product. When I put Stripe into CardSnap at scan number five, I wasn't learning payments from scratch, I was reusing hard-won patterns. The second time was dramatically faster and cleaner because the first time taught me where the sharp edges are. A dead product can pay for itself in reusable infrastructure.

Two — and this is the bigger one: clear ROI messaging. SpamScore taught me, partly by struggling with it, how much it matters to tell someone in plain terms what they get. With SpamScore the value was a bit abstract — "avoid the spam folder." With CardSnap I went hard the other way: "we tell you if your card is worth grading." Concrete, dollar-based, instantly understandable. That clarity is a direct reaction to watching abstract value struggle in SpamScore. The failure sharpened how I message.

[SHOW CardSnap's messaging]

Three: fast feedback loops. SpamScore taught me to ship something real, get it in front of people, and watch what actually happens instead of guessing. That habit — build, ship, measure, adjust — is exactly how I'm running CardSnap, just with better discipline now. The validation instinct got stronger because SpamScore showed me what happens when the product's fine but you haven't proven the channel.

[Talking head]

Here's what surprised me, looking at the two products side by side. The technical skills carried over, sure — Stripe, the stack, the patterns. But the more valuable carryover was the judgment. SpamScore didn't just teach me how to build payments; it taught me what to check before I trust a product is going to work. The scar tissue is worth more than the code. I came out of SpamScore a better decision-maker, and that compounds across every project in a way that a specific integration doesn't.

And I think that reframes what "failure" even means for a builder. SpamScore is, by the obvious scoreboard, a failure — I shut it down. But it directly made CardSnap better-built, better-messaged, and better-validated. If I'd never built SpamScore, CardSnap would be worse. So was SpamScore a failure, or was it tuition for the thing I'm building now? I genuinely think it's the second, and I don't say that to make myself feel better — I say it because the evidence is right there in CardSnap's code and copy.

So the SpamScore lesson, closing the week: killing a product doesn't delete what it taught you. The infrastructure, the messaging instincts, and especially the judgment all carry forward. Nothing built with attention is fully wasted.

And the lesson for anyone building anything: stop scoring your projects one at a time. A "failed" project that levels up your skill and judgment is an investment in every project after it. The portfolio compounds even when individual bets don't. The only real waste is failing and extracting nothing — building the thing, shutting it down, and somehow coming out exactly as you went in. Don't do that. Mine the failure for everything it taught you, then put it to work in the next thing.

That closes Week 4 and the SpamScore arc. Next we shift to FursBliss — the product named after my dog — and some cross-project patterns, before the big 30-day wrap. Day twenty-five, done.`,
    thumbnailText: "NOT WASTED",
    thumbnailDirection:
      "SpamScore logo with an arrow carrying labeled pieces ('Stripe', 'ROI messaging', 'feedback loops') over to the CardSnap logo. My face bottom-left, slight upbeat shift after the heavy episodes. Teal top bar: 'NOT WASTED'. Same template.",
    youtubeDescription: `I killed SpamScore — but I didn't waste it. A lot of what I got right walked straight into CardSnap: the Stripe payments integration (built once, reused fast), clear ROI messaging ("we tell you if your card is worth grading" — a direct reaction to SpamScore's more abstract value), and fast feedback loops.

20 years in IT, building AI SaaS solo and in public. The bigger carryover wasn't the code — it was the judgment. SpamScore taught me what to check before trusting a product will work. The scar tissue is worth more than the code.

The portable lesson: stop scoring projects one at a time. A "failed" project that levels up your skill and judgment is an investment in every project after it. The only real waste is failing and extracting nothing.

Next: FursBliss — the product named after my dog.

———
🔗 Full build: [link to videos page]
📬 Validation checklist: [newsletter link]

#buildinpublic #saas #solofounder #lessonslearned #startups`,
    reposts: {
      tiktok:
        "I killed my SaaS but I didn't waste it. The Stripe setup, the messaging, the validation habits — all walked straight into my next product. Failure is tuition. 👇 #buildinpublic",
      linkedin:
        "I killed SpamScore — but I didn't waste it. Closing my hardest week on the honest other side: a lot of what I got right walked straight into CardSnap.\n\n1. Stripe integration: built properly once (subscriptions, edge cases). The second time was dramatically faster — the first taught me where the sharp edges are. A dead product can pay for itself in reusable infrastructure.\n2. Clear ROI messaging: SpamScore's value was abstract (\"avoid the spam folder\"). CardSnap went concrete and dollar-based (\"we tell you if your card is worth grading\") — a direct reaction to watching abstract value struggle.\n3. Fast feedback loops: build, ship, measure, adjust — now with better discipline because SpamScore showed me what happens when the product's fine but the channel's unproven.\n\nThe surprise: the technical skills carried over, but the bigger carryover was judgment. The scar tissue is worth more than the code.\n\nThe portable lesson: stop scoring projects one at a time. A \"failed\" project that levels up your judgment is an investment in every project after it. The only real waste is failing and extracting nothing. Building in public.",
      twitter:
        "I killed my SaaS. I didn't waste it.\n\nWhat walked into my next product:\n• Stripe setup (built once, reused fast)\n• Clear ROI messaging\n• Fast feedback loops\n• Better judgment\n\nThe scar tissue is worth more than the code.\n\nStop scoring projects one at a time 🧵",
    },
    hashtags: {
      youtube: ["#buildinpublic", "#saas", "#solofounder", "#lessonslearned", "#startups", "#indiehackers"],
      tiktok: ["#buildinpublic", "#startup", "#saas", "#entrepreneur", "#lessons"],
      linkedin: ["#lessonslearned", "#buildinpublic", "#startups", "#saas"],
      twitter: ["#buildinpublic", "#startups", "#saas"],
    },
    viralAngle:
      "Reframing a killed product as tuition that demonstrably improved the next one — with concrete carryovers — turns a failure story into an uplifting, shareable lesson about portfolio thinking.",
    seoKeywords: [
      "what failure taught me startup",
      "lessons from failed saas",
      "reusing code between projects",
      "roi messaging saas",
      "stripe integration lessons",
    ],
  },
];
