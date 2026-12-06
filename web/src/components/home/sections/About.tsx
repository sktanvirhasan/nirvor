import { ShieldCheck, Users, Briefcase, Star, CheckCircle2 } from "lucide-react";

export default function AboutSection() {
  return (
    <div id="about" className="scroll-mt-24 w-full bg-gray-50 dark:bg-gray-900 transition-colors duration-300 py-16">
      <div className="max-w-7xl mx-auto px-6">

        <div className="flex flex-col lg:flex-row gap-16 items-center mb-24">
          <div className="lg:w-1/2">
            <div className="relative w-full aspect-square max-w-[500px] mx-auto">
              <div className="absolute inset-0 bg-blue-600 rounded-[3rem] rotate-6 opacity-10 dark:opacity-20"></div>
              <div className="absolute inset-0 bg-white dark:bg-gray-800 rounded-[3rem] border border-gray-200 dark:border-gray-700 shadow-xl p-10 flex flex-col justify-center items-center text-center transition-colors">
                <ShieldCheck className="w-24 h-24 text-blue-600 dark:text-blue-400 mb-6" />
                <h3 className="text-3xl font-black text-gray-900 dark:text-white mb-4">Safety First.</h3>
                <p className="text-gray-600 dark:text-gray-300 text-lg">Every professional undergoes a strict 3-step verification process before entering your home.</p>
              </div>
            </div>
          </div>

          <div className="lg:w-1/2">
            <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 dark:text-white mb-6 leading-tight">
              Why thousands trust <span className="text-blue-600 dark:text-blue-400">Nirvor</span>
            </h2>
            <div className="space-y-6 mt-8">
              <div className="flex items-start gap-4 p-4 rounded-2xl hover:bg-white dark:hover:bg-gray-800 hover:shadow-md transition-all">
                <div className="bg-blue-100 dark:bg-blue-900/30 p-3 rounded-xl text-blue-600 dark:text-blue-400 mt-1">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-xl font-bold text-gray-900 dark:text-white mb-1">Verified Professionals</h4>
                  <p className="text-gray-600 dark:text-gray-400">Every staff member goes through strict NID and background verification.</p>
                </div>
              </div>
              <div className="flex items-start gap-4 p-4 rounded-2xl hover:bg-white dark:hover:bg-gray-800 hover:shadow-md transition-all">
                <div className="bg-blue-100 dark:bg-blue-900/30 p-3 rounded-xl text-blue-600 dark:text-blue-400 mt-1">
                  <Star className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-xl font-bold text-gray-900 dark:text-white mb-1">Expertly Trained</h4>
                  <p className="text-gray-600 dark:text-gray-400">High standards of service and polite behavior guaranteed.</p>
                </div>
              </div>
              <div className="flex items-start gap-4 p-4 rounded-2xl hover:bg-white dark:hover:bg-gray-800 hover:shadow-md transition-all">
                <div className="bg-blue-100 dark:bg-blue-900/30 p-3 rounded-xl text-blue-600 dark:text-blue-400 mt-1">
                  <Briefcase className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-xl font-bold text-gray-900 dark:text-white mb-1">Quick Replacement</h4>
                  <p className="text-gray-600 dark:text-gray-400">Not satisfied? Get a replacement staff instantly with zero hassle.</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-24">
          {[
            { icon: Users, label: "Strict", sub: "Verification" },
            { icon: Briefcase, label: "Vetted", sub: "Professionals" },
            { icon: Star, label: "Trained", sub: "Service Staff" },
            { icon: ShieldCheck, label: "100%", sub: "Safe & Secure" },
          ].map((stat, idx) => (
            <div key={idx} className="flex flex-col items-center bg-white dark:bg-gray-800 p-8 rounded-3xl shadow-sm border border-gray-100 dark:border-gray-700 hover:shadow-lg transition-all hover:-translate-y-1">
              <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded-full mb-4 text-blue-600 dark:text-blue-400">
                <stat.icon className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-1">{stat.label}</h3>
              <p className="text-gray-500 dark:text-gray-400 font-medium text-sm">{stat.sub}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}