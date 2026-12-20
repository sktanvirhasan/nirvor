import { useState, useEffect } from "react";
import { SignUpRolePopup } from "../../auth/registration/selection/SignUpPopup";
import { Link, useLocation } from "react-router-dom";
import { HashLink } from "react-router-hash-link";
import { Button } from "../../ui/button";
import { Menu, X } from "lucide-react";
import { ModeToggle } from "@/components/theme/ModeToggle";

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setIsMenuOpen(false);
  }, [location]);

  return (
    <div className="px-6 md:px-8 bg-white/80 dark:bg-zinc-950/80 backdrop-blur-xl sticky top-0 z-50 border-b border-slate-200/60 dark:border-zinc-800/50 shadow-sm transition-all">
      <div className="max-w-[1400px] mx-auto flex flex-row justify-between items-center h-16">
        <div className="flex items-center font-black text-3xl tracking-tight">
          <HashLink smooth to="/#" className="flex items-center gap-x-3 group">
            <img
              src="https://iymhlvwihwmotvteltsu.supabase.co/storage/v1/object/public/images/Nirvor_Logo.webp"
              alt="Nirvor Logo"
              className="w-9 h-9 object-contain group-hover:scale-105 transition-transform duration-300"
            />
            <span className="font-extrabold pb-1 drop-shadow-sm flex items-baseline">
              <span className="bg-gradient-to-r from-slate-900 to-slate-700 dark:from-white dark:to-slate-300 bg-clip-text text-transparent">Nirvor</span>
              <span className="text-slate-700 dark:text-slate-400">.</span>
            </span>
          </HashLink>
        </div>

        <div className="hidden md:flex flex-row items-center gap-x-8">
          <HashLink smooth to="/#" className="text-slate-600 dark:text-slate-300 text-sm font-semibold hover:text-slate-900 dark:hover:text-white transition-colors">
            Home
          </HashLink>
          <HashLink smooth to="/#services" className="text-slate-600 dark:text-slate-300 text-sm font-semibold hover:text-slate-900 dark:hover:text-white transition-colors">
            Services
          </HashLink>
          <HashLink smooth to="/#about" className="text-slate-600 dark:text-slate-300 text-sm font-semibold hover:text-slate-900 dark:hover:text-white transition-colors">
            About Us
          </HashLink>

          <div className="flex items-center gap-3 pl-6 border-l border-slate-200 dark:border-zinc-800 h-8">
            <Link to="/login" className="flex items-center justify-center">
              <Button variant="ghost" className="text-slate-700 dark:text-slate-300 font-semibold hover:bg-slate-100 dark:hover:bg-zinc-800 hover:text-slate-900 dark:hover:text-white rounded-full px-5 h-9 text-sm flex items-center justify-center leading-none">
                Log in
              </Button>
            </Link>
            <SignUpRolePopup>
              <Button className="text-white dark:text-slate-900 font-semibold rounded-full bg-slate-900 hover:bg-slate-800 dark:bg-white dark:hover:bg-slate-100 shadow-md hover:shadow-lg transition-all px-6 h-9 text-sm flex items-center justify-center leading-none">
                Sign Up
              </Button>
            </SignUpRolePopup>
            <div className="flex items-center justify-center">
              <ModeToggle />
            </div>
          </div>
        </div>

        <div className="md:hidden flex items-center gap-3">
          <ModeToggle />
          <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-slate-700 dark:text-slate-300 p-2 hover:bg-slate-100 dark:hover:bg-zinc-800 rounded-full transition-colors">
            {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {isMenuOpen && (
        <div className="md:hidden bg-white/95 dark:bg-zinc-950/95 backdrop-blur-xl absolute top-16 left-0 w-full shadow-2xl border-t border-slate-100 dark:border-zinc-800 py-6 px-6">
          <nav className="flex flex-col items-start gap-y-6">
            <HashLink smooth to="/#" className="text-slate-700 dark:text-slate-200 hover:text-slate-900 dark:hover:text-white font-medium text-lg w-full transition-colors">Home</HashLink>
            <HashLink smooth to="/#services" className="text-slate-700 dark:text-slate-200 hover:text-slate-900 dark:hover:text-white font-medium text-lg w-full transition-colors">Services</HashLink>
            <HashLink smooth to="/#about-section" className="text-slate-700 dark:text-slate-200 hover:text-slate-900 dark:hover:text-white font-medium text-lg w-full transition-colors">About</HashLink>
            <div className="w-full h-px bg-slate-200 dark:bg-zinc-800 my-2"></div>
            <div className="flex flex-col w-full gap-3">
              <Link to="/login" className="w-full">
                <Button className="w-full bg-slate-100 dark:bg-zinc-800 text-slate-900 dark:text-slate-100 font-bold hover:bg-slate-200 dark:hover:bg-zinc-700">Log in</Button>
              </Link>
              <SignUpRolePopup>
                <Button className="w-full bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-bold hover:bg-slate-800 dark:hover:bg-slate-100">Sign Up</Button>
              </SignUpRolePopup>
            </div>
          </nav>
        </div>
      )}
    </div>
  );
}