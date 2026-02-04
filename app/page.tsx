import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#F5F0F0] pb-24">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="text-center py-10 px-5">
          <div className="inline-flex items-center justify-center gap-3 mb-2">
            <Image
              src="/assets/h-icon.png"
              alt="Girl Hinge"
              width={40}
              height={40}
              className="w-10 h-10"
            />
            <h1 className="text-4xl md:text-5xl font-bold text-black tracking-tight">
              Girl Hinge
            </h1>
          </div>
          <p className="text-lg text-black/60 font-medium mt-2">
            see life on the other side
          </p>
        </div>
      </header>

      {/* Content */}
      <main className="max-w-[420px] mx-auto px-5 py-8">
        <div className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all hover:-translate-y-0.5 duration-200 mb-6 animate-fadeInUp">
          <Image
            src="/assets/chat-screenshot.jpg"
            alt="Girl Hinge Chat Example"
            width={420}
            height={896}
            className="w-full h-auto"
            priority
          />
        </div>
      </main>

      {/* Sticky Footer Button */}
      <div className="fixed bottom-0 left-0 right-0 bg-gradient-to-t from-white via-white to-transparent p-5 pb-8 z-50">
        <a
          href="https://apps.apple.com/us/app/appstar-your-life/id6755724457"
          className="flex flex-col items-center gap-0.5 w-full max-w-[420px] mx-auto bg-[#734066] text-white rounded-[26px] px-6 py-4 shadow-lg shadow-[#734066]/30 hover:bg-[#67295F] hover:shadow-xl hover:shadow-[#734066]/40 hover:-translate-y-0.5 active:scale-[0.98] transition-all duration-200"
        >
          <span className="text-[17px] font-semibold tracking-wide">
            Try it now
          </span>
          <span className="text-[13px] font-normal opacity-90 tracking-wide">
            live on appstar
          </span>
        </a>
      </div>
    </div>
  );
}
