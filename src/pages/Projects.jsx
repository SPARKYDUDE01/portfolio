import { motion } from "framer-motion";

function Card({ title, desc, tags }) {
  return (
    <motion.div whileHover={{ scale: 1.05 }}
      className="bg-white/5 p-6 rounded-xl border border-white/10">
      <h3 className="text-lg font-semibold">{title}</h3>
      <p className="text-gray-400 mt-2">{desc}</p>

      <div className="flex flex-wrap gap-2 mt-3 text-sm">
        {tags.map(t => (
          <span key={t} className="px-3 py-1 bg-white/10 rounded-lg">{t}</span>
        ))}
      </div>
    </motion.div>
  );
}

export default function Projects() {
  return (
    <section className="px-12 py-20">
      <h1 className="text-4xl font-bold mb-8">Projects I've Built</h1>

      <div className="grid md:grid-cols-2 gap-6">

        <Card
          title="AI Video Summarizer"
          desc="Summarizes long videos and detects plagiarism using AI embeddings."
          tags={["Python", "SBERT", "Flask"]}
        />

        <Card
          title="Customer Churn Analysis"
          desc="Data analysis project identifying churn patterns."
          tags={["Python", "Pandas", "Matplotlib"]}
        />

        <Card
          title="Traffic Analyzer"
          desc="Graph-based routing using Dijkstra’s algorithm."
          tags={["C++", "Graphs"]}
        />

        <Card
          title="Travel Website"
          desc="Responsive booking website with PHP backend."
          tags={["PHP", "JS", "MySQL"]}
        />

      </div>
    </section>
  );
}