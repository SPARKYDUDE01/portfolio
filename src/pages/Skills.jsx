function Skill({ name, value }) {
  return (
    <div className="mb-3">
      <div className="flex justify-between text-sm">
        <span>{name}</span>
        <span>{value}</span>
      </div>
      <div className="w-full h-2 bg-gray-800 rounded mt-1">
        <div
          className="h-2 bg-gradient-to-r from-purple-400 to-blue-400 rounded"
          style={{ width: value }}
        />
      </div>
    </div>
  );
}

export default function Skills() {
  return (
    <section className="px-12 py-16">
      <h1 className="text-4xl font-bold mb-8">Skills & Technologies</h1>

      <div className="grid md:grid-cols-3 gap-6">
        <div className="bg-white/5 p-6 rounded-xl border border-white/10">
          <h3 className="mb-4">Programming</h3>
          <Skill name="C++" value="88%" />
          <Skill name="C" value="85%" />
          <Skill name="Python" value="70%" />
        </div>

        <div className="bg-white/5 p-6 rounded-xl border border-white/10">
          <h3 className="mb-4">Tech Stack</h3>
          <Skill name="React" value="80%" />
          <Skill name="HTML/CSS" value="90%" />
          <Skill name="MySQL" value="78%" />
        </div>

        <div className="bg-white/5 p-6 rounded-xl border border-white/10">
          <h3 className="mb-4">Core</h3>
          <Skill name="DSA" value="85%" />
          <Skill name="Algorithms" value="80%" />
          <Skill name="AI Basics" value="70%" />
        </div>
      </div>
    </section>
  );
}