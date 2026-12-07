(function () {
  // ---------- CONFIG: change these freely ----------
  var CONFIG = {
    webhookUrl: 'https://n8n.tooka.app/webhook/fracspace-chat',
    botName: 'Fraxie',                              // shown at the top of the chat
    introText: "Hi, I'm Fraxie 👋 your Fracspace assistant. Ask me anything!",
    greeting: "Hi! I'm **Fraxie** 👋 your Fracspace assistant. Ask me anything about Fracspace and our properties, by typing or by voice.",
    // A small "talk to me" bubble above the mic, shown once to first-time visitors after the greeting.
    micTip: { enabled: true, text: 'Talk with Fraxie 🤖', seconds: 4.5 },
    // Quick options under the greeting. "message" asks Fraxie; "show: 'contact'" shows the contact card (no AI call).
    quickReplies: [
      { label: '🏡 Available properties', message: 'Which properties are currently available to invest in?' },
      { label: '📞 Contact a representative', show: 'contact' },
      { label: 'ℹ️ Know more about Fracspace', message: 'Tell me about Fracspace and how it works.' }
    ],
    contact: {
      phone: '+91 9063448273',
      email: 'support@fracspace.com',
      hours: 'Monday to Saturday, 9:00 AM – 5:00 PM',
      address: '4th Floor, Dreamscape Hotel, MLA Colony, NBT Nagar, Road No. 12, Banjara Hills, Hyderabad, Telangana 500034'
    },
    showIntroOnFirstVisit: true,
    introPillWhen: 'every-visit',                   // 'every-visit' (once per browser session), 'first-visit-only', or 'every-page'
    introPillSeconds: 6,                            // how long the pill stays open before folding back into the logo
    respectReducedMotion: true,                     // false = always animate, even if the device asks for less motion
    logoUrl: '',                                    // leave empty to use the built-in Fracspace logo
    // Fraxie's character on the round chat button (bottom right) and the greeting pill ('' = the Fracspace logo).
    // A transparent PNG works best. A Google Drive share link is accepted; an image on your own CDN loads most reliably.
    launcherImage: 'https://fracspace-updates.s3.ap-south-1.amazonaws.com/appImages/chatbot4.png',
    // Optional: a character in the middle of the chat instead of the faded logo ('' = the faded logo).
    characterImage: '',
    characterOpacity: 0.95,
    userWaveColour: '#19c3a3',                      // the visitor's voice
    botWaveColour: '#6f8cff',                       // the assistant's voice
    maxRecordSeconds: 30,
    voiceMinLevel: 0.03,                            // how loud a recording must get to count as speech (0.01 = very sensitive)
    typingCharsPerSecond: 45,
    typingEffect: false,                            // true = answers type out letter by letter; false = they appear at once
    // Images the assistant shows (a small strip that slides by itself). Only these sites are allowed.
    images: { allowedHosts: ['d1nj26fz89n9xw.cloudfront.net', 'duixj37yn5405.cloudfront.net'], max: 4, slideSeconds: 2.5 },
    // The company intro video. Nothing is downloaded until a visitor clicks "Intro", and it streams.
    //   src: a Google Drive / YouTube / Vimeo / Bunny Stream link, an .mp4 on your CDN (e.g. AWS CloudFront), or an .m3u8 stream. Leave empty to hide the button.
    introVideo: { src: 'https://duixj37yn5405.cloudfront.net/hls-videos/b550b53d-0d06-4295-b305-cee7472563a7/master.m3u8', poster: '', aspectRatio: '10 / 3', autoplay: false },   // autoplay: true = starts as soon as Intro opens
    // Lead form: shown in the chat when the visitor shows interest in investing, after a few questions.
    leadForm: {
      enabled: true,
      webhookUrl: 'https://n8n.tooka.app/webhook/fracspace-lead',
      afterUserMessages: 3,                         // AI-detected interest shows the form after at least this many questions
      everyNQuestions: 5,                           // also show it after every 5th question (0 = off), until the visitor sends it
      minGapQuestions: 5,                           // after it was shown, wait at least this many questions before showing it again
      // Words in the visitor's own messages that also count as interest (besides the AI's signal).
      interestWords: /\b(invest\w*|buy\w*|purchas\w*|book\w*|minimum|min\.? (investment|amount|price)|price|pricing|cost|budget|crores?|lakhs?|lacs?|fraction price|returns?|visit\w*|call me|contact me|interested|sign ?up|register|kyc)\b/i,
      title: 'Interested in investing with Fracspace?',
      text: 'Leave your details and our team will get in touch.',
      thanks: "Thank you! Our team will contact you soon. Feel free to keep asking me questions in the meantime."
    },
    introLabel: 'Intro',
    introThanks: ''                                 // a message after the video ('' = none)
  };
  var BUILT_IN_LOGO = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAuUAAAIPCAMAAADjO1AoAAAAAXNSR0IB2cksfwAAAAlwSFlzAAALEwAACxMBAJqcGAAAADNQTFRFAAAA////////////////////////////////////////////////////////////////t5XiggAAABF0Uk5TABBAYIAwj7//IFDf78+vcJ8lPm+qAAAhuElEQVR4nO2dh3LbShJFEZnksP//lc+WLImUSCyDAglM90QQmO57trbq2WYYDg4GF5NQFuCbsrz8f2YcDlOXIHPmd0inoN1XVTnjuihfpi5B3sz3yN6Hdbmrm/3UpbCxQ2MehWLLy7Kq2/epS+EELI9Dq+VVs3ybugzuwPI4NFq+3j3spi6DH7A8DnWWrxeHjBrxD2B5HLosL6smyx8My+PI8qAH0j6853GzOQCWx6HH8nqTX1L5BJbHocTysl7OvlOcAZbHocLysl5lGlU+gOVxKLA8e8dheSzyLW+ydxyWxyLd8k2Zcx7/BJbHIdvytpLx+2B5HDIsMFPWzdRFSAQsj0Ow5dVaQlg5A8vjkGv5opq6BOmA5XFItbxd5TvSOQSWxyHU8nqdf/fhFbA8DpGWl79fpy5CWmB5HBItXzeS0soJWB6HQMvbpai0cgKWxyHP8rqdugTpgeVxiLP893bqEowALI9DmuX/E3bfeQGWxyHMcpmSw/JIZFkuVHJYHokoy6VKDssjkWS5WMlheSSCLG+kzLMdAsvjkGO5xH7yT2B5HGIs30gWAZbHIcVygcP6V8DyOIRYXm7ErAsyAcvjEGL5UsjvIIDlcciwQ3D3yhlYHocIy6vF1CUYGVgehwTLhYfyApbHIsHyX5k9P8UfWB6HAMtF95RfgOVx5G95+SC5p/wCLI8jf8vlztH6BpbHkb3l4vtXjrRP3dRFyJvsLf+ZdFeK5m35XBRzaznnVp7syN3ydIuZu27fQSeZZG55olvPbvUIwQWTueUphvaPhiP2yiZvy+Ob8u4dissnb8tjm/LVP2k7KgITWVse15Q3r+1LsqKAOZO15VFN+WoLx7WQs+UxTXl3QFbRQ86Wh/eVNy/S5+qCa3K2/CFU1W6HfhVVZGx58Izb5Z+k5QCzJ2PLAxdPNFskcm3ka3m5DHpb+46uFXXka3nYvScmsWokX8uDptyu/kByhWRr+TpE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';

  if (customElements.get('fracspace-chat')) return;

  var CSS = `
  :host { all: initial; }
  * { box-sizing: border-box; }
  .root { --navy: #021265; --user-wave: #19c3a3; --bot-wave: #6f8cff; --ease: .6s cubic-bezier(.4, 0, .2, 1);
    font: 15px/1.45 -apple-system, BlinkMacSystemFont, 'SF Pro Text', 'Segoe UI', Roboto, sans-serif; -webkit-font-smoothing: antialiased; }
  .on-light { --ink: #0b1440; --muted: rgba(11, 20, 64, .62); --logo: #021265; --tint: rgba(255, 255, 255, .42); --tint-strong: rgba(2, 18, 101, .07);
    --edge: rgba(2, 18, 101, .14); --user-bg: rgba(2, 18, 101, .9); --user-ink: #fff; --btn: #021265; --btn-ink: #fff; --shadow: rgba(2, 18, 101, .22); }
  .on-dark { --ink: #fff; --muted: rgba(255, 255, 255, .72); --logo: #fff; --tint: rgba(255, 255, 255, .08); --tint-strong: rgba(255, 255, 255, .16);
    --edge: rgba(255, 255, 255, .35); --user-bg: rgba(255, 255, 255, .92); --user-ink: #021265; --btn: #fff; --btn-ink: #021265; --shadow: rgba(0, 0, 0, .35); }

  /* Liquid glass: the website shows through, blurred, with a bright rim and a soft highlight. */
  .glass { background: var(--tint); -webkit-backdrop-filter: blur(6px) saturate(175%) brightness(1.06); backdrop-filter: blur(6px) saturate(175%) brightness(1.06);
    border: 1px solid rgba(255, 255, 255, .6);
    box-shadow: 0 14px 40px var(--shadow);
    transition: background-color var(--ease), border-color var(--ease), box-shadow var(--ease); position: relative; isolation: isolate; }
  .glass::before { content: ''; position: absolute; inset: 0; border-radius: inherit; pointer-events: none; z-index: -1;
    background: none; }
  .soft { background: var(--tint-strong); -webkit-backdrop-filter: blur(14px) saturate(160%); backdrop-filter: blur(14px) saturate(160%); border: 1px solid var(--edge);
    transition: background-color var(--ease), border-color var(--ease), color var(--ease); }
  @supports not ((backdrop-filter: blur(1px)) or (-webkit-backdrop-filter: blur(1px))) {
    .on-light .glass { background: rgba(246, 248, 255, .96); } .on-dark .glass { background: rgba(6, 22, 96, .94); }
  }
  /* The logo is a shape filled with colour, so it glides between navy and white. */
  .logo { display: block; background-color: var(--logo); transition: background-color var(--ease);
    -webkit-mask: var(--logo-url) center / contain no-repeat; mask: var(--logo-url) center / contain no-repeat; }

  /* ---------- launcher: a circle that becomes a greeting pill on the first visit ---------- */
  .launcher { position: fixed; right: 20px; bottom: var(--launcher-bottom, 20px); z-index: 2147483000; height: 64px; width: 64px; border-radius: 999px;
    display: flex; align-items: center; overflow: hidden; color: var(--ink);
    transition: width .7s cubic-bezier(.3, 1.2, .4, 1), bottom .35s cubic-bezier(.3, 1.4, .5, 1), background-color var(--ease), border-color var(--ease), box-shadow var(--ease); }
  .launcher.open-pill { width: min(360px, calc(100vw - 40px)); }
  .launch-btn { flex: none; width: 62px; height: 62px; border: 0; background: none; padding: 0; cursor: pointer; display: grid; place-items: center; border-radius: 50%; }
  .launch-btn .logo { width: 42px; height: 34px; }
  .launch-btn .logo[hidden] { display: none; }
  .launch-img { width: 58px; height: 58px; border-radius: 50%; object-fit: cover; object-position: 50% 12%; display: block;
    transition: transform .35s cubic-bezier(.3, 1.4, .5, 1); }
  .launch-img[hidden] { display: none; }
  .launcher:not(.open-pill):hover .launch-img { transform: scale(1.06); }
  .greet { flex: 1; min-width: 0; display: flex; align-items: center; gap: 8px; padding-right: 10px; opacity: 0; transform: translateX(8px);
    transition: opacity .35s ease, transform .35s ease; pointer-events: none; }
  .launcher.open-pill .greet { opacity: 1; transform: none; transition-delay: .35s; pointer-events: auto; }
  .greet-text { flex: 1; min-width: 0; border: 0; background: none; padding: 0; text-align: left; cursor: pointer; color: var(--ink); font: inherit; font-size: 14px; line-height: 1.3; transition: color var(--ease); }
  .greet-x, .close { flex: none; width: 30px; height: 30px; border-radius: 50%; display: grid; place-items: center; cursor: pointer; padding: 0; border: 0;
    color: var(--btn-ink); background: var(--btn); box-shadow: 0 2px 8px var(--shadow); transition: background-color var(--ease), color var(--ease); }
  .greet-x svg, .close svg { width: 12px; height: 12px; }
  /* Hover and press: a gentle lift, a soft glow, a quick press-in */
  .launcher { transform: translateZ(0); }
  .launcher:not(.open-pill):hover { transform: translateY(-3px) scale(1.06); box-shadow: 0 18px 40px var(--shadow), 0 0 0 6px rgba(255, 255, 255, .12); }
  .launcher { transition: width .7s cubic-bezier(.3, 1.2, .4, 1), bottom .35s cubic-bezier(.3, 1.4, .5, 1), transform .35s cubic-bezier(.3, 1.4, .5, 1), background-color var(--ease), border-color var(--ease), box-shadow .35s ease; }
  .launch-btn .logo { transition: background-color var(--ease), transform .35s cubic-bezier(.3, 1.4, .5, 1); }
  .launcher:not(.open-pill):hover .launch-btn .logo { transform: scale(1.08); }
  .launcher.open-pill:hover { box-shadow: 0 18px 44px var(--shadow); }
  .greet-x, .close { transition: background-color var(--ease), color var(--ease), transform .25s cubic-bezier(.3, 1.4, .5, 1); }
  .greet-x:hover, .close:hover { transform: rotate(90deg) scale(1.08); }
  .launcher.open-pill { animation: pill-glow 2.4s ease-in-out .8s 2; }
  @keyframes pill-glow { 50% { box-shadow: 0 14px 40px var(--shadow), 0 0 0 8px rgba(255, 255, 255, .14); } }

  /* ---------- the chat window: responsive ---------- */
  .panel { background-color: transparent; }
  .watermark { background-color: transparent; }
  header, .bottom, .msg { transition: color var(--ease); }
  .panel { position: fixed; right: 20px; bottom: var(--panel-bottom, 96px); z-index: 2147483000; width: clamp(300px, 28vw, 380px); height: clamp(380px, 70vh, 620px); max-height: calc(100dvh - var(--panel-bottom, 96px) - 20px);
    border-radius: 28px; overflow: hidden; display: flex; flex-direction: column; color: var(--ink);
}
  .panel.is-animating { will-change: transform, opacity; }
  .panel[hidden] { display: none; }
  @media (max-width: 520px) { .panel { left: 10px; right: 10px; width: auto; bottom: var(--panel-bottom, 90px); height: calc(100dvh - var(--panel-bottom, 90px) - 14px); border-radius: 24px; } }
  @media (max-height: 520px) { .panel { height: calc(100dvh - var(--panel-bottom, 96px) - 14px); } }

  header { position: relative; display: flex; justify-content: center; align-items: center; padding: 14px 52px 10px; }
  .title { padding: 7px 18px; border-radius: 999px; font-weight: 600; font-size: 15px; letter-spacing: -.01em; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; max-width: 100%; color: var(--ink); }
  .close { position: absolute; right: 14px; top: 13px; }

  .body { position: relative; flex: 1; min-height: 0; display: flex; }
  .watermark { position: absolute; left: 50%; top: 50%; width: 54%; height: 42%; transform: translate(-50%, -50%); opacity: .16; pointer-events: none; }
  .watermark[hidden] { display: none; }
  .character { position: absolute; left: 50%; top: 46%; transform: translate(-50%, -50%); max-width: 70%; max-height: 62%; object-fit: contain; pointer-events: none;
    filter: drop-shadow(0 12px 26px rgba(2, 18, 101, .22)); animation: char-in .7s cubic-bezier(.3, 1.3, .5, 1) both; }
  .character[hidden] { display: none; }
  @keyframes char-in { from { opacity: 0; transform: translate(-50%, -44%) scale(.92); } }
  .video-mode .character { visibility: hidden; }
  .log { position: relative; flex: 1; overflow-y: auto; padding: 8px 14px 14px; display: flex; flex-direction: column; gap: 10px; scrollbar-width: thin; }
  .msg { max-width: 86%; padding: 10px 13px; border-radius: 18px; white-space: pre-wrap; overflow-wrap: anywhere; margin: 0;
    transition: background-color var(--ease), color var(--ease), border-color var(--ease); }
  .msg:first-child { margin-top: auto; }
  .bot { align-self: flex-start; border-bottom-left-radius: 6px; color: var(--ink); background: var(--bot-bg); border: 1px solid var(--edge);
    box-shadow: 0 4px 14px rgba(2, 18, 101, .08);
    -webkit-backdrop-filter: blur(20px) saturate(160%); backdrop-filter: blur(20px) saturate(160%); }
  .on-light .bot, .on-light.bot { --bot-bg: rgba(255, 255, 255, .94); color: #0b1440; }
  .on-dark .bot, .on-dark.bot { --bot-bg: rgba(8, 24, 104, .92); color: #fff; }
  .user { align-self: flex-end; border-bottom-right-radius: 6px; background: var(--user-bg); color: var(--user-ink); }
  .log { transition: padding-bottom .3s ease; }
  /* A slim glass scrollbar: almost invisible until the messages are hovered or scrolled */
  .log { scrollbar-width: thin; scrollbar-color: transparent transparent; }
  .log:hover, .log.scrolling { scrollbar-color: var(--scroll-thumb) transparent; }
  .on-light .log, .on-light.log { --scroll-thumb: rgba(2, 18, 101, .28); --scroll-thumb-hover: rgba(2, 18, 101, .45); }
  .on-dark .log, .on-dark.log { --scroll-thumb: rgba(255, 255, 255, .35); --scroll-thumb-hover: rgba(255, 255, 255, .55); }
  .log::-webkit-scrollbar { width: 6px; }
  .log::-webkit-scrollbar-track { background: transparent; margin: 10px 0; }
  .log::-webkit-scrollbar-thumb { background: transparent; border-radius: 999px; transition: background-color .3s ease; }
  .log:hover::-webkit-scrollbar-thumb, .log.scrolling::-webkit-scrollbar-thumb { background: var(--scroll-thumb); }
  .log::-webkit-scrollbar-thumb:hover { background: var(--scroll-thumb-hover); }
  .log.tip-space { padding-bottom: 52px; }
  /* A2UI surfaces (property list, property card) */
  .msg.has-surface { width: 100%; max-width: 100%; }
  .a2-surface { margin-top: 8px; }
  .a2-card { border-radius: 14px; overflow: hidden; }
  .a2-col { display: flex; flex-direction: column; gap: 8px; }
  .a2-row { display: flex; gap: 8px; flex-wrap: wrap; }
  .a2-row > .a2-btn { flex: 1 1 0; }
  .a2-hr { border: 0; border-top: 1px solid var(--edge); margin: 2px 0; }
  .a2-text { margin: 0; }
  .a2-h3 { font-size: 16px; font-weight: 700; line-height: 1.3; }
  .a2-caption { font-size: 12.5px; color: var(--muted); }
  .a2-label { font-size: 12px; font-weight: 700; letter-spacing: .02em; color: var(--muted); margin-top: 2px; }
  .a2-badge { display: inline-block; align-self: flex-start; font-size: 11px; font-weight: 600; padding: 2px 8px; border-radius: 999px; white-space: nowrap; }
  .a2-warn { background: #fdefd6; color: #7a4a06; }
  .a2-neutral { background: rgba(2, 18, 101, .08); color: inherit; }
  .a2-sold { background: rgba(127, 127, 127, .16); color: inherit; }
  .on-dark .a2-neutral { background: rgba(255, 255, 255, .14); }
  .a2-carousel { display: flex; gap: 6px; overflow-x: auto; scroll-snap-type: x mandatory; scrollbar-width: none; border-radius: 12px; }
  .a2-carousel::-webkit-scrollbar { display: none; }
  .a2-carousel figure { margin: 0; flex: 0 0 86%; scroll-snap-align: start; position: relative; }
  .a2-carousel img { width: 100%; height: 150px; object-fit: cover; border-radius: 12px; display: block; }
  .a2-carousel figcaption { position: absolute; left: 8px; bottom: 8px; font-size: 11px; padding: 2px 8px; border-radius: 999px; background: rgba(0, 0, 0, .5); color: #fff; }
  .a2-facts { display: grid; grid-template-columns: 1fr 1fr; gap: 6px 12px; margin: 0; }
  .a2-facts dt { font-size: 11.5px; color: var(--muted); }
  .a2-facts dd { margin: 0; font-size: 13.5px; font-weight: 600; }
  .a2-chips { display: flex; flex-wrap: wrap; gap: 5px; }
  .a2-chip { font-size: 12px; padding: 3px 9px; border-radius: 999px; border: 1px solid var(--edge); }
  .a2-btn { font: inherit; font-size: 13.5px; font-weight: 600; padding: 9px 12px; border-radius: 12px; cursor: pointer; border: 1px solid var(--edge);
    background: transparent; color: inherit; transition: transform .2s cubic-bezier(.3, 1.4, .5, 1), background-color .2s ease, box-shadow .2s ease; }
  .a2-btn:hover { transform: translateY(-1px); box-shadow: 0 6px 14px rgba(2, 18, 101, .14); }
  .a2-btn.a2-primary { background: var(--btn); color: var(--btn-ink); border-color: transparent; }
  .a2-filters { display: flex; gap: 6px; margin-bottom: 6px; flex-wrap: wrap; }
  .a2-filter { font: inherit; font-size: 12px; padding: 4px 11px; border-radius: 999px; border: 1px solid var(--edge); background: transparent; color: inherit; cursor: pointer; }
  .a2-filter.on { background: var(--btn); color: var(--btn-ink); border-color: transparent; }
  .a2-rows { display: flex; flex-direction: column; }
  .a2-rows[hidden] { display: none; }
  .a2-prow { display: flex; align-items: center; gap: 10px; width: 100%; padding: 8px 2px; border: 0; border-bottom: 1px solid var(--edge); background: transparent;
    color: inherit; font: inherit; text-align: left; cursor: pointer; border-radius: 8px; transition: background-color .2s ease, transform .2s ease; }
  .a2-prow:hover { background: rgba(2, 18, 101, .05); transform: translateX(2px); }
  .a2-prow.is-sold { opacity: .6; }
  .a2-thumb { flex: none; width: 46px; height: 46px; border-radius: 10px; overflow: hidden; background: rgba(2, 18, 101, .08); }
  .a2-thumb img { width: 100%; height: 100%; object-fit: cover; display: block; }
  .a2-pmid { flex: 1; min-width: 0; display: flex; flex-direction: column; }
  .a2-pname { font-size: 13.5px; font-weight: 600; line-height: 1.3; }
  .a2-ploc { font-size: 11.5px; color: var(--muted); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .a2-pright { display: flex; flex-direction: column; align-items: flex-end; gap: 3px; }
  .a2-pprice { font-size: 12.5px; font-weight: 600; white-space: nowrap; }
  .a2-chev { color: var(--muted); font-size: 18px; }
  .a2-more { width: 100%; margin-top: 8px; }
  .a2-more[hidden] { display: none; }
  .a2-soldtoggle { width: 100%; margin-top: 8px; padding: 8px 2px; border: 0; border-top: 1px solid var(--edge); background: transparent; color: var(--muted);
    font: inherit; font-size: 12.5px; text-align: left; cursor: pointer; }
  .a2-soldtoggle::after { content: ' ▾'; }
  .a2-soldtoggle.open::after { content: ' ▴'; }
  .quick { display: flex; flex-direction: column; align-items: flex-start; gap: 8px; margin: 2px 0 4px; }
  .quick button { font: inherit; font-size: 14px; font-weight: 600; cursor: pointer; padding: 9px 15px; border-radius: 999px; text-align: left;
    color: var(--ink); background: var(--bot-bg, rgba(255, 255, 255, .94)); border: 1px solid var(--edge); box-shadow: 0 4px 14px rgba(2, 18, 101, .1);
    animation: quick-in .45s cubic-bezier(.3, 1.4, .5, 1) both;
    transition: transform .28s cubic-bezier(.3, 1.4, .5, 1), box-shadow .25s ease, background-color .25s ease, color .25s ease, border-color .25s ease; }
  .on-light .quick button { --bot-bg: rgba(255, 255, 255, .94); color: #0b1440; }
  .on-dark .quick button { --bot-bg: rgba(8, 24, 104, .92); color: #fff; }
  .quick button { display: inline-flex; align-items: center; gap: 8px; }
  .quick .qi { display: inline-block; transition: transform .3s cubic-bezier(.3, 1.6, .5, 1); }
  .quick .qa { display: inline-block; max-width: 0; opacity: 0; overflow: hidden; transform: translateX(-6px);
    transition: max-width .3s ease, opacity .25s ease, transform .3s cubic-bezier(.3, 1.4, .5, 1); }
  .quick button:hover, .quick button:focus-visible {
    transform: translateY(-2px) scale(1.02); background: var(--btn); color: var(--btn-ink); border-color: transparent;
    box-shadow: 0 10px 24px rgba(2, 18, 101, .28); }
  .quick button:hover .qi, .quick button:focus-visible .qi { animation: qi-wiggle .55s ease; }
  .quick button:hover .qa, .quick button:focus-visible .qa { max-width: 16px; opacity: 1; transform: none; }
  .quick button:active { transform: translateY(0) scale(.96); box-shadow: 0 4px 10px rgba(2, 18, 101, .2); }
  @keyframes qi-wiggle { 0%, 100% { transform: rotate(0) scale(1); } 30% { transform: rotate(-14deg) scale(1.18); } 60% { transform: rotate(10deg) scale(1.12); } }
  .quick.leaving { animation: quick-out .26s ease forwards; }
  @keyframes quick-in { from { opacity: 0; transform: translateY(8px) scale(.96); } }
  @keyframes quick-out { to { opacity: 0; transform: translateY(6px); } }
  .msg .line { display: block; }
  .msg .gap { display: block; height: 6px; }
  .msg ul, .msg ol { margin: 4px 0 2px; padding-left: 20px; white-space: normal; }
  .msg li { margin: 3px 0; }
  .msg li::marker { color: var(--muted); }
  .msg strong { font-weight: 700; }
  .msg u { text-decoration-thickness: 1.5px; text-underline-offset: 2px; }
  .msg a { color: inherit; font-weight: 600; text-decoration: underline; text-underline-offset: 2px; }
  .msg.has-gallery { width: 86%; }
  .gallery { margin-top: 8px; white-space: normal; }
  .track { display: flex; gap: 8px; overflow-x: auto; scroll-snap-type: x mandatory; scrollbar-width: none; -webkit-overflow-scrolling: touch; }
  .track::-webkit-scrollbar { display: none; }
  .shot { flex: none; width: 128px; scroll-snap-align: start; text-decoration: none !important; color: inherit; font-weight: 400 !important; }
  .shot img { display: block; width: 128px; height: 86px; object-fit: cover; border-radius: 12px; background: var(--tint-strong); }
  .shot span { display: block; margin-top: 4px; font-size: 11px; line-height: 1.25; color: var(--muted); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .voice-tag { display: block; font-size: 11px; opacity: .75; margin-bottom: 2px; }
  .caret::after { content: '▍'; margin-left: 1px; animation: blink 1s steps(1) infinite; }
  .dots { display: inline-flex; gap: 4px; }
  .dots i { width: 7px; height: 7px; border-radius: 50%; background: var(--muted); animation: bounce 1.2s infinite ease-in-out; }
  .dots i:nth-child(2) { animation-delay: .15s; } .dots i:nth-child(3) { animation-delay: .3s; }
  @keyframes blink { 50% { opacity: 0; } }
  @keyframes bounce { 0%, 80%, 100% { transform: translateY(0); opacity: .45; } 40% { transform: translateY(-5px); opacity: 1; } }

  .bottom { position: relative; padding: 6px 12px 12px; }
  /* "Talk with Fraxie" tip above the mic */
  .mic-tip { position: absolute; bottom: calc(100% - 2px); left: 0; z-index: 4; pointer-events: none; white-space: nowrap;
    padding: 9px 14px; border-radius: 14px; font-weight: 600; font-size: 14px; color: var(--btn-ink); background: var(--btn);
    box-shadow: 0 10px 26px var(--shadow); transform-origin: 50% 120%; opacity: 0; transform: translate(-50%, 10px) scale(.4); }
  .mic-tip::after { content: ''; position: absolute; left: 50%; bottom: -6px; width: 12px; height: 12px; background: inherit; border-radius: 2px; transform: translateX(-50%) rotate(45deg); }
  .mic-tip.show { animation: tip-in .55s cubic-bezier(.3, 1.5, .5, 1) forwards, tip-bob 2.2s ease-in-out .6s infinite; }
  .mic-tip.hide { animation: tip-out .38s cubic-bezier(.5, 0, .75, .3) forwards; }
  @keyframes tip-in { 0% { opacity: 0; transform: translate(-50%, 10px) scale(.4); } 100% { opacity: 1; transform: translate(-50%, 0) scale(1); } }
  @keyframes tip-bob { 0%, 100% { transform: translate(-50%, 0) scale(1); } 50% { transform: translate(-50%, -3px) scale(1); } }
  @keyframes tip-out { 0% { opacity: 1; transform: translate(-50%, 0) scale(1); } 100% { opacity: 0; transform: translate(-50%, 12px) scale(.3); } }
  form .mic.tip-glow { animation: mic-glow 1.4s ease-in-out infinite; }
  @keyframes mic-glow { 0%, 100% { box-shadow: 0 0 0 0 rgba(111, 140, 255, .0); } 50% { box-shadow: 0 0 0 7px rgba(111, 140, 255, .28); } }
  .wave-wrap { position: relative; height: 52px; border-radius: 18px; margin-bottom: 8px; }
  .wave-wrap[hidden] { display: none; }
  canvas { width: 100%; height: 100%; display: block; }
  .wave-label { position: absolute; left: 12px; top: 5px; font-size: 11px; font-weight: 600; }
  form { display: flex; gap: 8px; align-items: center; margin: 0; }
  input { flex: 1; min-width: 0; height: 44px; border-radius: 999px; padding: 0 16px; font: inherit; color: var(--ink); outline-offset: 2px; }
  input::placeholder { color: var(--muted); }
  form button { flex: none; width: 44px; height: 44px; border: 0; border-radius: 50%; cursor: pointer; display: grid; place-items: center; padding: 0;
    background: var(--btn); color: var(--btn-ink); transition: background-color var(--ease), color var(--ease), transform .15s; }
  form button { transition: background-color var(--ease), color var(--ease), transform .25s cubic-bezier(.3, 1.4, .5, 1), box-shadow .25s ease; }
  form button:not(:disabled):hover { transform: translateY(-2px); box-shadow: 0 8px 18px var(--shadow); }
  form button:not(:disabled):active { transform: translateY(0) scale(.92); box-shadow: none; }
  form .send:not(:disabled):hover svg { transform: translateX(2px) rotate(-8deg); }
  form button svg { transition: transform .25s cubic-bezier(.3, 1.4, .5, 1); }
  form .mic { background: var(--tint-strong); color: var(--ink); border: 1px solid var(--edge); }
  form .mic[aria-pressed="true"] { background: var(--user-wave); color: #fff; animation: pulse 1.3s infinite; }
  form .mic.speaking { background: #e5484d; color: #fff; }
  form .mic[aria-pressed="true"], form .mic.speaking { width: auto; padding: 0 14px; gap: 6px; display: flex; align-items: center; border-radius: 999px; font: 600 13px/1 inherit; }
  form .mic .stop-ico, form .mic .stop-txt { display: none; }
  form .mic[aria-pressed="true"] .mic-ico, form .mic.speaking .mic-ico { display: none; }
  form .mic[aria-pressed="true"] .stop-ico, form .mic.speaking .stop-ico, form .mic[aria-pressed="true"] .stop-txt, form .mic.speaking .stop-txt { display: inline-block; }
  @keyframes pulse { 0% { box-shadow: 0 0 0 0 rgba(25,195,163,.55); } 100% { box-shadow: 0 0 0 12px rgba(25,195,163,0); } }
  form button:disabled { opacity: .5; cursor: default; }
  /* "Intro" button: a circle that stretches into a pill on hover */
  form .intro { width: 44px; justify-content: flex-end; display: flex; align-items: center; gap: 6px; padding: 0 13px; overflow: hidden; border-radius: 999px;
    background: var(--tint-strong); color: var(--ink); border: 1px solid var(--edge); transition: width .45s cubic-bezier(.3, 1.3, .4, 1), background-color var(--ease), color var(--ease), transform .25s cubic-bezier(.3, 1.4, .5, 1), box-shadow .25s ease; }
  form .intro:not(:disabled):hover svg { transform: translateX(3px); }
  form .intro[hidden] { display: none; }
  form .intro svg { flex: none; }
  .intro-label { font-size: 14px; font-weight: 600; white-space: nowrap; opacity: 0; transform: translateX(6px); transition: opacity .2s ease, transform .25s ease; }
  form .intro:hover, form .intro:focus-visible { width: 92px; }
  form .intro:hover .intro-label, form .intro:focus-visible .intro-label { opacity: 1; transform: none; transition-delay: .08s; }
  /* Intro video: full screen over the whole page, with a Close button */
  .video-layer { position: fixed; inset: 0; z-index: 2147483001; display: flex; align-items: center; justify-content: center; padding: 72px 4vw 4vh;
    background: rgba(3, 8, 30, .86); -webkit-backdrop-filter: blur(10px); backdrop-filter: blur(10px); animation: layer-in .3s ease; }
  .video-layer[hidden] { display: none; }
  @keyframes layer-in { from { opacity: 0; } }
  .video-frame { position: relative; width: min(100%, calc((100vh - 120px) * var(--video-ratio-num, 1.7778))); aspect-ratio: var(--video-ratio, 16 / 9);
    background: #000; border-radius: 18px; overflow: hidden; box-shadow: 0 30px 80px rgba(0, 0, 0, .55); animation: video-in .45s cubic-bezier(.2, .8, .25, 1); }
  @keyframes video-in { from { opacity: 0; transform: scale(.94); } }
  .video-media { position: absolute; inset: 0; }
  .drive-mask { position: absolute; top: 0; right: 0; width: 76px; height: 76px; background: #000; border-bottom-left-radius: 14px; z-index: 2; }
  .poster-cover { position: absolute; inset: 0; width: 100%; height: 100%; border: 0; padding: 0; cursor: pointer; background: #000 center / cover no-repeat; }
  .poster-cover::after { content: ''; position: absolute; inset: 0; background: radial-gradient(circle at center, rgba(0, 0, 0, .05), rgba(0, 0, 0, .35)); }
  .poster-cover .play { position: absolute; left: 50%; top: 50%; z-index: 1; width: 88px; height: 88px; border-radius: 50%; display: grid; place-items: center; color: #fff;
    transform: translate(-50%, -50%); background: rgba(255, 255, 255, .18); border: 1px solid rgba(255, 255, 255, .6);
    -webkit-backdrop-filter: blur(12px); backdrop-filter: blur(12px); box-shadow: 0 12px 30px rgba(0, 0, 0, .35); transition: transform .25s cubic-bezier(.3, 1.4, .5, 1), background-color .2s ease; }
  .poster-cover .play svg { margin-left: 4px; }
  .poster-cover:hover .play, .poster-cover:focus-visible .play { transform: translate(-50%, -50%) scale(1.08); background: rgba(255, 255, 255, .28); }
  .poster-cover:focus-visible { outline: 3px solid #fff; outline-offset: -6px; }
  .video-frame video, .video-frame iframe { position: absolute; inset: 0; width: 100%; height: 100%; border: 0; background: #000; display: block; }
  .video-close { position: fixed; top: 18px; right: 22px; height: 40px; padding: 0 20px; border-radius: 999px; cursor: pointer;
    font: 600 15px/1 -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; color: #fff; letter-spacing: .01em;
    background: rgba(255, 255, 255, .14); border: 1px solid rgba(255, 255, 255, .55); -webkit-backdrop-filter: blur(12px); backdrop-filter: blur(12px);
    transition: background-color .2s ease, transform .2s ease; }
  .video-close:hover { background: rgba(255, 255, 255, .26); transform: translateY(-1px); }
  .video-close:focus-visible { outline: 2px solid #fff; outline-offset: 3px; }
  /* Lead form card inside the chat */
  .msg.lead { max-width: 100%; width: 100%; }
  .lead > strong { display: block; font-size: 15px; margin-bottom: 2px; }
  .lead .err strong { font-weight: 700; }
  .lead p { margin: 0 0 10px; font-size: 13px; color: var(--muted); }
  .lead form { display: grid; gap: 8px; }
  .lead input[type=text], .lead input[type=tel], .lead input[type=email] { height: 40px; border-radius: 12px; padding: 0 12px; font: inherit; font-size: 14px; width: 100%;
    color: var(--ink); background: var(--tint-strong); border: 1px solid var(--edge); }
  .lead input::placeholder { color: var(--muted); }
  .lead label.consent { display: flex; gap: 8px; align-items: flex-start; font-size: 12px; color: var(--muted); line-height: 1.35; }
  .lead label.consent input { flex: none; width: 16px; height: 16px; min-width: 16px; padding: 0; margin: 1px 0 0; border-radius: 4px; accent-color: var(--btn); }
  .on-light .msg.lead { background: rgba(255, 255, 255, .86); }
  .on-dark .msg.lead { background: rgba(8, 24, 110, .86); }
  .lead .row { display: flex; gap: 8px; justify-content: flex-end; margin-top: 2px; }
  .lead .row button { width: auto; height: 38px; padding: 0 16px; border-radius: 999px; font: inherit; font-size: 14px; font-weight: 600; }
  .lead .row .later { background: transparent; color: var(--ink); border: 1px solid var(--edge); }
  .lead .err { color: #e5484d; font-size: 12px; min-height: 0; margin: 0; }
  .on-dark .lead .err { color: #ffb4b4; }
  .note { margin: 8px 4px 0; font-size: 11px; line-height: 1.35; text-align: center; color: var(--muted); }
  .sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; }
  @media (prefers-reduced-motion: reduce) { .respect-motion * { transition-duration: .01s !important; animation: none !important; } }
  `;

  var HTML = `
  <div class="root on-light">
    <div class="launcher glass on-light">
      <button class="launch-btn" type="button" aria-label="Open chat" aria-expanded="false"><span class="logo" aria-hidden="true"></span><img class="launch-img" alt="" aria-hidden="true" hidden></button>
      <div class="greet"><button class="greet-text" type="button"></button><button class="greet-x" type="button" aria-label="Dismiss"><svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2 2l8 8M10 2l-8 8" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg></button></div>
    </div>
    <div class="panel glass on-light" role="dialog" aria-modal="false" hidden>
      <header><span class="title soft"></span><button class="close" type="button" aria-label="Close chat"><svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2 2l8 8M10 2l-8 8" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg></button></header>
      <div class="body"><span class="logo watermark" aria-hidden="true"></span><img class="character" alt="" aria-hidden="true" hidden><div class="log"></div>
      </div>
      <div class="bottom">
        <div class="mic-tip" role="status" aria-live="polite" hidden></div>
        <div class="wave-wrap soft" hidden><canvas aria-hidden="true"></canvas><span class="wave-label"></span></div>
        <form>
          <label class="sr" for="q">Your question</label>
          <input id="q" class="soft" type="text" maxlength="1000" autocomplete="off" enterkeyhint="send" placeholder="Ask about Fracspace…">
          <button class="mic" type="button" aria-label="Ask by voice" aria-pressed="false">
            <svg class="stop-ico" viewBox="0 0 24 24" width="14" height="14" aria-hidden="true"><rect x="5" y="5" width="14" height="14" rx="3" fill="currentColor"/></svg><span class="stop-txt" aria-hidden="true">Stop</span>
            <svg class="mic-ico" viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path fill="currentColor" d="M12 15a3 3 0 0 0 3-3V6a3 3 0 0 0-6 0v6a3 3 0 0 0 3 3zm5-3a5 5 0 0 1-10 0H5a7 7 0 0 0 6 6.92V21h2v-2.08A7 7 0 0 0 19 12h-2z"/></svg>
          </button>
          <button class="send" type="submit" aria-label="Send">
            <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path fill="currentColor" d="M3 20.5 21 12 3 3.5V10l12 2-12 2z"/></svg>
          </button>
          <button class="intro" type="button" hidden><span class="intro-label"></span>
            <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path fill="currentColor" d="M8 5.5v13a1 1 0 0 0 1.5.86l10.4-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5z"/></svg>
          </button>
        </form>
        <p class="note">General information only, not investment advice. Please don't share personal or bank details here.</p>
      </div>
      <p class="live sr" aria-live="polite"></p>
    </div>
    <div class="video-layer" role="dialog" aria-modal="true" aria-label="Intro video" hidden>
      <button class="video-close" type="button">Close</button>
      <div class="video-frame"><div class="video-media"></div></div>
    </div>
  </div>`;

  class FracspaceChat extends HTMLElement {
    connectedCallback() {
      if (this.shadowRoot) return;
      var shadow = this.attachShadow({ mode: 'open' });
      shadow.innerHTML = '<style>' + CSS + '</style>' + HTML;
      start(this, shadow);
    }
  }
  customElements.define('fracspace-chat', FracspaceChat);
  document.body.appendChild(document.createElement('fracspace-chat'));

  function start(host, shadow) {
    var q = function (s) { return shadow.querySelector(s); };
    var root = q('.root'), launcher = q('.launcher'), launchBtn = q('.launch-btn'), greetText = q('.greet-text'), greetX = q('.greet-x');
    var panel = q('.panel'), log = q('.log'), form = q('form'), input = q('input'), micBtn = q('.mic'), sendBtn = q('.send');
    var live = q('.live'), waveWrap = q('.wave-wrap'), canvas = q('canvas'), waveLabel = q('.wave-label');
    var reduceMotion = CONFIG.respectReducedMotion !== false && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (CONFIG.respectReducedMotion !== false) root.classList.add('respect-motion');
    root.style.setProperty('--user-wave', CONFIG.userWaveColour);
    root.style.setProperty('--bot-wave', CONFIG.botWaveColour);
    root.style.setProperty('--logo-url', 'url("' + String(CONFIG.logoUrl || BUILT_IN_LOGO).replace(/"/g, '') + '")');
    q('.title').textContent = CONFIG.botName;
    // Fraxie's character on the chat button (falls back to the Fracspace logo if it can't load)
    function imageSrc(u) {
      var src = String(u || '').trim();
      var m = src.match(/drive\.google\.com\/(?:file\/d\/|open\?id=|uc\?(?:export=\w+&)?id=)([\w-]{10,})/);
      return m ? 'https://lh3.googleusercontent.com/d/' + m[1] + '=w400' : src;
    }
    (function () {
      var src = imageSrc(CONFIG.launcherImage); if (!src) return;
      var img = q('.launch-img'), logo = q('.launch-btn .logo');
      img.onload = function () { img.hidden = false; logo.hidden = true; launcher.classList.add('has-face'); };
      img.onerror = function () { img.remove(); };
      img.src = src;
    })();
    // Fraxie's character in the middle of the chat (falls back to the faded logo if it can't load)
    (function () {
      var src = String(CONFIG.characterImage || '').trim(); if (!src) return;
      var m = src.match(/drive\.google\.com\/(?:file\/d\/|open\?id=|uc\?(?:export=\w+&)?id=)([\w-]{10,})/);
      if (m) src = 'https://lh3.googleusercontent.com/d/' + m[1] + '=w800';
      var img = q('.character'), wm = q('.watermark');
      img.onload = function () { img.hidden = false; wm.hidden = true; };
      img.onerror = function () { img.remove(); wm.hidden = false; };
      img.style.opacity = String(CONFIG.characterOpacity == null ? 0.95 : CONFIG.characterOpacity);
      img.src = src;
    })();
    panel.setAttribute('aria-label', CONFIG.botName);
    greetText.textContent = CONFIG.introText;

    var store = {
      get: function (s, k) { try { return window[s].getItem(k); } catch (e) { return null; } },
      set: function (s, k, v) { try { window[s].setItem(k, v); } catch (e) { } }
    };
    var lastId = store.get('sessionStorage', 'fs-chat-last');
    var sessionId = store.get('sessionStorage', 'fs-chat-session');
    if (!sessionId) { sessionId = (window.crypto && crypto.randomUUID) ? crypto.randomUUID() : String(Date.now()) + Math.random().toString(16).slice(2); store.set('sessionStorage', 'fs-chat-session', sessionId); }
    var chatLog = [];
    try { chatLog = JSON.parse(store.get('sessionStorage', 'fs-chat-log') || '[]'); } catch (e) { chatLog = []; }
    var userCount = chatLog.filter(function (m) { return m.role === 'user'; }).length;
    var interestSeen = store.get('sessionStorage', 'fs-chat-interest') === '1';
    var leadState = store.get('sessionStorage', 'fs-chat-lead') || 'none';       // none | shown | done | later
    function remember(role, text) {
      if (!text) return;
      chatLog.push({ role: role, text: plainOf(text).slice(0, 2000) }); chatLog = chatLog.slice(-60);
      if (role === 'user') userCount++;
      store.set('sessionStorage', 'fs-chat-log', JSON.stringify(chatLog));
    }

    // ---------- follow the section behind: navy section -> white logo and text, white section -> navy ----------
    function colourOf(el) {
      for (; el && el.nodeType === 1; el = el.parentElement) {
        var forced = el.getAttribute('data-chat-theme');
        if (forced === 'dark' || forced === 'light') return forced;
        var m = getComputedStyle(el).backgroundColor.match(/rgba?\(([^)]+)\)/);
        if (m) {
          var v = m[1].split(',').map(parseFloat);
          if (v.length < 4 || v[3] > .5) return (0.2126 * v[0] + 0.7152 * v[1] + 0.0722 * v[2]) / 255 < .5 ? 'dark' : 'light';
        }
      }
      return 'light';
    }
    // Reads what's behind an element: its own vertical position, sliced top to bottom.
    function firstOutside(x, y) {
      var stack = document.elementsFromPoint ? document.elementsFromPoint(x, y) : [];
      for (var k = 0; k < stack.length; k++) if (stack[k] !== host && !host.contains(stack[k])) return stack[k];
      return null;
    }
    function slices(box, n) {
      var x = box.left + box.width / 2, out = [];
      for (var i = 0; i < n; i++) {
        var el = firstOutside(x, box.top + (i + .5) * box.height / n);
        out.push(el ? colourOf(el) : 'light');
      }
      return out;
    }
    function setLook(el, dark) { el.classList.toggle('on-dark', dark); el.classList.toggle('on-light', !dark); }
    function majorityDark(list) { var d = 0; list.forEach(function (t) { if (t === 'dark') d++; }); return d * 2 > list.length; }
    // Paints a gradient that follows the sections exactly: one colour per slice, blended between slices.
    function gradient(list, darkColour, lightColour) {
      var n = list.length;
      return 'linear-gradient(to bottom, ' + list.map(function (t, i) {
        return (t === 'dark' ? darkColour : lightColour) + ' ' + ((i + .5) / n * 100).toFixed(2) + '%';
      }).join(', ') + ')';
    }
    var SLICES = 12;
    function behind() {
      if (animating) return;
      setLook(launcher, majorityDark(slices(launcher.getBoundingClientRect(), 3)));
      if (panel.hidden) return;
      var box = panel.getBoundingClientRect(), list = slices(box, SLICES);
      setLook(panel, majorityDark(list));                                   // border and shadow
      panel.style.backgroundImage = gradient(list, 'rgba(255,255,255,.05)', 'rgba(255,255,255,.20)');
      // Each part takes the look of the slices directly behind it.
      function lookFor(el) {
        var r = el.getBoundingClientRect(), part = [];
        for (var i = 0; i < SLICES; i++) {
          var y = box.top + (i + .5) * box.height / SLICES;
          if (y >= r.top && y <= r.bottom) part.push(list[i]);
        }
        if (!part.length) part.push(list[Math.max(0, Math.min(SLICES - 1, Math.floor((r.top + r.height / 2 - box.top) / box.height * SLICES)))]);
        setLook(el, majorityDark(part));
      }
      lookFor(q('header')); lookFor(q('.bottom'));
      Array.prototype.forEach.call(log.querySelectorAll('.msg'), function (m) {
        var r = m.getBoundingClientRect(), lr = log.getBoundingClientRect();
        if (r.bottom > lr.top && r.top < lr.bottom) lookFor(m);            // only bubbles in view
      });
      // The logo: white over navy, navy over white, split exactly at the section edge.
      var wm = q('.watermark');
      if (wm.hidden) return;
      wm.style.backgroundImage = gradient(slices(wm.getBoundingClientRect(), 8), '#ffffff', '#021265');
    }
    var queued = false;
    function queueTheme() { if (!queued && !animating) { queued = true; requestAnimationFrame(function () { queued = false; behind(); }); } }
    window.addEventListener('scroll', queueTheme, { passive: true });
    log.addEventListener('scroll', queueTheme, { passive: true });
    var scrollFade = null;   // show the slim scrollbar briefly while scrolling (touch screens have no hover)
    log.addEventListener('scroll', function () { log.classList.add('scrolling'); clearTimeout(scrollFade); scrollFade = setTimeout(function () { log.classList.remove('scrolling'); }, 900); }, { passive: true });
    window.addEventListener('resize', queueTheme);
    queueTheme();

    // ---------- dynamic positioning: sit at bottom-right normally, or move above .fs-float-wrap when visible ----------
    var syncQueued = false;
    function syncPosition() {
      syncQueued = false;
      var floatEl = document.querySelector('.fs-float-wrap');
      if (floatEl) {
        var r = floatEl.getBoundingClientRect();
        if (r.height > 0 && r.width > 0) {
          var lBottom = Math.round(window.innerHeight - r.top + 12);
          root.style.setProperty('--launcher-bottom', lBottom + 'px');
          root.style.setProperty('--panel-bottom', (lBottom + 76) + 'px');
          return;
        }
      }
      root.style.removeProperty('--launcher-bottom');
      root.style.removeProperty('--panel-bottom');
    }
    function queueSyncPosition() {
      if (!syncQueued) { syncQueued = true; requestAnimationFrame(syncPosition); }
    }
    if (window.MutationObserver) {
      new MutationObserver(queueSyncPosition).observe(document.body, { childList: true, subtree: true });
    }
    window.addEventListener('resize', queueSyncPosition, { passive: true });
    syncPosition();

    // ---------- the greeting pill: grows out of the logo, then folds back by itself ----------
    var pillTimer = null, pillHover = false;
    function closePill() {
      clearTimeout(pillTimer);
      if (!launcher.classList.contains('open-pill')) return;
      launcher.classList.remove('open-pill');
      var key = CONFIG.introPillWhen === 'first-visit-only' ? 'localStorage' : 'sessionStorage';
      store.set(key, 'fs-chat-greeted', '1');
    }
    function armPillTimer() {
      clearTimeout(pillTimer);
      pillTimer = setTimeout(function () { if (!pillHover) closePill(); else armPillTimer(); }, Math.max(2, CONFIG.introPillSeconds || 6) * 1000);
    }
    function shouldShowPill() {
      if (!CONFIG.showIntroOnFirstVisit) return false;
      if (CONFIG.introPillWhen === 'every-page') return true;
      if (CONFIG.introPillWhen === 'first-visit-only') return !store.get('localStorage', 'fs-chat-greeted');
      return !store.get('sessionStorage', 'fs-chat-greeted');                  // every visit: once per browser session
    }
    if (shouldShowPill()) {
      setTimeout(function () { if (panel.hidden) { launcher.classList.add('open-pill'); armPillTimer(); } }, 1200);
    }
    launcher.addEventListener('mouseenter', function () { pillHover = true; });
    launcher.addEventListener('mouseleave', function () { pillHover = false; });
    greetX.addEventListener('click', function (e) { e.stopPropagation(); closePill(); launchBtn.focus(); });

    // ---------- messages ----------
    function bubble(who) {
      var p = document.createElement('p'); p.className = 'msg ' + (who === 'user' ? 'user' : 'bot');
      log.appendChild(p); log.scrollTop = log.scrollHeight; queueTheme(); return p;
    }
    function say(text, who, tagText) {
      var p = bubble(who);
      if (tagText) { var t = document.createElement('span'); t.className = 'voice-tag'; t.textContent = tagText; p.appendChild(t); }
      p.appendChild(document.createTextNode(text)); return p;
    }
    function typingDots() { var p = bubble('bot'); p.setAttribute('aria-label', 'Assistant is typing'); p.innerHTML = '<span class="dots"><i></i><i></i><i></i></span>'; return p; }
    // ---------- answers: clickable links and a sliding image strip ----------
    var IMG_RE = /\[\[\s*IMAGES:([\s\S]*?)\]\]/gi;
    function noImages(text) { return String(text || '').replace(IMG_RE, '').replace(/\n{3,}/g, '\n\n').trim(); }
    function plainOf(text) { return noImages(text).replace(/\*\*(.+?)\*\*/g, '$1').replace(/__(.+?)__/g, '$1'); }
    function imageOk(url) {
      var m = /^https:\/\/([^\/?#]+)/i.exec(url); if (!m) return false;
      var hosts = (CONFIG.images && CONFIG.images.allowedHosts) || [];
      return !hosts.length || hosts.indexOf(m[1].toLowerCase()) >= 0;
    }
    function imagesOf(text) {
      var out = [], m; IMG_RE.lastIndex = 0;
      while ((m = IMG_RE.exec(String(text || '')))) m[1].split(';').forEach(function (part) {
        var bits = part.split('|'), url = String(bits.pop() || '').trim(), cap = bits.join('|').trim();
        if (imageOk(url) && !out.some(function (x) { return x.url === url; })) out.push({ url: url, cap: cap });
      });
      return out.slice(0, (CONFIG.images && CONFIG.images.max) || 4);
    }
    function gallery(imgs) {
      var wrap = document.createElement('div'); wrap.className = 'gallery'; wrap.setAttribute('role', 'group'); wrap.setAttribute('aria-label', 'Images');
      var track = document.createElement('div'); track.className = 'track'; wrap.appendChild(track);
      imgs.forEach(function (im) {
        var a = document.createElement('a'); a.className = 'shot'; a.href = im.url; a.target = '_blank'; a.rel = 'noopener noreferrer';
        var img = document.createElement('img'); img.src = im.url; img.alt = im.cap || 'Property image'; img.loading = 'lazy'; img.decoding = 'async';
        img.onerror = function () { a.remove(); };
        a.appendChild(img);
        if (im.cap) { var c = document.createElement('span'); c.textContent = im.cap; a.appendChild(c); }
        track.appendChild(a);
      });
      var paused = false, resumeT = null, secs = (CONFIG.images && CONFIG.images.slideSeconds) || 2.5;
      ['mouseenter', 'focusin'].forEach(function (e) { wrap.addEventListener(e, function () { paused = true; }); });
      ['mouseleave', 'focusout'].forEach(function (e) { wrap.addEventListener(e, function () { paused = false; }); });
      wrap.addEventListener('touchstart', function () { paused = true; clearTimeout(resumeT); resumeT = setTimeout(function () { paused = false; }, 5000); }, { passive: true });
      if (!reduceMotion && imgs.length > 1) {
        var timer = setInterval(function () {
          if (!wrap.isConnected) { clearInterval(timer); return; }
          if (paused || panel.hidden) return;
          var first = track.firstElementChild; if (!first) return;
          var step = first.getBoundingClientRect().width + 8, max = track.scrollWidth - track.clientWidth;
          if (max <= 2) return;
          track.scrollTo({ left: track.scrollLeft + step > max + 2 ? 0 : track.scrollLeft + step, behavior: 'smooth' });
        }, secs * 1000);
      }
      return wrap;
    }
    // Bold (**text**), underline (__text__) and https links inside one line of text.
    function inline(el, str) {
      var re = /\*\*([^*\n]+?)\*\*|__([^_\n]+?)__|(https:\/\/[^\s<>"')\]]+)|([A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,})|(\+\d{1,3}[\s-]?\d[\d\s-]{7,}\d)/g, last = 0, m;
      while ((m = re.exec(str))) {
        if (m.index > last) el.appendChild(document.createTextNode(str.slice(last, m.index)));
        if (m[1] != null) { var b = document.createElement('strong'); inline(b, m[1]); el.appendChild(b); }
        else if (m[2] != null) { var u = document.createElement('u'); inline(u, m[2]); el.appendChild(u); }
        else if (m[4] != null) { var em = document.createElement('a'); em.href = 'mailto:' + m[4]; em.textContent = m[4]; el.appendChild(em); }
        else if (m[5] != null) { var ph = document.createElement('a'); ph.href = 'tel:' + m[5].replace(/[^\d+]/g, ''); ph.textContent = m[5]; el.appendChild(ph); }
        else {
          var url = m[3].replace(/[.,;:!?]+$/, ''), a = document.createElement('a');
          a.href = url; a.target = '_blank'; a.rel = 'noopener noreferrer';
          a.textContent = /maps\.app\.goo\.gl|google\.[a-z.]+\/maps|goo\.gl\/maps/i.test(url) ? 'Open in Google Maps' : url;
          el.appendChild(a);
          if (url.length < m[3].length) el.appendChild(document.createTextNode(m[3].slice(url.length)));
        }
        last = re.lastIndex;
      }
      if (last < str.length) el.appendChild(document.createTextNode(str.slice(last)));
    }
    // Lines become paragraphs; "- " / "• " lines become a bullet list, "1. " lines a numbered list.
    function renderRich(p, text) {
      var imgs = imagesOf(text), lines = noImages(text).split('\n'), list = null, listType = '';
      p.textContent = '';
      lines.forEach(function (raw) {
        var line = raw.replace(/\s+$/, ''), b = /^\s*[-•*]\s+(.*)$/.exec(line), n = /^\s*(\d+)[.)]\s+(.*)$/.exec(line);
        if (b || n) {
          var type = b ? 'ul' : 'ol';
          if (!list || listType !== type) { list = document.createElement(type); listType = type; p.appendChild(list); }
          var li = document.createElement('li'); inline(li, b ? b[1] : n[2]); list.appendChild(li);
          return;
        }
        list = null;
        if (!line.trim()) { if (p.lastChild && !(p.lastChild.className === 'gap')) { var g = document.createElement('span'); g.className = 'gap'; p.appendChild(g); } return; }
        var d = document.createElement('span'); d.className = 'line'; inline(d, line); p.appendChild(d);
      });
      while (p.lastChild && p.lastChild.className === 'gap') p.removeChild(p.lastChild);
      p.classList.toggle('has-gallery', imgs.length > 0);
      if (imgs.length) p.appendChild(gallery(imgs));
    }
    function typeOut(p, text, durationMs) {
      if (!CONFIG.typingEffect) {
        live.textContent = plainOf(text); p.removeAttribute('aria-label'); p.removeAttribute('aria-hidden');
        renderRich(p, text); log.scrollTop = log.scrollHeight; queueTheme(); return Promise.resolve();
      }
      var full = text; text = plainOf(text);
      live.textContent = text; p.removeAttribute('aria-label'); p.setAttribute('aria-hidden', 'true'); p.textContent = '';
      if (reduceMotion) { renderRich(p, full); p.removeAttribute('aria-hidden'); return Promise.resolve(); }
      var total = durationMs || (text.length / CONFIG.typingCharsPerSecond) * 1000, t0 = performance.now();
      p.classList.add('caret');
      return new Promise(function (done) {
        (function step(now) {
          var n = Math.min(text.length, Math.ceil(text.length * (now - t0) / Math.max(total, 1)));
          p.textContent = text.slice(0, n); log.scrollTop = log.scrollHeight;
          if (n < text.length) requestAnimationFrame(step); else { p.classList.remove('caret'); p.removeAttribute('aria-hidden'); renderRich(p, full); log.scrollTop = log.scrollHeight; done(); }
        })(t0);
      });
    }

    // ---------- frequency animation ----------
    var audioCtx = null, analyser = null, drawing = false, waveColour = CONFIG.userWaveColour;
    function ctx() { if (!audioCtx) { var AC = window.AudioContext || window.webkitAudioContext; audioCtx = new AC(); } if (audioCtx.state === 'suspended') audioCtx.resume(); return audioCtx; }
    function showWave(source, colour, label) {
      analyser = ctx().createAnalyser(); analyser.fftSize = 128; analyser.smoothingTimeConstant = .75; source.connect(analyser);
      waveColour = colour; waveLabel.textContent = label; waveLabel.style.color = colour; waveWrap.hidden = false;
      if (!drawing) { drawing = true; requestAnimationFrame(draw); }
    }
    function hideWave() { drawing = false; waveWrap.hidden = true; analyser = null; }
    function draw() {
      if (!drawing || !analyser) return;
      var dpr = window.devicePixelRatio || 1, w = canvas.clientWidth, h = canvas.clientHeight;
      if (canvas.width !== w * dpr) { canvas.width = w * dpr; canvas.height = h * dpr; }
      var g = canvas.getContext('2d'); g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, w, h);
      var data = new Uint8Array(analyser.frequencyBinCount); analyser.getByteFrequencyData(data);
      var bars = 40, gap = 3, bw = (w - 20 - gap * (bars - 1)) / bars, mid = h / 2 + 6;
      g.fillStyle = waveColour;
      for (var i = 0; i < bars; i++) {
        var v = data[Math.floor(i * data.length / bars)] / 255, bh = Math.max(3, v * (h - 20)), x = 10 + i * (bw + gap);
        if (g.roundRect) { g.beginPath(); g.roundRect(x, mid - bh / 2, bw, bh, bw / 2); g.fill(); } else g.fillRect(x, mid - bh / 2, bw, bh);
      }
      requestAnimationFrame(draw);
    }

    // ---------- talking to n8n (OpenAI + your knowledge base) ----------
    var busy = false, speaking = false, player = null, cooling = false;
    function pauseFor(seconds) {
      cooling = true; var ph = input.placeholder;
      input.disabled = sendBtn.disabled = micBtn.disabled = true; input.placeholder = 'Please wait a moment…';
      setTimeout(function () { cooling = false; input.placeholder = ph; if (!busy) { input.disabled = sendBtn.disabled = micBtn.disabled = false; input.focus(); } }, seconds * 1000);
    }
    function setBusy(b) { busy = b; input.disabled = sendBtn.disabled = b; micBtn.disabled = b && !speaking; }
    function ask(payload, voiceBubble) {
      setBusy(true);
      var dots = typingDots();
      payload.previousResponseId = lastId;
      return fetch(CONFIG.webhookUrl, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) })
        .then(function (r) {
          if (r.status === 429) return r.json().catch(function () { return {}; }).then(function (d) { var e = new Error('rate'); e.rate = d || {}; throw e; });
          if (!r.ok) throw new Error('HTTP ' + r.status); return r.json();
        })
        .then(function (data) {
          if (voiceBubble) voiceBubble.lastChild.textContent = (data && data.transcript) || '(we could not make out your question)';
          if (data && data.responseId) { lastId = data.responseId; store.set('sessionStorage', 'fs-chat-last', lastId); }
          var text = (data && data.reply) || "Sorry, I couldn't answer that. Please try again.";
          if (voiceBubble && data && data.transcript) { remember('user', data.transcript); noticeInterest(data.transcript); }
          remember('assistant', text);
          if (data && data.leadInterest) { interestSeen = true; store.set('sessionStorage', 'fs-chat-interest', '1'); }
          var shown = (data && data.audio) ? speak(data.audio, dots, text) : typeOut(dots, text);
          return Promise.resolve(shown).then(function () { if (data && data.ui) showSurface(data.ui, dots); }).then(maybeShowLead);
        })
        .catch(function (e) {
          dots.removeAttribute('aria-label');
          if (e && e.rate) {                                  // too many messages: Fraxie's own message, then a short pause
            renderRich(dots, e.rate.reply || "You're sending messages a little fast. Please wait a moment and try again.");
            pauseFor(Math.min(Number(e.rate.retryAfter) || 10, 30));
          } else dots.textContent = 'Sorry, something went wrong. Please try again in a moment.';
        })
        .finally(function () { setBusy(false); if (cooling) { input.disabled = sendBtn.disabled = micBtn.disabled = true; } else if (!speaking) input.focus(); });
    }
    function speak(b64, el, text) {
      var bytes = Uint8Array.from(atob(b64), function (c) { return c.charCodeAt(0); });
      return ctx().decodeAudioData(bytes.buffer.slice(0)).then(function (buffer) {
        player = ctx().createBufferSource(); player.buffer = buffer; player.connect(ctx().destination);
        showWave(player, CONFIG.botWaveColour, 'Assistant speaking…');
        speaking = true; micBtn.classList.add('speaking'); micBtn.setAttribute('aria-label', 'Stop the spoken answer'); micBtn.disabled = false;
        player.onended = stopSpeaking; player.start();
        return typeOut(el, text, buffer.duration * 1000);
      }).catch(function () { return typeOut(el, text); });
    }
    function stopSpeaking() {
      if (player) { try { player.onended = null; player.stop(); } catch (e) { } player = null; }
      speaking = false; micBtn.classList.remove('speaking'); micBtn.setAttribute('aria-label', 'Ask by voice'); hideWave();
    }

    // ---------- voice questions ----------
    var recorder = null, stream = null, chunks = [], stopTimer = null, levelTimer = null, voicePeak = 0;
    function pickType() {
      var t = ['audio/webm;codecs=opus', 'audio/webm', 'audio/mp4', 'audio/ogg;codecs=opus'];
      for (var i = 0; i < t.length; i++) if (window.MediaRecorder && MediaRecorder.isTypeSupported && MediaRecorder.isTypeSupported(t[i])) return t[i];
      return '';
    }
    function startRecording() {
      if (!navigator.mediaDevices || !window.MediaRecorder) { say('Voice questions are not supported in this browser. Please type your question.', 'bot'); return; }
      ctx();
      navigator.mediaDevices.getUserMedia({ audio: true }).then(function (s) {
        stream = s; chunks = [];
        var type = pickType();
        recorder = type ? new MediaRecorder(s, { mimeType: type }) : new MediaRecorder(s);
        recorder.ondataavailable = function (e) { if (e.data.size) chunks.push(e.data); };
        recorder.onstop = sendRecording; recorder.start();
        showWave(ctx().createMediaStreamSource(s), CONFIG.userWaveColour, 'Listening… tap Stop to send');
        // Measure how loud the recording gets, so silence is never sent.
        voicePeak = 0; clearInterval(levelTimer);
        var meter = analyser, buf = new Uint8Array(meter.fftSize);
        levelTimer = setInterval(function () {
          meter.getByteTimeDomainData(buf);
          var sum = 0; for (var i = 0; i < buf.length; i++) { var v = (buf[i] - 128) / 128; sum += v * v; }
          voicePeak = Math.max(voicePeak, Math.sqrt(sum / buf.length));
        }, 80);
        micBtn.setAttribute('aria-pressed', 'true'); micBtn.setAttribute('aria-label', 'Stop recording and send');
        stopTimer = setTimeout(stopRecording, CONFIG.maxRecordSeconds * 1000);
      }).catch(function () { say('Please allow microphone access to ask by voice, or type your question.', 'bot'); });
    }
    function stopRecording() {
      clearTimeout(stopTimer); clearInterval(levelTimer);
      if (recorder && recorder.state !== 'inactive') recorder.stop();
      if (stream) stream.getTracks().forEach(function (t) { t.stop(); });
      micBtn.setAttribute('aria-pressed', 'false'); micBtn.setAttribute('aria-label', 'Ask by voice'); hideWave();
    }
    function sendRecording() {
      var type = (recorder && recorder.mimeType) || 'audio/webm', blob = new Blob(chunks, { type: type });
      if (blob.size < 1500) { say("I didn't catch that. Tap the mic and speak a little longer.", 'bot'); return; }
      if (voicePeak < (CONFIG.voiceMinLevel || 0.03)) { say("I didn't hear anything 🎤 Tap the mic and try again, a little closer to your microphone.", 'bot'); return; }
      var reader = new FileReader();
      reader.onloadend = function () {
        var mine = say('Transcribing…', 'user', '🎤 Voice question');
        ask({ audio: String(reader.result).split(',')[1] || '', audioType: type, wantVoice: true }, mine);
      };
      reader.readAsDataURL(blob);
    }
    micBtn.addEventListener('click', function () {
      if (speaking) { stopSpeaking(); return; }
      if (recorder && recorder.state === 'recording') stopRecording(); else if (!busy) startRecording();
    });

    // ---------- lead form: appears once the visitor shows interest, after a few questions ----------
    function noticeInterest(text) {
      var re = (CONFIG.leadForm || {}).interestWords;
      if (re && re.test && re.test(String(text || ''))) { interestSeen = true; store.set('sessionStorage', 'fs-chat-interest', '1'); }
    }
    // Two triggers: interest (from Fraxie or the visitor's own words), and every Nth question. Never after the form was sent.
    function maybeShowLead() {
      var lf = CONFIG.leadForm || {};
      if (!lf.enabled || !lf.webhookUrl || leadState === 'done' || log.querySelector('.lead')) return;
      var byInterest = interestSeen && userCount >= (lf.afterUserMessages || 3) && store.get('sessionStorage', 'fs-chat-lead-interest') !== 'shown';
      var every = Number(lf.everyNQuestions) || 0;
      var byCount = every > 0 && userCount > 0 && userCount % every === 0 && store.get('sessionStorage', 'fs-chat-lead-at') !== String(userCount);
      if (!byInterest && !byCount) return;
      var last = Number(store.get('sessionStorage', 'fs-chat-lead-last') || 0), gap = Number(lf.minGapQuestions);
      if (last && userCount - last < (isNaN(gap) ? 5 : gap)) return;              // shown recently: don't push it again yet
      store.set('sessionStorage', 'fs-chat-lead-last', String(userCount));
      if (byInterest) store.set('sessionStorage', 'fs-chat-lead-interest', 'shown');
      store.set('sessionStorage', 'fs-chat-lead-at', String(userCount));
      leadState = 'shown'; store.set('sessionStorage', 'fs-chat-lead', 'shown');
      setTimeout(showLeadForm, reduceMotion ? 0 : 600);
    }
    function showLeadForm(interest) {
      var lf = CONFIG.leadForm;
      var old = log.querySelector('.lead:not(.booking)'); if (old && interest) old.remove();
      var card = bubble('bot'); card.classList.add('lead');
      card.innerHTML = '<strong></strong><p></p>' +
        '<form novalidate>' +
        '<input type="text" name="name" autocomplete="name" placeholder="Your name" aria-label="Your name" maxlength="80" required>' +
        '<input type="tel" name="phone" autocomplete="tel" inputmode="tel" placeholder="Phone number" aria-label="Phone number" maxlength="25" required>' +
        '<input type="email" name="email" autocomplete="email" placeholder="Email" aria-label="Email" maxlength="120" required>' +
        '<input type="text" name="interest" placeholder="What interests you? (optional)" aria-label="What interests you (optional)" maxlength="300">' +
        '<label class="consent"><input type="checkbox" name="consent"> <span>I agree that Fracspace may contact me about this enquiry.</span></label>' +
        '<p class="err" role="alert"></p>' +
        '<div class="row"><button type="button" class="later">Not now</button><button type="submit" class="go">Send</button></div>' +
        '</form>';
      if (interest) { var fi = card.querySelector('input[name="interest"]'); if (fi) fi.value = String(interest).slice(0, 300); }
      card.querySelector('strong').textContent = lf.title;
      card.querySelector('p').textContent = lf.text;
      var f = card.querySelector('form'), err = card.querySelector('.err'), go = card.querySelector('.go');
      log.scrollTop = log.scrollHeight; queueTheme();
      card.querySelector('.later').addEventListener('click', function () {
        leadState = 'later'; store.set('sessionStorage', 'fs-chat-lead', 'later'); card.remove(); input.focus();
      });
      f.addEventListener('submit', function (e) {
        e.preventDefault();
        var el = f.elements; var v = { name: el['name'].value.trim(), phone: el['phone'].value.trim(), email: el['email'].value.trim(), interest: el['interest'].value.trim(), consent: el['consent'].checked };
        var digits = v.phone.replace(/[^\d]/g, '');
        err.textContent = v.name.length < 2 ? 'Please enter your name.' : (digits.length < 10 || digits.length > 15) ? 'Please enter a valid phone number.' :
          !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email) ? 'Please enter a valid email address.' : !v.consent ? 'Please tick the box so our team can contact you.' : '';
        if (err.textContent) return;
        go.disabled = true; go.textContent = 'Sending…';
        v.transcript = chatLog; v.sessionId = sessionId; v.page = location.href;
        fetch(lf.webhookUrl, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(v) })
          .then(function (r) { return r.json().catch(function () { return {}; }).then(function (d) { if (!r.ok || !d.ok) throw new Error(d.error || 'HTTP ' + r.status); return d; }); })
          .then(function () {
            leadState = 'done'; store.set('sessionStorage', 'fs-chat-lead', 'done');
            card.remove(); var t = typingDots(); setTimeout(function () { typeOut(t, lf.thanks); }, reduceMotion ? 0 : 400);
          })
          .catch(function (x) { go.disabled = false; go.textContent = 'Send'; err.textContent = (x && x.message && !/^HTTP/.test(x.message)) ? x.message : 'Sorry, that did not go through. Please try again.'; });
      });
      setTimeout(function () { try { f.elements['name'].focus(); } catch (e) { } }, 50);
    }

    // ---------- "Talk with Fraxie" tip above the mic (first visit only) ----------
    var micTip = q('.mic-tip'), tipTimer = null;
    function hideMicTip(now) {
      clearTimeout(tipTimer); micBtn.classList.remove('tip-glow'); log.classList.remove('tip-space');
      if (micTip.hidden) return;
      if (now || reduceMotion) { micTip.hidden = true; micTip.className = 'mic-tip'; return; }
      micTip.classList.remove('show'); micTip.classList.add('hide');
      setTimeout(function () { micTip.hidden = true; micTip.className = 'mic-tip'; }, 400);
    }
    function showMicTip() {
      var t = CONFIG.micTip || {};
      if (!t.enabled || store.get('localStorage', 'fs-mic-tip') || panel.hidden || busy || speaking) return;
      store.set('localStorage', 'fs-mic-tip', '1');
      var b = q('.bottom').getBoundingClientRect(), m = micBtn.getBoundingClientRect();
      micTip.textContent = t.text || 'Talk with Fraxie 🤖';
      micTip.style.left = (m.left - b.left + m.width / 2) + 'px';
      micTip.hidden = false; micTip.className = 'mic-tip show'; micBtn.classList.add('tip-glow');
      log.classList.add('tip-space'); setTimeout(function () { log.scrollTop = log.scrollHeight; }, 320);
      tipTimer = setTimeout(function () { hideMicTip(false); }, Math.max(2, t.seconds || 4.5) * 1000);
    }
    micBtn.addEventListener('click', function () { hideMicTip(true); }, true);

    // ---------- A2UI v1.0: cards and lists sent by Fraxie (Fraxie component catalog) ----------
    // Renders only the components below; anything unknown is skipped. Images only from the allowed hosts.
    var A2UI_CATALOG = 'https://fracspace.com/a2ui/fraxie-catalog/v1';
    function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
    function pointer(model, path) {
      if (typeof path !== 'string' || path.charAt(0) !== '/') return undefined;
      return path.split('/').slice(1).reduce(function (o, k) { return o == null ? undefined : o[k.replace(/~1/g, '/').replace(/~0/g, '~')]; }, model);
    }
    function val(v, model) { return v && typeof v === 'object' && !Array.isArray(v) && typeof v.path === 'string' ? pointer(model, v.path) : v; }
    function a2Image(url, alt) { if (!imageOk(url)) return null; var im = el('img'); im.src = url; im.alt = alt || ''; im.loading = 'lazy'; im.decoding = 'async'; return im; }
    function surfaceAction(action) {
      if (!action || typeof action.name !== 'string') return;
      var ctxv = action.context || {};
      if (action.name === 'open_lead_form') { showLeadForm(ctxv.property ? 'Interested in ' + ctxv.property : ''); log.scrollTop = log.scrollHeight; return; }
      if (action.name === 'open_url') { if (/^https:\/\//.test(ctxv.url || '')) window.open(ctxv.url, '_blank', 'noopener'); return; }
      if (busy) return;
      setBusy(true); var dots = typingDots();
      fetch(CONFIG.webhookUrl, {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ version: 'v1.0', action: { name: action.name, context: ctxv }, sessionId: sessionId })
      })
        .then(function (r) { return r.json().catch(function () { return {}; }).then(function (d) { return { status: r.status, d: d || {} }; }); })
        .then(function (res) {
          if (res.status === 429) { renderRich(dots, res.d.reply || "You're going a little fast. Please wait a moment."); return; }
          if (!res.d.ui) { dots.textContent = res.d.reply || 'Sorry, that isn\'t available right now.'; return; }
          dots.removeAttribute('aria-label'); dots.textContent = ''; if (res.d.reply) renderRich(dots, res.d.reply);
          showSurface(res.d.ui, dots);
        })
        .catch(function () { dots.textContent = 'Sorry, something went wrong. Please try again in a moment.'; })
        .finally(function () { setBusy(false); });
    }
    var A2 = {
      Card: function (c, r) { var d = el('div', 'a2-card'); r.child(d, c.child); return d; },
      Column: function (c, r) { var d = el('div', 'a2-col'); r.children(d, c.children); return d; },
      Row: function (c, r) { var d = el('div', 'a2-row'); r.children(d, c.children); return d; },
      Divider: function () { return el('hr', 'a2-hr'); },
      Text: function (c, r) { var v = String(r.val(c.text) || ''); if (!v) return null; var d = el('p', 'a2-text a2-' + (c.variant || 'body')); inline(d, v); return d; },
      Badge: function (c, r) { var v = String(r.val(c.text) || ''); return v ? el('span', 'a2-badge a2-' + (c.tone || 'neutral'), v) : null; },
      Image: function (c, r) { return a2Image(r.val(c.url), r.val(c.alt)); },
      Carousel: function (c, r) {
        var list = (r.val(c.images) || []).filter(function (x) { return x && imageOk(x.url || x); }).slice(0, 8);
        if (!list.length) return null;
        var d = el('div', 'a2-carousel');
        list.forEach(function (x) { var f = el('figure'); f.appendChild(a2Image(x.url || x, x.caption || '')); if (x.caption) f.appendChild(el('figcaption', '', x.caption)); d.appendChild(f); });
        return d;
      },
      Facts: function (c, r) {
        var rows = (r.val(c.rows) || []).filter(function (x) { return x && x.label && x.value; });
        if (!rows.length) return null;
        var d = el('dl', 'a2-facts');
        rows.forEach(function (x) { var w = el('div'); w.appendChild(el('dt', '', x.label)); w.appendChild(el('dd', '', x.value)); d.appendChild(w); });
        return d;
      },
      Chips: function (c, r) {
        var items = (r.val(c.items) || []).filter(Boolean).slice(0, 12); if (!items.length) return null;
        var d = el('div', 'a2-chips'); items.forEach(function (x) { d.appendChild(el('span', 'a2-chip', String(x))); }); return d;
      },
      Button: function (c, r) {
        var b = el('button', 'a2-btn' + (c.variant === 'primary' ? ' a2-primary' : ''), String(r.val(c.label) || '')); b.type = 'button';
        b.addEventListener('click', function () { surfaceAction(c.action); });
        return b;
      },
      PropertyList: function (c, r) {
        var items = (r.val(c.items) || []).filter(function (x) { return x && x.name; });
        if (!items.length) return null;
        var open = items.filter(function (x) { return !x.sold; }), sold = items.filter(function (x) { return x.sold; });
        var first = Math.max(3, Number(c.initialCount) || 5), filter = 'all', expanded = false;
        var d = el('div', 'a2-plist'), chips = el('div', 'a2-filters'), list = el('div', 'a2-rows'), more = el('button', 'a2-btn a2-more'), soldBox = el('div', 'a2-soldbox');
        more.type = 'button';
        var inRegion = function (x) { return filter === 'all' || x.region === filter; };
        var row = function (x) {
          var b = el('button', 'a2-prow' + (x.sold ? ' is-sold' : '')); b.type = 'button';
          var th = el('span', 'a2-thumb'); var im = a2Image(x.image, ''); if (im) th.appendChild(im); b.appendChild(th);
          var mid = el('span', 'a2-pmid'); mid.appendChild(el('span', 'a2-pname', x.name)); mid.appendChild(el('span', 'a2-ploc', x.location || '')); b.appendChild(mid);
          var right = el('span', 'a2-pright'); right.appendChild(el('span', 'a2-pprice', x.price || ''));
          if (x.sold) right.appendChild(el('span', 'a2-badge a2-sold', 'Sold out'));
          else if (x.left > 0 && x.left <= 5) right.appendChild(el('span', 'a2-badge a2-warn', 'Only ' + x.left + ' left'));
          else if (x.left > 0) right.appendChild(el('span', 'a2-badge a2-neutral', x.left + (x.total ? ' of ' + x.total : '') + ' left'));
          b.appendChild(right); b.appendChild(el('span', 'a2-chev', '›'));
          b.setAttribute('aria-label', x.name + (x.sold ? ', sold out' : '') + (x.price ? ', ' + x.price : ''));
          b.addEventListener('click', function () { surfaceAction({ name: 'show_property', context: { id: x.id } }); });
          return b;
        };
        var draw = function () {
          list.innerHTML = '';
          var shown = open.filter(inRegion), cut = expanded ? shown.length : Math.min(shown.length, first);
          shown.slice(0, cut).forEach(function (x) { list.appendChild(row(x)); });
          if (!shown.length) list.appendChild(el('p', 'a2-text a2-caption', 'No properties open in this region right now.'));
          more.hidden = shown.length <= cut; more.textContent = 'Show all ' + shown.length + ' properties';
          soldBox.innerHTML = '';
          var s2 = sold.filter(inRegion);
          if (c.showSoldOut && s2.length) {
            var t = el('button', 'a2-soldtoggle', 'Sold out (' + s2.length + ')'); t.type = 'button'; t.setAttribute('aria-expanded', 'false');
            var inner = el('div', 'a2-rows'); inner.hidden = true; s2.forEach(function (x) { inner.appendChild(row(x)); });
            t.addEventListener('click', function () { inner.hidden = !inner.hidden; t.setAttribute('aria-expanded', String(!inner.hidden)); t.classList.toggle('open', !inner.hidden); });
            soldBox.appendChild(t); soldBox.appendChild(inner);
          }
        };
        var regions = ['India', 'Abroad'].filter(function (g) { return items.some(function (x) { return x.region === g; }); });
        if (regions.length > 1) [['all', 'All']].concat(regions.map(function (g) { return [g, g]; })).forEach(function (f) {
          var n = open.filter(function (x) { return f[0] === 'all' || x.region === f[0]; }).length;
          var b = el('button', 'a2-filter' + (f[0] === 'all' ? ' on' : ''), f[1] + ' ' + n); b.type = 'button';
          b.addEventListener('click', function () { filter = f[0]; expanded = false; Array.prototype.forEach.call(chips.children, function (x) { x.classList.toggle('on', x === b); }); draw(); });
          chips.appendChild(b);
        });
        more.addEventListener('click', function () { expanded = true; draw(); });
        if (chips.children.length) d.appendChild(chips);
        d.appendChild(list); d.appendChild(more); d.appendChild(soldBox); draw();
        return d;
      }
    };
    function renderSurface(msg) {
      var cs = msg && msg.createSurface;
      if (!cs || !Array.isArray(cs.components)) return null;
      var byId = {}; cs.components.forEach(function (c) { if (c && typeof c.id === 'string') byId[c.id] = c; });
      var model = cs.dataModel || {}, depth = 0;
      var r = {
        val: function (v) { return val(v, model); },
        build: function (id) {
          var c = byId[id]; if (!c || depth > 20) return null;
          var fn = Object.prototype.hasOwnProperty.call(A2, c.component) ? A2[c.component] : null; if (!fn) return null;
          depth++; try { return fn(c, r); } catch (e) { return null; } finally { depth--; }
        },
        child: function (parent, id) { var n = r.build(id); if (n) parent.appendChild(n); },
        children: function (parent, ids) { (Array.isArray(ids) ? ids : []).forEach(function (id) { r.child(parent, id); }); }
      };
      var root = r.build('root'); if (!root) return null;
      var wrap = el('div', 'a2-surface'); wrap.setAttribute('data-surface', String(cs.surfaceId || '')); wrap.appendChild(root);
      return wrap;
    }
    function showSurface(ui, intoBubble) {
      var msgs = Array.isArray(ui) ? ui : [ui];
      msgs.forEach(function (m) {
        if (!m || (m.version !== 'v1.0' && m.version !== '1.0')) return;
        var node = renderSurface(m); if (!node) return;
        if (intoBubble) { intoBubble.classList.add('has-surface'); intoBubble.appendChild(node); }
        else { var b = bubble('bot'); b.classList.add('has-surface'); b.appendChild(node); }
      });
      log.scrollTop = log.scrollHeight; queueTheme();
    }

    // ---------- quick options under the greeting ----------
    function hideQuickReplies() {
      var box = log.querySelector('.quick'); if (!box) return;
      box.classList.add('leaving'); setTimeout(function () { box.remove(); }, reduceMotion ? 0 : 260);
    }
    function contactText() {
      var c = CONFIG.contact || {};
      return 'You can reach our team directly 😊\n' +
        (c.phone ? '- **Phone:** ' + c.phone + '\n' : '') + (c.email ? '- **Email:** ' + c.email + '\n' : '') +
        (c.hours ? '- **Office hours:** ' + c.hours + '\n' : '') + (c.address ? '- **Office:** ' + c.address : '');
    }
    function showQuickReplies() {
      var list = CONFIG.quickReplies || [];
      if (!list.length || log.querySelector('.quick') || log.querySelector('.msg.user')) return;   // fresh chat only (also after a refresh)
      var box = document.createElement('div'); box.className = 'quick'; box.setAttribute('role', 'group'); box.setAttribute('aria-label', 'Quick options');
      list.forEach(function (o, i) {
        var b = document.createElement('button'); b.type = 'button'; b.style.animationDelay = (i * 90) + 'ms';
        var parts = String(o.label).match(/^(\S+)\s+(.*)$/), icon = parts && /[^\w\s]/.test(parts[1]) ? parts[1] : '';
        if (icon) { var ic = document.createElement('span'); ic.className = 'qi'; ic.setAttribute('aria-hidden', 'true'); ic.textContent = icon; b.appendChild(ic); }
        var lb = document.createElement('span'); lb.className = 'ql'; lb.textContent = icon ? parts[2] : o.label; b.appendChild(lb);
        var ar = document.createElement('span'); ar.className = 'qa'; ar.setAttribute('aria-hidden', 'true'); ar.textContent = '→'; b.appendChild(ar);
        b.setAttribute('aria-label', icon ? parts[2] : o.label);
        b.addEventListener('click', function () {
          if (busy) return;
          hideQuickReplies();
          if (o.show === 'contact') {
            say(o.label.replace(/^\S+\s/, ''), 'user'); remember('user', o.label);
            var t = typingDots(), text = contactText();
            setTimeout(function () { typeOut(t, text); remember('assistant', text); }, reduceMotion ? 0 : 450);
            return;
          }
          if (o.message) { input.value = o.message; if (form.requestSubmit) form.requestSubmit(); else form.dispatchEvent(new Event('submit', { cancelable: true })); }
        });
        box.appendChild(b);
      });
      log.appendChild(box); log.scrollTop = log.scrollHeight; queueTheme();
    }

    // ---------- typed questions: Enter or the send button ----------
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var text = input.value.trim();
      if (!text || busy) return;
      if (speaking) stopSpeaking();
      hideQuickReplies();
      say(text, 'user'); input.value = '';
      remember('user', text);
      noticeInterest(text);
      ask({ message: text, wantVoice: false });
    });

    // ---------- open / close ----------
    // ---------- intro video: loaded only on click, streamed, removed again on close ----------
    var introBtn = q('.intro'), videoLayer = q('.video-layer'), videoFrame = q('.video-frame'), media = q('.video-media');
    var introSrc = String((CONFIG.introVideo && CONFIG.introVideo.src) || '').trim();
    if (introSrc) {
      introBtn.hidden = false;
      q('.intro-label').textContent = CONFIG.introLabel;
      introBtn.setAttribute('aria-label', 'Play the ' + CONFIG.introLabel + ' video');
      var ratio = String(CONFIG.introVideo.aspectRatio || '16 / 9'), rp = ratio.split('/').map(parseFloat);
      videoFrame.style.setProperty('--video-ratio', ratio);
      videoFrame.style.setProperty('--video-ratio-num', String(rp.length === 2 && rp[1] ? rp[0] / rp[1] : 16 / 9));
    }
    function embedUrl(src) {
      var m = src.match(/(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([\w-]{6,})/);
      if (m) return 'https://www.youtube-nocookie.com/embed/' + m[1] + '?autoplay=1&rel=0&modestbranding=1&playsinline=1';
      m = src.match(/drive\.google\.com\/(?:file\/d\/|open\?id=|uc\?(?:export=\w+&)?id=)([\w-]{10,})/);
      if (m) return 'https://drive.google.com/file/d/' + m[1] + '/preview';
      m = src.match(/vimeo\.com\/(?:video\/)?(\d+)/);
      if (m) return 'https://player.vimeo.com/video/' + m[1] + '?autoplay=1&title=0&byline=0&portrait=0';
      if (/mediadelivery\.net\/embed|iframe\.mediadelivery|\/embed\//.test(src)) return src + (src.indexOf('?') < 0 ? '?' : '&') + 'autoplay=true';
      return null;
    }
    // A thumbnail can be a normal image address or a Google Drive share link (shared as "Anyone with the link").
    function imageUrl(u) {
      u = String(u || '').trim(); if (!u) return '';
      var m = u.match(/drive\.google\.com\/(?:file\/d\/|open\?id=|uc\?(?:export=\w+&)?id=)([\w-]{10,})/);
      return m ? 'https://drive.google.com/thumbnail?id=' + m[1] + '&sz=w1920' : u;
    }
    var posterUrl = imageUrl(CONFIG.introVideo && CONFIG.introVideo.poster);
    var hlsPlayer = null;
    function loadHlsLibrary(done) {
      if (window.Hls) return done();
      var sc = document.createElement('script');
      sc.src = 'https://cdnjs.cloudflare.com/ajax/libs/hls.js/1.5.13/hls.min.js';
      sc.onload = done; sc.onerror = done; document.head.appendChild(sc);
    }
    function playIntro() {
      if (!introSrc || videoLayer.hidden === false) return;
      if (speaking) stopSpeaking();
      if (recorder && recorder.state === 'recording') stopRecording();
      videoLayer.hidden = false; introBtn.disabled = true;
      var autoplay = !!(CONFIG.introVideo && CONFIG.introVideo.autoplay);
      var embed = embedUrl(introSrc);
      if (embed && !autoplay) embed = embed.replace(/autoplay=1/, 'autoplay=0').replace(/autoplay=true/, 'autoplay=false');
      if (embed) {
        var loadPlayer = function () {
          var f = document.createElement('iframe');
          f.src = embed; f.title = CONFIG.botName + ' intro video';
          f.allow = 'autoplay; fullscreen; picture-in-picture; encrypted-media'; f.allowFullscreen = true;
          media.textContent = ''; media.appendChild(f);
          // Google Drive's player has a "pop out" button in its top-right corner that a website can't remove: cover it.
          if (/drive\.google\.com/.test(embed) && CONFIG.introVideo.hideDrivePopout !== false) {
            var mask = document.createElement('div'); mask.className = 'drive-mask'; mask.setAttribute('aria-hidden', 'true'); media.appendChild(mask);
          }
        };
        if (posterUrl) {
          // Our own thumbnail first (players like Google Drive show their own preview instead); click it to load the player.
          var cover = document.createElement('button');
          cover.type = 'button'; cover.className = 'poster-cover'; cover.setAttribute('aria-label', 'Play the intro video');
          cover.style.backgroundImage = 'url("' + posterUrl.replace(/"/g, '') + '")';
          cover.innerHTML = '<span class="play" aria-hidden="true"><svg viewBox="0 0 24 24" width="34" height="34"><path fill="currentColor" d="M8 5.5v13a1 1 0 0 0 1.5.86l10.4-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5z"/></svg></span>';
          cover.addEventListener('click', loadPlayer);
          media.appendChild(cover);
          setTimeout(function () { try { cover.focus(); } catch (e) { } }, 60);
        } else loadPlayer();
      } else {
        var v = document.createElement('video');
        v.controls = true; v.playsInline = true; v.autoplay = autoplay; v.preload = autoplay ? 'auto' : 'metadata';
        // A clean player: no Download, no picture-in-picture, no casting, no "Save video as" on right-click.
        v.setAttribute('controlsList', 'nodownload noremoteplayback');
        v.disablePictureInPicture = true; v.disableRemotePlayback = true;
        v.addEventListener('contextmenu', function (e) { e.preventDefault(); });
        if (posterUrl) v.poster = posterUrl;
        media.appendChild(v);
        if (/\.m3u8(\?|$)/.test(introSrc) && !v.canPlayType('application/vnd.apple.mpegurl')) {
          loadHlsLibrary(function () {
            if (window.Hls && window.Hls.isSupported()) { hlsPlayer = new window.Hls(); hlsPlayer.loadSource(introSrc); hlsPlayer.attachMedia(v); }
            else v.src = introSrc;
          });
        } else v.src = introSrc;
        v.addEventListener('ended', function () { closeIntro(); });
        if (autoplay) { var p = v.play && v.play(); if (p && p.catch) p.catch(function () { }); }
      }
      q('.video-close').focus();
      setTimeout(queueTheme, 600);
    }
    function closeIntro(silent) {
      if (videoLayer.hidden) return;
      var v = media.querySelector('video');
      if (v) { try { v.pause(); v.removeAttribute('src'); v.load(); } catch (e) { } }     // stops the download too
      if (hlsPlayer) { try { hlsPlayer.destroy(); } catch (e) { } hlsPlayer = null; }
      media.innerHTML = '';
      videoLayer.hidden = true; introBtn.disabled = false;
      setTimeout(queueTheme, 600);
      if (!silent && CONFIG.introThanks) {
        var dots = typingDots();
        setTimeout(function () { typeOut(dots, CONFIG.introThanks); }, reduceMotion ? 0 : 650);
      }
      if (!silent) input.focus();
    }
    introBtn.addEventListener('click', playIntro);
    q('.video-close').addEventListener('click', function () { closeIntro(false); introBtn.focus(); });
    videoLayer.addEventListener('click', function (e) { if (e.target === videoLayer) { closeIntro(false); introBtn.focus(); } });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !videoLayer.hidden) { closeIntro(false); introBtn.focus(); } });

    // ---------- open / close: the chat zooms out of the launcher and shrinks back into it ----------
    var greeted = false, animating = false;
    function fromLauncher() {
      var a = launcher.getBoundingClientRect(), b = panel.getBoundingClientRect();
      return 'translate(' + ((a.left + a.width / 2) - (b.left + b.width / 2)) + 'px, ' + ((a.top + a.height / 2) - (b.top + b.height / 2)) + 'px) scale(' +
        (a.width / b.width).toFixed(3) + ', ' + (a.height / b.height).toFixed(3) + ')';
    }
    function canAnimate() { return !reduceMotion && typeof panel.animate === 'function'; }
    function toggle(show) {
      if (animating || show === !panel.hidden) return;
      launchBtn.setAttribute('aria-expanded', show ? 'true' : 'false');
      if (show) {
        closePill();
        setLook(panel, launcher.classList.contains('on-dark'));
        panel.hidden = false;
        if (canAnimate()) {
          animating = true;
          panel.classList.add('is-animating');
          var start = fromLauncher();
          var zoom = panel.animate([
          { transform: start, opacity: .35 },
          { transform: 'translate(0, 0) scale(1.015, 1.015)', opacity: 1, offset: .72 },
          { transform: 'none', opacity: 1 }
          ], { duration: 380, easing: 'cubic-bezier(.2, .8, .25, 1)' });
          launcher.animate([{ transform: 'scale(1)' }, { transform: 'scale(.9)' }, { transform: 'scale(1)' }], { duration: 280, easing: 'ease-out' });
          zoom.onfinish = zoom.oncancel = function () {
            animating = false; panel.classList.remove('is-animating'); queueTheme();
            try { input.focus({ preventScroll: true }); } catch (e) { input.focus(); }
          };
        } else {
          queueTheme();
          try { input.focus({ preventScroll: true }); } catch (e) { input.focus(); }
        }
        if (!greeted) {                                    // the first message is typed out too
          greeted = true; var dots = typingDots();
          setTimeout(function () { typeOut(dots, CONFIG.greeting).then(function () { showQuickReplies(); setTimeout(showMicTip, reduceMotion ? 0 : 700); }); }, reduceMotion ? 0 : 750);
        }
      } else {
        if (recorder && recorder.state === 'recording') stopRecording();
        stopSpeaking(); closeIntro(true); hideMicTip(true);
        var done = function () { panel.hidden = true; panel.classList.remove('is-animating'); animating = false; launchBtn.focus(); queueTheme(); };
        if (canAnimate()) {
          animating = true;
          panel.classList.add('is-animating');
          var shrink = panel.animate([
          { transform: 'none', opacity: 1 },
          { transform: fromLauncher(), opacity: 0 }
          ], { duration: 240, easing: 'cubic-bezier(.5, 0, .75, .2)' });
          shrink.onfinish = shrink.oncancel = done;
        } else done();
      }
    }
    launchBtn.addEventListener('click', function () { toggle(panel.hidden); });
    greetText.addEventListener('click', function () { toggle(true); });
    q('.close').addEventListener('click', function () { toggle(false); });
    panel.addEventListener('keydown', function (e) { if (e.key === 'Escape') { if (!videoLayer.hidden) closeIntro(false); else toggle(false); } });
  }
})();
