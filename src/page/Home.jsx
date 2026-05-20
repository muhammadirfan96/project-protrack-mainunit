import AutoScrollImages from "../components/AutoScrollImage.jsx";

const boilerImages = ["/boiler_1.jpeg", "/boiler_2.jpeg", "/boiler_3.jpeg"];
const turbineImages = ["/turbine_1.jpeg", "/turbine_2.jpeg", "/turbine_3.jpeg"];
const albaImages = ["/alba_1.jpeg", "/alba_2.jpeg", "/alba_3.jpeg"];
const pltgImages = ["/pltg_1.jpeg", "/pltg_2.jpeg", "/pltg_3.jpeg"];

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
            Main Unit (Boiler, Turbine, ALBA, PLTG)
          </span>
        </p>
      </section>

      {/* ===== BOILER SECTION ===== */}
      <section className="py-16">
        <div className="mx-auto max-w-6xl px-8">
          <h2 className="text-2xl font-bold text-teal-700">Aktivitas Boiler</h2>
          <p className="mt-2 max-w-3xl text-slate-600">
            Dokumentasi operasional dan pemeliharaan boiler untuk menjamin
            efisiensi pembakaran, keandalan sistem uap, serta keselamatan kerja.
          </p>
          <div className="relative mt-8 overflow-hidden">
            <AutoScrollImages
              images={boilerImages}
              speed={0.2}
              direction="left"
            />
          </div>
        </div>
      </section>

      {/* ===== TURBINE SECTION ===== */}
      <section className="py-16">
        <div className="mx-auto max-w-6xl px-8">
          <h2 className="text-2xl font-bold text-slate-800">
            Aktivitas Turbine
          </h2>
          <p className="mt-2 max-w-3xl text-slate-600">
            Pemeliharaan dan monitoring turbin untuk memastikan konversi energi
            uap menjadi energi mekanik berjalan optimal dan aman.
          </p>
          <div className="relative mt-8 overflow-hidden">
            <AutoScrollImages
              images={turbineImages}
              speed={0.25}
              direction="right"
            />
          </div>
        </div>
      </section>

      {/* ===== ALBA SECTION ===== */}
      <section className="py-16">
        <div className="mx-auto max-w-6xl px-8">
          <h2 className="text-2xl font-bold text-teal-700">Aktivitas ALBA</h2>
          <p className="mt-2 max-w-3xl text-slate-600">
            Aktivitas sistem ALBA dalam mendukung pengendalian Aux System dan
            pemeliharaan lingkungan sesuai standar K3 dan regulasi.
          </p>
          <div className="relative mt-8 overflow-hidden">
            <AutoScrollImages
              images={albaImages}
              speed={0.2}
              direction="left"
            />
          </div>
        </div>
      </section>

      {/* ===== PLTG SECTION ===== */}
      <section className="py-16">
        <div className="mx-auto max-w-6xl px-8">
          <h2 className="text-2xl font-bold text-slate-800">Aktivitas PLTG</h2>
          <p className="mt-2 max-w-3xl text-slate-600">
            Dokumentasi operasional Pembangkit Listrik Tenaga Gas (PLTG) untuk
            mendukung fleksibilitas pasokan energi dan keandalan sistem.
          </p>
          <div className="relative mt-8 overflow-hidden">
            <AutoScrollImages
              images={pltgImages}
              speed={0.25}
              direction="right"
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
                "https://housekeeping-mainunit.webpunagaya.com")
            }
          >
            Masuk ke Daily Task Monitoring
          </button>
        </div>
      </section>

      {/* ===== FOOTER ===== */}
      <footer className="border-t bg-white py-6 text-center text-sm text-slate-500">
        © {new Date().getFullYear()} PRO-TRACK • Monitoring Operasional Main
        Unit PLTU
      </footer>
    </div>
  );
};

export default Home;

// revisi code diatas menjadi:
// main unit
// area nya yaitu (boiler, turbine, alba, pltg). masing masing ada foto-foto nya
