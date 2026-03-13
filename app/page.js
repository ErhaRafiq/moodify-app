'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';

export default function HomePage() {
  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = {
      name: e.target.name.value,
      email: e.target.email.value,
      phone: e.target.phone.value,
      password: e.target.password.value,
    };

    try {
      const res = await fetch('/api/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const result = await res.json();
      if (res.ok) {
        alert('Registered successfully!');
        e.target.reset();
      } else {
        alert(result.error || 'Registration failed.');
      }
    } catch (error) {
      console.error(error);
      alert('Something went wrong.');
    }
  };

  return (
    <div className="relative text-white neon-bg min-h-screen overflow-hidden transition-colors duration-1000">
      {/* Hero Section */}
      <section className="h-screen flex flex-col justify-center items-center text-center px-4">
        <motion.div
          initial={{ opacity: 0, y: -40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.5 }}
        >
          <motion.h1
            className="text-6xl md:text-7xl font-extrabold leading-tight tracking-tight drop-shadow-[0_0_15px_#00ffcc]"
            animate={{ scale: [1, 1.05, 1], rotate: [0, 2, -2, 0] }}
            transition={{ repeat: Infinity, duration: 6 }}
          >
            MOODIFY <br />
            <span className="text-pink animate-pulse">GROOVE</span>
          </motion.h1>

          <motion.p
            className="mt-6 text-xl md:text-2xl font-medium text-gray-300 tracking-wide"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2, duration: 1 }}
          >
            GROOVE TO YOUR MOOD!
          </motion.p>
        </motion.div>
      </section>

      {/* Spotify Player */}
      <section className="py-20">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-5xl font-extrabold text-black mb-6 tracking-wide animate-pulse">
            Discover Your Own MUSIC!
          </h2>
          <p className="text-gray-300 mb-12 text-lg md:text-xl">
            Dive into a curated soundscape that matches your emotions. Let the music flow as your vibe glows.
          </p>

          <div className="flex justify-center">
            <motion.div
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.3 }}
              className="w-full max-w-md"
            >
              <iframe
                src="https://open.spotify.com/embed/playlist/37i9dQZF1DXdPec7aLTmlC"
                width="100%"
                height="400"
                allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                loading="lazy"
                className="rounded-xl shadow-[0_20px_40px_rgba(0,0,0,0.6)] border border-green-400"
              ></iframe>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Registration Form */}
      <section className="py-20 px-6 text-white bg-black bg-opacity-50">
        <div className="max-w-xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6 text-pink">Register Now</h2>
          <p className="text-gray-300 mb-10">Sign up to get music tailored to your mood!</p>

          <form onSubmit={handleSubmit} className="space-y-6">
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              required
              className="w-full px-4 py-2 rounded-lg bg-gray-800 text-white border border-gray-600 focus:outline-none focus:ring-2 focus:ring-green-400"
            />
            <input
              type="email"
              name="email"
              placeholder="Email"
              required
              className="w-full px-4 py-2 rounded-lg bg-gray-800 text-white border border-gray-600 focus:outline-none focus:ring-2 focus:ring-green-400"
            />
            <input
              type="text"
              name="phone"
              placeholder="Phone Number"
              required
              className="w-full px-4 py-2 rounded-lg bg-gray-800 text-white border border-gray-600 focus:outline-none focus:ring-2 focus:ring-green-400"
            />
          <input type="password" name="password" required />

            <button
              type="submit"
              className="w-full py-3 px-6 bg-green-500 hover:bg-green-600 text-white font-bold rounded-lg transition duration-300"
            >
              Submit
            </button>
          </form>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-6 text-white relative">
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
            <h2 className="text-4xl font-extrabold text-black mb-4 tracking-tight">
              About Us!
            </h2>
            <p className="text-base md:text-lg leading-relaxed text-gray-300">
              <span className="font-semibold text-white">Moodify Groove</span> is your AI-powered mood-based music companion. Whether you're vibing with <span className="text-black font-semibold">qawwalis</span>, chilling to <span className="text-black font-semibold">Hindi classics</span>, or hyping yourself up with <span className="text-black font-semibold">party anthems</span>, we craft the perfect playlist to match your emotion and energy.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Creators Section */}
      <section id="creators" className="py-20 px-6">
        <div className="max-w-6xl mx-auto text-center">
          <motion.h2
            className="text-4xl font-bold text-black mb-8"
            initial={{ scale: 0.9, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.8 }}
          >
            Meet the Creators
          </motion.h2>
          <p className="text-white mb-20">The minds behind Moodify Groove</p>

          <div className="flex flex-wrap justify-center gap-10">
            <motion.div
              className="bg-gray-900 p-6 rounded-lg shadow-lg hover:shadow-xl transition flex flex-col items-center text-center w-72 min-h-[320px]"
              whileHover={{ y: -10 }}
            >
              <img
                src="/erha1.jpeg"
                alt="Creator 1"
                className="w-24 h-24 mx-auto rounded-full mb-4 border-4 border-green-500"
              />
              <h3 className="text-xl font-semibold text-white">Erha Rafiq</h3>
              <p className="text-sm text-gray-400">Frontend Developer & UI Designer</p>
              <div className="mt-4 flex justify-center gap-4 text-green-400">
                <a href="https://www.linkedin.com/in/erha-rafiq/" target="_blank" rel="noopener noreferrer">
                  LinkedIn
                </a>
              </div>
            </motion.div>

            <motion.div
              className="bg-gray-900 p-6 rounded-lg shadow-lg hover:shadow-xl transition flex flex-col items-center text-center w-72 min-h-[320px]"
              whileHover={{ y: -10 }}
            >
              <img
                src="/momi.jpeg"
                alt="Creator 2"
                className="w-24 h-24 mx-auto rounded-full mb-4 border-4 border-green-500"
              />
              <h3 className="text-xl font-semibold text-white">Momna Javed</h3>
              <p className="text-sm text-gray-400">Backend</p>
              <div className="mt-4 flex justify-center gap-4 text-green-400">
                <a href="https://www.linkedin.com/in/erha-rafiq/" target="_blank" rel="noopener noreferrer">
                  LinkedIn
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
