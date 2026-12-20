# Daily writing reels (@trulyaariya) — on demand

Aariya's spec (3 Nov 2026): one silent 15 s reel per quote she sends in chat, layout = "ONE-SIDED BONDS? / not anymore." master
(3-line title + outline sketch, divider, 2–3 paragraphs, one highlight, "words by — @trulyaariya" tag). Background (Aariya, 3 Nov, replaces the pastel rotation): **beige `beige` #F3EADB or off-white `offwhite` #FAF7F1**, alternating.

Template: tools/soul-reel/src/write/WritingReel.tsx · each reel: src/write/WriteNN.tsx (composition WriteNN).

## Aariya's approved rules (3 Nov, reel 01 "perfect") — apply to every reel
- **Text never animates.** All text is fully visible and still from frame 0. Only the sketch moves (draws itself, then one meaningful colour/motion beat).
- **Text size stays as reel 01:** body Jost 42 px (41 only if it truly can't fit), weight 450, line-height 1.45, paragraph gap 40,
  divider 48 below header, body 50 below divider, signature 46 below body (32 px). Highlight weight 600, vivid marker
  (sage #C3EBA4, blush #FFC4B2, butter #FFDF6E, lavender #D0BEF7). Use `top` (≥ 270) to keep content inside y 280–1500.
- Clean line breaks: no single word alone on the last line; hand-break the closing paragraph with `<br />` at natural pauses if needed.
- **Sketch must be expressive, a visual metaphor of the message**, like reel 01: a row of five outline people, the middle one filled red =
  the one who stands apart. Simple bold idea, readable at phone size, one red/accent element carrying the meaning. Sketch box ~340×200, tightly cropped viewBox.
- **Caption = one single line** (the hook), then the 5 hashtags. Nothing else.
- **Hashtags:** #trulyaariya + 4 checked on hashtag-stat sites (iqhashtags.com etc.): 2 big active topic tags, 1 quote-type niche tag
  (e.g. #introvertquotes), 1 broad (e.g. #selflove). No generic tags like #relatable / #love / #viral.

| # | Title | Background | Sketch | File |
|---|---|---|---|---|
| 1 | BE A / PROUD / introvert. | sage | five people in a row, the middle one in red (odd one out) | writing-01-proud-introvert.mp4 |
| 2 | I RATE / MYSELF / 10/10. | off-white | person facing a standing mirror showing a red 10/10; cards 9, 8, 7 drop behind her (Write02Card) | writing-02-rate-myself.mp4 |
| 2b | RATE MYSELF 10/10. (poem) | beige | STORY FORMAT, not chosen (long poem): stanzas one at a time, breathing warm background, faint score 10→5, red 10/10 at the end | writing-02-rate-myself-story.mp4 |

Next background: beige.

**Framing (Aariya, 5 Nov):** every sentence starts on its own line; lists of steps get one line each (the punch, e.g. "I became a 9.", in weight 600);
long lines broken at natural pauses, never left to wrap; small gaps (8–12 px) between thoughts, 26–34 between paragraphs.
Long quotes still use this card format: go down to 37–40 px and tighten gaps. The signature ALWAYS stays on its own row under the text, never beside a line (Aariya, 5 Nov). See Write02Card.tsx.
Story format (tried 5 Nov, not chosen): title card, then each stanza alone on screen (its lines kept together, centred, 54 px, every row a clean line), fades in, stays to be read (~4.6 s), fades out; soft moving background; signature on the last stanza. See src/write/Write02.tsx.

| 3 | Rate myself — POEM (approved look, 5 Nov) | old book page (reference-2 style) | wide sepia header photo of a girl twirling (slow push-in), EB Garamond 40 px, every poem line whole, red pen strokes under ten/nine/eight/seven, peach highlight on the closing lines, "truly yours, @trulyaariya" | writing-03-always-a-ten.mp4 |

Approved look (5 Nov): Aariya's reference posts — old-page letter with a photo header, book serif, red pen underlines and peach highlights. Source: src/write/Ref2Poem.tsx. Text never animates; only the photo moves.
| 4 | Every life has its battles | old book page | sepia motion-blur street, one still figure (slow push-in); red strokes on contrasts; peach highlight "And no, you are not alone." | writing-04-every-life-has-battles.mp4 |
| 5 | True Diwali | old book page | sepia photo of a woman lighting diyas (slow push-in); straight red underlines; peach highlight "Because that is your true Diwali." | writing-05-true-diwali.mp4 |
| 6 | Not pointing it out (kindness) | old book page | sepia close-up of hands holding a red rose, blurred street (slow push-in); straight red underlines; peach highlight on the last sentence | writing-06-not-pointing-it-out.mp4 |
| 7 | Kahaan tak haarungi Mahadev | old book page | sepia temple, man kneeling before golden-glowing Mahadev (slow push-in); red underlines jeet/himmat/khwaab/hansi; peach highlight on the last line | writing-07-mahadev.mp4 |
| 8 | Children's Day — be that somebody | old book page | man with office bag and boy with cricket bat crossing paths, both looking back (Aariya's image, light sepia, slow push-in); red underlines; peach highlight on the last line | writing-08-childrens-day.mp4 |
| 9 | He was on my side | old book page | Ganga aarti at the ghats (Aariya's image, light sepia, slow push-in); red underlines; peach highlight on the last two lines | writing-09-on-my-side.mp4 |
| 10 | Our paths don't need to cross again | old book page | figure with open arms on a windy mountain top (Aariya's image, slow push-in); 46px body / 50px italic ending; red underlines; peach highlight on the last two lines | writing-10-paths-dont-cross.mp4 |
| 11 | Humanity and kindness cost the least | old book page | young man handing a lollipop to a street child (Aariya's image, slow push-in); red underlines; peach highlight "Ironic, isn't it?" | writing-11-humanity.mp4 |
| 12 | Not okay at any depth of friendship | old book page | friends laughing, one in grayscale hugging her knees (Aariya's image, slow push-in); red underlines red flag/not okay; peach highlight on the ending; + "from my upcoming book, A Self Repaired Soul" under the signature | writing-12-not-okay.mp4 |
| 13 | Nobody can be like my sister | old book page | elder and little sister walking hand in hand at golden hour (Aariya's image, slow push-in); red underlines; peach highlight on the last line; + book line | writing-13-my-sister.mp4 |
| 14 | The richest person on earth | old book page | couple twirling under golden streetlights in the rain (Aariya's image, slow push-in); red underlines; peach highlight on the last line; no book line | writing-14-richest.mp4 |
| 15 | Be the hero of your own story | old book page | man with open arms on a cliff at sunset (Aariya's image, slow push-in); red underlines; peach highlight on the last line; + book line | writing-15-hero.mp4 |
| 16 | Happy Men's Day | old book page | man holding a red balloon at a sunset beach (Aariya's image, slow push-in); red underlines; peach highlight on the ending; no book line | writing-16-mens-day.mp4 |
| 17 | The apology that's never coming | old book page | woman at an open doorway watching someone walk away at sunset (Aariya's image, slow push-in); red underlines; peach highlight on the ending; no book line | writing-17-apology.mp4 |
| 18 | At 30 | old book page (original design kept) | woman balancing barefoot on a branch over a river at sunset (Aariya's image, slow push-in); red underlines; peach highlight on the ending; no book line | writing-18-at-30.mp4 |
| 19 | Left it to the universe | old book page, no image | long story piece in 5 scenes, 36px; red underlines; peach highlight on the last line | writing-19-left-it-to-the-universe.mp4 |
| 20 | The one who stayed | old book page, no image | 44px; opening quote in italics; red underlines; peach highlight on the last two lines; + book line | writing-20-the-one-who-stayed.mp4 |
| 21 | Sometimes I let sadness win | old book page, no image | 43px, centred; red underlines; peach highlight on the last line; no book line | writing-21-sadness-win.mp4 |
| 22 | Labels | old book page, no image | story piece, 38px; red underlines; peach highlight on the last two lines; no book line | writing-22-labels.mp4 |
| 23 | Why do you believe in God | old book page | Kedarnath temple at sunrise (Aariya's image, slow push-in); shayari in big italics; red underlines; peach highlight on the last line; no book line | writing-23-believe-in-god.mp4 |
| 24 | Left alone | old book page, no image | 41px with breathing space between each "Left alone by" line; red underlines; peach highlight on the last line; no book line | writing-24-left-alone.mp4 |
