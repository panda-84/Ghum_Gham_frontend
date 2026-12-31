
"use client";

import Image from "next/image";
import { useState, useEffect } from "react";
import { Playfair_Display, Poppins } from "next/font/google";

const playfair = Playfair_Display({
    subsets: ["latin"],
    weight: ["400", "500", "600", "700"],
});

const poppins = Poppins({
    subsets: ["latin"],
    weight: ["300", "400", "500", "600"],
});


const images = [
    "/images/img1.jpg",
    "/images/img11.jpg",
    "/images/img3.jpg",
    "/images/img4.jpg",
    "/images/img5.jpg",
    "/images/img6.jpg",
    "/images/img7.jpg",
    "/images/img8.jpg",
    "/images/img9.jpg",
    "/images/img10.jpg",
    "/images/img14.jpg",
    "/images/img13.jpg",
    "/images/img12.jpg",
    "/images/img15.jpg",

];


export default function Left() {
    const [currentImage, setCurrentImage] = useState(0);

    // Automatically change image every 5 seconds
    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentImage((prev) => (prev + 1) % images.length);
        }, 5000);

        return () => clearInterval(interval);
    }, []);

    return (
        <div className="relative hidden min-h-screen w-full overflow-hidden md:block">

            {/* Background Image Slider */}
            {images.map((image, index) => (
                <Image
                    key={image}
                    src={image}
                    alt="Beautiful landscapes of Nepal"
                    fill
                    priority={index === 0}
                    sizes="50vw"
                    className={`object-cover transition-all duration-[1500ms] ease-in-out ${
                        currentImage === index
                            ? "scale-105 opacity-100"
                            : "scale-100 opacity-0"
                    }`}
                />
            ))}

            {/* Cinematic Dark Overlay */}
            <div className="absolute inset-0 z-[1] bg-gradient-to-t from-black/80 via-black/25 to-black/10" />

            {/* Main Content */}
            <div className="absolute inset-0 z-10 flex flex-col justify-center px-12 lg:px-16">

                {/* Top Label */}
                <div className={`${poppins.className} mb-6 flex items-center gap-3`}>
                    <span className="h-px w-10 bg-amber-400" />
                    <span className="text-xs font-medium uppercase tracking-[0.35em] text-amber-300">
                        Join the Journey
                    </span>
                </div>

                {/* Heading */}
                <h1
                    className={`${playfair.className} max-w-xl text-5xl font-medium leading-[1.15] tracking-tight text-white lg:text-6xl xl:text-7xl`}
                >
                    Your Story,
                    <br />
                    <span className="inline-block bg-gradient-to-r from-amber-200 via-yellow-100 to-amber-400 bg-clip-text pb-2 italic text-transparent">
                        Your Nepal.
                    </span>
                </h1>

                {/* Description */}
                <p
                    className={`${poppins.className} mt-6 max-w-md text-sm font-light leading-7 text-white/85 lg:text-base`}
                >
                    Create your account and unlock unforgettable
                    adventures, hidden destinations, and beautiful
                    experiences across Nepal with GhumGham.
                </p>

                {/* Slide Indicators */}
                <div className="mt-9 flex items-center gap-4">
                    <div className="flex items-center gap-2">
                        {images.map((_, index) => (
                            <button
                                key={index}
                                type="button"
                                onClick={() => setCurrentImage(index)}
                                aria-label={`Show image ${index + 1}`}
                                aria-pressed={currentImage === index}
                                className={`h-1 rounded-full transition-all duration-500 ${
                                    currentImage === index
                                        ? "w-10 bg-amber-300"
                                        : "w-4 bg-white/40 hover:bg-white/80"
                                }`}
                            />
                        ))}
                    </div>

                    <span
                        className={`${poppins.className} text-xs tracking-[0.2em] text-white/70`}
                    >
                        0{currentImage + 1} / 0{images.length}
                    </span>
                </div>

                {/* Bottom Caption */}
                <div
                    className={`${poppins.className} absolute bottom-8 left-12 right-8 flex items-center justify-between text-xs text-white/60 lg:left-16`}
                >
                    <span className="tracking-widest">
                        GHUMGHAM — YOUR JOURNEY BEGINS HERE
                    </span>

                    <span className="hidden tracking-wider lg:block">
                        EXPLORE · DREAM · DISCOVER
                    </span>
                </div>
            </div>
        </div>
    );
}
