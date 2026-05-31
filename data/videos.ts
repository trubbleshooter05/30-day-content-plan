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
];
