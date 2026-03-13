'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';

export default function ChooseMusic() {
  const [query, setQuery] = useState('');
  const [embedUrl, setEmbedUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSearch = async () => {
    if (!query.trim()) return;
    setLoading(true);
    setError('');

    try {
      const res = await fetch(`/api/spotify?q=${encodeURIComponent(query.trim())}`);
      const data = await res.json();

      if (res.ok && data.embedUrl) {
        setEmbedUrl(data.embedUrl);
      } else {
        setError(data.error || 'No playlist found');
      }
    } catch (err) {
      setError('Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* Main Section */}
      <div className="relative text-black flex flex-col items-center justify-center px-4 py-12 font-sans neon-bg min-h-screen overflow-hidden transition-colors duration-1000 bg-gradient-to-br from-black via-gray-900 to-black">
        <motion.h1
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2 }}
          className="text-5xl md:text-6xl font-extrabold mb-10 text-center 
                     text-white tracking-wide drop-shadow-[0_0_20px_#22c55e]"
        >
         CREATE YOUR OWN PLAYLIST!
        </motion.h1>

        <p className="text-white mb-8 text-center max-w-lg text-lg font-light">
          Search for a mood, genre or vibe — and discover trending Spotify playlists instantly.
        </p>

        {/* Search Bar */}
        <div className="flex flex-col sm:flex-row gap-4 mb-8 w-full max-w-2xl">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="e.g. hindi songs, qawali, wedding"
            className="w-full px-4 py-3 rounded-md bg-gray-900 border border-gray-700 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-green-500"
          />
          <button
            onClick={handleSearch}
            className="bg-green-500 hover:bg-green-600 text-white font-semibold px-6 py-3 rounded-md transition duration-300 shadow-md"
          >
            {loading ? 'Searching...' : 'Search'}
          </button>
        </div>

        {/* Error Message */}
        {error && <p className="text-red-400 mb-4">{error}</p>}

        {/* Embedded Playlist */}
        {embedUrl && (
          <iframe
            src={embedUrl}
            width="100%"
            height="400"
            className="rounded-xl max-w-2xl border border-green-400 shadow-lg"
            allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
            loading="lazy"
          ></iframe>
        )}

        {/* Glowing Orbs - Groovy Decorations */}
        <div className="absolute -z-10 top-10 right-10 w-40 h-40 bg-red-500 opacity-30 rounded-full blur-3xl animate-pulse" />
        <div className="absolute -z-10 bottom-10 left-10 w-60 h-60 bg-green-500 opacity-25 rounded-full blur-3xl animate-pulse delay-200" />
        <div className="absolute -z-10 top-1/3 left-1/2 w-32 h-32 bg-[#ff00ff] opacity-20 rounded-full blur-2xl animate-ping" />
      </div> {/* ✅ Corrected tag from </main> to </div> */}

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
              <span className="font-semibold text-white">Moodify</span> lets you explore music like never before.
              Just search for your favorite <span className="text-green-400 font-semibold">artist</span> or choose your vibe — from <span className="text-green-400 font-semibold">qawwalis</span> to <span className="text-green-400 font-semibold">Hindi classics</span> — and instantly discover curated <span className="text-green-400 font-semibold">Spotify playlists</span>.
            </p>
          </motion.div>
        </div>
      </section>
    </>
  );
}
