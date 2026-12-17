import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { AnalyticsSettingsLink } from "../site-analytics";
import { CabanasLogo } from "../brand-logo";
import { contactLinks } from "../data/site-content";
export function FooterSection() {
  return (
    <footer id="rodape" className="site-footer">
      <div className="section-shell">
        <div className="footer-main">
          <Link href="/#inicio" className="footer-brand" aria-label="Cabanas do Rio, início">
            <CabanasLogo variant="badge" className="footer-logo" />
          </Link>
          <p>
            Caeté, Alfredo Wagner
            <br />
            Santa Catarina, Brasil
          </p>
          <nav aria-label="Redes e contato">
            <a href={contactLinks.instagram} target="_blank" rel="noreferrer">
              Instagram <ArrowUpRight size={14} />
            </a>
            <a data-contact-channel="whatsapp" href={contactLinks.whatsapp} target="_blank" rel="noreferrer">
              WhatsApp <ArrowUpRight size={14} />
            </a>
            <a href={contactLinks.email}>
              E-mail <ArrowUpRight size={14} />
            </a>
          </nav>
          <nav aria-label="Explore o site">
            <Link href="/#cabanas">Nossas cabanas</Link>
            <Link href="/#experiencias">A experiência</Link>
            <Link href="/#disponibilidade">Planeje sua estadia</Link>
          </nav>
        </div>
        <div className="footer-bottom">
          <AnalyticsSettingsLink />
          <p>© {new Date().getFullYear()} Cabanas do Rio</p>
          <a
            href="https://jpcreative.com.br"
            target="_blank"
            rel="noreferrer"
            className="creative-signature"
          >
            <Image
              src="/Emblemas/Logotipo JP Minimalista em Fundo Escuro.png"
              alt=""
              width={1254}
              height={1254}
              sizes="64px"
              className="creative-logo"
            />
            <span>
              Desenvolvido por <strong>JPCreative</strong>
            </span>{" "}
            <ArrowUpRight size={13} />
          </a>
          <Link href="/#inicio">Voltar ao início ↑</Link>
        </div>
      </div>
    </footer>
  );
}
