import { FaTwitter, FaInstagram, FaLinkedin, FaCcVisa, FaCcMastercard, FaFacebook } from "react-icons/fa";
interface MenuItem {
  title: string;
  links: {
    text: string;
    url?: string;
  }[];
}

interface FooterProps {
  logo?: {
    url: string;
    src: string;
    alt: string;
    title: string;
  };
  tagline?: string;
  menuItems?: MenuItem[];
  copyright?: string;
  bottomLinks?: {
    text: string;
    url: string;
  }[];
}

export default function Footer({
  logo = {
    src: "",
    alt: "Nirvor Logo",
    title: "Nirvor",
    url: "/",
  },
  tagline = "Your trusted partner for verified drivers, maids, and security guards.",
  menuItems = [
    {
      title: "Our Services",
      links: [
        { text: "Professional Driver" },
        { text: "Trusted Home Maid" },
        { text: "Security Guard" },
      ],
    },
    {
      title: "Company",
      links: [{ text: "About Us" }, { text: "Contact" }, { text: "Careers" }],
    },
    {
      title: "Resources",
      links: [{ text: "Help & FAQ" }, { text: "Privacy Policy" }],
    },
    {
      title: "Join Nirvor",
      links: [{ text: "Become a Professional" }, { text: "Download App" }],
    },
  ],
  copyright = "© 2024 Nirvor. All rights reserved.",
  bottomLinks = [{ text: "Terms & Conditions", url: "/terms-and-conditions" }],
}: FooterProps) {
  return (
    <footer className="pt-16 pb-8 bg-gray-50 dark:bg-gray-950 text-gray-600 dark:text-gray-400 border-t border-gray-200 dark:border-gray-800 transition-colors duration-300">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="grid grid-cols-2 gap-8 lg:grid-cols-12">
          <div className="col-span-2 lg:col-span-4">

            <div className="flex items-center gap-x-3 lg:justify-start w-fit">
              <img
                src="https://iymhlvwihwmotvteltsu.supabase.co/storage/v1/object/public/images/Nirvor_Logo.webp"
                alt="Nirvor Logo"
                className="w-9 h-9 object-contain"
              />
              <span className="text-2xl font-black text-black dark:text-white tracking-tight flex items-baseline">
                {logo.title}<span className="text-blue-500">.</span>
              </span>
            </div>
            <p className="mt-4 font-medium max-w-xs text-sm leading-relaxed">{tagline}</p>

            <div className="flex mt-6 space-x-4">
              <div className="text-gray-400 dark:text-gray-500">
                <FaFacebook size={20} />
                <span className="sr-only">Facebook</span>
              </div>
              <div className="text-gray-400 dark:text-gray-500">
                <FaTwitter size={20} />
                <span className="sr-only">Twitter</span>
              </div>
              <div className="text-gray-400 dark:text-gray-500">
                <FaInstagram size={20} />
                <span className="sr-only">Instagram</span>
              </div>
              <div className="text-gray-400 dark:text-gray-500">
                <FaLinkedin size={20} />
                <span className="sr-only">LinkedIn</span>
              </div>
            </div>
          </div>

          {menuItems.map((section, sectionIdx) => (
            <div key={sectionIdx} className="col-span-1 lg:col-span-2">
              <h3 className="mb-4 font-bold text-gray-900 dark:text-white">{section.title}</h3>
              <ul className="space-y-3 text-sm">
                {section.links.map((link, linkIdx) => (
                  <li key={linkIdx} className="font-medium text-gray-500 dark:text-gray-400">
                    <span>{link.text}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col-reverse justify-between gap-6 border-t border-gray-200 dark:border-gray-800 pt-8 text-sm font-medium md:flex-row md:items-center">
          <div className="text-center md:text-left">
            <p>{copyright}</p>
            <ul className="flex gap-4 justify-center md:justify-start mt-2">
              {bottomLinks.map((link, linkIdx) => (
                <li key={linkIdx} className="text-gray-500 dark:text-gray-400">
                  <span>{link.text}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex justify-center items-center gap-3 text-gray-400 dark:text-gray-500">
            <span className="hidden text-sm md:block font-medium">We accept:</span>
            <FaCcVisa size={28} />
            <FaCcMastercard size={28} />
            <div className="bg-white p-1 rounded border border-gray-100">
              <img
                src="https://iymhlvwihwmotvteltsu.supabase.co/storage/v1/object/public/images/bkash.webp"
                alt="bKash"
                className="h-5 object-contain"
              />
            </div>
            <div className="bg-white p-1 rounded border border-gray-100">
              <img
                src="https://iymhlvwihwmotvteltsu.supabase.co/storage/v1/object/public/images/nagad.webp"
                alt="Nagad"
                className="h-5 object-contain"
              />
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}