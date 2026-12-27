import Head from "next/head";
import { useEffect, useRef } from "react";
import { mountJournal } from "../lib/movement-journal";

export default function Home() {
  const container = useRef(null);
  useEffect(() => mountJournal(container.current), []);
  return <>
    <Head>
      <title>RAAHII — The Movement Study</title>
      <meta name="description" content="Open the Minneapolis field journal and explore RAAHII streetwear." />
      <link rel="preload" href="/journal/bouldering.jpg" as="image" />
    </Head>
    <style dangerouslySetInnerHTML={{ __html: styles }} />
<main className="cover-only" ref={container}><section className="journal" id="journal" aria-label="Traveller’s journal">

        <div className="volume"><div className="stage">
          <button className="trigger" aria-expanded="false">
            <span className="binding">
              <span className="cover">
                <span className="folio">Field journal <span>Vol. 001</span></span>
                <strong>RAAHII</strong>
                <span className="plate">
                  <img fetchpriority="high" src="/journal/bouldering.jpg" alt="" />
                  <svg viewBox="0 0 200 200" aria-hidden="true">
                    <path d="M14 190L52 145 43 115 119 98 145 46 184 12" fill="none" stroke="currentColor" strokeDasharray="3 3" />
                    <g fill="currentColor"><circle cx="14" cy="190" r="5"/><circle cx="52" cy="145" r="4"/><circle cx="43" cy="115" r="4"/><circle cx="119" cy="98" r="4"/><circle cx="145" cy="46" r="4"/><circle cx="184" cy="12" r="5"/></g>
                  </svg>
                </span>
                <b>The Movement Study</b>
                <span className="folio">Minneapolis <span>Winter 2026</span></span>
              </span>
              <span className="cover back" aria-hidden="true">
                <span className="folio">RAAHII <span>01 / 01</span></span>
                <span className="quote">Where to put<br/>your feet</span>
                <span className="bars"></span>
                <span className="folio">44°59′ N <span>93°16′ W</span></span>
              </span>
              <span className="edge"></span><span className="edge pages"></span><span className="edge end"></span><span className="edge end bottom"></span>
            </span>
            <span className="hint">Drag to flip ↔</span>
            <span className="openLabel">Open journal ↗</span>
            <span className="closeLabel">← Back to cover</span>
          </button>
          <div className="spread" inert="">
            <img fetchpriority="high" src="/journal/bouldering.jpg" alt="A climber in a RAAHII tee gripping a bouldering hold" />
            <div className="drift" aria-hidden="true"></div>
            <a className="route" href="#shop">
              <div className="chapter">
                <h1>RAAHII</h1>
                <p>Chapter 001 — The Movement Study</p>
                <em>Find your route.</em>
              </div>
            </a>
          </div>
          </div></div>
      </section>
      <section id="shop" tabIndex="-1">
<div className="row"><a href="#journal">↑ Journal</a><a href="#notes">Field Notes ↓</a><span>Collection 01 / 03 pieces</span><button data-bag="">Bag (<span className="count">0</span>)</button></div>
<h2>Belongings</h2>
<div id="grid"></div>
<div className="row endshop"><a href="#journal">RAAHII ↑</a><span>Minneapolis / Winter 2026</span></div>
</section>
<div className="journal"><article id="notes">
<div><small>01 / Field notes &nbsp;·&nbsp; Minneapolis</small>
<h2>Where to put<br/>your <i>feet</i></h2>
<p>Three tries, three falls. On the fourth, I moved my left foot an inch and the hold I’d been reaching for was right there.</p>
<p className="second">Walking home along the Mississippi, I caught myself looking down at my feet again. Ice on the path. Chalk on the hem of my tee.</p>
<a href="#shop">Explore the tees ↓</a></div>
<button className="feature" data-piece="0"><span>Fig. 01 &nbsp; / &nbsp; RAAHII</span><img loading="lazy" decoding="async" width="900" height="900" src="/journal/tee.webp" alt="RAAHII oversized tee in Faded Bone"/><span>Faded Bone <b>View piece ↗</b></span></button>
</article></div>
<dialog aria-label="Shop"><div className="row"><span id="label"></span><button data-close="">Close ×</button></div><div id="bodyShop"></div></dialog>
</main>
  </>;
}

const styles = `
.journal{--w:min(65vw,42svh,410px);--paper:#eae7de;position:relative;isolation:isolate;background:radial-gradient(ellipse at 30% 25%,#faf8f2,transparent 75%),var(--paper);color:#181915;font:12px/1.3 'Courier New',monospace;text-transform:uppercase;letter-spacing:.055em}
.journal :is(header,aside,.folio,nav){display:flex;align-items:center;justify-content:space-between}
.journal header,.journal aside{position:absolute;inset:0 0 auto;padding:24px 3.5vw;z-index:4}
.journal aside{inset:auto 0 0}
.journal nav{gap:3vw}
.journal .imprint{font:900 26px/1 Arial,sans-serif;letter-spacing:-.09em}
.journal summary{list-style:none;cursor:pointer}
.journal summary::-webkit-details-marker{display:none}
.journal a:hover,.journal aside summary:hover{text-decoration:underline}
.journal aside p{position:absolute;bottom:100%;right:3.5vw;background:#191915;color:white;padding:20px;width:min(300px,90vw);line-height:1.7}
.volume{position:relative;min-height:100svh;overflow:clip}
.volume>.trigger{position:absolute;top:50svh;left:50%;transform:translate(-50%,-50%);perspective:1500px;z-index:2}
.binding,.cover{display:flex;width:var(--w);aspect-ratio:.72;border-radius:4px 8px 8px 4px}
.binding{perspective:1200px;position:relative;transform:rotate(-6deg);transition:transform .45s;background:repeating-linear-gradient(#e0d4b7 0 1px,#fff5db 1px 2px);box-shadow:0 3px #ab381d,-3px 8px 8px #48210e60,-16px 24px 31px #49260838,-32px 48px 65px #43230920;container-type:inline-size}
.cover{position:absolute;bottom:2%;left:0;flex-direction:column;justify-content:space-between;padding:7% 7% 7% 10%;background:linear-gradient(90deg,#48200e77,transparent 2%,#fff3 3%,transparent 4%,#56180055 5%,#fff2 6%,transparent 8%),repeating-linear-gradient(87deg,#0001 0 1px,transparent 1px 3px),repeating-linear-gradient(#fff1 0 1px,transparent 1px 3px),#fd5027;box-shadow:inset 0 1px 3px #ffb276,0 2px 3px #511c0c80;transform-origin:left;transition:transform .45s;backface-visibility:hidden}
.folio{font:bold 3.2cqw monospace;letter-spacing:.04em}
.cover strong{font:900 24cqw/.95 Arial,sans-serif;letter-spacing:-.088em;margin-left:-1.7%;transform:scaleX(.96);transform-origin:left}
.cover b{font:bold 7.1cqw/1 Arial,sans-serif;text-transform:none;letter-spacing:-.06em}
.plate{position:relative;height:56%;background:#ffc9a0}
.plate img,.spread>img{width:100%;height:100%;object-fit:cover;object-position:center 35%}
.plate img{filter:grayscale(1) contrast(1.3);mix-blend-mode:multiply}
.plate svg{position:absolute;inset:0;height:100%;width:100%;color:#ff5220}
.openLabel{position:absolute;top:calc(100% + 6svh);left:50%;transform:translateX(-50%);white-space:nowrap;border-bottom:1px solid;padding-bottom:4px}
.closeLabel,.volume[open] .openLabel,.journal:has(.volume[open]) aside{display:none}
.volume[open]>.trigger{top:86px;left:3.5vw;transform:none;color:white}
.volume[open] .closeLabel{display:block}
.journal:has(.volume[open]) header{color:white;background:linear-gradient(#0008,transparent)}
.spread{position:relative;height:100svh;background:#242321;overflow:hidden}
.spread>img{object-position:center 29%;}
.spread:after{content:"";position:absolute;inset:0;background:linear-gradient(#0009,transparent 40%,#000b)}
.chapter{position:absolute;bottom:7%;left:5%;z-index:1;color:white;}
.chapter h1,.journal article h2{font:normal clamp(44px,10vw,150px)/.88 Georgia,serif;text-transform:none;letter-spacing:-.065em;margin:3vh 0}
.chapter nav{justify-content:flex-start}
.journal article{padding:10vh 6vw}
.journal article h2{font-size:clamp(40px,6vw,96px)}
.journal article h2+p{max-width:40ch;font:normal clamp(22px,3vw,36px)/1.35 Georgia,serif;text-transform:none;letter-spacing:-.02em;margin:4vh 0}
@keyframes appear{from{opacity:0}}
@media(max-width:600px),(max-height:560px){.journal{font-size:10px}.journal header,.journal aside{padding-block:16px}.journal .imprint{font-size:21px}.chapter nav{gap:5vw}}
@media(max-height:560px){.journal{--w:32svh}.volume[open]>.trigger{top:55px}.volume[open] .binding{top:calc(50svh - 55px)}.chapter h1{font-size:13svh}}
@media(prefers-reduced-motion:reduce){html{scroll-behavior:auto}.journal *{animation:none!important;transition:none!important}.volume[open] .binding{display:none}}
.binding{perspective:none;transform-style:preserve-3d;transition:none;box-shadow:none;background:#eee3ca;transform:rotateZ(-6deg);touch-action:pan-y;cursor:grab;user-select:none;-webkit-user-select:none}
.binding *{pointer-events:none}
.binding.held{cursor:grabbing}
.binding .cover{inset:0;transform:translateZ(8px);transition:none;container-type:normal}
.binding .back{transform-origin:center;transform:rotateY(180deg) translateZ(8px);padding:8%;background-color:#ee4922}
.back .quote{font:italic 11cqw/.99 Georgia;letter-spacing:-.05em;text-transform:none}
.back .bars{display:block;width:38%;height:9%;background:repeating-linear-gradient(90deg,#171815 0 2px,transparent 2px 4px,#171815 4px 5px,transparent 5px 6px,#171815 6px 10px,transparent 10px 14px)}
.edge{position:absolute;width:16px;height:100%;top:0;left:-8px;background:#be3417;transform:rotateY(-90deg)}
.pages{left:calc(100% - 8px);transform:rotateY(90deg);background:repeating-linear-gradient(90deg,#cfbda2 0 1px,#fff6db 1px 2px)}
.end{width:100%;height:16px;left:0;top:-8px;transform:rotateX(90deg);background:repeating-linear-gradient(#cfbda2 0 1px,#fff6db 1px 2px)}
.bottom{top:calc(100% - 8px)}
.volume:not([open])>.trigger:before{content:'';position:absolute;inset:1%;background:#49231255;transform:translate(-4%,6%) rotate(-6deg) scaleX(var(--depth,1));filter:blur(18px);border-radius:8px;pointer-events:none}
.hint{position:absolute;top:calc(100% + 6svh + 26px);width:100%;text-align:center;font-size:10px;opacity:.65}
.volume[open] .hint{display:none}
.plate img,.spread>img{object-position:55% center}
.plate img{filter:grayscale(1) contrast(1.08)}
.plate svg{opacity:.7}
@media(max-height:620px){.hint{display:none}}
.journal{overflow-x:clip}
.journal aside{top:auto;bottom:auto;top:100svh;transform:translateY(-100%);pointer-events:none}
.journal aside>*{pointer-events:auto}
.journal aside .down{position:absolute;left:50%;transform:translateX(-50%)}
.stage{position:relative;height:100svh;isolation:isolate}
.stage>.trigger{position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);perspective:1500px;z-index:2;display:block;width:var(--w);padding:0;line-height:inherit}
.volume[open] .trigger{left:3.5vw;top:max(78px,9svh);width:auto;transform:none;color:white}
.volume[open] .binding{display:none}
.volume[open] .closeLabel{white-space:nowrap}
.spread{visibility:hidden;pointer-events:none}
.volume:is([open],.turning) .spread{visibility:visible}
.volume[open] .spread{pointer-events:auto}
.volume.turning .binding{background:transparent}
.volume.turning .back,.volume.turning .edge{visibility:hidden}
.volume.turning .trigger{pointer-events:none}
.volume.turning .trigger:before{display:none}
.volume.turning .chapter{opacity:0}
.volume.turning .openLabel,.volume.turning .hint,.journal:has(.turning) aside{opacity:0}
.volume[open] .chapter,.volume[open] .closeLabel{animation:appear .32s both}
.journal:has(.turning) header{transition:color .3s .68s;color:white}
.journal:has(.turning) .brand img{filter:invert(1);transition:filter .3s .68s}
.verso{position:absolute;inset:0;border-radius:5px;background:linear-gradient(90deg,#cabba3,#ede3cc 5%,#faf6ed 70%,#eee4ce);transform-origin:left;backface-visibility:hidden;transform:translateZ(8px) rotateY(180deg)}
@media(max-width:650px),(max-height:620px){.journal aside .down{display:none}}
@media(max-height:600px){.volume[open] .trigger{top:62px}}
.volume:not(.turning) .verso{display:none}
.stage>.trigger{text-align:left}
.stage>.trigger:hover{text-decoration:none}
:where(.journal,#shop,dialog) button,dialog{color:inherit;font:inherit;letter-spacing:inherit;text-transform:inherit;border:none;background:none}
:where(.journal,#shop,dialog) button:hover,.journal a:hover{text-decoration:underline}
.journal article{display:grid;grid-template-columns:1fr 1fr;align-items:center;gap:6vw;padding:9vh 5vw;background:#f6f3eb}
.journal article h2,#shop h2{font:normal clamp(55px,6.9vw,132px)/.91 Georgia;letter-spacing:-.066em;text-transform:none;margin:5vh 0}
.journal small{font-size:inherit}
.journal article h2+p,.journal .second{font:normal clamp(21px,1.85vw,36px)/1.28 Georgia;letter-spacing:-.025em;text-transform:none;max-width:36ch;margin:1em 0}
.journal article a{display:inline-block;margin-top:2em;border-bottom:1px solid;padding-bottom:5px}
.journal .feature{background:#fa5529;padding:5%;text-align:left;display:block;transform:rotate(2deg);transition:transform .4s}
.feature img{width:100%;mix-blend-mode:multiply;filter:grayscale(1) contrast(1.15)}
.feature b{float:right}
.journal .feature:hover{transform:rotate(0)}
#shop,dialog{color:#181915;font:12px/1.3 "Courier New",monospace;text-transform:uppercase;letter-spacing:.055em}
#shop{background:#eae7de;padding:4vw 3.5vw 2vw}
.row{display:flex;align-items:center;justify-content:space-between;gap:10px}
#shop>.row{border-top:1px solid;padding:18px 0}
#shop h2{font-size:clamp(65px,11vw,210px);margin:3vw 0 5vw}
#grid{display:grid;grid-template-columns:repeat(3,1fr);gap:1.6vw;margin-bottom:7vw}
#grid button{text-align:left}
.tile{display:block;background:#f9f8f4;overflow:hidden;margin-bottom:15px;position:relative}
.tile img,.product{mix-blend-mode:multiply;width:100%;transition:transform .5s}
.tile:after{content:'↗';position:absolute;right:6%;top:4%;font-size:21px}
#grid button:hover img{transform:scale(1.06)}
.name{font: bold clamp(18px,1.6vw,33px) Arial;text-transform:none;letter-spacing:-.04em}
#grid .row{margin-bottom:6px}
dialog{color:#181915;font:12px/1.3 "Courier New",monospace;text-transform:uppercase;letter-spacing:.055em;position:fixed;inset:0 0 0 auto;max-height:none;max-width:none;width:min(100%,490px);height:100dvh;padding:24px;background:#f6f3eb;overscroll-behavior:contain;font-size:12px}
body:has(dialog[open]){overflow:hidden}
dialog::backdrop{background:#17171466}
dialog>.row{padding-bottom:14px;border-bottom:1px solid}
dialog button{min-height:34px}
.product{height:min(39svh,420px);object-fit:contain}
#bodyShop p{margin:18px 0 8px}
#bodyShop .choice{border:1px solid #aaa69b;padding:7px 11px;margin:0 4px 5px 0}
#bodyShop .choice[aria-pressed=true]{background:#171714;color:white;border-color:#171714}
#bodyShop .action{display:block;width:100%;background:#fd5027;padding:18px;margin-top:20px}
#bodyShop button:disabled{background:#ddd9cf;cursor:default;text-decoration:none}
.item{border-bottom:1px solid #bbb7ac;padding:18px 0}
.item img{width:27%;mix-blend-mode:multiply}
.item div{flex:1}
.item button{padding:0 10px}
@media(max-width:720px){.journal article,#grid{grid-template-columns:1fr;gap:44px}.journal article{padding:60px 6vw}.journal .feature{margin:2vw}#shop{padding:24px 5vw}#shop h2{margin:30px 0}.chapter nav{font-size:11px}}
.feature img{mix-blend-mode:normal;filter:drop-shadow(0 9px 7px #57150042);transform:scale(1.03);transition:transform .48s,filter .48s}
.feature:hover img{transform:translateY(-2%) scale(1.08);filter:drop-shadow(0 17px 11px #54110052)}
.feature span{position:relative;z-index:1}
.imprint{display:flex;align-items:center;gap:14px}
.brand{width:64px;height:54px;display:grid;place-content:center;font:700 32px/1.5 'Noto Nastaliq Urdu',serif;letter-spacing:0}
.brand img{height:62px;width:62px;object-fit:contain;mix-blend-mode:multiply}
.journal:has(.volume[open]) .brand img{filter:invert(1);mix-blend-mode:screen}
.journal header{padding-block:10px}
@media(max-width:600px){.brand{width:42px;font-size:24px}.imprint{gap:6px}.journal header{padding-block:3px}.brand img{width:42px;height:42px}}
.brand img,.journal:has(.volume[open]) .brand img{mix-blend-mode:normal}
@media(prefers-reduced-motion:reduce){.journal:has(.volume[open]) header{animation:none}}
html:has(.cover-only),html:has(.cover-only) body{overflow:hidden;overscroll-behavior:none;height:100%;width:100%}
.cover-only #notes,.cover-only #shop,.cover-only .journal header,.cover-only .journal aside{display:none}
.cover-only .stage,.cover-only .volume{height:100dvh;min-height:0;overflow:clip}
.volume.turning .spread{position:absolute;z-index:5;overflow:hidden;top:0;left:0;height:100dvh;width:100%;pointer-events:none}
.volume.turning .spread:after,.volume.turning .chapter{display:none}
.spread{height:100dvh}
.volume[open] .spread:after{animation:appear .35s both}
.volume[open] .chapter,.journal:has(.volume[open]) header{animation:appear .38s both}
.volume[open] .trigger{top:max(82px,10svh)}
.cover-only .trigger{touch-action:none}
@media(max-height:480px){.volume[open] .trigger{top:60px}}
.stage,.spread{height:100dvh}
.cover-only .spread{position:absolute;inset:0;visibility:visible;opacity:0;pointer-events:none;will-change:transform,opacity;contain:paint}
.volume.turning .spread{z-index:5}
.volume.turning .spread:after{display:block;animation:appear .24s .13s both}
.volume.turning .chapter{display:block}
.volume[open] .chapter,.volume[open] .spread:after{animation:none;opacity:1}
.journal:has(.volume[open]) header,.volume[open] .closeLabel{animation:appear .16s both}
html{scrollbar-gutter:stable;background:#eae7de}
.tile img{height:auto;aspect-ratio:1}.feature img{height:auto;aspect-ratio:1}.volume:not(.turning) .spread{will-change:auto} @media (prefers-reduced-motion:reduce){.feature img,.tile img{transition:none}}


/* Keep the grip in frame while the cover opens. */
.plate img,.spread>img{object-position:50% 65%}
.spread{background:#111}
.spread:after{pointer-events:none;background:linear-gradient(105deg,#0006,transparent 48%,#000b)}
.drift{position:absolute;inset:0;background:url('/journal/bouldering.jpg') 50% 65%/cover no-repeat;
  mask-image:radial-gradient(ellipse 57% 52% at 10% 0%,black 30%,transparent 95%);opacity:0;pointer-events:none}
.route{position:absolute;inset:0;z-index:1;color:white;text-decoration:none}
.route:focus-visible{outline:2px solid #fd5027;outline-offset:-6px}
.journal .route:hover{text-decoration:none}
.route .chapter{left:auto;right:5%;bottom:12%;text-align:right;text-shadow:0 1px 14px #0006}
.route h1{font:700 clamp(50px,7.3vw,148px)/.9 Arial,sans-serif;letter-spacing:-.075em;margin:0}
.route p{font:normal clamp(10px,1vw,16px)/1.5 'Courier New',monospace;letter-spacing:.06em;margin:1.4em 0 0;text-transform:uppercase}
.route em{display:inline-block;font:italic clamp(22px,2.2vw,40px)/1.3 Georgia,serif;text-transform:none;letter-spacing:-.035em;margin-top:1em}
.route em:after{content:"";display:block;width:1.5em;height:2px;background:#fd5027;margin:.35em 0 0 auto;transition:width .5s}
.route:is(:hover,:focus-visible) em:after{width:100%}
#shop>.row{flex-wrap:wrap}
@media(max-aspect-ratio:1/1){
 .route .chapter{top:max(135px,18dvh);left:6%;right:auto;bottom:auto;text-align:left}
 .route h1{font-size:min(14vw,8dvh)}
 .route em:after{margin-left:0}
 .spread:after{background:linear-gradient(160deg,#0009,transparent 58%)}
}
@media(max-width:540px){#shop>.row:first-child span{display:none}}
@media(prefers-reduced-motion:no-preference){
 html:has(.volume[open]){scroll-behavior:smooth;scroll-snap-type:y proximity}
 .volume[open],#shop{scroll-snap-align:start}
 .volume[open] .spread>img{transform-origin:57% 42%;animation:grip 12s .9s cubic-bezier(.32,0,.32,1) both}
 .volume[open] .drift{animation:chalk 4.6s .45s ease-in-out both}
 .route em{opacity:0}
 .volume[open] .route em{animation:findRoute .85s 1.75s ease-out both}
 @keyframes grip{to{transform:scale(1.095)}}
 @keyframes chalk{0%{transform:translate(-3%,2%);opacity:0}45%{opacity:.43;filter:blur(5px)}100%{transform:translate(12%,-6%);opacity:0}}
 @keyframes findRoute{from{opacity:0;transform:translateY(9px)}to{opacity:1;transform:none}}
 @supports (animation-timeline:view()){
  .volume[open]{view-timeline-name:--chapter}
  .volume[open] .stage{animation:leaveChapter linear both;animation-timeline:--chapter;animation-range:exit 0% exit 100%}
  @keyframes leaveChapter{to{opacity:.15;transform:translateY(28%) scale(.94)}}
  #shop{position:relative;z-index:1}
 }
}

button.bag-full, #label.bag-full {
  color: #171714;
  background-color: #fd5027;
  box-shadow: 0 0 0 6px #fd5027;
  font-weight: 700;
}
`;
