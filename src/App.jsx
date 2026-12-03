import { useEffect, useState } from 'react'
import { CalendarDays, Github } from 'lucide-react'
import logo from './assets/logo.png'
import { launchDate, remainingTime } from './lib/launch.js'

export default function App() {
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
    <div className="launch-page" id="inicio">
      <header className="launch-header">
        <a className="brand" href="#inicio" aria-label="MandacaruSoft — início"><img src={logo} alt="Mandacaru Soft" width="610" height="442" /></a>
        <span className="header-note">Nascida no Nordeste. Criada para ir além.</span>
        <span className="launch-badge">{remaining.finished ? 'Um novo começo' : 'Lançamento em breve'}</span>
      </header>
      <main className="launch-main">
        <div className="launch-copy">
          <p className="eyebrow">MANDACARU SOFT APRESENTA</p>
          <h1>Uma nova ideia.<br />Um novo <span>horizonte.</span></h1>
          <p className="launch-description">Nossa plataforma está chegando. Um novo capítulo feito de tecnologia, propósito e vontade de ir além.</p>
          <div className="launch-date"><CalendarDays size={20} aria-hidden="true" /><div><time dateTime={launchDate}>Segunda-feira, 7 de dezembro de 2026</time><span>Às 8h da manhã · Horário da Bahia (UTC−3)</span></div></div>
          <a className="calendar-button" href="/lancamento-mandacarusoft.ics" download>Salvar na minha agenda <CalendarDays size={18} aria-hidden="true" /></a>
          <p className="small-note">O próximo passo começa aqui. Volte no dia do lançamento.</p>
        </div>
        <section className="countdown-panel" aria-labelledby="countdown-title">
          <div className="sunrise" aria-hidden="true"><div className="sun" /><div className="horizon" /><span className="sun-caption">DO NORDESTE PARA O FUTURO</span></div>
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
  )
}
