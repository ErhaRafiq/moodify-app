'use client';
import React from 'react';
import Image from 'next/image';

export default function AboutUs() {
  return (
    <div id="about" className="py-16 px-6 bg-gray-50">
      <div className="flex flex-col md:flex-row items-center gap-10 max-w-6xl mx-auto">
        <div className="w-full md:w-1/2">
          <Image src="/aboutus.jpg" alt="About Us" width={500} height={300} className="rounded shadow" />
        </div>
        <div className="w-full md:w-1/2">
          <h2 className="text-3xl font-bold mb-4">About Us</h2>
          <p>
            Moodify Groove is a smart music playlist generator that curates songs based on your mood.
            It enhances your listening by adapting to emotions and creating personalized playlists.
          </p>
        </div>
      </div>
    </div>
  );
}