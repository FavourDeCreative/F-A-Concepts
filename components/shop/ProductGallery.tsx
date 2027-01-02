"use client";

import { useState } from "react";

export default function ProductGallery({ images, name }: { images: string[]; name: string }) {
  const [selected, setSelected] = useState(0);

  if (!images.length) return null;

  return (
    <div className="flex min-w-0 flex-col gap-3">
      <img
        src={images[selected] ?? images[0]}
        alt={name}
        className="aspect-square w-full rounded-2xl object-contain"
      />

      {images.length > 1 && (
        <div className="flex gap-3 overflow-x-auto pb-2">
          {images.map((image, index) => (
            <button
              key={image}
              type="button"
              onClick={() => setSelected(index)}
              aria-label={`Show image ${index + 1}`}
              className={`h-20 w-20 shrink-0 overflow-hidden rounded-lg border-2 ${
                selected === index ? "" : "border-transparent opacity-60"
              }`}
            >
              <img src={image} alt="" className="h-full w-full object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}