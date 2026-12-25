import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import confetti from "canvas-confetti";
import {
  ArrowDown,
  Award,
  CakeSlice,
  Check,
  ChevronRight,
  Download,
  Gift,
  Flame,
  Heart,
  MailOpen,
  Moon,
  Music2,
  Pause,
  Play,
  Sparkles,
  Sun,
  X,
} from "lucide-react";
import photo1 from "./assets/WhatsApp Image 2026-12-25 at 11.53.55 AM.jpeg";
import photo2 from "./assets/WhatsApp Image 2026-12-25 at 11.53.55 AM (1).jpeg";
import photo3 from "./assets/WhatsApp Image 2026-12-25 at 11.53.55 AM (2).jpeg";
import photo4 from "./assets/WhatsApp Image 2026-12-25 at 11.53.55 AM (3).jpeg";
import photo5 from "./assets/WhatsApp Image 2026-12-25 at 11.53.56 AM.jpeg";
import photo6 from "./assets/WhatsApp Image 2026-12-25 at 12.02.23 PM.jpeg";
import photo7 from "./assets/WhatsApp Image 2026-12-25 at 12.02.25 PM.jpeg";
import photo8 from "./assets/WhatsApp Image 2026-12-25 at 12.02.26 PM.jpeg";
import photo9 from "./assets/WhatsApp Image 2026-12-25 at 12.35.24 PM.jpeg";
import photo10 from "./assets/WhatsApp Image 2026-12-25 at 12.35.25 PM (1).jpeg";
import photo11 from "./assets/WhatsApp Image 2026-12-25 at 12.35.25 PM.jpeg";
import photo12 from "./assets/WhatsApp Image 2026-12-25 at 12.35.26 PM.jpeg";

// Personalize the whole page here: dates use your device's local timezone.
const CONFIG = {
  friendName: "Awais",
  birthdayDate: "2026-12-28T00:00:00",
  introLine: "Loading a little birthday magic...",
  birthdayMessage: "I hope this year brings you everything you deserve: big laughs, brilliant adventures, and all the little things that make you happy. So grateful to have you as a friend. Have the best day, Awais!",
  secretMessage: "You're my favorite plot twist, my built-in laugh track, and my person. Here's to a million more memories. Love you endlessly!",
  audioSrc: "/audio/replace-with-your-song.mp3",
  envelopes: [
    {
      title: "Open when you need a laugh",
      icon: "😂",
      note: "Remember when we said we'd be responsible adults? Anyway, here's a reminder that you once laughed so hard at your own joke you forgot to finish telling it. Never change.",
    },
    {
      title: "Open when you're stressed",
      icon: "🫶",
      note: "Breathe in. Breathe out. You don't have to figure everything out today. I'm in your corner, always—and I can be there with snacks in record time.",
    },
    {
      title: "Open when it's your next birthday",
      icon: "🎂",
      note: "A whole year later and you're still my favorite human. I hope the year ahead is full of belly laughs, good surprises, and absolutely excellent cake.",
    },
  ],
  gallery: [
    {
      image: photo1,
      alt: "Awais smiling for a photo",
      date: "Your main-character moment",
      caption: "Exactly the kind of smile that makes ordinary days feel special.",
    },
    {
      image: photo2,
      alt: "Awais in a portrait outdoors",
      date: "The easy, golden-hour mood",
      caption: "A moment worth keeping, just because it feels so effortlessly you.",
    },
    {
      image: photo3,
      alt: "Awais posing outside",
      date: "One for the memory book",
      caption: "Cool look, great energy, and another reason to celebrate you.",
    },
    {
      image: photo4,
      alt: "Awais in traditional clothing",
      date: "Dressed for a great day",
      caption: "Classy, confident, and completely unforgettable.",
    },
    {
      image: photo5,
      alt: "Awais standing in front of greenery",
      date: "The best kind of portrait",
      caption: "The camera knew exactly who it was looking for.",
    },
    {
      image: photo6,
      alt: "Awais in the neighborhood",
      date: "One of many good moments",
      caption: "Real life, real memories, and a year worth celebrating.",
    },
    {
      image: photo7,
      alt: "Awais wearing a shalwar kameez",
      date: "Picture-perfect confidence",
      caption: "Proof that every great celebration deserves a great outfit.",
    },
    {
      image: photo8,
      alt: "Awais beside a car",
      date: "Ready for the next adventure",
      caption: "Here is to more roads, more stories, and more unforgettable days.",
    },
    {
      image: photo9,
      alt: "Awais birthday portrait",
      date: "A beautiful new memory",
      caption: "A fresh frame for a very special chapter.",
    },
    {
      image: photo10,
      alt: "Awais outdoor portrait",
      date: "Looking ahead",
      caption: "The best adventures are still waiting for you.",
    },
    {
      image: photo11,
      alt: "Awais casual portrait",
      date: "Your everyday greatness",
      caption: "Sometimes the simplest photos become the favorite ones.",
    },
    {
      image: photo12,
      alt: "Awais smiling portrait",
      date: "One more reason to smile",
      caption: "Another moment from this year's story, saved forever.",
    },
  ],
  quiz: [
    {
      question: "What's our ideal plan?",
      answers: ["A fancy, carefully planned evening", "Snacks, laughs, and seeing where the day goes", "Getting up at 5am for a hike"],
      correct: 1,
      roast: "You know us better than that. Add snacks and absolutely no itinerary.",
    },
    {
      question: "Who usually says 'we should leave soon' and then stays another hour?",
      answers: ["You", "Me", "Both of us. It's a team sport."],
      correct: 2,
      roast: "Nice try. We both know neither of us can say goodbye in under 20 minutes.",
    },
    {
      question: "What's the most important road-trip essential?",
      answers: ["A detailed schedule", "The perfect playlist (and emergency snacks)", "Matching outfits"],
      correct: 1,
      roast: "A playlist with no snacks? Be serious. The snacks are part of the playlist experience.",
    },
    {
      question: "Who is the funniest person in this friendship?",
      answers: ["Obviously you", "Obviously me", "The person taking this quiz"],
      correct: 2,
      roast: "Incorrect. The correct answer is whoever brought the snacks. Try again!",
    },
  ],
};

const BIRTHDAY_LABEL = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "long",
  year: "numeric",
}).format(new Date(CONFIG.birthdayDate));

const pad = (value) => String(value).padStart(2, "0");

function getNextBirthday(value, now = new Date()) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return null;
  while (date <= now) date.setFullYear(date.getFullYear() + 1);
  return date;
}

function getTimeLeft(target, now = Date.now()) {
  if (!target) return { days: 0, hours: 0, minutes: 0, seconds: 0, done: true };
  const distance = Math.max(0, target.getTime() - now);
  return {
    days: Math.floor(distance / 86400000),
    hours: Math.floor((distance % 86400000) / 3600000),
    minutes: Math.floor((distance % 3600000) / 60000),
    seconds: Math.floor((distance % 60000) / 1000),
    done: distance === 0,
  };
}

function fireConfetti() {
  const end = Date.now() + 1500;
  const colors = ["#c4b5fd", "#fb7185", "#fcd34d", "#6ee7b7", "#ffffff"];
  const frame = () => {
    confetti({
      particleCount: 5,
      angle: 60,
      spread: 65,
      origin: { x: 0, y: 0.8 },
      colors,
      ticks: 180,
    });
    confetti({
      particleCount: 5,
      angle: 120,
      spread: 65,
      origin: { x: 1, y: 0.8 },
      colors,
      ticks: 180,
    });
    if (Date.now() < end) requestAnimationFrame(frame);
  };
  frame();
}

function TimeCapsuleDeck({ items, compact = false, onComplete }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [dropping, setDropping] = useState(false);

  function dropCard() {
    if (dropping) return;
    setDropping(true);
    fireConfetti();
    window.setTimeout(() => {
      const nextIndex = activeIndex + 1;
      if (nextIndex >= items.length && onComplete) onComplete();
      else setActiveIndex(nextIndex);
      setDropping(false);
    }, 620);
  }

  function restart() {
    setActiveIndex(0);
    setDropping(false);
  }

  if (activeIndex >= items.length) {
    return (
      <div className={`capsule-complete ${compact ? "capsule-complete-compact" : ""}`}>
        <span className="capsule-complete-icon"><Heart size={22} fill="currentColor" /></span>
        <h3>Every memory saved.</h3>
        <p>The next story is waiting just below.</p>
        <button type="button" className="button-primary" onClick={restart}>
          See the cards again <Sparkles size={16} />
        </button>
      </div>
    );
  }

  const active = items[activeIndex];
  const dropped = items.slice(0, activeIndex);

  return (
    <div className={`capsule-deck ${compact ? "capsule-deck-compact" : ""}`}>
      <div className="capsule-progress">
        <span>{pad(activeIndex + 1)} / {pad(items.length)}</span>
        <span className="capsule-progress-line"><i style={{ width: `${((activeIndex + 1) / items.length) * 100}%` }} /></span>
      </div>

      <div className="capsule-floor" aria-hidden="true">
        {dropped.map((item, index) => (
          <motion.figure
            className="capsule-dropped-card"
            key={item.date}
            initial={{ opacity: 0, y: -240, rotate: index % 2 ? 18 : -18, scale: 0.75 }}
            animate={{
              opacity: 1,
              y: 0,
              rotate: (index - dropped.length / 2) * 3,
              scale: 0.72,
              x: (index - dropped.length / 2) * 18,
            }}
            transition={{ type: "spring", stiffness: 220, damping: 18 }}
          >
            <img src={item.image} alt="" />
          </motion.figure>
        ))}
      </div>

      <motion.button
        type="button"
        className="capsule-active-card"
        onClick={dropCard}
        disabled={dropping}
        key={active.date}
        initial={{ opacity: 0, y: -30, rotate: activeIndex % 2 ? 5 : -5, scale: 0.9 }}
        animate={dropping
          ? { opacity: 0.18, y: 250, rotate: activeIndex % 2 ? 18 : -18, scale: 0.68 }
          : { opacity: 1, y: 0, rotate: activeIndex % 2 ? 2 : -2, scale: 1 }}
        transition={dropping
          ? { duration: 0.55, ease: [0.25, 0.8, 0.25, 1] }
          : { type: "spring", stiffness: 180, damping: 16 }}
        aria-label={`Drop memory ${activeIndex + 1}: ${active.date}`}
      >
        <div className="capsule-photo-wrap">
          <img src={active.image} alt={active.alt} loading="lazy" />
          <span className="capsule-tap">Tap to drop <Sparkles size={14} /></span>
        </div>
        <div className="capsule-caption">
          <span>{active.date}</span>
          <p>{active.caption}</p>
        </div>
      </motion.button>
    </div>
  );
}

function CountdownScreen({ onPreview, countdown }) {
  const units = [
    ["Days", countdown.days],
    ["Hours", countdown.hours],
    ["Minutes", countdown.minutes],
    ["Seconds", countdown.seconds],
  ];

  return (
    <motion.main
      className="relative flex min-h-screen items-center justify-center overflow-hidden px-5 py-16"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.03 }}
    >
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="countdown-orb orb-one" />
        <div className="countdown-orb orb-two" />
        <div className="absolute inset-0 bg-grid opacity-30" />
      </div>
      <motion.section
        className="glass-panel relative z-10 w-full max-w-2xl rounded-[2rem] px-6 py-10 text-center sm:px-12 sm:py-14"
        initial={{ y: 24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
      >
        <div className="mx-auto mb-6 grid h-16 w-16 place-items-center rounded-2xl border border-white/10 bg-white/[0.06] text-violet">
          <Gift size={29} />
        </div>
        <p className="eyebrow">A little surprise is waiting</p>
        <h1 className="font-display text-4xl leading-tight tracking-tight sm:text-6xl">
          Almost time, <span className="text-gradient">{CONFIG.friendName}.</span>
        </h1>
        <p className="mx-auto mt-4 max-w-md text-sm leading-7 text-white/55 sm:text-base">
          Your birthday magic is under wraps until the big day. The countdown is officially on.
        </p>
        <div className="my-9 grid grid-cols-4 gap-2 sm:gap-4" aria-label="Countdown to the birthday">
          {units.map(([label, value]) => (
            <div key={label} className="countdown-unit">
              <span className="font-display text-3xl tabular-nums text-white sm:text-5xl">{pad(value)}</span>
              <span className="mt-2 text-[0.62rem] uppercase tracking-[0.2em] text-white/40 sm:text-xs">{label}</span>
            </div>
          ))}
        </div>
        <div className="flex flex-col items-center justify-center gap-3 sm:flex-row">
          <button className="button-primary" onClick={onPreview}>
            <Sparkles size={16} /> Preview / unlock
          </button>
          <span className="text-xs text-white/35">For testing, your surprise can be opened anytime.</span>
        </div>
      </motion.section>
      <div className="absolute bottom-7 text-[0.65rem] uppercase tracking-[0.25em] text-white/25">
        Made with love, just for you
      </div>
    </motion.main>
  );
}

function BirthdayReveal({ onComplete }) {
  const [step, setStep] = useState("spark");

  return (
    <motion.main
      className="birthday-reveal"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      aria-label={`A birthday surprise for ${CONFIG.friendName}`}
    >
      <div className="reveal-stars" aria-hidden="true">✦ <span>✧</span> · ✦ · <span>✧</span></div>
      <div className="reveal-content">
        <AnimatePresence mode="wait">
          {step === "spark" ? (
            <motion.section
              key="spark"
              className="reveal-stage spark-stage"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96 }}
              aria-labelledby="reveal-title"
            >
              <span className="reveal-kicker">A little surprise, just for you</span>
              <h1 id="reveal-title" className="reveal-title">Someone special deserves<br />a little <span className="text-gradient">birthday magic.</span></h1>
              <p className="reveal-copy">Make a wish, Awais. Your surprise is waiting.</p>
              <button className="reveal-flame-button" type="button" onClick={() => { fireConfetti(); setStep("memories"); }} aria-label="Light the birthday flame">
                <span className="reveal-flame-halo" />
                <Flame className="reveal-flame-icon" size={54} strokeWidth={1.4} />
                <span className="reveal-flame-label">Tap to light the surprise</span>
              </button>
              <span className="reveal-footnote">Made with love, and a little bit of sparkle <Heart size={13} fill="currentColor" /></span>
            </motion.section>
          ) : (
            <motion.section
              key={step}
              className={`reveal-stage ${step === "message" ? "message-stage" : "memories-stage"}`}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              aria-live="polite"
            >
              {step === "memories" ? (
                <>
                  <span className="reveal-kicker">A few moments worth keeping</span>
                  <h1 className="reveal-title">Our little <span className="text-gradient">time capsule.</span></h1>
                  <p className="reveal-copy">Every good story is better with you in it.</p>
                  <TimeCapsuleDeck items={CONFIG.gallery} compact onComplete={() => setStep("message")} />
                </>
              ) : (
                <>
                  <span className="reveal-kicker">Today, the whole day is yours</span>
                  <h1 className="reveal-title message-title">Happy birthday,<br /><span className="text-gradient">{CONFIG.friendName}!</span></h1>
                  <p className="reveal-copy message-copy">{CONFIG.birthdayMessage}</p>
                  <div className="reveal-gallery message-gallery">
                    {CONFIG.gallery.map((item) => (
                      <figure className="reveal-photo" key={item.date}>
                        <img src={item.image} alt={item.alt} />
                      </figure>
                    ))}
                  </div>
                  <button className="button-primary reveal-next-button" type="button" onClick={onComplete}>
                    Open your birthday surprise <Sparkles size={16} />
                  </button>
                </>
              )}
            </motion.section>
          )}
        </AnimatePresence>
      </div>
    </motion.main>
  );
}

function Cake({ onBlow }) {
  const [litCandles, setLitCandles] = useState([true, true, true, true, true]);
  const [nameCelebration, setNameCelebration] = useState(false);

  function blowCandles() {
    if (litCandles.some(Boolean)) {
      setLitCandles([false, false, false, false, false]);
      setNameCelebration(true);
      onBlow();
    }
  }

  function toggleCandle(candle) {
    const updated = litCandles.map((lit, index) => index === candle ? !lit : lit);
    setLitCandles(updated);
    if (updated.every((lit) => !lit)) {
      setNameCelebration(true);
      onBlow();
    } else {
      setNameCelebration(false);
    }
  }

  return (
    <div className="glass-panel relative overflow-hidden rounded-3xl p-6 text-center sm:p-8">
      <div className="absolute -right-12 -top-16 h-40 w-40 rounded-full bg-coral/10 blur-3xl" />
      <div className="relative">
        <p className="eyebrow">Make a wish</p>
        <h2 className="section-title">A cake just for you.</h2>
        <p className="mt-2 text-sm text-white/50">Tap the candles or blow them all out at once.</p>
        <div className="cake-scene mx-auto mt-7" aria-label="Interactive birthday cake">
          <div className="cake-glow" />
          <div className="candles">
            {[0, 1, 2, 3, 4].map((candle) => (
              <button
                type="button"
                key={candle}
                className={`candle ${litCandles[candle] ? "" : "is-out"}`}
                onClick={() => toggleCandle(candle)}
                aria-label={litCandles[candle] ? `Blow out candle ${candle + 1}` : `Relight candle ${candle + 1}`}
              >
                <span className="flame" />
                {!litCandles[candle] && <span className="smoke" />}
              </button>
            ))}
          </div>
          <div className="cake-top">
            <span className="cake-sprinkle sprinkle-1" />
            <span className="cake-sprinkle sprinkle-2" />
            <span className="cake-sprinkle sprinkle-3" />
            <span className="cake-sprinkle sprinkle-4" />
            <span className="cake-sprinkle sprinkle-5" />
          </div>
          <div className="cake-drips"><i /><i /><i /><i /><i /></div>
          <div className="cake-layer layer-top">
            <span className="cake-layer-shine" />
          </div>
          <div className="cake-layer layer-bottom">
            <span className="cake-layer-shine" />
          </div>
          <div className="cake-plate" />
        </div>
        <div className={`cake-name ${nameCelebration ? "is-celebrating" : ""}`} aria-live="polite" aria-label={nameCelebration ? `Happy birthday, ${CONFIG.friendName}` : undefined}>
          {CONFIG.friendName.toUpperCase().split("").map((letter, index) => (
            <motion.span
              key={`${nameCelebration}-${index}`}
              animate={nameCelebration
                ? { y: [0, -25, 0], rotate: [0, index % 2 ? 10 : -10, 0], scale: [1, 1.24, 1] }
                : { y: 0, rotate: 0, scale: 1 }}
              transition={{ delay: index * 0.11, duration: 0.72, type: "spring", stiffness: 260, damping: 12 }}
              aria-hidden="true"
            >
              {letter}
            </motion.span>
          ))}
        </div>
        <button className="button-primary mt-7" onClick={blowCandles}>
          <Sparkles size={16} /> Blow candles
        </button>
      </div>
    </div>
  );
}

function MemoryCard({ item, index }) {
  const [flipped, setFlipped] = useState(false);
  return (
    <motion.button
      type="button"
      className={`memory-card ${flipped ? "is-flipped" : ""}`}
      onClick={() => setFlipped((value) => !value)}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          setFlipped((value) => !value);
        }
      }}
      aria-label={`${flipped ? "Show photo" : "Reveal memory"} ${index + 1}: ${item.date}`}
      whileHover={{ y: -4 }}
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ delay: index * 0.08 }}
    >
      <span className="memory-inner">
        <span className="memory-face memory-front">
          <img src={item.image} alt={item.alt} loading="lazy" />
          <span className="memory-label"><Heart size={14} fill="currentColor" /> Tap to open</span>
        </span>
        <span className="memory-face memory-back">
          <Sparkles size={20} className="mb-4 text-violet" />
          <span className="font-display text-xl">{item.date}</span>
          <span className="mt-3 text-sm leading-6 text-white/60">{item.caption}</span>
          <span className="mt-6 text-[0.62rem] uppercase tracking-[0.2em] text-white/35">A favorite memory</span>
        </span>
      </span>
    </motion.button>
  );
}

function EnvelopeModal({ envelope, onClose }) {
  return (
    <motion.div
      className="modal-backdrop"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      role="presentation"
    >
      <motion.div
        className="glass-panel relative w-full max-w-md rounded-3xl p-7 sm:p-9"
        initial={{ opacity: 0, y: 24, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 12, scale: 0.97 }}
        onClick={(event) => event.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="envelope-title"
      >
        <button className="icon-button absolute right-4 top-4" onClick={onClose} aria-label="Close note">
          <X size={17} />
        </button>
        <div className="mb-5 text-4xl">{envelope.icon}</div>
        <p className="eyebrow">A note for you</p>
        <h3 id="envelope-title" className="font-display text-3xl">{envelope.title}</h3>
        <p className="mt-5 text-sm leading-7 text-white/65">{envelope.note}</p>
        <div className="mt-7 flex items-center gap-2 text-sm text-coral"><Heart size={15} fill="currentColor" /> Always here for you</div>
      </motion.div>
    </motion.div>
  );
}

function CertificateModal({ onClose }) {
  const [downloading, setDownloading] = useState(false);

  async function downloadCertificate() {
    setDownloading(true);
    try {
      const canvas = document.createElement("canvas");
      canvas.width = 1400;
      canvas.height = 900;
      const ctx = canvas.getContext("2d");

      const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
      gradient.addColorStop(0, "#fffaf4");
      gradient.addColorStop(0.55, "#f8edf8");
      gradient.addColorStop(1, "#f3dce8");
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.strokeStyle = "#a58a64";
      ctx.lineWidth = 12;
      ctx.strokeRect(36, 36, canvas.width - 72, canvas.height - 72);
      ctx.strokeStyle = "#d7c7a8";
      ctx.lineWidth = 2;
      ctx.strokeRect(58, 58, canvas.width - 116, canvas.height - 116);

      ctx.textAlign = "center";
      ctx.fillStyle = "#6f566e";
      ctx.font = "600 34px Georgia";
      ctx.fillText("THE OFFICIAL BIRTHDAY ARCHIVE PRESENTS", canvas.width / 2, 120);

      ctx.fillStyle = "#35283a";
      ctx.font = "italic 78px Georgia";
      ctx.fillText("Certificate of Wonderfulness", canvas.width / 2, 210);

      ctx.fillStyle = "#9d7d98";
      ctx.font = "26px Georgia";
      ctx.fillText("Proudly awarded to", canvas.width / 2, 280);

      ctx.fillStyle = "#3e2c45";
      ctx.font = "700 74px Georgia";
      ctx.fillText(CONFIG.friendName, canvas.width / 2, 360);

      ctx.fillStyle = "#765d74";
      ctx.font = "28px Georgia";
      const lines = [
        "For being an extraordinary friend,",
        "spreading laughter wherever you go,",
        "and making every ordinary day worth remembering.",
      ];
      lines.forEach((line, index) => ctx.fillText(line, canvas.width / 2, 430 + index * 42));

      ctx.fillStyle = "#a58a64";
      ctx.fillRect(canvas.width / 2 - 70, 565, 140, 3);
      ctx.fillStyle = "#4a394c";
      ctx.font = "italic 30px Georgia";
      ctx.fillText("Wishing you a year of joy, adventures and beautiful surprises", canvas.width / 2, 620);

      const image = new Image();
      image.src = photo5;
      await new Promise((resolve, reject) => {
        image.onload = resolve;
        image.onerror = reject;
      });
      const portraitX = 108;
      const portraitY = 235;
      const portraitW = 250;
      const portraitH = 330;
      ctx.save();
      ctx.beginPath();
      ctx.roundRect(portraitX, portraitY, portraitW, portraitH, 18);
      ctx.clip();
      const scale = Math.max(portraitW / image.naturalWidth, portraitH / image.naturalHeight);
      const width = image.naturalWidth * scale;
      const height = image.naturalHeight * scale;
      ctx.drawImage(image, portraitX + (portraitW - width) / 2, portraitY + (portraitH - height) / 2, width, height);
      ctx.restore();
      ctx.strokeStyle = "#a58a64";
      ctx.lineWidth = 5;
      ctx.strokeRect(portraitX - 8, portraitY - 8, portraitW + 16, portraitH + 16);

      ctx.textAlign = "right";
      ctx.fillStyle = "#765d74";
      ctx.font = "22px Georgia";
      ctx.fillText(`Birthday • ${BIRTHDAY_LABEL}`, canvas.width - 110, canvas.height - 92);

      const link = document.createElement("a");
      link.download = `Awais-Birthday-Certificate.png`;
      link.href = canvas.toDataURL("image/png");
      link.click();
      fireConfetti();
    } finally {
      setDownloading(false);
    }
  }

  return (
    <motion.div className="modal-backdrop certificate-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} role="presentation">
      <motion.div className="certificate-modal" initial={{ opacity: 0, y: 25, scale: 0.96 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 15, scale: 0.97 }} onClick={(event) => event.stopPropagation()} role="dialog" aria-modal="true" aria-labelledby="certificate-title">
        <button className="icon-button certificate-close" onClick={onClose} aria-label="Close certificate"><X size={17} /></button>
        <div className="birthday-certificate" id="birthday-certificate">
          <div className="certificate-border" />
          <div className="certificate-photo">
            <img src={photo5} alt={`Portrait of ${CONFIG.friendName} in a brown outfit`} />
          </div>
          <div className="certificate-content">
            <div className="certificate-seal"><Award size={24} /></div>
            <p className="certificate-kicker">Official Birthday Archive</p>
            <h2 id="certificate-title">Certificate of<br /><span>Wonderfulness</span></h2>
            <p className="certificate-awarded">Proudly presented to</p>
            <div className="certificate-name">{CONFIG.friendName}</div>
            <p className="certificate-message">For being an extraordinary friend, spreading laughter wherever you go, and making every ordinary day worth remembering.</p>
            <div className="certificate-divider" />
            <p className="certificate-wish">Wishing you a year of joy, adventures &amp; beautiful surprises.</p>
            <p className="certificate-date">Birthday · {BIRTHDAY_LABEL}</p>
          </div>
        </div>
        <button type="button" className="button-primary certificate-download" onClick={downloadCertificate} disabled={downloading}>
          <Download size={16} /> {downloading ? "Preparing your certificate..." : "Download certificate"}
        </button>
      </motion.div>
    </motion.div>
  );
}

function Quiz({ onCertificate }) {
  const [questionIndex, setQuestionIndex] = useState(0);
  const [complete, setComplete] = useState(false);
  const [feedback, setFeedback] = useState("");

  function answerQuestion(answerIndex) {
    const current = CONFIG.quiz[questionIndex];
    if (answerIndex !== current.correct) {
      setFeedback(current.roast);
      return;
    }
    setFeedback("");
    if (questionIndex === CONFIG.quiz.length - 1) setComplete(true);
    else setQuestionIndex((value) => value + 1);
  }

  return (
    <div className="glass-panel rounded-3xl p-6 sm:p-8">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="eyebrow">Bestie certification</p>
          <h2 className="section-title">How well do you know us?</h2>
        </div>
        <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-violet/10 text-violet"><Sparkles size={20} /></span>
      </div>
      <AnimatePresence mode="wait">
        {complete ? (
          <motion.div key="complete" className="mt-7 rounded-2xl border border-violet/20 bg-violet/[0.08] p-5" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
            <div className="mb-3 flex items-center gap-2 text-emerald-300"><Check size={18} /> Bestie certified!</div>
            <p className="text-sm leading-7 text-white/70">{CONFIG.secretMessage}</p>
            <button type="button" className="button-primary mt-5" onClick={onCertificate}>
              <Award size={16} /> Get your birthday certificate
            </button>
          </motion.div>
        ) : (
          <motion.div key={questionIndex} className="mt-7" initial={{ opacity: 0, x: 12 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -12 }}>
            <div className="mb-4 flex items-center justify-between text-xs text-white/40">
              <span>Question {questionIndex + 1} of {CONFIG.quiz.length}</span>
              <span className="flex gap-1" aria-hidden="true">
                {CONFIG.quiz.map((_, index) => <span key={index} className={`h-1 w-6 rounded-full ${index <= questionIndex ? "bg-violet" : "bg-white/10"}`} />)}
              </span>
            </div>
            <h3 className="font-display text-2xl">{CONFIG.quiz[questionIndex].question}</h3>
            <div className="mt-5 grid gap-2">
              {CONFIG.quiz[questionIndex].answers.map((answer, index) => (
                <button className="quiz-answer" key={answer} onClick={() => answerQuestion(index)}>
                  <span>{answer}</span><ChevronRight size={16} />
                </button>
              ))}
            </div>
            <AnimatePresence>
              {feedback && (
                <motion.div className="mt-4 rounded-xl border border-coral/20 bg-coral/[0.08] p-3 text-sm text-rose-100" initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
                  😏 {feedback}
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function MusicPlayer({ audioRef, playing, onToggle }) {
  return (
    <div className="music-player glass-panel" aria-label="Birthday music player">
      <div className="music-cover"><Music2 size={18} /></div>
      <div className="min-w-0 flex-1">
        <p className="truncate text-xs font-semibold">{playing ? "Now playing" : "A little soundtrack"}</p>
        <p className="truncate text-[0.65rem] text-white/40">Your friendship mix</p>
      </div>
      <button className="music-toggle" onClick={onToggle} aria-label={playing ? "Pause music" : "Play music"}>
        {playing ? <Pause size={17} fill="currentColor" /> : <Play size={17} fill="currentColor" />}
      </button>
      <audio ref={audioRef} src={CONFIG.audioSrc} loop preload="none" onError={() => {}} />
    </div>
  );
}

function App() {
  const targetBirthday = useRef(getNextBirthday(CONFIG.birthdayDate));
  const [countdown, setCountdown] = useState(() => getTimeLeft(targetBirthday.current));
  const [unlocked, setUnlocked] = useState(() => getTimeLeft(targetBirthday.current).done);
  const [revealComplete, setRevealComplete] = useState(false);
  const [theme, setTheme] = useState("dark");
  const [openedEnvelope, setOpenedEnvelope] = useState(null);
  const [playing, setPlaying] = useState(false);
  const [musicError, setMusicError] = useState(false);
  const [typed, setTyped] = useState("");
  const [certificateOpen, setCertificateOpen] = useState(false);
  const audioRef = useRef(null);
  const hasCelebrated = useRef(false);

  useEffect(() => {
    const timer = window.setInterval(() => {
      const next = getTimeLeft(targetBirthday.current);
      setCountdown(next);
      if (next.done) setUnlocked(true);
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    if (unlocked && !hasCelebrated.current) {
      hasCelebrated.current = true;
      fireConfetti();
    }
  }, [unlocked]);

  useEffect(() => {
    if (!unlocked) return undefined;
    let index = 0;
    const timer = window.setInterval(() => {
      index += 1;
      setTyped(CONFIG.introLine.slice(0, index));
      if (index >= CONFIG.introLine.length) window.clearInterval(timer);
    }, 55);
    return () => window.clearInterval(timer);
  }, [unlocked]);

  function unlock() {
    setUnlocked(true);
  }

  async function toggleMusic() {
    const audio = audioRef.current;
    if (!audio) return;
    if (playing) {
      audio.pause();
      setPlaying(false);
      setMusicError(false);
      return;
    }
    try {
      await audio.play();
      setPlaying(true);
      setMusicError(false);
    } catch {
      setMusicError(true);
      setPlaying(false);
    }
  }

  function blowCandles() {
    confetti({
      particleCount: 95,
      spread: 100,
      startVelocity: 38,
      origin: { x: 0.5, y: 0.58 },
      colors: ["#c4b5fd", "#fb7185", "#fcd34d", "#ffffff"],
    });
    window.setTimeout(() => {
      confetti({ particleCount: 45, spread: 130, startVelocity: 28, origin: { x: 0.25, y: 0.5 } });
      confetti({ particleCount: 45, spread: 130, startVelocity: 28, origin: { x: 0.75, y: 0.5 } });
    }, 250);
  }

  function throwParty() {
    confetti({
      particleCount: 70,
      spread: 75,
      startVelocity: 32,
      origin: { x: Math.random(), y: 0.7 },
      shapes: ["star", "circle"],
      colors: ["#c4b5fd", "#fb7185", "#fcd34d", "#6ee7b7", "#ffffff"],
    });
  }

  return (
    <div className={`app-shell ${theme === "light" ? "light-theme" : ""}`}>
      <div className="ambient ambient-left" aria-hidden="true" />
      <div className="ambient ambient-right" aria-hidden="true" />
      <div className="grain" aria-hidden="true" />
      <AnimatePresence mode="wait">
        {!unlocked ? (
          <CountdownScreen key="countdown" onPreview={unlock} countdown={countdown} />
        ) : !revealComplete ? (
          <BirthdayReveal key="birthday-reveal" onComplete={() => setRevealComplete(true)} />
        ) : (
          <motion.div key="birthday" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.7 }}>
            <header className="site-header page-wrap">
              <a href="#home" className="brand-mark" aria-label="Back to top"><Sparkles size={18} /><span>bestie.exe</span></a>
              <div className="flex items-center gap-2">
                <span className="hidden text-xs text-white/40 sm:inline">A tiny corner of the internet, just for you</span>
                <button className="icon-button" onClick={() => setTheme((value) => value === "dark" ? "light" : "dark")} aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}>
                  {theme === "dark" ? <Sun size={17} /> : <Moon size={17} />}
                </button>
              </div>
            </header>

            <main id="home" className="page-wrap">
              <section className="hero-section">
                <div className="hero-copy">
                  <motion.div className="terminal-line" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                    <span className="terminal-dot" />
                    <span className="text-emerald-300/80">&gt; {typed}</span>
                    <span className="terminal-cursor" aria-hidden="true" />
                  </motion.div>
                  <motion.p className="eyebrow mt-7" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7 }}>Today is your day</motion.p>
                  <motion.h1 className="hero-title font-display" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.85, duration: 0.65 }}>
                    Happy birthday,<br /><span className="text-gradient">{CONFIG.friendName}!</span>
                  </motion.h1>
                  <motion.p className="hero-description" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.1 }}>
                    The world got a little brighter the day you showed up. This little celebration is all yours.
                  </motion.p>
                  <motion.a className="button-primary mt-7" href="#cake" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.3 }}>
                    Let&apos;s celebrate <ArrowDown size={16} />
                  </motion.a>
                </div>
                <motion.div className="hero-art" initial={{ opacity: 0, scale: 0.88, rotate: -5 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} transition={{ delay: 0.5, duration: 0.9, type: "spring" }}>
                  <div className="hero-orbit orbit-a" />
                  <div className="hero-orbit orbit-b" />
                  <div className="hero-sparkle sparkle-a">✦</div>
                  <div className="hero-sparkle sparkle-b">✧</div>
                  <div className="hero-birthday-card">
                    <div className="card-shine" />
                    <img className="hero-photo" src={photo3} alt={`Birthday portrait of ${CONFIG.friendName}`} />
                    <div className="card-ribbon" />
                    <div className="hero-card-caption">a day as lovely<br />as you are</div>
                  </div>
                  <div className="floating-bubble bubble-one">♡</div>
                  <div className="floating-bubble bubble-two">✷</div>
                </motion.div>
              </section>

              <section id="cake" className="section-block">
                <div className="section-heading">
                  <span className="section-icon"><CakeSlice size={18} /></span>
                  <span className="section-kicker">01 / Make a wish</span>
                </div>
                <Cake onBlow={blowCandles} />
              </section>

              <section id="memories" className="section-block">
                <div className="section-heading">
                  <span className="section-icon"><Heart size={18} /></span>
                  <span className="section-kicker">02 / Little time capsule</span>
                </div>
                <div className="mb-7 flex flex-wrap items-end justify-between gap-3">
                  <div><h2 className="section-title">Proof we have the best stories.</h2><p className="mt-2 text-sm text-white/45">Tap a memory to see what happened.</p></div>
                  <span className="text-xs text-white/30">{CONFIG.gallery.length} memories &amp; counting</span>
                </div>
                <TimeCapsuleDeck items={CONFIG.gallery} />
              </section>

              <section id="envelopes" className="section-block">
                <div className="section-heading">
                  <span className="section-icon"><MailOpen size={18} /></span>
                  <span className="section-kicker">03 / A note for later</span>
                </div>
                <h2 className="section-title mb-2">Open when you need it.</h2>
                <p className="mb-7 text-sm text-white/45">Three tiny reminders, for three different days.</p>
                <div className="grid gap-3 md:grid-cols-3">
                  {CONFIG.envelopes.map((envelope, index) => (
                    <motion.button
                      type="button"
                      key={envelope.title}
                      className="envelope-card"
                      onClick={() => setOpenedEnvelope(envelope)}
                      whileHover={{ y: -4 }}
                      whileTap={{ scale: 0.98 }}
                      initial={{ opacity: 0, y: 12 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.08 }}
                    >
                      <span className="envelope-emoji">{envelope.icon}</span>
                      <span className="mt-4 font-display text-xl">{envelope.title}</span>
                      <span className="mt-3 flex items-center gap-2 text-xs text-violet">Open your note <ChevronRight size={14} /></span>
                    </motion.button>
                  ))}
                </div>
              </section>

              <section id="quiz" className="section-block">
                <div className="section-heading">
                  <span className="section-icon"><Sparkles size={18} /></span>
                  <span className="section-kicker">04 / Friendship verification</span>
                </div>
                <Quiz onCertificate={() => setCertificateOpen(true)} />
              </section>

              <footer className="site-footer">
                <Heart size={14} fill="currentColor" />
                <span>Made for {CONFIG.friendName}, with all my love.</span>
                <span className="footer-code">friendship.status = forever</span>
              </footer>
            </main>

            <MusicPlayer audioRef={audioRef} playing={playing} onToggle={toggleMusic} />
            {musicError && <div className="music-error" role="status">Add your audio file at <code>{CONFIG.audioSrc}</code> to play music.</div>}
            <button type="button" className="party-button" onClick={throwParty} aria-label="Throw confetti">
              <Sparkles size={20} /><span className="party-tooltip">Instant party</span>
            </button>
            <AnimatePresence>
              {openedEnvelope && <EnvelopeModal envelope={openedEnvelope} onClose={() => setOpenedEnvelope(null)} />}
              {certificateOpen && <CertificateModal onClose={() => setCertificateOpen(false)} />}
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
