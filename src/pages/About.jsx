import React from "react";

function About() {
  return (
    <div className="container mx-auto px-6 max-w-4xl">
      <h1 className="text-4xl font-black text-center mb-10">About Me</h1>
      <div className="bg-neutral-900/60 backdrop-blur-md border border-white/5 p-10 rounded-[2.5rem] shadow-2xl">
        <p className="text-xl text-indigo-300 font-medium mb-6">Hello! I'm Kashish Pundir.</p>
        <p className="text-gray-400 leading-relaxed mb-8">
          I am a passionate <span className="text-white font-bold">Java Full Stack Developer</span> currently training at QSpiders.
          I love bridging the gap between elegant UI design and robust backend logic.
        </p>

        <div className="grid md:grid-cols-2 gap-8">
          <div>
            <h3 className="text-white font-bold text-lg mb-4">Core Skills</h3>
            <ul className="text-gray-400 space-y-2">
              <li>• Java, JavaScript (ES6+)</li>
              <li>• React.js, Tailwind CSS</li>
              <li>• SQL, Oracle, MySQL</li>
              <li>• OOPs, Git/GitHub</li>
            </ul>
          </div>
          <div>
            <h3 className="text-white font-bold text-lg mb-4">Hobbies</h3>
            <ul className="text-gray-400 space-y-2">
              <li>• Singing & Music</li>
              <li>• Reading Spiritual Books</li>
              <li>• Journaling</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 text-center">
          <a href="/Kashish_pundir.dox" download className="inline-block px-10 py-4 bg-white text-black font-black rounded-2xl hover:bg-indigo-400 transition-all">
            Download My Resume
          </a>
        </div>
      </div>
    </div>
  );
}
export default About;