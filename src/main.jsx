import React, { useEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import { Gift, Music2, Volume2, VolumeX, Sparkles, X, Heart, Snowflake, Play, Pause } from "lucide-react";
import santa from "./assets/santa.png";
import "./style.css";

function App() {
  const [name, setName] = useState("Fathima");
  const [wishName, setWishName] = useState("Fathima");
  const [wishCreated, setWishCreated] = useState(false);
  const [popup, setPopup] = useState("");
  const [opened, setOpened] = useState([]);
  const [musicOn, setMusicOn] = useState(false);
  const audioRef = useRef(null);
  const nodesRef = useRef([]);
  const notesRef = useRef(0);

  useEffect(() => {
    const flakes = Array.from({length: 65}, (_,i) => ({
      left: `${(i*37)%100}%`, delay: `${(i%13)*-.7}s`,
      duration: `${5+(i%7)}s`, size: `${3+(i%5)}px`,
      opacity: .35+(i%6)*.1
    }));
    window.__flakes = flakes;
  }, []);

  const toggleMusic = () => {
    const next = !musicOn;
    setMusicOn(next);
    if (next) {
      try {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        const ctx = audioRef.current || new AudioCtx();
        audioRef.current = ctx;
        if (ctx.state === "suspended") ctx.resume();
        const melody = [659,659,659,659,659,659,659,784,523,587,659,698,698,698,698,698,659,659,659,659,587,587,659,587,784];
        let i = 0;
        const playNote = () => {
          if (!audioRef.current || !document.body.contains(document.getElementById("root"))) return;
          const c = audioRef.current;
          const osc = c.createOscillator(), gain = c.createGain();
          osc.type = "sine"; osc.frequency.value = melody[i % melody.length];
          gain.gain.setValueAtTime(.0001,c.currentTime);
          gain.gain.exponentialRampToValueAtTime(.055,c.currentTime+.03);
          gain.gain.exponentialRampToValueAtTime(.0001,c.currentTime+.28);
          osc.connect(gain); gain.connect(c.destination);
          osc.start(); osc.stop(c.currentTime+.3);
          i++;
          notesRef.current = window.setTimeout(playNote, 340);
        };
        playNote();
      } catch(e) { setPopup("Your browser could not start the music. Please try again."); }
    } else {
      clearTimeout(notesRef.current);
      if (audioRef.current) audioRef.current.suspend();
    }
  };

  useEffect(() => () => {
    clearTimeout(notesRef.current);
    if (audioRef.current) audioRef.current.close();
  }, []);

  const createWish = (e) => {
    e.preventDefault();
    const clean = name.trim();
    if (!clean) { setPopup("Please enter a name first! 🎄"); return; }
    setWishName(clean);
    setWishCreated(true);
    setPopup(`A special Christmas wish is ready for ${clean}! ❤️`);
  };

  const openGift = (id) => {
    if (!opened.includes(id)) setOpened(prev => [...prev,id]);
    const messages = [
      "May your days sparkle with happiness, love and laughter. You deserve all the beautiful things! ❤️",
      "A little reminder: keep dreaming, keep smiling and believe in your magic. ✨",
      "May this Christmas bring new opportunities, lovely memories and endless blessings. 🎄"
    ];
    setPopup(messages[id]);
  };

  return <main className="scene">
    <div className="stars" />
    <div className="moon">🌕</div>
    <div className="snow">{Array.from({length:65},(_,i)=><i key={i} style={{left:`${(i*37)%100}%`,animationDelay:`${(i%13)*-.7}s`,animationDuration:`${5+(i%7)}s`,width:`${3+(i%5)}px`,height:`${3+(i%5)}px`}} />)}</div>
    <header className="topbar">
      <div className="brand"><span>🎄</span> Christmas Magic</div>
      <button className="music" onClick={toggleMusic}><Music2 size={17}/>{musicOn ? "Music On" : "Play Christmas Music"} {musicOn ? <Pause size={16}/> : <Play size={16}/>}</button>
    </header>

    <section className="hero">
      <div className="intro">
        <p className="eyebrow"><Sparkles size={15}/> A SEASON OF LOVE & JOY</p>
        <h1>Merry <em>Christmas!</em></h1>
        <p className="sub">A little magic, a lot of love, and a special wish just for you.</p>
        <div className="tree">🎄</div>
        <div className="intro-note">May your heart be warm<br/>and your days be bright. <Heart size={15} fill="currentColor"/></div>
      </div>

      <div className="greeting-card">
        <div className="card-top">✦ ✧ ✦ &nbsp; A SPECIAL MESSAGE &nbsp; ✦ ✧ ✦</div>
        <div className="holly">🎀</div>
        <div className="card-santa"><img src={santa} alt="Santa Claus waving"/></div>
        <div className="card-content">
          <p className="hello">Dear <strong>{wishName}</strong> <span>❤️</span></p>
          <h2>Merry Christmas</h2>
          <p className="wish-copy">May this Christmas fill your life with joy, peace, love and beautiful surprises. Keep smiling, keep shining and never stop dreaming!</p>
          <div className="ribbon">Wishing you a magical Christmas!</div>
          <div className="signature">With love & Christmas cheer <span>♡</span></div>
        </div>
        <div className="card-bottom">❄ &nbsp; MADE WITH LOVE &nbsp; ❄</div>
      </div>

      <aside className="santa-side">
        <img src={santa} alt="Santa Claus"/>
        <div className="side-caption">Ho Ho Ho!<br/><span>Santa has a surprise!</span></div>
      </aside>
    </section>

    <section className="wish-maker">
      <div className="section-title"><span>✧</span> Create a Personal Wish <span>✧</span></div>
      <form onSubmit={createWish}>
        <label htmlFor="guestName">Who is this Christmas wish for?</label>
        <div className="name-row"><input id="guestName" value={name} onChange={e=>setName(e.target.value)} placeholder="Enter a name..."/><button type="submit">Create My Wish <Sparkles size={17}/></button></div>
      </form>
      {wishCreated && <p className="created">✨ Your greeting is now personalized for {wishName}!</p>}
    </section>

    <section className="gift-section">
      <div className="section-title"><span>✧</span> Open Your Christmas Surprises <span>✧</span></div>
      <p className="gift-hint">Choose a gift and discover a little message made for you.</p>
      <div className="gifts">
        {[0,1,2].map((id)=><button className={`gift ${opened.includes(id)?"opened":""}`} key={id} onClick={()=>openGift(id)}>
          <span className="gift-emoji">{opened.includes(id)?"💝":["🎁","🎀","🎄"][id]}</span>
          <strong>{opened.includes(id)?"Opened!":"Open Gift"}</strong><small>{opened.includes(id)?"Your surprise is revealed":"A little surprise awaits"}</small>
        </button>)}
      </div>
    </section>

    <footer>Made with <Heart size={14} fill="currentColor"/> and Christmas magic <span>❄</span></footer>

    {popup && <div className="overlay" onClick={()=>setPopup("")}>
      <div className="popup" onClick={e=>e.stopPropagation()}>
        <button className="close" onClick={()=>setPopup("")} aria-label="Close"><X size={20}/></button>
        <div className="popup-icon">🎅🏻</div>
        <p className="popup-kicker">A LITTLE CHRISTMAS MAGIC</p>
        <h3>Surprise! <span>✨</span></h3>
        <p>{popup}</p>
        <button className="popup-btn" onClick={()=>setPopup("")}>Thank you! ❤️</button>
      </div>
    </div>}
  </main>;
}

createRoot(document.getElementById("root")).render(<App/>);
