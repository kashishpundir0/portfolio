import React from "react";

function About() {
  return (
    <div className="container mx-auto px-6 lg:px-20 max-w-4xl">
      <h1 className="text-4xl font-black text-center mb-12 text-white">About Me</h1>

      <div className="bg-neutral-900/60 backdrop-blur-md border border-white/5 p-10 rounded-[2.5rem] shadow-2xl">
        <p className="text-xl text-indigo-300 font-bold mb-6 italic">"Passionate about bridging the gap between design and logic."</p>
        <p className="text-gray-400 leading-relaxed mb-8 text-lg">
          I am a <span className="text-white font-bold">Java Full Stack Developer</span>. I specialize in building responsive,
          user-friendly web applications using React and Tailwind CSS for the frontend, while maintaining robust logic
          with Java on the backend.
        </p>

        <div className="grid md:grid-cols-2 gap-10">
          <div>
            <h3 className="text-white font-bold text-xl mb-4 underline decoration-indigo-500 decoration-2 underline-offset-4">Technical Skills</h3>
            <ul className="text-gray-400 space-y-3">
              <li>⚡ Java, JavaScript (ES6+)</li>
              <li>⚡ React.js & Tailwind CSS</li>
              <li>⚡ OOPs, SQL, Oracle</li>
              <li>⚡ Git, GitHub, VS Code</li>
            </ul>
          </div>
          <div>
            <h3 className="text-white font-bold text-xl mb-4 underline decoration-indigo-500 decoration-2 underline-offset-4">Education</h3>
            <ul className="text-gray-400 space-y-3 text-sm">
              <li>🎓 BCA Graduate</li>
              <li>🎓 Java Full Stack Training - QSpiders</li>
              <li>🎓 Golden Heart Academy (2022)</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 text-center">
          <a
            href="/resume.pdf"
            download
            className="inline-block px-10 py-4 bg-white text-black font-black rounded-2xl hover:bg-indigo-400 transition-all shadow-xl"
          >
            Download My CV
          </a>
        </div>
      </div>
    </div>
  );
}

export default About;