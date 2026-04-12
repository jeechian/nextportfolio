import React from "react";

export default function Footer() {
  return (
    <footer className="w-full h-[60px] relative overflow-hidden">
      <video
        autoPlay
        loop
        muted
        playsInline
        className="w-full h-full object-cover"
      >
        <source src="/background2.mp4" type="video/mp4" />
      </video>

      <div className="absolute inset-0 flex items-center justify-end pr-5">
        <p className="text-yellow-500 z-10">ℐ𝓐𝓒𝓚</p>
      </div>
    </footer>
  );
}
