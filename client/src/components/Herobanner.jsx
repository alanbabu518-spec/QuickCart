import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation, Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { Link } from "react-router-dom";
import ProductCard from "./ProductCard";


function HeroBanner() {

    const images = [
        "/t-shirt.jpg",
        "/nikeshoes.jpg",
        "/applewatch.jpg",
    ];

    return (
        <section className="bg-gray-50 py-16">
            <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">

                <div>
                    <h1 className="text-5xl font-bold leading-tight text-gray-900">
                        Discover Amazing Products
                    </h1>

                    <p className="mt-6 text-lg text-gray-600 leading-8">
                        Shop premium quality products with the best prices,
                        fast delivery and secure payments.
                    </p>

                    <div className="flex gap-4 mt-8">
                        <button className="bg-blue-600 hover:bg-blue-700 text-white px-7 py-3 rounded-xl font-semibold">
                            Shop Now
                        </button>

                        <button className="border border-gray-300 px-7 py-3 rounded-xl font-semibold hover:bg-gray-100">
                            Learn More
                        </button>
                    </div>
                </div>


                <Swiper
                    modules={[Autoplay, Navigation, Pagination]}
                    slidesPerView={1}
                    autoplay={{
                        delay: 3000,
                        disableOnInteraction: false,
                    }}
                    navigation
                    pagination={{ clickable: true }}
                    loop
                    className="w-full h-[500px] rounded-2xl shadow-xl"
                >
                    {images.map((img, index) => (
                        <SwiperSlide key={index}>
                            <img
                                src={img}
                                alt={`Slide ${index + 1}`}
                                className="w-full h-full object-cover"
                            />
                        </SwiperSlide>
                    ))}
                </Swiper>

            </div>
        </section>
    );
}

export default HeroBanner;