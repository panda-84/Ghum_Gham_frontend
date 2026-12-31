import Image from "next/image";
export default function Left() {
    return (
        <div className="flex min-h-screen">
            {/* Left Section */}
            <div className="relative hidden w-1/2 md:block">
                <Image
                    src="/images/img1.jpg"
                    alt="Login illustration"
                    fill
                    className="object-cover"
                />

                {/* Text on top of the image */}
                <div className="absolute left-10 top-10 z-10 text-white">
                    <h1 className="text-3xl font-bold">
                        Welcome Back!
                    </h1>
                    <p className="mt-2 text-lg">
                        Your journey starts here.
                    </p>
                </div>
            </div>

            {/* Right Section */}
            <div className="flex w-full items-center justify-center md:w-1/2">
                {/* Your login form goes here */}
            </div>
        </div>
    );
}