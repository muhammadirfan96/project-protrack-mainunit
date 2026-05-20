import AutoScrollImages from "../components/AutoScrollImage.jsx";

const cahImages = ["/cah_1.jpeg", "/cah_2.jpeg", "/cah_3.jpeg"];
const wtpImages = ["/wtp_1.jpeg", "/wtp_2.jpeg", "/wtp_3.jpeg"];

const Home = () => {
  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-slate-50 via-white to-teal-50">
      {/* ===== HERO SECTION ===== */}
      <section className="mx-auto max-w-6xl px-8 py-20 text-center">
        <h1 className="text-4xl font-bold text-slate-800">PRO-TRACK</h1>
        <p className="mt-4 text-lg text-slate-600">
          Sistem Monitoring Tugas Operasional Harian dan Tracking Peralatan
          <br />
          <span className="font-semibold text-teal-600">
            Coal Ash Handling (CAH) & Water Treatment Plant (WTP)
          </span>
        </p>
      </section>

      {/* ===== CAH SECTION ===== */}
      <section className="py-16">
        <div className="mx-auto max-w-6xl px-8">
          <h2 className="text-2xl font-bold text-teal-700">
            Aktivitas Coal Ash Handling
          </h2>
          <p className="mt-2 max-w-3xl text-slate-600">
            Dokumentasi aktivitas operasional dan pemeliharaan sistem Coal Ash
            Handling yang mendukung keandalan unit pembangkit, pengendalian abu
            hasil pembakaran, serta kepatuhan terhadap aspek K3 dan lingkungan.
          </p>

          <div className="relative mt-8 overflow-hidden">
            <AutoScrollImages
              images={cahImages}
              speed={0.2} // ✅ SUPER SLOW
              direction="left"
            />
          </div>
        </div>
      </section>

      {/* ===== ACTION BUTTON ===== */}
      <section className="py-12">
        <div className="flex justify-center">
          <button
            className="rounded-full bg-teal-600 px-10 py-3 text-white shadow-lg transition hover:bg-teal-700"
            onClick={() =>
              (window.location.href =
                "http://housekeeping-main-unit.webpunagaya.com")
            }
          >
            Masuk ke Daily Task Monitoring
          </button>
        </div>
      </section>

      {/* ===== WTP SECTION ===== */}
      <section className="py-16">
        <div className="mx-auto max-w-6xl px-8">
          <h2 className="text-2xl font-bold text-slate-800">
            Aktivitas Water Treatment Plant
          </h2>
          <p className="mt-2 max-w-3xl text-slate-600">
            Rangkaian kegiatan pengolahan air meliputi pretreatment,
            demineralisasi, dan pengendalian kualitas air untuk menjamin
            keandalan sistem boiler serta kontinuitas operasi pembangkit.
          </p>

          <div className="relative mt-8 overflow-hidden">
            <AutoScrollImages
              images={wtpImages}
              speed={0.25} // ✅ SUPER SLOW
              direction="right"
            />
          </div>
        </div>
      </section>

      {/* ===== FOOTER ===== */}
      <footer className="border-t bg-white py-6 text-center text-sm text-slate-500">
        © {new Date().getFullYear()} PRO-TRACK • Monitoring Operasional PLTU
      </footer>
    </div>
  );
};

export default Home;

// revisi code diatas menjadi:
// main unit
// area nya yaitu (boiler, turbine, alba, pltg). masing masing ada foto-foto nya
