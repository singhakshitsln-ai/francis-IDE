export default function FrancisIDE() {
  return (
    <div className="min-h-screen bg-black text-green-400 overflow-hidden relative font-mono">
      {/* Matrix Background */}
      <div className="absolute inset-0 opacity-20 pointer-events-none">
        <div className="animate-pulse text-[12px] leading-3 whitespace-pre-wrap p-4">
          {Array.from({ length: 120 }).map((_, i) => (
            <div key={i}>
              {Math.random().toString(2).substring(2, 80)}
            </div>
          ))}
        </div>
      </div>

      {/* Navbar */}
      <header className="relative z-10 flex items-center justify-between p-6 border-b border-green-500/30 backdrop-blur-md bg-black/40">
        <div>
          <h1 className="text-4xl font-bold tracking-widest text-green-300 hover:text-white transition-all duration-300 cursor-pointer">
            FRANCIS
          </h1>
          <p className="text-sm text-green-500">Next Generation Matrix Code Editor</p>
        </div>

        <div className="flex gap-4">
          {['Home', 'Features', 'Languages', 'Download'].map((item) => (
            <button
              key={item}
              className="px-5 py-2 border border-green-500 rounded-xl hover:bg-green-500 hover:text-black hover:scale-110 transition-all duration-300 shadow-lg shadow-green-500/20"
            >
              {item}
            </button>
          ))}
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative z-10 flex flex-col items-center justify-center text-center px-6 py-20">
        <div className="mb-8">
          <h2 className="text-7xl font-extrabold text-green-300 drop-shadow-[0_0_25px_rgba(34,197,94,0.8)] hover:scale-105 transition-all duration-500">
            FRANCIS IDE
          </h2>
          <p className="mt-6 text-xl text-green-400 max-w-3xl">
            A futuristic matrix-powered code editor with AI tools, glowing hover buttons,
            terminal effects, live previews, Git integration, cloud sync, and support for
            11,000+ programming languages, frameworks, and syntaxes.
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap gap-6 justify-center mt-8">
          <button className="px-10 py-4 text-xl bg-green-500 text-black rounded-2xl hover:scale-110 hover:bg-white transition-all duration-300 shadow-2xl shadow-green-500/40">
            Download Now
          </button>

          <button className="px-10 py-4 text-xl border border-green-500 rounded-2xl hover:bg-green-500 hover:text-black hover:scale-110 transition-all duration-300 shadow-2xl shadow-green-500/30">
            Open Web Editor
          </button>
        </div>
      </section>

      {/* Editor Preview */}
      <section className="relative z-10 px-6 pb-20">
        <div className="max-w-6xl mx-auto rounded-3xl border border-green-500/30 bg-[#050505] shadow-[0_0_50px_rgba(34,197,94,0.3)] overflow-hidden">
          {/* Window Top */}
          <div className="flex items-center gap-3 px-6 py-4 border-b border-green-500/20 bg-black/80">
            <div className="w-4 h-4 rounded-full bg-red-500"></div>
            <div className="w-4 h-4 rounded-full bg-yellow-400"></div>
            <div className="w-4 h-4 rounded-full bg-green-500"></div>
            <span className="ml-4 text-green-400">francis-editor.tsx</span>
          </div>

          {/* Editor Layout */}
          <div className="grid grid-cols-12 min-h-[500px]">
            {/* Sidebar */}
            <aside className="col-span-2 border-r border-green-500/20 p-4 bg-black/70">
              <h3 className="text-lg mb-4 text-green-300">Explorer</h3>
              <ul className="space-y-3 text-sm">
                {[
                  'index.html',
                  'main.tsx',
                  'app.js',
                  'style.css',
                  'server.py',
                  'matrix.cpp',
                  'ai.rs',
                  'database.sql'
                ].map((file) => (
                  <li
                    key={file}
                    className="hover:bg-green-500 hover:text-black px-3 py-2 rounded-lg transition-all duration-300 cursor-pointer"
                  >
                    {file}
                  </li>
                ))}
              </ul>
            </aside>

            {/* Code Area */}
            <main className="col-span-10 p-6 text-sm overflow-auto bg-[#0b0b0b]">
              <pre className="text-green-400 leading-7">
{`// FRANCIS MATRIX ENGINE
import React from 'react';

export default function Francis() {
  const languages = 11000;

  return (
    <div className="matrix-engine">
      <h1>FRANCIS IDE</h1>
      <p>Languages Supported: {languages}+</p>
    </div>
  );
}

// AI Security Scanner Enabled
// Quantum Theme Active
// Live Collaboration Online
// Matrix Terminal Connected
// Cloud Sync Ready
`}
              </pre>
            </main>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="relative z-10 px-6 pb-24">
        <h2 className="text-5xl text-center font-bold mb-14 text-green-300">
          Francis Features
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
          {[
            {
              title: '11,000+ Languages',
              desc: 'Supports coding languages, frameworks, scripts, configs, and themes.'
            },
            {
              title: 'Matrix Theme',
              desc: 'Animated cyberpunk matrix interface with glowing neon effects.'
            },
            {
              title: 'AI Assistant',
              desc: 'Built-in coding AI for debugging, autocomplete, and explanations.'
            },
            {
              title: 'Cloud Sync',
              desc: 'Sync projects instantly across desktop, mobile, and web.'
            },
            {
              title: 'Git Integration',
              desc: 'Commit, push, merge, and manage repositories directly.'
            },
            {
              title: 'Live Preview',
              desc: 'Instant browser preview for websites and applications.'
            },
            {
              title: 'Terminal',
              desc: 'Integrated Linux-style matrix terminal with animations.'
            },
            {
              title: 'Hover Buttons',
              desc: 'Interactive futuristic hover animations and glow effects.'
            }
          ].map((feature) => (
            <div
              key={feature.title}
              className="p-6 rounded-3xl border border-green-500/30 bg-black/60 hover:bg-green-500 hover:text-black transition-all duration-500 hover:scale-105 shadow-xl shadow-green-500/10"
            >
              <h3 className="text-2xl font-bold mb-4">{feature.title}</h3>
              <p className="text-sm leading-6">{feature.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 border-t border-green-500/20 py-8 text-center bg-black/70 backdrop-blur-md">
        <h3 className="text-3xl font-bold text-green-300">FRANCIS IDE</h3>
        <p className="mt-3 text-green-500">
          Built for developers, hackers, creators, and futuristic coders.
        </p>

        <div className="flex justify-center gap-6 mt-6">
          {['GitHub', 'Discord', 'Docs', 'Community'].map((item) => (
            <button
              key={item}
              className="px-5 py-2 rounded-xl border border-green-500 hover:bg-green-500 hover:text-black hover:scale-110 transition-all duration-300"
            >
              {item}
            </button>
          ))}
        </div>
      </footer>
    </div>
  );
}
