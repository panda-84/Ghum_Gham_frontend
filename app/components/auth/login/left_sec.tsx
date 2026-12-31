
import Image from "next/image";

export default function Left() {
    return (
        <div className="relative hidden min-h-screen w-full overflow-hidden md:block">

            {/* Background Image */}
            <Image
                src="/images/img1.jpg"
                alt="Beautiful mountains of Nepal"
                fill
                priority
                sizes="50vw"
                className="object-cover"
            />

            {/* Text Overlay */}
            <div className="absolute left-12 top-1/2 z-10 -translate-y-1/2 text-white">
                <h1 className="text-4xl font-bold">
                    Discover the
                    <br />
                    Beauty of Nepal
                </h1>
            </div>

        </div>
    );
}
