import Link from 'next/link';


export default function Footer() {
return(<footer className="bg-[#0f172a] text-gray-300 px-6 py-10">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10">
          <div>
            <h2 className="text-xl font-semibold mb-4 text-white">MoodifyGroove</h2>
            <p className="text-sm">
              Discover the rhythm that matches your vibe. MoodifyGroove delivers smart, personalized playlists based on your mood — no scrolling, just pure sound.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-semibold mb-4 text-white">Quick Links</h2>
            <ul className="space-y-2 text-sm">
              <li><a href="/" className="hover:text-white transition">Home</a></li>
              <li><a href="#about" className="hover:text-white transition">About Us</a></li>
              <li><a href="#contact-us" className="hover:text-white transition">Contact</a></li>
              <li><a href="#login" className="hover:text-white transition">Login</a></li>
            </ul>
          </div>

          <div>
            <h2 className="text-xl font-semibold mb-4 text-white">Get in Touch</h2>
            <p className="text-sm">Email: support@moodifygroove.com</p>
            <p className="text-sm">Phone: +92 300 1234567</p>
            <p className="text-sm">Location: Islamabad, Pakistan</p>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-10 pt-6 text-center text-sm text-gray-500">
          &copy; 2025 MoodifyGroove. All rights reserved.
        </div>
      </footer>
);
}