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
    <div className="px-6 md:px-8 bg-white/80 backdrop-blur-xl sticky top-0 z-50 border-b border-slate-200/60 shadow-sm transition-all">
      <div className="max-w-[1400px] mx-auto flex flex-row justify-between items-center h-16">
        <div className="flex items-center font-black text-3xl tracking-tight">
          <HashLink smooth to="/#" className="flex items-center gap-x-3 group">
            <img
              src="https://iymhlvwihwmotvteltsu.supabase.co/storage/v1/object/public/images/Nirvor_Logo.webp"
              alt="Nirvor Logo"
              className="w-9 h-9 object-contain group-hover:scale-105 transition-transform duration-300"
            />
            <span className="font-extrabold pb-1 drop-shadow-sm flex items-baseline">
              <span className="bg-gradient-to-r from-slate-900 to-slate-700 bg-clip-text text-transparent">Nirvor</span>
              <span className="text-slate-700">.</span>
            </span>
          </HashLink>
        </div>

        <div className="hidden md:flex flex-row items-center gap-x-8">
          <HashLink smooth to="/#" className="text-slate-600 text-sm font-semibold hover:text-slate-900 transition-colors">
            Home
          </HashLink>
          <HashLink smooth to="/#services" className="text-slate-600 text-sm font-semibold hover:text-slate-900 transition-colors">
            Services
          </HashLink>
          <HashLink smooth to="/#about" className="text-slate-600 text-sm font-semibold hover:text-slate-900 transition-colors">
            About Us
          </HashLink>

          <div className="flex items-center gap-3 pl-6 border-l border-slate-200 h-8">
            <Link to="/login" className="flex items-center justify-center">
              <Button variant="ghost" className="text-slate-700 font-semibold hover:bg-slate-100 hover:text-slate-900 rounded-full px-5 h-9 text-sm flex items-center justify-center leading-none">
                Log in
              </Button>
            </Link>
            <SignUpRolePopup>
              <Button className="text-white font-semibold rounded-full bg-slate-900 hover:bg-slate-800 shadow-md hover:shadow-lg transition-all px-6 h-9 text-sm flex items-center justify-center leading-none">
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
          <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-slate-700 p-2 hover:bg-slate-100 rounded-full transition-colors">
            {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {isMenuOpen && (
        <div className="md:hidden bg-white/95 backdrop-blur-xl absolute top-16 left-0 w-full shadow-2xl border-t border-slate-100 py-6 px-6">
          <nav className="flex flex-col items-start gap-y-6">
            <HashLink smooth to="/#" className="text-gray-800 font-medium text-lg w-full">Home</HashLink>
            <HashLink smooth to="/#services" className="text-gray-800 font-medium text-lg w-full">Services</HashLink>
            <HashLink smooth to="/#about-section" className="text-gray-800 font-medium text-lg w-full">About</HashLink>
            <div className="w-full h-px bg-gray-100 my-2"></div>
            <div className="flex flex-col w-full gap-3">
              <Link to="/login" className="w-full">
                <Button className="w-full bg-blue-50 text-blue-900 font-bold hover:bg-blue-100">Log in</Button>
              </Link>
              <SignUpRolePopup>
                <Button className="w-full bg-blue-600 text-white font-bold hover:bg-blue-700">Sign Up</Button>
              </SignUpRolePopup>
            </div>
          </nav>
        </div>
      )}
    </div>
  );
}