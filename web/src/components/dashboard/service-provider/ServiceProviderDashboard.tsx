import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAccountStore } from "@/store/AccountStore";
import { useJobStore } from "@/store/JobStore";
import { AcceptJobByProvider, CancelJobByProvider, CompleteJobByProvider, SendProviderOffer } from "@/api/JobApi";
import { GetNIDStatus } from "@/api/ProfileApi";
import { NIDStatus } from "@/enums/NIDStatus";
import {
  MapPin,
  Wrench,
  Clock,
  Calendar,
  CheckCircle2,
  AlertCircle,
  ClipboardList,
  Zap,
  Map,
  Phone,
  XCircle,
  Info,
  Lock,
  Settings,
  ShieldAlert,
  Activity,
  Briefcase
} from "lucide-react";
import { JobStatus } from "@/enums/JobStatus";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import JobLocationMap from "@/components/common/Map";

const showSuccessToast = (message: string) => {
  const alertDiv = document.createElement("div");
  alertDiv.className = "fixed top-4 right-4 z-50 animate-in slide-in-from-right";
  alertDiv.innerHTML = `
    <div class="bg-white dark:bg-zinc-900 border border-emerald-500/30 rounded-xl p-4 shadow-2xl flex items-center gap-3">
        <div class="h-2.5 w-2.5 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.8)]"></div>
        <p class="text-emerald-700 dark:text-emerald-400 font-medium text-sm">${message}</p>
    </div>`;
  document.body.appendChild(alertDiv);
  setTimeout(() => alertDiv.remove(), 3000);
};

const showErrorToast = (message: string) => {
  const alertDiv = document.createElement("div");
  alertDiv.className = "fixed top-4 right-4 z-50 animate-in slide-in-from-right";
  alertDiv.innerHTML = `
    <div class="bg-white dark:bg-zinc-900 border border-red-500/30 rounded-xl p-4 shadow-2xl flex items-center gap-3">
        <div class="h-2.5 w-2.5 rounded-full bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.8)]"></div>
        <p class="text-red-700 dark:text-red-400 font-medium text-sm">${message}</p>
    </div>`;
  document.body.appendChild(alertDiv);
  setTimeout(() => alertDiv.remove(), 3000);
};

const JobRequestCard = ({ request, onAcceptJob }: any) => {
  const { fetchProviderDashboard } = useJobStore();
  const [offerPrice, setOfferPrice] = useState("");
  const [isUpdatingOffer, setIsUpdatingOffer] = useState(false);

  const handleSendOffer = async () => {
    if (!offerPrice || Number(offerPrice) <= 0) return;
    setIsUpdatingOffer(true);
    try {
      await SendProviderOffer(request.job_id, {
        provider_offer_price: Number(offerPrice),
      });
      showSuccessToast("Offer sent successfully!");
      await fetchProviderDashboard();
    } catch (error: any) {
      showErrorToast(error.message || "Failed to send offer");
    } finally {
      setIsUpdatingOffer(false);
    }
  };

  return (
    <Card className="rounded-2xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-[#0c0c0c] shadow-md dark:shadow-lg hover:border-blue-500/30 transition-all duration-300 flex flex-col overflow-hidden group">
      <CardContent className="p-5">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div className="flex items-start gap-4 min-w-0 w-full lg:w-auto flex-1">
            <div className="h-14 w-14 rounded-xl flex items-center justify-center shrink-0 bg-blue-50 dark:bg-blue-500/10 border border-blue-200 dark:border-blue-500/20 text-blue-600 dark:text-blue-400 group-hover:scale-105 transition-transform">
              <Zap size={24} />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-[10px] text-blue-600 dark:text-blue-400 font-bold mb-1.5 uppercase tracking-widest flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-blue-600 dark:bg-blue-500 animate-pulse"></span>
                New Request
              </p>
              <h3 className="font-bold text-slate-900 dark:text-zinc-100 text-lg line-clamp-2 leading-tight">
                {request.problem_details || "Service Request"}
              </h3>
              <div className="mt-3 flex flex-wrap items-center gap-4 text-xs text-slate-600 dark:text-zinc-400 font-medium">
                <span className="inline-flex items-center gap-1.5 bg-slate-50 dark:bg-zinc-900 px-2 py-1 rounded-md border border-slate-200 dark:border-zinc-800">
                  <MapPin size={14} className="text-slate-400 dark:text-zinc-500" />
                  {request.district}, {request.area} {request.sub_area ? `, ${request.sub_area}` : ""}
                </span>
                <span className="inline-flex items-center gap-1.5 bg-slate-50 dark:bg-zinc-900 px-2 py-1 rounded-md border border-slate-200 dark:border-zinc-800">
                  <Calendar size={14} className="text-slate-400 dark:text-zinc-500" />
                  {new Date(request.created_at).toLocaleDateString()}
                </span>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-end sm:items-center justify-end gap-4 w-full lg:w-auto shrink-0 mt-4 lg:mt-0 pt-4 lg:pt-0 border-t lg:border-t-0 border-slate-200 dark:border-zinc-800 lg:border-transparent">
            <div className="flex flex-row sm:flex-col items-center sm:items-end justify-between sm:justify-center w-full sm:w-auto gap-2">
              {request.user_offer_price > 0 && (
                <div className="flex items-center gap-2">
                  <span className="text-xs text-slate-500 dark:text-zinc-500 font-medium">Client Offer:</span>
                  <span className="text-sm font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-200 dark:border-emerald-500/20">
                    ৳{request.user_offer_price}
                  </span>
                </div>
              )}
              <div className="flex items-center gap-2">
                <span className="text-xs text-slate-500 dark:text-zinc-500 font-medium">Your Ask:</span>
                <span className="text-sm font-bold text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-500/10 px-2 py-0.5 rounded border border-amber-200 dark:border-amber-500/20">
                  ৳{request.provider_offer_price || 0}
                </span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-3 w-full sm:w-auto">
              <div className="flex items-center bg-slate-50 dark:bg-zinc-900 border border-slate-200 dark:border-zinc-700 rounded-lg overflow-hidden px-3 h-10 w-full sm:w-28 focus-within:border-blue-500 focus-within:ring-1 focus-within:ring-blue-500 transition-all">
                <span className="text-slate-400 dark:text-zinc-500 font-bold text-sm mr-2">৳</span>
                <input
                  type="number"
                  placeholder="Ask price"
                  value={offerPrice}
                  onChange={(e) => setOfferPrice(e.target.value)}
                  className="w-full bg-transparent border-none focus:outline-none focus:ring-0 text-sm font-bold text-slate-900 dark:text-white p-0 [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none placeholder:text-slate-400 dark:placeholder:text-zinc-600"
                />
              </div>

              <div className="flex w-full sm:w-auto gap-2">
                <Button
                  size="sm"
                  onClick={handleSendOffer}
                  disabled={isUpdatingOffer || Number(offerPrice) === request.provider_offer_price}
                  className="flex-1 sm:flex-none sm:w-auto bg-slate-100 dark:bg-zinc-800 hover:bg-slate-200 dark:hover:bg-zinc-700 text-slate-700 dark:text-zinc-200 border border-slate-200 dark:border-zinc-700 rounded-lg h-10 px-4 text-xs font-bold transition-all disabled:opacity-50 shrink-0"
                >
                  {isUpdatingOffer ? "..." : "Counter"}
                </Button>

                <Button
                  size="sm"
                  onClick={() => onAcceptJob(request)}
                  className="flex-1 sm:flex-none sm:w-auto bg-blue-600 hover:bg-blue-500 text-white rounded-lg h-10 px-6 text-xs font-bold transition-all shadow-md shrink-0"
                >
                  Accept Job
                </Button>
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default function ProviderDashboard() {
  const { account, profile, fetchProfile, spAddress, fetchAddresses, serviceCatalog, fetchServiceCatalog } =
    useAccountStore();

  const navigate = useNavigate();
  const { providerDashboard, fetchProviderDashboard } = useJobStore();

  const [isCancelModalOpen, setIsCancelModalOpen] = useState(false);
  const [cancelReason, setCancelReason] = useState("");
  const [jobToCancel, setJobToCancel] = useState<string | null>(null);

  const [isCompleteModalOpen, setIsCompleteModalOpen] = useState(false);
  const [jobToComplete, setJobToComplete] = useState<string | null>(null);

  const [isMapModalOpen, setIsMapModalOpen] = useState(false);
  const [isServiceLoading, setIsServiceLoading] = useState(true);
  const [nidStatus, setNidStatus] = useState<NIDStatus | string | null>(null);

  const displayName = profile?.name || (account as any)?.name || "Service Provider";

  const currentAddress = spAddress
    ? [spAddress.area, spAddress.thana, spAddress.district].filter(Boolean).join(", ")
    : "Location not set";

  const isProfileComplete = !!profile?.name;
  const isAddressComplete = !!spAddress && !!spAddress.district;
  const isNidVerified = nidStatus === NIDStatus.ACCEPTED || nidStatus === "ACCEPTED";

  const hasServiceSetup = useMemo(() => {
    if (!serviceCatalog) return false;
    const catalogData = serviceCatalog.data ?? serviceCatalog;
    const minCharge = Number(catalogData?.min_charge || 0);
    const desc = String(catalogData?.description || "").trim();
    return minCharge > 0 || desc.length > 0;
  }, [serviceCatalog]);

  const activeJob = providerDashboard?.active_job || null;
  const requests = providerDashboard?.requests || [];
  const recentJobs = providerDashboard?.history || [];

  const doneCount = useMemo(
    () => (recentJobs || []).filter((j: any) => j.status === JobStatus.COMPLETED).length,
    [recentJobs],
  );

  const mapDisplayAddress = useMemo(() => {
    if (!activeJob) return "";
    return [activeJob.district, activeJob.thana, activeJob.area].filter(Boolean).join(", ");
  }, [activeJob]);

  const isUnder30Mins = useMemo(() => {
    const acceptedAt = activeJob?.accepted_at;
    if (!acceptedAt) return false;
    const acceptedTime = new Date(acceptedAt).getTime();
    const currentTime = Date.now();
    const diffInMinutes = (currentTime - acceptedTime) / (1000 * 60);
    return diffInMinutes <= 30;
  }, [activeJob?.accepted_at]);

  useEffect(() => {
    if (!account?.phone) return;

    fetchProfile();
    fetchAddresses();
    fetchProviderDashboard();

    GetNIDStatus()
      .then((res: any) => {
        if (res) {
          const currentStatus = res?.data?.status || res?.status;
          if (currentStatus) {
            setNidStatus(currentStatus);
          }
        }
      })
      .catch((err) => console.error("Error fetching NID status", err));

    const interval = setInterval(() => {
      fetchProviderDashboard();
    }, 10000);

    return () => clearInterval(interval);
  }, [account?.phone, fetchProfile, fetchAddresses, fetchProviderDashboard]);

  useEffect(() => {
    let mounted = true;
    const checkServiceStatus = async () => {
      if (!account?.phone) return;
      setIsServiceLoading(true);
      try {
        await fetchServiceCatalog();
      } catch (err) {
        console.error("Failed to fetch catalog", err);
      } finally {
        if (mounted) setIsServiceLoading(false);
      }
    };
    checkServiceStatus();
    const onUpdated = () => checkServiceStatus();
    window.addEventListener("serviceCatalogUpdated", onUpdated);
    return () => {
      mounted = false;
      window.removeEventListener("serviceCatalogUpdated", onUpdated);
    };
  }, [account?.phone, fetchServiceCatalog]);

  const handleAcceptJob = async (job: any) => {
    try {
      await AcceptJobByProvider(job.job_id);
      showSuccessToast("Job accepted successfully!");
      fetchProviderDashboard();
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (err: any) {
      showErrorToast(err.message || "Failed to accept job. It might have been taken.");
    }
  };

  const openCompleteModal = (jobId: string) => {
    setJobToComplete(jobId);
    setIsCompleteModalOpen(true);
  };

  const handleConfirmCompleteJob = async () => {
    if (!jobToComplete) return;
    try {
      await CompleteJobByProvider(jobToComplete);
      showSuccessToast("Job marked as completed!");
      setIsCompleteModalOpen(false);
      setJobToComplete(null);
      fetchProviderDashboard();
    } catch (err: any) {
      showErrorToast(err.message || "Failed to complete job");
    }
  };

  const openCancelModal = (jobId: string) => {
    setJobToCancel(jobId);
    setCancelReason("");
    setIsCancelModalOpen(true);
  };

  const handleConfirmCancelJob = async () => {
    if (!cancelReason.trim()) {
      showErrorToast("Please provide a valid reason for cancellation.");
      return;
    }
    if (!jobToCancel) return;
    try {
      await CancelJobByProvider(jobToCancel, cancelReason);
      showSuccessToast("Job cancelled successfully.");
      setIsCancelModalOpen(false);
      setJobToCancel(null);
      setCancelReason("");
      fetchProviderDashboard();
    } catch (err: any) {
      showErrorToast(err.message || "Failed to cancel job");
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-black text-slate-900 dark:text-zinc-100 font-sans pb-20 transition-colors duration-300">
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">

        <div className="flex flex-col gap-4">
          {!isProfileComplete && (
            <div className="bg-amber-50 dark:bg-[#141000] border border-amber-200 dark:border-amber-500/30 rounded-2xl p-5 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-sm transition-colors">
              <div className="flex items-center gap-4 text-center sm:text-left">
                <div className="bg-amber-100 dark:bg-amber-500/10 p-3 rounded-xl text-amber-600 dark:text-amber-500 hidden sm:block border border-amber-200 dark:border-amber-500/20">
                  <AlertCircle size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-amber-800 dark:text-amber-500 text-lg tracking-wide">Action Required: Profile</h3>
                  <p className="text-sm text-slate-600 dark:text-zinc-400 max-w-md mt-1">
                    Your profile is incomplete. Finish setup to access the job board.
                  </p>
                </div>
              </div>
              <Button
                onClick={() => navigate("/profile")}
                className="bg-amber-600 hover:bg-amber-700 dark:hover:bg-amber-500 text-white w-full sm:w-auto px-6 rounded-lg font-bold"
              >
                Setup Profile
              </Button>
            </div>
          )}

          {isProfileComplete && !isAddressComplete && (
            <div className="bg-amber-50 dark:bg-[#141000] border border-amber-200 dark:border-amber-500/30 rounded-2xl p-5 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-sm transition-colors">
              <div className="flex items-center gap-4 text-center sm:text-left">
                <div className="bg-amber-100 dark:bg-amber-500/10 p-3 rounded-xl text-amber-600 dark:text-amber-500 hidden sm:block border border-amber-200 dark:border-amber-500/20">
                  <MapPin size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-amber-800 dark:text-amber-500 text-lg tracking-wide">Action Required: Location</h3>
                  <p className="text-sm text-slate-600 dark:text-zinc-400 max-w-md mt-1">
                    Set your operation address to match with local requests.
                  </p>
                </div>
              </div>
              <Button
                onClick={() => navigate("/profile")}
                className="bg-amber-600 hover:bg-amber-700 dark:hover:bg-amber-500 text-white w-full sm:w-auto px-6 rounded-lg font-bold"
              >
                Set Address
              </Button>
            </div>
          )}

          {isProfileComplete && isAddressComplete && !isNidVerified && (
            <div className="bg-red-50 dark:bg-[#1a0505] border border-red-200 dark:border-red-500/30 rounded-2xl p-5 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-sm transition-colors">
              <div className="flex items-center gap-4 text-center sm:text-left">
                <div className="bg-red-100 dark:bg-red-500/10 p-3 rounded-xl text-red-600 dark:text-red-500 hidden sm:block border border-red-200 dark:border-red-500/20">
                  <ShieldAlert size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-red-800 dark:text-red-500 text-lg tracking-wide">Security: Verify NID</h3>
                  <p className="text-sm text-slate-600 dark:text-zinc-400 max-w-xl mt-1">
                    Account restricted. Upload and verify your NID to start accepting jobs.
                  </p>
                </div>
              </div>
              <Button
                onClick={() => navigate("/profile")}
                className="bg-red-600 hover:bg-red-700 dark:hover:bg-red-500 text-white w-full sm:w-auto px-6 rounded-lg font-bold"
              >
                Verify Identity
              </Button>
            </div>
          )}

          {!isServiceLoading && isProfileComplete && isAddressComplete && isNidVerified && !hasServiceSetup && (
            <div className="bg-blue-50 dark:bg-[#050a1a] border border-blue-200 dark:border-blue-500/30 rounded-2xl p-5 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-sm transition-colors">
              <div className="flex items-center gap-4 text-center sm:text-left">
                <div className="bg-blue-100 dark:bg-blue-500/10 p-3 rounded-xl text-blue-600 dark:text-blue-500 hidden sm:block border border-blue-200 dark:border-blue-500/20">
                  <Settings size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-blue-800 dark:text-blue-500 text-lg tracking-wide">Configure Services</h3>
                  <p className="text-sm text-slate-600 dark:text-zinc-400 max-w-xl mt-1">
                    Add your service details and pricing in 'My Service' to appear in search results.
                  </p>
                </div>
              </div>
              <Button
                onClick={() => window.dispatchEvent(new Event("openMyServicePanel"))}
                className="bg-blue-600 hover:bg-blue-700 dark:hover:bg-blue-500 text-white w-full sm:w-auto px-6 rounded-lg font-bold"
              >
                Configure Now
              </Button>
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 bg-gradient-to-br from-slate-900 via-slate-950 to-black dark:from-zinc-900 dark:to-black border border-slate-800 dark:border-zinc-800 rounded-3xl p-8 relative overflow-hidden shadow-2xl flex flex-col justify-center min-h-[220px]">
            <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600/10 rounded-full blur-[80px] pointer-events-none"></div>
            <div className="relative z-10">
              <p className="text-blue-400 text-sm font-bold tracking-widest uppercase mb-2"> Service Provider Console</p>
              <h1 className="text-4xl font-black text-white mb-2 tracking-tight">
                Welcome back, <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-400">{displayName}</span>
              </h1>
              <p className="text-slate-300 dark:text-zinc-400 text-base mb-6 max-w-md">Command center for your daily operations. Review requests and track your active progress.</p>
              <div className="flex items-center gap-2 text-slate-200 dark:text-zinc-300 bg-slate-800/80 dark:bg-zinc-950 w-fit px-4 py-2 rounded-lg border border-slate-700 dark:border-zinc-800 shadow-inner">
                <MapPin size={16} className="text-blue-400" />
                <span className="text-sm font-semibold tracking-wide">{currentAddress}</span>
              </div>
            </div>
            <Activity className="absolute right-[-20px] bottom-[-20px] text-blue-500/5 h-64 w-64" />
          </div>

          <div className="lg:col-span-1 bg-white dark:bg-zinc-900 rounded-3xl p-6 border border-slate-200 dark:border-zinc-800 shadow-xl flex flex-col min-h-[220px]">
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-bold text-slate-900 dark:text-zinc-100 text-lg flex items-center gap-2">
                <Briefcase size={18} className="text-slate-400 dark:text-zinc-400" /> Overview
              </h3>
              <span className="text-[10px] font-bold uppercase tracking-widest text-slate-500 dark:text-zinc-500 bg-slate-100 dark:bg-zinc-950 px-3 py-1 rounded-md border border-slate-200 dark:border-zinc-800">
                30 Days
              </span>
            </div>
            <div className="flex-1 grid grid-cols-2 gap-4">
              <div className="bg-slate-50 dark:bg-black border border-slate-200 dark:border-zinc-800/80 rounded-2xl p-4 flex flex-col justify-center relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-16 h-16 bg-orange-500/10 rounded-full blur-2xl transition-all group-hover:bg-orange-500/20"></div>
                <div className="flex items-center justify-center gap-2 mb-2">
                  <div className="bg-orange-100 dark:bg-orange-500/20 p-1.5 rounded-lg text-orange-600 dark:text-orange-400 border border-orange-200 dark:border-orange-500/30">
                    <Clock size={14} />
                  </div>
                  <span className="text-xs text-slate-500 dark:text-zinc-400 font-bold uppercase tracking-wider">Pending</span>
                </div>
                <span className="text-3xl font-black text-slate-900 dark:text-white text-center">{requests.length}</span>
              </div>

              <div className="bg-slate-50 dark:bg-black border border-slate-200 dark:border-zinc-800/80 rounded-2xl p-4 flex flex-col justify-center relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-16 h-16 bg-emerald-500/10 rounded-full blur-2xl transition-all group-hover:bg-emerald-500/20"></div>
                <div className="flex items-center justify-center gap-2 mb-2">
                  <div className="bg-emerald-100 dark:bg-emerald-500/20 p-1.5 rounded-lg text-emerald-600 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-500/30">
                    <CheckCircle2 size={14} />
                  </div>
                  <span className="text-xs text-slate-500 dark:text-zinc-400 font-bold uppercase tracking-wider">Done</span>
                </div>
                <span className="text-3xl font-black text-slate-900 dark:text-white text-center">{doneCount}</span>
              </div>
            </div>
          </div>
        </div>

        <div>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-3">
            <div className="w-2 h-6 bg-blue-600 dark:bg-blue-500 rounded-full"></div>
            Active Engagement
          </h2>
          {!activeJob ? (
            <div className="bg-white dark:bg-[#0c0c0c] rounded-2xl p-10 border border-dashed border-slate-300 dark:border-zinc-800 flex flex-col items-center justify-center text-center">
              <div className="bg-slate-50 dark:bg-zinc-900 p-4 rounded-2xl mb-4 border border-slate-200 dark:border-zinc-800 shadow-inner">
                <Wrench className="text-slate-400 dark:text-zinc-600 h-8 w-8" />
              </div>
              <h3 className="text-slate-800 dark:text-zinc-300 font-bold text-lg">No Active Jobs</h3>
              <p className="text-slate-500 dark:text-zinc-500 text-sm mt-1 max-w-sm">
                You are currently on standby. Accept a request from the board below to begin.
              </p>
            </div>
          ) : (
            <div className="animate-in fade-in zoom-in-95 duration-500">
              <Card className="border border-slate-200 dark:border-zinc-800 shadow-2xl bg-white dark:bg-[#0c0c0c] overflow-hidden w-full rounded-2xl relative">
                <div className="absolute top-0 left-0 w-1 h-full bg-blue-600 dark:bg-blue-500 shadow-[0_0_15px_rgba(37,99,235,0.8)]"></div>
                <div className="p-5 sm:p-6 ml-2">
                  <div className="flex flex-col md:flex-row justify-between items-start mb-6 gap-4">
                    <div className="flex items-start gap-4">
                      <div className="bg-blue-50 dark:bg-blue-500/10 border border-blue-200 dark:border-blue-500/20 p-3 rounded-xl shrink-0">
                        <Zap className="text-blue-600 dark:text-blue-400 h-6 w-6" />
                      </div>
                      <div className="flex flex-col gap-2">
                        <h3 className="font-black text-xl text-slate-900 dark:text-zinc-100 leading-tight">
                          {activeJob.problem_details}
                        </h3>
                        <div className="flex flex-wrap items-center gap-3">
                          <span className="inline-flex items-center gap-1.5 bg-blue-50 dark:bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-200 dark:border-blue-500/20 text-[10px] px-2.5 py-1 rounded-md font-bold tracking-widest uppercase">
                            <span className="h-1.5 w-1.5 rounded-full bg-blue-600 dark:bg-blue-400 animate-pulse"></span>
                            In Progress
                          </span>
                          {isUnder30Mins && (
                            <span className="bg-amber-50 dark:bg-amber-500/10 border border-amber-200 dark:border-amber-500/20 text-amber-700 dark:text-amber-400 text-[11px] px-3 py-1 rounded-md flex items-center gap-1.5 font-medium">
                              <Info size={13} className="shrink-0" />
                              Cancellation window open (30m)
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-slate-50 dark:bg-black p-4 rounded-xl mb-6 border border-slate-200 dark:border-zinc-800 shadow-inner">
                    <div className="flex items-start gap-3 p-2">
                      <MapPin size={20} className="text-slate-400 dark:text-zinc-500 mt-1 shrink-0" />
                      <div>
                        <p className="text-xs font-bold text-slate-500 dark:text-zinc-400 uppercase tracking-wider mb-1">
                          Location Details
                        </p>
                        <p className="text-sm text-slate-800 dark:text-zinc-200 font-medium mb-1">
                          {activeJob.district}, {activeJob.thana} {activeJob.area ? `, ${activeJob.area}` : ""}
                        </p>
                        {isUnder30Mins ? (
                          <div className="flex items-center gap-1.5 mt-2 text-slate-500 dark:text-zinc-500 bg-slate-200/60 dark:bg-zinc-900 border border-slate-300 dark:border-zinc-800 rounded px-2 py-1 w-fit">
                            <Lock size={12} />
                            <span className="text-xs font-semibold">Exact address locked (30m)</span>
                          </div>
                        ) : (
                          <p className="text-sm text-slate-600 dark:text-zinc-400 mt-1 bg-white dark:bg-zinc-900 p-2 rounded border border-slate-200 dark:border-zinc-800">{activeJob.address}</p>
                        )}
                      </div>
                    </div>

                    <div className="flex items-start gap-3 p-2">
                      <Phone size={20} className="text-slate-400 dark:text-zinc-500 mt-1 shrink-0" />
                      <div>
                        <p className="text-xs font-bold text-slate-500 dark:text-zinc-400 uppercase tracking-wider mb-1">
                          Client Contact
                        </p>
                        {isUnder30Mins ? (
                          <div className="flex items-center gap-1.5 mt-2 text-slate-500 dark:text-zinc-500 bg-slate-200/60 dark:bg-zinc-900 border border-slate-300 dark:border-zinc-800 rounded px-2 py-1 w-fit">
                            <Lock size={12} />
                            <span className="text-xs font-semibold">Contact locked (30m)</span>
                          </div>
                        ) : (
                          <div className="bg-white dark:bg-zinc-900 p-2 rounded border border-slate-200 dark:border-zinc-800 mt-1">
                            <p className="text-sm font-bold text-slate-900 dark:text-zinc-200">
                              {activeJob.phone_number}
                            </p>
                            <p className="text-xs font-medium text-slate-600 dark:text-zinc-400 mt-0.5">
                              {activeJob.full_name}
                            </p>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row items-center justify-end gap-3 pt-4 border-t border-slate-200 dark:border-zinc-800">
                    {activeJob.latitude && activeJob.longitude && (
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setIsMapModalOpen(true)}
                        className="border-slate-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-slate-700 dark:text-zinc-300 hover:bg-slate-100 dark:hover:bg-zinc-800 hover:text-slate-900 dark:hover:text-white w-full sm:w-auto flex items-center gap-2 h-10 rounded-lg"
                      >
                        <Map size={16} /> View Map
                      </Button>
                    )}
                    {isUnder30Mins && (
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => openCancelModal(activeJob.job_id)}
                        className="border-red-200 dark:border-red-500/30 bg-red-50 dark:bg-red-500/5 text-red-600 dark:text-red-400 hover:bg-red-100 dark:hover:bg-red-500/10 w-full sm:w-auto flex items-center gap-2 h-10 rounded-lg"
                      >
                        <XCircle size={16} /> Abort
                      </Button>
                    )}
                    <Button
                      size="sm"
                      onClick={() => openCompleteModal(activeJob.job_id)}
                      className="bg-emerald-600 hover:bg-emerald-500 text-white w-full sm:w-auto flex items-center gap-2 h-10 rounded-lg shadow-md font-bold px-6"
                    >
                      <CheckCircle2 size={18} /> Mark Completed
                    </Button>
                  </div>
                </div>
              </Card>
            </div>
          )}
        </div>

        <section id="provider-new-jobs" className="pt-4">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-3">
              <div className="w-2 h-6 bg-slate-400 dark:bg-zinc-600 rounded-full"></div>
              Request Board
            </h2>
            {requests.length > 0 && (
              <span className="bg-blue-50 dark:bg-blue-500/10 text-blue-600 dark:text-blue-400 text-xs font-bold px-3 py-1 rounded-md border border-blue-200 dark:border-blue-500/20 shadow-sm flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-blue-600 dark:bg-blue-500 animate-ping"></span>
                {requests.length} Pending
              </span>
            )}
          </div>

          {requests.length === 0 ? (
            <div className="bg-white dark:bg-[#0c0c0c] rounded-2xl p-12 border border-dashed border-slate-300 dark:border-zinc-800 flex flex-col items-center justify-center text-center">
              <div className="bg-slate-50 dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 p-5 rounded-2xl mb-4 shadow-inner">
                <ClipboardList className="text-slate-400 dark:text-zinc-600 h-10 w-10" />
              </div>
              <h3 className="text-slate-800 dark:text-zinc-300 font-bold text-lg tracking-wide">Board is Clear</h3>
              <p className="text-slate-500 dark:text-zinc-500 mt-2 max-w-sm text-sm">
                System is monitoring for new nearby service requests. They will appear here automatically.
              </p>
            </div>
          ) : (
            <div className="flex flex-col gap-4 w-full">
              {requests.map((request: any) => (
                <JobRequestCard key={request.job_id} request={request} onAcceptJob={handleAcceptJob} />
              ))}
            </div>
          )}
        </section>

      </main>

      <Dialog open={isCancelModalOpen} onOpenChange={setIsCancelModalOpen}>
        <DialogContent className="sm:max-w-[425px] bg-white dark:bg-zinc-950 border border-slate-200 dark:border-zinc-800 text-slate-900 dark:text-zinc-100 shadow-2xl rounded-2xl">
          <DialogHeader>
            <DialogTitle className="text-xl font-bold text-slate-900 dark:text-white">Cancel Operation</DialogTitle>
          </DialogHeader>
          <div className="py-4">
            <label className="block text-sm font-bold mb-3 text-slate-700 dark:text-zinc-300">
              Reason for abort <span className="text-red-500">*</span>
            </label>
            <textarea
              className="w-full rounded-xl border border-slate-300 dark:border-zinc-800 p-4 text-sm min-h-[120px] bg-slate-50 dark:bg-[#0c0c0c] text-slate-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-red-500 focus:border-red-500 placeholder:text-slate-400 dark:placeholder:text-zinc-600 transition-all"
              placeholder="State your reason clearly..."
              value={cancelReason}
              onChange={(e) => setCancelReason(e.target.value)}
            />
          </div>
          <DialogFooter className="gap-2 sm:gap-0">
            <Button variant="outline" onClick={() => setIsCancelModalOpen(false)} className="rounded-lg border-slate-300 dark:border-zinc-700 hover:bg-slate-100 dark:hover:bg-zinc-800 text-slate-700 dark:text-zinc-300">
              Back
            </Button>
            <Button variant="destructive" onClick={handleConfirmCancelJob} className="rounded-lg bg-red-600 hover:bg-red-500 font-bold shadow-md">
              Confirm Abort
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={isCompleteModalOpen} onOpenChange={setIsCompleteModalOpen}>
        <DialogContent className="sm:max-w-[425px] bg-white dark:bg-zinc-950 border border-slate-200 dark:border-zinc-800 text-slate-900 dark:text-zinc-100 shadow-2xl rounded-2xl">
          <DialogHeader>
            <DialogTitle className="text-xl font-bold text-slate-900 dark:text-white">Finalize Job</DialogTitle>
          </DialogHeader>
          <div className="py-6 flex flex-col items-center text-center gap-4">
            <div className="bg-emerald-50 dark:bg-emerald-500/10 p-4 rounded-full border border-emerald-200 dark:border-emerald-500/20">
              <CheckCircle2 className="h-10 w-10 text-emerald-600 dark:text-emerald-500" />
            </div>
            <p className="text-slate-700 dark:text-zinc-300 font-medium text-lg">Confirm completion of this service?</p>
          </div>
          <DialogFooter className="gap-2 sm:gap-0">
            <Button variant="outline" onClick={() => setIsCompleteModalOpen(false)} className="rounded-lg border-slate-300 dark:border-zinc-700 hover:bg-slate-100 dark:hover:bg-zinc-800 text-slate-700 dark:text-zinc-300">
              Cancel
            </Button>
            <Button
              className="bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg font-bold shadow-md"
              onClick={handleConfirmCompleteJob}
            >
              Verify Complete
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={isMapModalOpen} onOpenChange={setIsMapModalOpen}>
        <DialogContent className="sm:max-w-[800px] md:max-w-4xl p-0 overflow-hidden rounded-[2rem] border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 flex flex-col h-[85vh] shadow-2xl">
          <div className="relative flex-1 w-full bg-slate-100 dark:bg-[#0a0a0a] z-0">
            {activeJob && activeJob.latitude && activeJob.longitude ? (
              <JobLocationMap
                latitude={activeJob.latitude}
                longitude={activeJob.longitude}
                address={mapDisplayAddress}
                spLatitude={spAddress?.latitude ? Number(spAddress.latitude) : undefined}
                spLongitude={spAddress?.longitude ? Number(spAddress.longitude) : undefined}
                isInfoHidden={isUnder30Mins}
              />
            ) : (
              <div className="h-full flex flex-col items-center justify-center text-slate-400 dark:text-zinc-600 gap-4">
                <MapPin size={48} className="opacity-50" />
                <p className="font-bold text-lg tracking-wide">Coordinates Unavailable</p>
              </div>
            )}
          </div>
          <div className="p-5 bg-white dark:bg-zinc-950 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-slate-200 dark:border-zinc-800 shrink-0 z-10">
            <div className="flex items-center gap-4 w-full sm:w-auto">
              <div className="bg-blue-50 dark:bg-blue-500/10 p-3 rounded-xl text-blue-600 dark:text-blue-400 border border-blue-200 dark:border-blue-500/20">
                <MapPin size={24} />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-[10px] font-bold text-slate-500 dark:text-zinc-500 uppercase tracking-widest mb-0.5">Target Location</p>
                <div className="text-sm font-bold text-slate-900 dark:text-zinc-200">
                  <span className="line-clamp-2">{mapDisplayAddress}</span>
                </div>
              </div>
            </div>
            <Button
              onClick={() => setIsMapModalOpen(false)}
              className="bg-slate-900 hover:bg-slate-800 dark:bg-white dark:hover:bg-zinc-200 text-white dark:text-black font-bold px-8 rounded-xl w-full sm:w-auto"
            >
              Close Radar
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}