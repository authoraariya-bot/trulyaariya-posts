// "Labels" (Aariya, 10 Dec) — story piece, no image, no book line — with the book line under the signature — approved old-book-page look (same as Ref2Poem):
// wide sepia motion-blur header photo (slow push-in), EB Garamond, each "I have seen" pair as its own stanza,
// lines broken at natural pauses, red pen strokes on the contrasts, peach highlight on "And no, you are not alone."
import React from "react";
import { AbsoluteFill, continueRender, delayRender, staticFile } from "remotion";



const useFonts21 = () => {
  const [h] = React.useState(() => delayRender("ebg21"));
  React.useEffect(() => {
    const faces = [
      new FontFace("EBG", `url(${staticFile("EBG-400.woff2")})`, { weight: "400" }),
      new FontFace("EBG", `url(${staticFile("EBG-400i.woff2")})`, { weight: "400", style: "italic" }),
    ];
    Promise.all(faces.map((ff) => ff.load())).then((l) => { l.forEach((ff) => document.fonts.add(ff)); continueRender(h); });
  }, [h]);
};

const GHOST = "the evening was quiet and the lamps along the river were lit one by one as she walked home, thinking of letters she had never sent and of the small kindnesses that make a life feel like a home again. ".repeat(14);

// proper straight red underline (Aariya, 6 Nov: "underline should be proper and not a stroke")
const S: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <span style={{ textDecorationLine: "underline", textDecorationColor: "#B8303A", textDecorationThickness: 3, textUnderlineOffset: 7, textDecorationSkipInk: "none" }}>{children}</span>
);
const H: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <span style={{ background: "linear-gradient(transparent 12%, rgba(240,150,110,0.55) 12%, rgba(240,150,110,0.55) 92%, transparent 92%)", borderRadius: 6, padding: "0 6px", margin: "0 -6px" }}>{children}</span>
);

const ST: React.ReactNode[][] = [
  [<span style={{ fontStyle: "italic", fontSize: "1.08em" }}>I always believed the <S>labels</S> someone I loved gave me.</span>],
  [<>They called me “<S>too confrontational</S>.”</>, <>“Someone who makes a <S>big deal out of nothing</S>.”</>, "And slowly, I started believing it."],
  ["Every time something hurt me, I’d stop and ask myself,", <>“Is this really wrong, or am I <S>overthinking</S> again?”</>, <>I began <S>doubting my own feelings</S></>, "before I could even say them out loud."],
  ["Labels are like stickers.", <>They take a second to stick, and <S>years to peel off</S>.</>],
  ["And then the universe sent someone new.", "Someone who listened when I spoke up, and said,", "“You’re not confrontational.", <>You just <S>care enough to say it</S>.”</>],
  [<>And just like that, <S>one kind sentence</S></>, "washed away years of tags."],
];

export const Ref2Labels: React.FC = () => {
  useFonts21();
  return (
    <AbsoluteFill style={{ background: "#EEE8D8" }}>
      <div style={{ position: "absolute", inset: "-40px", padding: "120px 70px", transform: "scaleX(-1)", fontFamily: "Georgia, serif", fontSize: 40, lineHeight: "62px", color: "#3a3226", opacity: 0.035, filter: "blur(1.6px)", textAlign: "justify" }}>{GHOST}</div>
      <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse at 50% 45%, rgba(255,255,255,0) 55%, rgba(120,95,60,0.16) 100%)" }} />
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        <filter id="g"><feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves={2} seed={3} /><feColorMatrix type="matrix" values="0 0 0 0 0.3  0 0 0 0 0.25  0 0 0 0 0.18  0 0 0 0.55 0" /></filter>
        <rect width={1080} height={1920} filter="url(#g)" opacity={0.14} />
      </svg>
      <div style={{ position: "absolute", left: 96, top: 288, width: 848, fontFamily: "EBG", fontSize: 38, lineHeight: 1.32, letterSpacing: -0.4, color: "#141414", whiteSpace: "nowrap" }}>
        {ST.map((st, i) => (
          <div key={i} style={{ marginTop: i ? 18 : 0 }}>{st.map((l, k) => <div key={k}>{l}</div>)}</div>
        ))}
        <div style={{ marginTop: 18, fontStyle: "italic", fontSize: 41, lineHeight: 1.3 }}>
          <div>That’s when I realised the labels they gave me</div>
          <div>were never my reality.</div>
          <div style={{ marginTop: 6 }}><H>They were just their version of me.</H></div>
          <div><H>Never the real one.</H></div>
        </div>
        <div style={{ marginTop: 18, fontSize: 46, fontStyle: "italic", letterSpacing: 0 }}>truly yours, @trulyaariya</div>
      </div>
    </AbsoluteFill>
  );
};
