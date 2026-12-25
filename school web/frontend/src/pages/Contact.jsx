import contactImg from "../assets/contact.avif";

export default function Contact() {
  return (
    <div className="bg-[#F8FAFC] min-h-screen">

      {/* HEADER */}
      <div className="bg-[#0F172A] py-16 text-center text-white">
        <h1 className="text-4xl font-bold">Contact Us</h1>
        <p className="text-[#FACC15] mt-2">Sanskriti Public School, Khandra</p>
      </div>

      {/* CONTACT DETAILS */}
      <section className="max-w-6xl mx-auto px-8 py-16 grid md:grid-cols-2 gap-10">

        <div className="space-y-6">

          <div className="bg-white p-6 rounded-xl shadow">
            <h3 className="font-bold text-[#1E40AF]">📍 Address</h3>
            <p>Sanskriti Public School, Village Khandra, P.O. Shera, Distt. Panipat, Haryana (Pin Code : 132113)</p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow">
            <h3 className="font-bold text-[#1E40AF]">📧 Email</h3>
            <p>spskhandra@gmail.com</p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow">
            <h3 className="font-bold text-[#1E40AF]">📞 Contact</h3>
            <p>+91-9050435037, +91-9728011723, +91-8396035037</p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow">
            <h3 className="font-bold text-[#1E40AF]">🌐 Website</h3>
            <a href="http://www.spskhandra.com" className="text-blue-600">www.spskhandra.com</a>
          </div>

        </div>

        {/* MAP */}
        <div className="rounded-xl overflow-hidden shadow-lg h-[400px]">
          <iframe
            src="https://www.google.com/maps?q=Sanskriti%20Public%20School%20Khandra%20Panipat&output=embed"
            className="w-full h-full border-0"
            loading="lazy"
            allowFullScreen
          ></iframe>
        </div>

      </section>

      {/* WRITE TO US */}
      <section className="max-w-6xl mx-auto px-8 pb-20">
        <h2 className="text-3xl font-bold text-[#1E40AF] mb-6">Write To Us</h2>

        <div className="bg-white p-8 rounded-xl shadow-lg grid md:grid-cols-2 gap-8">

        <img src={contactImg} className="h-56 mx-auto" />

          <form className="space-y-4">
            <input type="text" placeholder="Name" className="w-full p-3 border rounded" />
            <input type="text" placeholder="Contact No." className="w-full p-3 border rounded" />
            <textarea placeholder="Query" rows="4" className="w-full p-3 border rounded"></textarea>
            <button className="bg-[#1E40AF] text-white px-6 py-3 rounded hover:bg-blue-900">
              Submit
            </button>
          </form>

        </div>
      </section>

    </div>
  );
}
