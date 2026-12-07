import { useCallback, useEffect, useRef, useState } from 'react'
import { CalendarDays, Github, RotateCcw } from 'lucide-react'
import logo from './assets/logo-transparent.png'
import LaunchHome from './LaunchHome.jsx'
import { launchDate, remainingTime } from './lib/launch.js'

export default function App() {
  const [launched, setLaunched] = useState(() => remainingTime().finished)
  useEffect(() => {
    if (launched) return
    const refresh = () => setLaunched(remainingTime().finished)
    const timer = window.setInterval(refresh, 1000)
    window.addEventListener('focus', refresh)
    return () => {
      window.clearInterval(timer)
      window.removeEventListener('focus', refresh)
    }
  }, [launched])
  return launched ? <LaunchHome /> : <CountdownPage />
}

function CountdownPage() {
  const [intro, setIntro] = useState(() => !window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  const replayButton = useRef(null)
  const wasIntro = useRef(intro)
  useEffect(() => {
    if (wasIntro.current && !intro) replayButton.current?.focus({ preventScroll: true })
    wasIntro.current = intro
  }, [intro])
  const finishIntro = useCallback(() => setIntro(false), [])
  const [remaining, setRemaining] = useState(() => remainingTime())
  useEffect(() => {
    const refresh = () => setRemaining(remainingTime())
    const timer = window.setInterval(refresh, 1000)
    window.addEventListener('focus', refresh)
    return () => {
      window.clearInterval(timer)
      window.removeEventListener('focus', refresh)
    }
  }, [])
  return (
    <>
      {intro && <BrandEntrance onFinish={finishIntro} />}
      <div className={`launch-page ${intro ? 'awaiting-entrance' : 'page-revealed'}`} id="inicio" {...(intro ? { inert: '' } : {})}>
      <header className="launch-header">
        <a className="brand" href="#inicio" aria-label="MandacaruSoft — início"><img src={logo} alt="Mandacaru Soft" width="1474" height="1067" /></a>
        <button ref={replayButton} type="button" className="replay-intro" onClick={() => setIntro(true)}><RotateCcw size={14} aria-hidden="true" /> Rever abertura</button>
        <span className="launch-badge">{remaining.finished ? 'Um novo começo' : 'Lançamento em breve'}</span>
      </header>
      <main className="launch-main">
        <div className="launch-copy">
          <p className="eyebrow">MANDACARU SOFT APRESENTA</p>
          <h1>Uma nova ideia.<br />Um novo <span>horizonte.</span></h1>
          <p className="launch-description">Nossa plataforma está chegando. Um novo capítulo feito de tecnologia, propósito e vontade de ir além.</p>
          <div className="launch-date"><CalendarDays size={20} aria-hidden="true" /><div><time dateTime={launchDate}>Segunda-feira, 7 de dezembro de 2026</time><span>Às 8h da manhã</span></div></div>
          <a className="calendar-button" href="/lancamento-mandacarusoft.ics" download>Salvar na minha agenda <CalendarDays size={18} aria-hidden="true" /></a>
          <p className="small-note">O próximo passo começa aqui. Volte no dia do lançamento.</p>
        </div>
        <section className="countdown-panel" aria-labelledby="countdown-title">
          <div className="sunrise" aria-hidden="true"><div className="sun" /><div className="hero-brand"><img src={logo} alt="" width="1474" height="1067" /></div><div className="horizon" /><span className="sun-caption">DO NORDESTE PARA O FUTURO</span></div>
          <div className="countdown-content">
            <p className="eyebrow" id="countdown-title">{remaining.finished ? 'CHEGOU O GRANDE DIA' : 'FALTA POUCO PARA UM NOVO COMEÇO'}</p>
            <div className="countdown" role="timer" aria-label="Tempo restante para o lançamento">
              {[[remaining.days, 'Dias'], [remaining.hours, 'Horas'], [remaining.minutes, 'Minutos'], [remaining.seconds, 'Segundos']].map(([value, label]) => <div className="time-unit" key={label}><span className="time-value">{String(value).padStart(2, '0')}</span><span className="time-label">{label}</span></div>)}
            </div>
            <p className="countdown-message" role="status">{remaining.finished ? 'O horário do lançamento chegou. Acompanhe as novidades por aqui.' : 'Estamos preparando algo especial para você.'}</p>
          </div>
        </section>
      </main>
      <footer className="launch-footer"><span>© {new Date().getFullYear()} MandacaruSoft</span><span>Tecnologia com raízes. Ideias sem limites.</span><a href="https://github.com/mandacarusoft" target="_blank" rel="noreferrer"><Github size={17} aria-hidden="true" /> Nosso GitHub</a></footer>
      </div>
    </>
  )
}


function BrandEntrance({ onFinish }) {
  const skipButton = useRef(null)
  useEffect(() => {
    skipButton.current?.focus({ preventScroll: true })
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const finish = () => {
      onFinish()
    }
    const timer = window.setTimeout(finish, 4200)
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    const onPreference = () => { if (media.matches) finish() }
    if (media.matches) finish()
    media.addEventListener('change', onPreference)
    return () => {
      window.clearTimeout(timer)
      document.body.style.overflow = previousOverflow
      media.removeEventListener('change', onPreference)
    }
  }, [onFinish])
  function skip() {
    onFinish()
  }
  return (
    <div className="brand-entrance" role="dialog" aria-modal="true" aria-label="Abertura MandacaruSoft" onKeyDown={(event) => {
      if (event.key === 'Escape') skip()
      if (event.key === 'Tab') { event.preventDefault(); skipButton.current?.focus() }
    }}>
      <div className="entrance-glow" aria-hidden="true" />
      <div className="entrance-grid" aria-hidden="true" />
      <div className="entrance-sparks" aria-hidden="true">{Array.from({ length: 8 }, (_, index) => <i key={index} style={{ '--spark': index }} />)}</div>
      <div className="entrance-orbit orbit-one" aria-hidden="true" />
      <div className="entrance-orbit orbit-two" aria-hidden="true" />
      <div className="entrance-center">
        <p className="entrance-eyebrow">RAÍZES FORTES. NOVOS HORIZONTES.</p>
        <div className="entrance-logo" role="img" aria-label="Mandacaru Soft">
          <div className="logo-layer logo-symbol" aria-hidden="true"><img src={logo} alt="" width="1474" height="1067" /></div>
          <div className="logo-layer logo-name" aria-hidden="true"><img src={logo} alt="" width="1474" height="1067" /></div>
          <div className="logo-layer logo-soft" aria-hidden="true"><img src={logo} alt="" width="1474" height="1067" /></div>
        </div>
        <p className="entrance-tagline">O futuro começa com uma ideia.</p>
        <div className="entrance-line" aria-hidden="true"><span /></div>
      </div>
      <span className="entrance-origin" aria-hidden="true">DO NORDESTE PARA O FUTURO</span>
      <button type="button" ref={skipButton} className="skip-intro" onClick={skip}>Pular abertura</button>
    </div>
  )
}
