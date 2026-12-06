import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { ArrowLeft, ArrowRight } from "lucide-react";

const serviceCategories = [
  {
    categoryName: "Nirvor Core Services",
    services: [
      {
        title: "Professional Driver",
        desc: "Safe & licensed drivers",
        img: "https://iymhlvwihwmotvteltsu.supabase.co/storage/v1/object/public/images/driver.webp",
      },
      {
        title: "Trusted Home Maid",
        desc: "Trained domestic help",
        img: "https://iymhlvwihwmotvteltsu.supabase.co/storage/v1/object/public/images/housemaid.webp",
      },
      {
        title: "Security Guard",
        desc: "24/7 vigilant protection",
        img: "https://iymhlvwihwmotvteltsu.supabase.co/storage/v1/object/public/images/security.webp",
      },
    ],
  },
];

function SampleNextArrow(props: any) {
  const { className, onClick, currentSlide, slideCount, sliderWidth } = props;
  if (className?.includes("slick-disabled")) return null;
  const remainingWidth = (slideCount - currentSlide) * 340;
  if (remainingWidth <= sliderWidth) return null;

  return (
    <button
      className="absolute top-1/2 -translate-y-1/2 -right-4 z-20 w-12 h-12 flex items-center justify-center rounded-full bg-white dark:bg-gray-800 text-gray-800 dark:text-white shadow-xl border border-gray-100 dark:border-gray-700 hover:bg-blue-600 hover:text-white dark:hover:bg-blue-600 transition-all"
      onClick={onClick}
    >
      <ArrowRight size={24} />
    </button>
  );
}

function SamplePrevArrow(props: any) {
  const { className, onClick } = props;
  if (className?.includes("slick-disabled")) return null;

  return (
    <button
      className="absolute top-1/2 -translate-y-1/2 -left-4 z-20 w-12 h-12 flex items-center justify-center rounded-full bg-white dark:bg-gray-800 text-gray-800 dark:text-white shadow-xl border border-gray-100 dark:border-gray-700 hover:bg-blue-600 hover:text-white dark:hover:bg-blue-600 transition-all"
      onClick={onClick}
    >
      <ArrowLeft size={24} />
    </button>
  );
}

export default function ServiceSection() {
  const [windowWidth, setWindowWidth] = useState(typeof window !== "undefined" ? window.innerWidth : 1200);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  let sliderWidth = windowWidth - 32;
  if (windowWidth >= 1536) sliderWidth = 1440;
  else if (windowWidth >= 1280) sliderWidth = 1184;
  else if (windowWidth >= 1024) sliderWidth = 928;
  else if (windowWidth >= 768) sliderWidth = 672;
  else if (windowWidth >= 640) sliderWidth = 592;

  const settings = {
    dots: false,
    infinite: false,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    variableWidth: true,
    nextArrow: <SampleNextArrow sliderWidth={sliderWidth} />,
    prevArrow: <SamplePrevArrow />,
  };

  return (
    <div id="services" className="scroll-mt-24 py-16 bg-white dark:bg-gray-950 text-gray-900 dark:text-white w-full overflow-hidden transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12">
        {serviceCategories.map((cat, index) => {
          const totalItemsWidth = cat.services.length * 340;
          const shouldCenter = totalItemsWidth <= sliderWidth;

          return (
            <div key={index} className="mb-14 relative">
              <div className="flex flex-col items-center mb-10 text-center">
                <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight">
                  {cat.categoryName}
                </h2>
                <p className="text-gray-500 dark:text-gray-400 mt-2 text-lg">Select a service to view verified professionals.</p>
              </div>

              <div
                className={`relative ${shouldCenter
                    ? "[&_.slick-track]:!flex [&_.slick-track]:!justify-center [&_.slick-track]:!w-full [&_.slick-track]:!transform-none [&_.slick-slide]:!float-none [&_.slick-slide]:!w-[340px]"
                    : ""
                  }`}
              >
                <Slider {...settings}>
                  {cat.services.map((service, idx) => (
                    <div key={idx} className="px-3 pb-8 w-[340px]">
                      <Link
                        to="/login"
                        className="block w-full h-[380px] bg-white dark:bg-gray-900 rounded-3xl overflow-hidden shadow-[0_8px_30px_rgba(0,0,0,0.06)] dark:shadow-none transition-all duration-300 hover:-translate-y-2 border border-gray-100 dark:border-gray-800 group flex flex-col"
                      >
                        <div className="w-full h-[240px] overflow-hidden relative bg-gray-100 dark:bg-gray-800 shrink-0">
                          <img
                            src={service.img}
                            alt={service.title}
                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                          />
                        </div>
                        <div className="p-6 flex-grow flex flex-col justify-center bg-white dark:bg-gray-900">
                          <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-1 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                            {service.title}
                          </h3>
                          <p className="text-gray-500 dark:text-gray-400 text-sm font-medium">{service.desc}</p>
                        </div>
                      </Link>
                    </div>
                  ))}
                </Slider>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}