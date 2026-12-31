
import Image from "next/image";

export default function Left() {
  return (
    <div className="relative hidden min-h-screen w-full overflow-hidden md:block">
      <Image
        src="/images/img6.jpg"
        alt="Beautiful mountains of Nepal"
        fill
        priority
        sizes="50vw"
        className="object-cover"
      />

      <div className="absolute inset-0 bg-black/20" />

      <div className="absolute left-12 top-1/2 z-10 -translate-y-1/2 text-white">
        <h1 className="text-4xl font-bold leading-tight">
          Discover the
          <br />
          Beauty of Nepal
        </h1>
        <p className="mt-4 max-w-sm text-lg">
          Create your account and start exploring Nepal with GhumGham.
        </p>
      </div>
    </div>
  );
}
