import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SiteHeader } from "../../components/site-header";
import { FooterSection } from "../../components/sections/footer-section";
import { PhotoShowcase } from "../../components/gallery/photo-showcase";
import { PhotoGrid } from "../../components/gallery/photo-grid";
import { cabinLabels, galleryPhotos, deckPhotos } from "../../components/data/gallery-photos";

const title = "Fotos das cabanas em Alfredo Wagner | Cabanas do Rio";
const description = "Veja fotos da Cabana do Rio e do Mirante do Caeté, em Alfredo Wagner, SC. Explore os ambientes e consulte a disponibilidade para sua estadia.";
export const metadata: Metadata = {
  title, description, alternates: { canonical: "/galeria" },
  openGraph: { title, description, url: "/galeria", locale: "pt_BR", type: "website", images: [{ url: deckPhotos[0].src, alt: deckPhotos[0].alt }] },
};

export default async function Gallery({ searchParams }: { searchParams: Promise<{ cabana?: string | string[] }> }) {
  const { cabana } = await searchParams;
  const filter = cabana === "cabanas" || cabana === "mirante" ? cabana : "todas";
  const photos = filter === "todas" ? galleryPhotos : galleryPhotos.filter(photo => photo.cabin === filter);
  return (
    <>
      <SiteHeader />
      <main id="conteudo" className="archive-page">
        <header className="archive-intro section-shell">
          <div>
            <nav aria-label="Trilha de navegação" className="gallery-breadcrumb">
              <Link href="/">Início</Link><span aria-hidden="true"> / </span>
              <span aria-current="page">Galeria</span>
            </nav>
            <h1>Explore cada refúgio.</h1>
            <p>Conheça os espaços, os detalhes e a natureza das nossas acomodações.</p>
            <a href="#acervo" className="text-link">Ir para as fotografias <span aria-hidden="true">↓</span></a>
          </div>
          <PhotoShowcase mode="deck" photos={deckPhotos} label="Seleção de fotografias em destaque" />
        </header>
        <section id="acervo" className="section-shell archive-grid" aria-labelledby="archive-heading">
          <h2 id="archive-heading">Galeria de fotos</h2>
          <nav aria-label="Filtrar fotografias por acomodação" className="photo-filters">
            {Object.entries({ todas: "Todas as fotos", ...cabinLabels }).map(([id, name]) =>
              <Link key={id} href={id === "todas" ? "/galeria" : `/galeria?cabana=${id}`}
                scroll={false} aria-current={filter === id ? "page" : undefined}>{name}</Link>)}
          </nav>
          <p className="photo-total" role="status">{photos.length} fotografias</p>
          <PhotoGrid key={filter} photos={photos} />
          <Link className="button" href="/#disponibilidade">Consultar disponibilidade <ArrowUpRight size={18} /></Link>
        </section>
      </main>
      <FooterSection />
    </>
  );
}
