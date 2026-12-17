import React, { useEffect, useRef, useState, type FormEvent } from "react";
import { attendance, japanInterest, jfAttendance, standouts } from "./survey-options";

import intro from "./sag5/intro-clean.mp4";
import logo from "./sag5/logo.png";
import stage from "./sag5/stage.webp";

const liveSurvey = "https://sag5-audience-survey.menhdimark.chatgpt.site";

type Language = "lo" | "en";
const words = {
  lo: {
    skip: "ຂ້າມ Intro", form: "ແບບສອບຖາມຜູ້ຊົມ",
    intro: "ແບ່ງປັນຄວາມຄິດເຫັນ ຫຼື ຝາກຄຳຖາມເຖິງສິລະປິນ. ໃຊ້ເວລາປະມານ 2 ນາທີ ແລະ ຕອບໄດ້ໂດຍບໍ່ລະບຸຊື່.",
    date: "18 ທັນວາ 2026", venue: "ຫໍວັດທະນະທຳແຫ່ງຊາດ",
    ratings: "ປະສົບການຂອງທ່ານ", scaleStart: "ໜ້ອຍທີ່ສຸດ", scaleEnd: "ຫຼາຍທີ່ສຸດ",
    overall: "ໂດຍລວມ ທ່ານພໍໃຈກັບງານຫຼາຍປານໃດ?",
    theme: "ການສະແດງສື່ເຖິງຫົວຂໍ້ Human Traditions ໄດ້ດີປານໃດ?",
    production: "ທ່ານພໍໃຈກັບລະບົບສຽງ ແລະ ແສງເວທີຫຼາຍປານໃດ?",
    favorites: "ສິ່ງທີ່ທ່ານປະທັບໃຈ",
    standout: "ສ່ວນໃດຂອງການສະແດງທີ່ທ່ານປະທັບໃຈທີ່ສຸດ?",
    firstTime: "ນີ້ແມ່ນຄັ້ງທຳອິດທີ່ທ່ານມາຊົມ Sounds and Gestures ບໍ?",
    japanInterest: "ການເພີ່ມຄວາມສົນໃຈ ແລະ ຄວາມເຂົ້າໃຈກ່ຽວກັບປະເທດຍີ່ປຸ່ນ",
    jfAttendance: "ຈຳນວນຄັ້ງທີ່ເຄີຍເຂົ້າຮ່ວມກິດຈະກຳຂອງ JF ຜ່ານມາ",
    notes: "ຂໍ້ສະເໜີ ແລະ ຄຳຖາມ", optional: "ຕອບຫຼືຂ້າມກໍໄດ້",
    feedback: "ມີຫຍັງທີ່ຢາກໃຫ້ປັບປຸງໃນຄັ້ງຕໍ່ໄປ?",
    question: "ຢາກຖາມຫຍັງກັບສິລະປິນ ຫຼື ທີມງານ?",
    select: "ເລືອກຄຳຕອບ", submit: "ສົ່ງຄຳຕອບ", sending: "ກຳລັງສົ່ງ…",
    error: "ຍັງສົ່ງຄຳຕອບບໍ່ສຳເລັດ. ກວດເນັດແລ້ວກົດສົ່ງອີກຄັ້ງ.",
    thanks: "ຂອບໃຈທີ່ມາຮ່ວມງານ", saved: "ເຮົາໄດ້ຮັບຄຳຕອບຂອງທ່ານແລ້ວ.",
    privacy: "ກະລຸນາຢ່າໃສ່ເບີໂທ ຫຼື ຂໍ້ມູນສ່ວນຕົວໃນຊ່ອງຂຽນ."
  },
  en: {
    skip: "Skip intro", form: "Audience survey",
    intro: "Share your feedback or leave a question for the artists. It takes about two minutes and is anonymous.",
    date: "18 December 2026", venue: "Lao National Culture Hall",
    ratings: "Your experience", scaleStart: "Lowest", scaleEnd: "Highest",
    overall: "How satisfied were you with the event overall?",
    theme: "How well did the performance express Human Traditions?",
    production: "How satisfied were you with the sound and stage lighting?",
    favorites: "What stood out",
    standout: "Which part of the performance stood out most?",
    firstTime: "Was this your first Sounds and Gestures event?",
    japanInterest: "Increased interest in and understanding of Japan",
    jfAttendance: "Number of times you have attended Japan Foundation (JF) events",
    notes: "Feedback and questions", optional: "Optional",
    feedback: "What could we improve next time?",
    question: "What would you like to ask the artists or event team?",
    select: "Choose an option", submit: "Send response", sending: "Sending…",
    error: "We couldn’t save your response yet. Check your connection and try again.",
    thanks: "Thank you for joining us", saved: "We’ve received your response.",
    privacy: "Please leave phone numbers and other personal information out of your written answers."
  },
};

function Rating({ name, label, bounds }: { name: string; label: string; bounds: [string, string] }) {
  return <fieldset className="rating">
    <legend>{label}</legend>
    <div className="rating-options">
      {[1, 2, 3, 4, 5].map(value => <label key={value}>
        <input name={name} required type="radio" value={value} />
        <span>{value}</span>
      </label>)}
    </div>
    <div className="scale"><span>{bounds[0]}</span><span>{bounds[1]}</span></div>
  </fieldset>;
}

export default function Survey() {
  const [language, setLanguage] = useState<Language>("lo");
  const [showIntro, setShowIntro] = useState(false);
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const title = useRef<HTMLHeadingElement>(null);
  const thanks = useRef<HTMLHeadingElement>(null);
  const submissionKey = useRef("");
  const busy = useRef(false);
  const copy = words[language];

  useEffect(() => {
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches &&
        !sessionStorage.getItem("sag5-intro") && !sessionStorage.getItem("sag5-submitted")) {
      setShowIntro(true);
    }
    if (sessionStorage.getItem("sag5-submitted")) setStatus("sent");
  }, []);

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  useEffect(() => {
    if (!showIntro) return;
    const exit = window.setTimeout(() => {
      sessionStorage.setItem("sag5-intro", "1");
      setShowIntro(false);
    }, 6300);
    return () => window.clearTimeout(exit);
  }, [showIntro]);

  function enterSurvey(focus = false) {
    sessionStorage.setItem("sag5-intro", "1");
    setShowIntro(false);
    if (focus) requestAnimationFrame(() => title.current?.focus());
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy.current) return;
    const form = new FormData(event.currentTarget);
    const field = (name: string) => String(form.get(name) ?? "");
    busy.current = true;
    setStatus("sending");
    submissionKey.current ||= crypto.randomUUID();
    try {
      const response = await fetch(`${liveSurvey}/api/responses`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          key: submissionKey.current, language,
          overall: Number(field("overall")), theme: Number(field("theme")), production: Number(field("production")),
          standout: field("standout"), firstTime: field("firstTime"), feedback: field("feedback"),
          japanInterest: Number(field("japanInterest")), jfAttendance: field("jfAttendance"),
          question: field("question"), website: field("website"),
        }),
      });
      const result = await response.json();
      if (!response.ok || !result || typeof result !== "object" || !("saved" in result) || result.saved !== true) {
        throw new Error("save");
      }
      sessionStorage.setItem("sag5-submitted", "1");
      setStatus("sent");
      requestAnimationFrame(() => thanks.current?.focus());
    } catch {
      setStatus("error");
    } finally {
      busy.current = false;
    }
  }

  const index = language === "lo" ? 1 : 2;
  return <>
    {showIntro && <div className="intro" role="dialog" aria-modal="true" aria-label="Sounds and Gestures 5"
      onKeyDown={event => { if (event.key === "Escape") enterSurvey(true); }}>
      <div className="intro-inner">
        <video autoPlay muted playsInline preload="metadata" onEnded={() => enterSurvey()}
          onError={() => enterSurvey()} aria-hidden="true" src={intro} />
        <button autoFocus className="skip" type="button" onClick={() => enterSurvey(true)}>{copy.skip}</button>
      </div>
    </div>}
    <div className="shell" inert={showIntro}>
      <header className="event">
        <div className="identity">
          <img className="mark" src={logo} width="752" height="334" alt="Sounds and Gestures 5" />
          <p className="theme" lang="en">Human Traditions</p>
        </div>
        <div className="stage" aria-hidden="true"><img src={stage} alt="" width="1440" height="272" /></div>
        <div className="info"><span>{copy.date}</span><span>{copy.venue}</span></div>
      </header>
      <main className="main">
        <nav aria-label="Language" className="languages">
          <button type="button" lang="lo" aria-pressed={language === "lo"} onClick={() => setLanguage("lo")}>ລາວ</button>
          <button type="button" lang="en" aria-pressed={language === "en"} onClick={() => setLanguage("en")}>EN</button>
        </nav>
        {status === "sent" ? <div className="success" role="status">
          <svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="22"/><path d="m14 24 7 7 13-14"/></svg>
          <h1 ref={thanks} tabIndex={-1}>{copy.thanks}</h1><p>{copy.saved}</p>
        </div> : <>
          <div className="heading">
            <h1 ref={title} tabIndex={-1}>{copy.form}</h1>
            <p>{copy.intro}</p>
          </div>
          <form onSubmit={submit}>
            <section aria-labelledby="ratings">
              <h2 id="ratings">{copy.ratings}</h2>
              <Rating name="overall" label={copy.overall} bounds={[copy.scaleStart, copy.scaleEnd]} />
              <Rating name="theme" label={copy.theme} bounds={[copy.scaleStart, copy.scaleEnd]} />
              <Rating name="production" label={copy.production} bounds={[copy.scaleStart, copy.scaleEnd]} />
            </section>
            <section aria-labelledby="favorites">
              <h2 id="favorites">{copy.favorites}</h2>
              <label className="field">{copy.standout}
                <select name="standout" defaultValue="" required>
                  <option value="" disabled>{copy.select}</option>
                  {standouts.map(option => <option key={option[0]} value={option[0]}>{option[index]}</option>)}
                </select>
              </label>
              <fieldset className="attendance">
                <legend>{copy.firstTime}</legend>
                <div className="choices">
                  {attendance.map(option => <label key={option[0]}><input name="firstTime" type="radio" value={option[0]} required /><span>{option[index]}</span></label>)}
                </div>
              </fieldset>
              <label className="field">{copy.japanInterest}
                <select name="japanInterest" defaultValue="" required>
                  <option value="" disabled>{copy.select}</option>
                  {japanInterest.map(option => <option key={option[0]} value={option[0]}>{option[index]}</option>)}
                </select>
              </label>
              <label className="field">{copy.jfAttendance}
                <select name="jfAttendance" defaultValue="" required>
                  <option value="" disabled>{copy.select}</option>
                  {jfAttendance.map(option => <option key={option[0]} value={option[0]}>{option[index]}</option>)}
                </select>
              </label>
            </section>
            <section aria-labelledby="notes">
              <h2 id="notes">{copy.notes} <small>{copy.optional}</small></h2>
              <label className="field">{copy.feedback}<textarea name="feedback" rows={3} maxLength={500} /></label>
              <label className="field">{copy.question}<textarea name="question" rows={3} maxLength={500} /></label>
              <p className="privacy">{copy.privacy}</p>
            </section>
            <div className="trap" aria-hidden="true"><label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
            {status === "error" && <p role="alert" className="error">
              {copy.error}{" "}
              <a href={liveSurvey}>{language === "lo" ? "ເປີດແບບສອບຖາມສຳຮອງ" : "Open the backup survey"}</a>
            </p>}
            <button className="submit" type="submit" disabled={status === "sending"}>{status === "sending" ? copy.sending : copy.submit}</button>
          </form>
        </>}
      </main>
    </div>
  </>;
}
