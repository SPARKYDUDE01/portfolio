export default function Experience() {
  return (
    <section className="px-12 py-20">
      <h1 className="text-4xl font-bold mb-8">Where I've Contributed</h1>

      <div className="bg-white/5 p-8 rounded-xl border border-white/10">
        <h3 className="text-xl font-semibold">Digital Volunteer</h3>
        <p className="text-gray-400">IEEE · 2024–2025</p>

        <div className="grid md:grid-cols-2 gap-6 mt-6">
          <div className="bg-white/5 p-6 rounded-xl border border-white/10">
            <h2 className="text-3xl font-bold">+45%</h2>
            <p className="text-gray-400">
              Increased participation through outreach.
            </p>
          </div>

          <div className="bg-white/5 p-6 rounded-xl border border-white/10">
            <h2 className="text-3xl font-bold">+25%</h2>
            <p className="text-gray-400">
              Improved engagement via feedback analysis.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}