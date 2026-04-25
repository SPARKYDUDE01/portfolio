export default function About() {
  return (
    <section className="px-12 py-20">
      <h1 className="text-5xl font-bold mb-6">
        Curious about code,{" "}
        <span className="bg-gradient-to-r from-purple-400 to-blue-400 text-transparent bg-clip-text">
          AI, and ideas.
        </span>
      </h1>

      <p className="text-gray-400 max-w-3xl mb-10">
        I'm a Computer Science student at Jaypee Institute of Information Technology
        with strong foundations in data structures, algorithms, and web development.
        I enjoy building intelligent systems and turning real-world problems into elegant solutions.
      </p>

      <div className="grid md:grid-cols-2 gap-6">

        {/* Education */}
        <div className="bg-white/5 p-6 rounded-xl border border-white/10">
          <h3 className="text-lg font-semibold mb-2">Education</h3>
          <p>B.Tech in Computer Science</p>
          <p className="text-gray-400">JIIT, Expected 2027</p>
          <p className="text-sm mt-2 text-gray-500">CGPA: 7.39 / 10</p>
        </div>

        {/* Coursework */}
        <div className="bg-white/5 p-6 rounded-xl border border-white/10">
          <h3 className="text-lg font-semibold mb-2">Relevant Coursework</h3>
          <div className="flex flex-wrap gap-2 text-sm">
            {["DSA", "DBMS", "OS", "OOP", "CN", "Software Engg"].map(c => (
              <span key={c} className="px-3 py-1 bg-white/10 rounded-lg">{c}</span>
            ))}
          </div>
        </div>

      </div>

      {/* Motivation */}
      <div className="mt-6 bg-white/5 p-6 rounded-xl border border-white/10">
        <h3 className="text-lg font-semibold mb-2">What drives me</h3>
        <p className="text-gray-400">
          I believe great software is a mix of clean engineering and problem solving.
          I love exploring AI, building products, and continuously learning new technologies.
        </p>
      </div>
    </section>
  );
}