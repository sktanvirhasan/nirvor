import * as React from "react";
import { Dialog, DialogTrigger, DialogContent } from "@/components/ui/dialog";
import { useNavigate } from "react-router-dom";
import { User, Briefcase, ShieldCheck } from "lucide-react";

interface SignUpRolePopupProps {
  children: React.ReactNode;
}

export const SignUpRolePopup: React.FC<SignUpRolePopupProps> = ({ children }) => {
  const [open, setOpen] = React.useState(false);
  const navigate = useNavigate();

  const handleUserSignup = () => {
    setOpen(false);
    navigate("/registration/user");
  };

  const handleServiceProviderSignup = () => {
    setOpen(false);
    navigate("/registration/service-provider");
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="max-w-md w-[92%] sm:w-full p-6 sm:p-8 rounded-3xl bg-white dark:bg-gray-900 border border-slate-200/80 dark:border-gray-800 shadow-2xl transition-colors duration-300">
        <div className="flex flex-col items-center text-center mt-2 mb-8">
          <div className="w-16 h-16 rounded-2xl bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 flex items-center justify-center mb-4 border border-blue-100 dark:border-blue-900/50">
            <ShieldCheck className="w-10 h-10" />
          </div>
          <p className="text-sm text-slate-500 dark:text-gray-400 mt-1 font-medium">
            Select your role to continue registration
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <button
            onClick={handleUserSignup}
            className="group flex flex-col items-center justify-center p-6 rounded-2xl bg-slate-50 dark:bg-gray-800/70 hover:bg-blue-50/80 dark:hover:bg-blue-950/40 border border-slate-200/80 dark:border-gray-700/70 hover:border-blue-500 dark:hover:border-blue-500/80 transition-all duration-300 hover:-translate-y-1 shadow-sm hover:shadow-md cursor-pointer"
          >
            <div className="w-12 h-12 rounded-xl bg-white dark:bg-gray-700 text-blue-600 dark:text-blue-400 flex items-center justify-center mb-3 shadow-sm group-hover:bg-blue-600 group-hover:text-white group-hover:scale-110 transition-all duration-300">
              <User className="w-6 h-6" />
            </div>
            <span className="font-bold text-slate-900 dark:text-white text-base">User</span>
            <span className="text-xs text-slate-500 dark:text-gray-400 mt-1 font-medium text-center">
              Looking for service
            </span>
          </button>

          <button
            onClick={handleServiceProviderSignup}
            className="group flex flex-col items-center justify-center p-6 rounded-2xl bg-slate-50 dark:bg-gray-800/70 hover:bg-blue-50/80 dark:hover:bg-blue-950/40 border border-slate-200/80 dark:border-gray-700/70 hover:border-blue-500 dark:hover:border-blue-500/80 transition-all duration-300 hover:-translate-y-1 shadow-sm hover:shadow-md cursor-pointer"
          >
            <div className="w-12 h-12 rounded-xl bg-white dark:bg-gray-700 text-blue-600 dark:text-blue-400 flex items-center justify-center mb-3 shadow-sm group-hover:bg-blue-600 group-hover:text-white group-hover:scale-110 transition-all duration-300">
              <Briefcase className="w-6 h-6" />
            </div>
            <span className="font-bold text-slate-900 dark:text-white text-base">Service Provider</span>
            <span className="text-xs text-slate-500 dark:text-gray-400 mt-1 font-medium text-center">
              Offer your services
            </span>
          </button>
        </div>
      </DialogContent>
    </Dialog>
  );
};
