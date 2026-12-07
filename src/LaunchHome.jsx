import { ArrowDown, ArrowUpRight, CalendarDays, Check, Github, LayoutGrid, MapPin } from 'lucide-react'
import logo from './assets/logo-transparent.png'
import './styles/launch-home.css'

const zelupia = 'https://zelupia.mandacarusoft.com.br'
const github = 'https://github.com/mandacarusoft'

export default function LaunchHome() {
  return (
    <div className="ms-home" id="inicio">
      <a className="ms-skip" href="#principal">Pular para o conteúdo</a>
      <header className="ms-header ms-wrap">
        <a href="#inicio" aria-label="Mandacaru Soft, início"><img className="ms-logo" src={logo} width="1474" height="1067" alt="Mandacaru Soft" /></a>
        <nav aria-label="Navegação principal"><a href="#zelupia">Zelupia</a><a href="#sobre">Sobre</a></nav>
      </header>
      <main id="principal" tabIndex={-1}>
        <section className="ms-hero ms-wrap" aria-labelledby="ms-title">
          <div>
            <p className="ms-kicker"><MapPin size={15} aria-hidden="true" /> Do Nordeste para o Brasil</p>
            <h1 id="ms-title">Software com<br />raízes <em>no Nordeste.</em></h1>
            <p className="ms-intro">Somos a Mandacaru Soft. Criamos ferramentas para simplificar o dia a dia de quem toca um negócio. Conheça o Zelupia, nosso sistema de agendamentos.</p>
            <a className="ms-primary" href="#zelupia">Conheça o Zelupia <ArrowDown size={18} aria-hidden="true" /></a>
          </div>
          <div className="ms-visual" aria-hidden="true">
            <div className="ms-horizon"></div><div className="ms-orb"></div>
            <div className="ms-demo">
              <span className="ms-demo-icon"><CalendarDays size={23} /></span>
              <strong>Zelupia</strong>
              <div><LayoutGrid size={17} /> Encontre um espaço</div>
              <div><CalendarDays size={17} /> Escolha um horário</div>
              <div><Check size={17} /> Faça seu agendamento</div>
            </div>
          </div>
        </section>
        <section className="ms-release ms-wrap" id="zelupia" aria-labelledby="ms-release-title">
          <div><p className="ms-kicker">Lançamento · 7 de dezembro de 2026</p>
            <h2 id="ms-release-title">O Zelupia está no ar.</h2>
            <p>O Zelupia é um produto da Mandacaru Soft. Em um só lugar, clientes podem encontrar espaços e agendar seus horários, e os responsáveis podem organizar a disponibilidade e acompanhar as reservas.</p>
          </div>
          <a className="ms-primary" href={zelupia}>Acessar o Zelupia <ArrowUpRight size={18} aria-hidden="true" /></a>
        </section>
        <section className="ms-about ms-wrap" id="sobre" aria-labelledby="ms-about-title">
          <p className="ms-kicker">Sobre a empresa</p><h2 id="ms-about-title">Somos a Mandacaru Soft.</h2>
          <p>Uma startup de tecnologia do Nordeste. Desenvolvemos aplicações web para resolver problemas do dia a dia, começando por agendamentos.</p>
        </section>
      </main>
      <footer className="ms-footer ms-wrap"><span>© {new Date().getFullYear()} Mandacaru Soft</span><a href={github}><Github size={17} aria-hidden="true" /> Mandacaru Soft no GitHub</a></footer>
    </div>
  )
}
