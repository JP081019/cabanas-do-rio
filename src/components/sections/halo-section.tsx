import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { haloPhotos } from "../data/gallery-photos";
import { PhotoShowcase } from "../gallery/photo-showcase";

export function HaloSection() {
  return (
    <section className="section-shell halo-section" aria-labelledby="halo-title">
      <div className="halo-copy">
        <h2 id="halo-title">Dois refúgios.<br />Experiências únicas.</h2>
        <p>Conheça a Cabana do Rio e o Mirante do Caeté por diferentes perspectivas.</p>
        <Link className="button" href="/galeria">Explorar nossa galeria <ArrowUpRight size={18} /></Link>
      </div>
      <PhotoShowcase mode="halo" photos={haloPhotos} label="Fotografias das duas cabanas" />
    </section>
  );
}
