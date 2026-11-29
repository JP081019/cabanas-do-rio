"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { useState } from "react";
import { cabinLabels, type GalleryPhoto } from "../data/gallery-photos";
const Lightbox = dynamic(() => import("./lightbox"));

export function PhotoGrid({ photos }: { photos: GalleryPhoto[] }) {
  const [selected, setSelected] = useState<number | null>(null);
  return (
    <>
      <div className="photo-grid">
        {photos.map((photo, index) => (
          <button key={photo.src} onClick={() => setSelected(index)} aria-label={`Ampliar: ${photo.alt}`}>
            <Image src={photo.src} alt={photo.alt} width={photo.width} height={photo.height}
              sizes="(max-width: 560px) 88vw, (max-width: 900px) 43vw, 30vw" />
            <span>{photo.caption}<small>{cabinLabels[photo.cabin]}</small></span>
          </button>
        ))}
      </div>
      {selected !== null && <Lightbox photos={photos} initialIndex={selected} title="Galeria de fotos"
        onClose={() => setSelected(null)} />}
    </>
  );
}
