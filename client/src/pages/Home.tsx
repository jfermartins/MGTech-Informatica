import { useState } from "react";
import services from "@/data/services";
import { mission, values, vision } from "@/data/brand-purpose";
import { teamMembers } from "@/data/team";
import {
  ArrowDown, ArrowRight, ArrowUpRight, ChevronDown, CircuitBoard,
  Clock3, MapPin, Menu, MonitorCog, ShieldCheck, X,
} from "lucide-react";


function Brand() {
  return <a className="brand" href="#inicio" aria-label="MG Tech Informática, início"><span className="brand-mark"><img src="/image-1.webp" alt="" /></span><span className="brand-name">MG<span>TECH</span><small>INFORMÁTICA</small></span></a>;
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <main>
      <div className="topline"><div className="site-wrap topline-inner"><span><i className="status-dot" /> Tecnologia que trabalha a seu favor</span><span className="topline-right"><CircuitBoard size={14} /> Soluções em informática</span></div></div>
      <header className="site-header">
        <div className="site-wrap nav-inner"><Brand />
          <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? "Fechar menu" : "Abrir menu"} aria-expanded={menuOpen}>{menuOpen ? <X /> : <Menu />}</button>
          <nav className={menuOpen ? "main-nav is-open" : "main-nav"} aria-label="Navegação principal">
            <a href="#inicio" onClick={closeMenu}>Início</a><a href="#servicos" onClick={closeMenu}>Serviços</a><a href="#sobre" onClick={closeMenu}>A MG Tech</a><a href="#quem-faz" onClick={closeMenu}>Quem faz</a><a href="#meu-girassol" onClick={closeMenu}>Meu Girassol</a><a href="#missao-valores" onClick={closeMenu}>Missão e valores</a><a className="nav-cta" href="#contato" onClick={closeMenu}>Fale com a gente <ArrowUpRight size={16} /></a>
          </nav>
        </div>
      </header>

      <section className="hero" id="inicio">
        <div className="hero-grid" aria-hidden="true" />
        <div className="site-wrap hero-inner">
          <div className="hero-copy">
            <div className="eyebrow"><span className="eyebrow-line" /> TECNOLOGIA SEM COMPLICAÇÃO</div>
            <h1>Seu computador,<br />no <span>ritmo certo.</span></h1>
            <p className="hero-description">Suporte e soluções em informática com conversa clara e atenção ao que você realmente precisa.</p>
            <div className="hero-actions"><a className="button button-primary" href="#contato">Conte com a MG Tech <ArrowRight size={17} /></a><a className="text-link" href="#servicos">Conheça os serviços <ArrowDown size={15} /></a></div>
            <div className="hero-note"><span className="note-mark"><ShieldCheck size={17} /></span><span>Orientação transparente<br /><small>Você entende cada etapa.</small></span></div>
          </div>
          <div className="hero-visual"><img src="/image-2.webp" alt="Ilustração de componentes e ferramentas de informática" />
            <div className="visual-label"><span className="visual-label-icon"><MonitorCog size={19} /></span><span>SUPORTE TÉCNICO<small>feito para sua rotina</small></span><span className="visual-label-arrow"><ArrowUpRight size={17} /></span></div>
            <div className="visual-coordinate">MG—01 / TECH</div>
          </div>
        </div>
        <div className="hero-bottom site-wrap"><span>CONHECIMENTO TÉCNICO. ATENDIMENTO HUMANO.</span><a href="#servicos" aria-label="Rolar para serviços"><ChevronDown size={18} /></a><span>01 / 03</span></div>
      </section>

      <section className="services section-pad" id="servicos">
        <div className="site-wrap"><div className="section-heading"><div><div className="eyebrow dark-eyebrow"><span className="eyebrow-line" /> O QUE A GENTE FAZ</div><h2>Seu equipamento em<br /><span>boas mãos.</span></h2></div><p>Da assistência técnica ao desenvolvimento web e mobile, a MG Tech reúne soluções para seus equipamentos e para as ideias do seu negócio.</p></div>
          <div className="service-grid">{services.map(({ icon: Icon, title, text }, index) => <article className="service-card" key={title}><div className="service-card-top"><span className="service-icon"><Icon size={21} strokeWidth={1.7} /></span><span className="service-number">{String(index + 1).padStart(2, "0")} / {String(services.length).padStart(2, "0")}</span></div><h3>{title}</h3><p>{text}</p><a href="#contato" aria-label={`Consultar sobre ${title}`} className="card-arrow"><ArrowUpRight size={17} /></a></article>)}</div>
          <div className="services-foot"><span><span className="tiny-square" /> Precisa de algo diferente?</span><a href="#contato">Converse com a gente <ArrowRight size={15} /></a></div>
        </div>
      </section>

      <section className="girassol-section" id="meu-girassol">
        <div className="site-wrap girassol-panel">
          <div className="girassol-art" aria-hidden="true">
            <div className="girassol-orbit orbit-a" />
            <div className="girassol-orbit orbit-b" />
            <div className="girassol-icon"><img src="/meu-girassol.png" alt="Logo do aplicativo Meu Girassol" /></div>
            <span className="girassol-art-caption">TECNOLOGIA COM PROPÓSITO</span>
          </div>
          <div className="girassol-copy">
            <div className="eyebrow"><span className="eyebrow-line" /> UM PROJETO MG TECH</div>
            <h2>Meu <span>Girassol</span></h2>
            <p className="girassol-lead">A MG Tech não cuida só de máquinas. A gente também pensa nas pessoas.</p>
            <p>Gratuito e criado pensando em pessoas com deficiência oculta e pessoas autistas, o Meu Girassol busca apoiar a própria pessoa e sua família, especialmente durante momentos de crise.</p>
            <p>O aplicativo reúne informações de apoio e recursos de identificação sob controle da própria pessoa, ajudando a comunicar suas necessidades e a orientar quem está por perto sobre como oferecer suporte. Foi apresentado ao CAPS e ao CRAS, onde despertou interesse, e recebeu uma reação carinhosa de uma família na Bahia.</p>
            <p className="girassol-note">É um recurso complementar de apoio e não substitui atendimento profissional ou serviços de emergência.</p>
            <div className="girassol-status"><span className="status-dot" /> GRATUITO · APOIO A PESSOAS E FAMÍLIAS</div>
            <a className="girassol-cta" href="#contato">Quer conhecer o projeto? <ArrowRight size={16} /></a>
          </div>
        </div>
      </section>

      <section className="about section-pad" id="sobre">
        <div className="site-wrap about-content">
          <div className="about-heading">
            <div className="eyebrow"><span className="eyebrow-line" /> SOBRE A MG TECH</div>
            <h2>O que significa <span>MG</span> na MG Tech?</h2>
            <p>A sigla que dá nome à empresa hoje resume nossos dois pilares de atuação:</p>
          </div>
          <div className="about-pillars">
            <article className="about-pillar">
              <span className="pillar-letter">M</span>
              <div className="pillar-copy">
                <span className="pillar-kicker">M — PILAR 01</span>
                <h3>Máquinas &amp; Suporte</h3>
                <p>Manutenção de computadores e notebooks, limpeza técnica, upgrades, diagnóstico preciso e suporte presencial ou remoto.</p>
              </div>
            </article>
            <article className="about-pillar">
              <span className="pillar-letter">G</span>
              <div className="pillar-copy">
                <span className="pillar-kicker">G — PILAR 02</span>
                <h3>Gestão, Automação &amp; Web</h3>
                <p>Automação comercial para empresas e desenvolvimento de sites e aplicativos pensados para facilitar o atendimento e organizar o seu negócio.</p>
              </div>
            </article>
          </div>
          <p className="about-promise">Juntamos experiência prática de assistência técnica com engenharia de software para oferecer um atendimento completo, honesto e sem empurrar serviço desnecessário.</p>
        </div>
      </section>

      <section className="people-section section-pad" id="quem-faz">
        <div className="site-wrap">
          <div className="people-heading">
            <div className="eyebrow dark-eyebrow"><span className="eyebrow-line" /> AS PESSOAS POR TRÁS DA MG TECH</div>
            <h2>Por trás da tecnologia,<br /><span>tem gente.</span></h2>
            <p>Conheça quem está por trás dos projetos, das ideias e do cuidado em cada solução.</p>
          </div>
          <div className="people-grid">
            {teamMembers.map(({ initials, name, eyebrow, description, href, linkLabel, status }) => (
              <article className={`people-card${status ? " people-card-pending" : ""}`} key={name}>
                <div className="people-card-top">
                  <span className="people-avatar" aria-hidden="true">{initials}</span>
                  <span className="people-eyebrow">{eyebrow}</span>
                </div>
                <h3>{name}</h3>
                <p>{description}</p>
                {href && linkLabel ? (
                  <a className="people-link" href={href} target="_blank" rel="noopener noreferrer">{linkLabel} <ArrowUpRight size={16} /></a>
                ) : (
                  <span className="people-status">{status}</span>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="purpose-section section-pad" id="missao-valores">
        <div className="site-wrap">
          <div className="purpose-heading">
            <div className="eyebrow dark-eyebrow"><span className="eyebrow-line" /> NOSSO PROPÓSITO</div>
            <h2>O que nos guia</h2>
            <p>Princípios claros para cuidar da tecnologia e das relações com quem confia na MG Tech.</p>
          </div>
          <div className="purpose-direction-grid">
            <article className="purpose-direction mission-card">
              <span className="purpose-label">MISSÃO</span>
              <p>{mission}</p>
            </article>
            <article className="purpose-direction vision-card">
              <span className="purpose-label">VISÃO</span>
              <p>{vision}</p>
            </article>
          </div>
          <div className="values-heading"><span className="eyebrow dark-eyebrow"><span className="eyebrow-line" /> NOSSOS VALORES</span></div>
          <div className="values-grid">
            {values.map(({ icon: Icon, title, description }, index) => (
              <article className="value-card" key={title}>
                <div className="value-card-top"><span className="value-icon"><Icon size={19} strokeWidth={1.8} /></span><span className="value-number">{String(index + 1).padStart(2, "0")}</span></div>
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="contact section-pad" id="contato"><div className="site-wrap contact-panel"><div className="contact-grid" /><div className="contact-copy"><div className="eyebrow"><span className="eyebrow-line" /> PRÓXIMO PASSO</div><h2>Vamos colocar<br />tudo em <span>ordem?</span></h2><p>Conte o que está acontecendo com seu equipamento. A gente ajuda a encontrar o melhor caminho.</p></div><div className="contact-action"><div className="contact-clock"><Clock3 size={18} /><span>Atendimento próximo<br /><small>Fale diretamente com a MG Tech</small></span></div><a className="button button-primary" href="https://wa.me/5513991674270" target="_blank" rel="noreferrer">Chamar no WhatsApp <ArrowUpRight size={17} /></a><a className="contact-phone" href="tel:+5513991674270">(13) 99167-4270</a></div></div>
        <div className="site-wrap map-panel">
          <div className="map-heading">
            <div><div className="eyebrow dark-eyebrow"><span className="eyebrow-line" /> ONDE ESTAMOS</div><h3><MapPin size={19} /> Rua dos Gerânios, 451 <span>· Guarujá, SP</span></h3></div>
            <a className="map-link" href="https://www.google.com/maps/search/?api=1&query=Rua%20dos%20Ger%C3%A2nios%2C%20451%2C%20Guaruj%C3%A1%2C%20SP%2C%20Brasil" target="_blank" rel="noreferrer">Abrir no Google Maps <ArrowUpRight size={15} /></a>
          </div>
          <iframe className="location-map" title="Mapa da MG Tech na Rua dos Gerânios, 451, Guarujá" src="https://www.google.com/maps?q=Rua%20dos%20Ger%C3%A2nios%2C%20451%2C%20Guaruj%C3%A1%2C%20SP%2C%20Brasil&output=embed" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
        </div>
      </section>

      <footer className="site-footer"><div className="site-wrap footer-main"><Brand /><span className="footer-tagline"><span>© {new Date().getFullYear()} JANE FERNANDA MARTINS</span></span><a href="#inicio" className="back-top">VOLTAR AO TOPO <ArrowUpRight size={14} /></a></div><div className="site-wrap footer-bottom"></div></footer>
    </main>
  );
}
