export default function Contact() {
  return (
    <section className="px-12 py-20">
      <h1 className="text-4xl font-bold mb-4">
        Let's build something together
      </h1>

      <p className="text-gray-400 mb-10">
        Have an idea or opportunity? My inbox is open.
      </p>

      <div className="grid md:grid-cols-2 gap-6">

        {/* Info */}
        <div className="bg-white/5 p-6 rounded-xl border border-white/10">
          <p>📞 +91 9106912367</p>
          <p className="mt-2">📧 9923103004@mail.jiit.ac.in</p>
        </div>

        {/* Form */}
        <div className="bg-white/5 p-6 rounded-xl border border-white/10">
          <input placeholder="Name" className="w-full p-3 mb-3 bg-black/40 rounded-lg"/>
          <input placeholder="Email" className="w-full p-3 mb-3 bg-black/40 rounded-lg"/>
          <textarea placeholder="Message" className="w-full p-3 mb-3 bg-black/40 rounded-lg"/>
          <button className="bg-gradient-to-r from-purple-500 to-blue-500 px-6 py-2 rounded-lg">
            Send Message
          </button>
        </div>

      </div>
    </section>
  );
}