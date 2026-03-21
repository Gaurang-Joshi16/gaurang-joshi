"use client";

import React, { useEffect } from "react";

export default function GalleryPage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const images = [
    "/gallery/image1.jpg",
    "/gallery/image2.jpg",
    "/gallery/image3.jpg",
    "/gallery/image4.jpg",
    "/gallery/image5.jpg",
    "/gallery/image6.jpg",
    "/gallery/image7.jpg",
    "/gallery/image8.jpg",
    "/gallery/image9.jpg",
    "/gallery/image10.jpg",
    "/gallery/image11.jpg",
    "/gallery/image12.jpg",
    "/gallery/image13.jpg",
    "/gallery/image14.jpg",
    "/gallery/image15.jpg",
    "/gallery/image16.jpg",
  ];

  return (
    <div className="min-h-screen bg-black text-white w-full overflow-x-hidden">
      <div className="w-full px-4 sm:px-6 md:px-8 py-24">
        <div className="w-full max-w-[1400px] mx-auto">
          <h1 
            className="text-5xl md:text-7xl font-light tracking-tight text-white text-center mb-16"
            style={{ fontFamily: "var(--font-playfair, 'Playfair Display', serif)" }}
          >
            Moments I{" "}
            <span className="italic bg-gradient-to-r from-purple-400 to-pink-500 text-transparent bg-clip-text">
              Capture
            </span>
          </h1>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 w-full">
        {images.map((src, index) => (
          <div
            key={index}
            className="rounded-xl overflow-hidden bg-white/5 border border-white/10"
          >
            <img
              src={src}
              alt={`gallery-${index}`}
              className="w-full h-[260px] object-cover"
            />
          </div>
        ))}
          </div>
        </div>
      </div>
    </div>
  );
}
