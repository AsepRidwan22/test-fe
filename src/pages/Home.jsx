import Topbar from "../components/Header";
import heroImg from "../assets/hero.png";
import DataVerification from '../assets/data-verification.svg';
import OnlineRegistration from '../assets/online-registration.svg';
import LearnAndTraining from '../assets/learn-and-training.svg';
import Logo1 from '../assets/logo1.png';
import Logo2 from '../assets/logo2.png';
import Logo3 from '../assets/logo3.png';
import Logo4 from '../assets/logo4.png';
import Logo5 from '../assets/logo5.png';
import Logo6 from '../assets/logo6.png';
import HumanCall from '../assets/human-call.png';
import Girl from '../assets/girl.png';
import BGVector from '../assets/bg-vector.svg';

const Home = () => {
  return (
    <>
      <Topbar />
      <section className="bg-background-section px-6 md:px-12 py-16">
        <div className="max-w-7xl mx-auto flex flex-col-reverse md:flex-row items-center gap-12">
          {/* Kiri: Teks & Tombol */}
          <div className="flex-1 text-center md:text-left">
            <h1 className="text-4xl md:text-5xl font-extrabold leading-tight text-font-primary">
              Vortex <br />
              <span className="text-font-primary">Center </span>
              <span className="text-primary">(Welcome)</span>
            </h1>
            <p className="mt-4 text-gray-600 text-base md:text-lg max-w-xl">
              We provide the professional services you need to start & run a company in Malaysia and we've build a platform to make it as simple as 1-2-3
            </p>
            <div className="mt-6 flex flex-wrap justify-center md:justify-start gap-4">
              <button className="bg-primary text-white px-6 py-2 rounded-full font-semibold hover:bg-blue-700">
                Daftar Sekarang
              </button>
              <button className="border border-gray-400 text-gray-700 px-6 py-2 rounded-full font-semibold hover:bg-gray-100">
                Switch to Our Apps
              </button>
            </div>
          </div>

          {/* Kanan: Gambar Hero */}
          <div className="flex-1 relative flex justify-center md:justify-end">
            <img
              src={heroImg}
              alt="Hero"
              className="w-full max-w-lg"
            />
          </div>
        </div>

        {/* Fitur */}
        <div className="max-w-7xl mx-auto items-start gap-12">
          <div className="w-full max-w-5xl ml-0">
            <div className="grid md:grid-cols-3 gap-6 mt-16">
              <FeatureCard
                icon={OnlineRegistration}
                title="Online Registration"
                desc="Start your company with our online incorporation service and maintain compliance with our secretarial services."
              />
              <FeatureCard
                icon={DataVerification}
                title="Data Verification"
                desc="We make bookkeeping easy through our accounting solution and give you access to an accountant for questions at any time."
              />
              <FeatureCard
                icon={LearnAndTraining}
                title="Learn and Training"
                desc="We will be there to support you with your audit & tax filing every year and ensure you never miss a deadline with our reminders."
              />
            </div>
          </div>
        </div>
      </section>
      <section className="bg-white py-10 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-xl md:text-2xl font-semibold text-gray-800 mb-8">
            Mitra Bekerjasama dengan
          </h2>
          <div className="flex flex-wrap justify-center items-center gap-6 md:gap-10">
            <img src={Logo1} alt="Logo 1" className="w-10 h-auto md:h-14 object-contain" />
            <img src={Logo2} alt="Logo 2" className="w-10 h-auto md:h-14 object-contain" />
            <img src={Logo3} alt="Logo 3" className="w-10 h-auto md:h-14 object-contain" />
            <img src={Logo4} alt="Logo 4" className="w-10 h-auto md:h-14 object-contain" />
            <img src={Logo5} alt="Logo 5" className="w-10 h-auto md:h-14 object-contain" />
            <img src={Logo6} alt="Logo 6" className="w-10 h-auto md:h-14 object-contain" />
          </div>
        </div>
      </section>
      <section className="py-16 px-4 bg-white">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-10">
          <div className="w-full md:w-1/2">
            <img 
              src={HumanCall} 
              alt="About Vortex"
              className="w-full h-auto object-cover"
            />
          </div>
          <div className="w-full md:w-1/2 text-center md:text-left">
            <p className="text-lg font-semibold text-blue-600 uppercase my-10">About Us</p>
            <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4">Apa itu Vortex?</h2>
            <p className="text-gray-600 text-base md:text-lg mb-6">
              Program pengembangan kompetensi bagi pemuda yang menekankan pada “On The Job Learning” dengan memberikan kesempatan pekerjaan temporer (proyek/tugas) berbayar dari klien dunia usaha atau organisasi.
            </p>
            <a href="#contact" className="inline-block bg-primary text-white font-semibold px-6 py-3 rounded-lg shadow-md hover:bg-primary-600 transition">
              Get In Touch
            </a>
          </div>

        </div>
      </section>
      <section className="bg-background-section py-12">
        <div className="container mx-auto flex flex-col md:flex-row items-center md:items-start gap-8 px-4">
          <div className="flex-1 flex justify-center relative">
            <img src={BGVector} 
                alt="Curve Background" 
                className="absolute top-0 left-0 w-[150%] h-[150%] object-contain -translate-x-1/4 -translate-y-1/4" />
            <img src={Girl} 
                alt="Person pointing" 
                className="relative z-10 max-w-lg md:max-w-xl" />
          </div>

          <div className="flex-1 text-white">
            <h2 className="text-3xl font-bold mb-8">
              <span className="text-font-primary">Kenapa memakai </span><span className="text-primary">Vortex</span>?
            </h2>

            <div className="space-y-6">
              <div className="bg-white text-black rounded-md shadow-md p-4 flex items-start gap-3">
                <span className="text-pink-500 text-xl">✔</span>
                <div>
                  <h3 className="font-semibold">Vortex Sebagai Wadah Milenial</h3>
                  <p className="text-gray-600 text-sm">
                    Wadah bagi millennial dan dunia usaha untuk terhubung sesuai dengan profil.
                  </p>
                </div>
              </div>

              <div className="bg-white text-black rounded-md shadow-md p-4 flex items-start gap-3">
                <span className="text-pink-500 text-xl">✔</span>
                <div>
                  <h3 className="font-semibold">Vortex sudah diseleksi dari kriteria</h3>
                  <p className="text-gray-600 text-sm">
                    Pihak-pihak yang terlibat, materi dan rekomendasi yang ada di Vortex sudah diseleksi berdasarkan kriteria.
                  </p>
                </div>
              </div>

              <div className="bg-white text-black rounded-md shadow-md p-4 flex items-start gap-3">
                <span className="text-pink-500 text-xl">✔</span>
                <div>
                  <h3 className="font-semibold">Kombinasi aspek digital dan non-digital</h3>
                  <p className="text-gray-600 text-sm">
                    Membuka kesempatan kerja yang didukung oleh pihak pemerintah dan swasta di level nasional.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="bg-white py-12">
        <div className="container mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {/* Item 1 */}
          <div>
            <p className="text-3xl font-bold text-[#4B6EA9]">2.3k+</p>
            <p className="text-gray-800 mt-1">Talenta Bergabung</p>
          </div>

          {/* Item 2 */}
          <div>
            <p className="text-3xl font-bold text-[#4B6EA9]">75</p>
            <p className="text-gray-800 mt-1">Klien</p>
          </div>

          {/* Item 3 */}
          <div>
            <p className="text-3xl font-bold text-[#4B6EA9]">124</p>
            <p className="text-gray-800 mt-1">Mentor</p>
          </div>

          {/* Item 4 */}
          <div>
            <p className="text-3xl font-bold text-[#4B6EA9]">2.2k+</p>
            <p className="text-gray-800 mt-1">Project</p>
          </div>
        </div>
      </section>


      <section className="bg-[#F9FBFD] py-16">
        <div className="container mx-auto px-4 grid md:grid-cols-2 gap-8 items-center">
          
          {/* Left Content */}
          <div>
            <p className="text-sm font-semibold text-[#6B86B8] uppercase tracking-wider">
              Testimonial
            </p>
            <h2 className="text-4xl font-bold text-black leading-tight mt-2">
              Ulasan tentang <br /> client Vortex
            </h2>
            <div className="mt-8">
              <h3 className="text-3xl font-bold text-[#4F7CAC]">A+ Rating</h3>
              <p className="text-gray-600 mt-1">
                Avg rating 4.8 makes us the best Website.
              </p>
            </div>
          </div>

          {/* Right Testimonials */}
          <div className="flex gap-4 overflow-x-auto no-scrollbar">
            {/* Card 1 */}
            <div className="bg-white rounded-lg shadow p-6 min-w-[280px]">
              <div className="flex items-center gap-2">
                <div className="flex text-yellow-400">
                  {"★★★★★"}
                </div>
                <span className="font-semibold text-black">5.0</span>
              </div>
              <p className="mt-4 text-gray-700 text-sm leading-relaxed">
                “Semoga dapat membantu dalam mencari pekerjaan dan meningkatkan skill”
              </p>
              <div className="flex items-center gap-3 mt-6">
                <img
                  src="/assets/ranti.png"
                  alt="Ranti Sotejo"
                  className="w-10 h-10 rounded-full object-cover"
                />
                <span className="font-semibold text-black">Ranti Sotejo</span>
              </div>
            </div>

            {/* Card 2 */}
            <div className="bg-white rounded-lg shadow p-6 min-w-[280px]">
              <div className="flex items-center gap-2">
                <div className="flex text-yellow-400">
                  {"★★★★★"}
                </div>
                <span className="font-semibold text-black">4.0</span>
              </div>
              <p className="mt-4 text-gray-700 text-sm leading-relaxed">
                “Vortex menyajikan informasi mulai dari program, basis data Klien, Talenta, Mentor hingga tips.”
              </p>
              <div className="flex items-center gap-3 mt-6">
                <img
                  src="/assets/ahmad.png"
                  alt="Ahmad Raka"
                  className="w-10 h-10 rounded-full object-cover"
                />
                <span className="font-semibold text-black">Ahmad Raka</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-[#0A0A23] text-white py-16">
        <div className="container mx-auto px-4 grid md:grid-cols-5 gap-8">

          {/* Brand & Address */}
          <div>
            <div className="flex items-center gap-2">
              <img src="/assets/logo-vortex.svg" alt="Vortex" className="h-6" />
              <span className="font-bold">Vortex</span>
            </div>
            <p className="mt-4 text-sm text-gray-300">
              201901035214 (1344544-U)
            </p>
            <p className="mt-2 text-sm text-gray-300 leading-relaxed">
              Foundingbird Sdn. Bhd. 7-2, Plaza Danau 2, Jalan 2/109f, 
              Taman Danau Desa, 58100 Kuala Lumpur, Malaysia.
            </p>
          </div>

          {/* Product */}
          <div>
            <h3 className="font-semibold mb-4">Product</h3>
            <ul className="space-y-2 text-gray-300 text-sm">
              <li>Procurement</li>
              <li>Budgeting & Planning</li>
              <li>Financials</li>
              <li>Asset Management</li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="font-semibold mb-4">Company</h3>
            <ul className="space-y-2 text-gray-300 text-sm">
              <li>About us</li>
              <li>Get in touch</li>
              <li>Privacy policy</li>
              <li>Audit & Taxation</li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="font-semibold mb-4">Resources</h3>
            <ul className="space-y-2 text-gray-300 text-sm">
              <li>Read our blog</li>
              <li>MTEP Guide</li>
              <li>Guides</li>
              <li>Perks</li>
            </ul>
          </div>

          {/* Other */}
          <div>
            <h3 className="font-semibold mb-4">Other</h3>
            <ul className="space-y-2 text-gray-300 text-sm">
              <li>Whitelabel Solutions</li>
              <li>Our Partners</li>
              <li>Refer and Earn</li>
              <li>Perks</li>
            </ul>
          </div>
        </div>

        {/* Newsletter */}
        <div className="container mx-auto px-4 mt-12 grid md:grid-cols-2 gap-6 items-center">
          <div>
            <h3 className="text-xl font-semibold">Join Our App newsletter</h3>
            <p className="text-gray-300 text-sm mt-2">
              Get the latest news on starting & running your dream US business!
            </p>
          </div>
          <form className="flex items-center">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-3 rounded-l-full text-black focus:outline-none"
            />
            <button
              type="submit"
              className="bg-[#1D1D1B] text-white px-6 py-3 rounded-r-full font-semibold"
            >
              Subscribe
            </button>
          </form>
        </div>
      </footer>





    </>
  );
};

const FeatureCard = ({ title, desc, icon }) => (
  <div className="bg-white text-gray-800 rounded-xl p-6 shadow-lg">
    <img src={icon} alt="title" className="w-10 h-10" />
    <h3 className="font-semibold text-lg mb-2">{title}</h3>
    <p className="text-sm text-gray-600">{desc}</p>
  </div>
);

export default Home;
