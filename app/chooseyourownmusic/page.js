'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';

export default function ChooseMusic() {
  const [query, setQuery] = useState('');
  const [suggestions, setSuggestions] = useState([]);
  const [embedUrl, setEmbedUrl] = useState('');

  useEffect(() => {
    const handler = setTimeout(() => {
      if (query.trim()) {
        fetchSuggestions(query);
      }
    }, 300);
    return () => clearTimeout(handler);
  }, [query]);

  async function fetchSuggestions(text) {
    try {
      const res = await fetch(`/api/suggestions?q=${encodeURIComponent(text)}`);
      const data = await res.json();
      if (res.ok) {
        setSuggestions(data.suggestions || []);
      }
    } catch (err) {
      console.error('Error fetching suggestions:', err);
    }
  }

  const handleSelect = (item) => {
    setEmbedUrl(`https://open.spotify.com/embed/track/${item.id}`);
    setSuggestions([]);
    setQuery(item.name);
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
          SEARCH FOR THE MUSIC
        </motion.h1>
          <p className="text-white mb-8 text-center max-w-lg text-lg font-light">
          Search for a mood, genre or vibe — and discover trending Spotify playlists instantly.
        </p>

        {/* Input with suggestions */}
        <div className="relative mb-6 w-full max-w-xl">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Type a song name..."
            className="w-full px-4 py-3 rounded-md bg-gray-900 border border-gray-700 focus:outline-none focus:ring-2 focus:ring-green-500 text-white placeholder-gray-400"
          />

          {suggestions.length > 0 && (
            <ul className="absolute mt-1 w-full bg-gray-800 border border-gray-700 rounded-md shadow-lg z-50 text-left max-h-60 overflow-y-auto">
              {suggestions.map((item) => (
                <li
                  key={item.id}
                  onClick={() => handleSelect(item)}
                  className="px-4 py-2 hover:bg-gray-700 cursor-pointer text-white flex justify-between"
                >
                  <span>{item.name}</span>
                  <span className="text-gray-400">{item.artist}</span>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Embed Player */}
        {embedUrl && (
          <div className="mt-10 w-full max-w-2xl">
            <iframe
              src={embedUrl}
              width="100%"
              height="380"
              className="rounded-xl border border-green-400 shadow-lg"
              allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
              loading="lazy"
            ></iframe>
          </div>
        )}

        {/* Decorative Glowing Orbs */}
        <div className="absolute -z-10 top-10 right-10 w-40 h-40 bg-red-600 opacity-20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -z-10 bottom-10 left-10 w-60 h-60 bg-green-500 opacity-20 rounded-full blur-3xl animate-pulse delay-200"></div>
      </div> {/* ✅ Fixed closing tag */}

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
              <span className="font-semibold text-white">Moodify </span> lets you explore music like never before.
              Just search for your favorite <span className="text-green-400 font-semibold">artist</span> or choose your vibe — from <span className="text-green-400 font-semibold">qawwalis</span> to <span className="text-green-400 font-semibold">Hindi classics</span> — and instantly discover curated <span className="text-green-400 font-semibold">Spotify playlists</span>.
            </p>
          </motion.div>
        </div>
      </section>
    </>
  );
}
