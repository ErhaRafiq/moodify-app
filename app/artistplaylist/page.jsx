'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';

export default function ArtistPlaylist() {
  const [artist, setArtist] = useState('');
  const [embedUrl, setEmbedUrl] = useState('');

  const handleSearch = async () => {
    if (!artist.trim()) return;

    const res = await fetch(`/api/spotify-playlist?q=${encodeURIComponent(artist)}`);
    const data = await res.json();

    if (data.embedUrl) {
      setEmbedUrl(data.embedUrl);
    } else {
      alert(data.error || 'No playlist found');
    }
  };

  return (
    <>
      {/* Main Section */}
      <div className="relative text-black flex flex-col items-center justify-center px-4 py-12 font-sans neon-bg min-h-screen overflow-hidden transition-colors duration-1000">
        <motion.h1
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2 }}
          className="text-5xl md:text-6xl font-extrabold mb-10 text-center 
                     text-white tracking-wide drop-shadow-[0_0_20px_#22c55e]"
        >
          Discover Artist Playlist
        </motion.h1>
        

        <div className="flex flex-col sm:flex-row items-center gap-4 mb-8 w-full max-w-lg">
          <input
            type="text"
            placeholder="Enter artist name..."
            value={artist}
            onChange={(e) => setArtist(e.target.value)}
            className="w-full px-4 py-2 rounded bg-gray-800 border border-gray-600 text-white placeholder-gray-400 focus:outline-none focus:border-green-500"
          />
          <button
            onClick={handleSearch}
            className="bg-green-500 hover:bg-green-600 text-white font-semibold px-6 py-2 rounded transition duration-300"
          >
            Search
          </button>
        </div>

        {embedUrl && (
          <div className="w-full max-w-md">
            <iframe
              src={embedUrl}
              width="100%"
              height="380"
              frameBorder="0"
              allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
              loading="lazy"
              className="rounded-xl shadow-lg"
            ></iframe>
          </div>
        )}
      </div>

      {/* About Section */}
      <section id="about" className="py-20 px-6 text-white relative bg-black">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-12">
          <motion.div
            className="w-full md:w-1/2"
            whileHover={{ scale: 1.03 }}
            transition={{ duration: 0.3 }}
          >
            <div className="overflow-hidden rounded-2xl shadow-lg border border-gray-800">
              <Image
                src="/aboutus.jpg"
                alt="About Moodify Groove"
                width={600}
                height={400}
                className="w-full object-cover hover:scale-105 transition-transform duration-300 rounded-2xl"
              />
            </div>
          </motion.div>

          <motion.div
            className="w-full md:w-1/2"
            initial={{ x: 100, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ duration: 1 }}
          >
            <h2 className="text-4xl font-extrabold text-white mb-4 tracking-tight">
              MOODIFY!
            </h2>

            <p className="text-base md:text-lg leading-relaxed text-gray-300">
              <span className="font-semibold text-white">Moodify </span> lets you explore music like never before. Just search for your favorite{' '}
              <span className="text-green-400 font-semibold">artist</span> and instantly discover their curated{' '}
              <span className="text-green-400 font-semibold">Spotify playlist</span>.{' '}
              <span className="text-green-400 font-semibold">Qawwalis</span>,{' '}
              <span className="text-green-400 font-semibold">Hindi classics</span> — we’ve got you covered.
            </p>
          </motion.div>
        </div>
      </section>
    </>
    
  );
}
