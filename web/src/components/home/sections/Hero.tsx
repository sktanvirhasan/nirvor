import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

export default function Hero() {
  return (
    <section className="relative w-full min-h-[90vh] flex items-center bg-[#F8FAFC] dark:bg-gray-950 transition-colors duration-300 overflow-hidden pt-36 pb-12 lg:py-0">
      <div className="absolute top-0 right-0 w-1/2 h-full bg-blue-600/5 dark:bg-blue-600/10 rounded-bl-[200px] pointer-events-none"></div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center mt-10 md:mt-0">
        <div className="lg:col-span-6 flex flex-col items-start space-y-8">


          <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold text-gray-900 dark:text-white leading-[1.1] tracking-tight transition-colors">
            Your Trusted <br />
            <span className="text-blue-600 dark:text-blue-500">Home Service</span> Partner
          </h1>

          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-lg leading-relaxed font-medium">
            We provide professionally trained, police-cleared drivers, maids, and security guards to make your daily life easier and safer.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 pt-4 w-full sm:w-auto">
            <Link to="/login" className="w-full sm:w-auto">
              <button className="w-full group relative px-8 py-4 font-bold text-white transition-all duration-300 rounded-full bg-blue-600 hover:bg-blue-700 hover:shadow-[0_10px_40px_rgba(37,99,235,0.3)] hover:-translate-y-1 flex items-center justify-center gap-3">
                Book a Service Now
                <ArrowRight className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1.5" />
              </button>
            </Link>
          </div>

        </div>

        <div className="lg:col-span-6 relative h-[500px] lg:h-[650px] w-full mt-10 lg:mt-0 flex justify-center items-center">
          <div className="relative w-full max-w-[500px] h-full">
            <div className="absolute top-10 right-0 w-[75%] h-[60%] rounded-3xl overflow-hidden shadow-2xl border-4 border-white dark:border-gray-800 z-20 hover:-translate-y-2 transition-transform duration-500">
              <img src="https://images.unsplash.com/photo-1581578731548-c64695cc6952?q=80&w=800" alt="Home Maid" className="w-full h-full object-cover" />
            </div>

            <div className="absolute bottom-10 left-0 w-[60%] h-[45%] rounded-3xl overflow-hidden shadow-2xl border-4 border-white dark:border-gray-800 z-30 hover:-translate-y-2 transition-transform duration-500">
              <img src="https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?q=80&w=600" alt="Professional Driver" className="w-full h-full object-cover" />
            </div>

            <div className="absolute top-20 left-4 w-40 h-40 rounded-full overflow-hidden shadow-2xl border-4 border-white dark:border-gray-800 z-10 hover:scale-105 transition-transform duration-500">
              <img src="https://iymhlvwihwmotvteltsu.supabase.co/storage/v1/object/public/images/security1_hero.webp" alt="Security Guard" className="w-full h-full object-cover" />
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}