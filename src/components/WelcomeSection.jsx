import { useNavigate } from "react-router";
import { ArrowUpRight, Camera, Gift, Snowflake, Sparkles } from "lucide-react";

const WelcomeSection = () => {
  const navigate = useNavigate();

  return (
    <section className="relative flex min-h-[75vh] items-center justify-center overflow-hidden px-6 py-16">
      <div className="pointer-events-none absolute left-[8%] top-[15%] rotate-[-12deg] text-[#963f4b]/40">
        <Snowflake size={34} strokeWidth={0.8} />
      </div>

      <div className="pointer-events-none absolute right-[10%] top-[20%] rotate-[15deg] text-[#354b40]/40">
        <Sparkles size={28} strokeWidth={0.8} />
      </div>

      <div className="pointer-events-none absolute bottom-[17%] left-[15%] rotate-[12deg] text-[#927d70]/50">
        <Sparkles size={20} strokeWidth={0.8} />
      </div>

      <div className="pointer-events-none absolute bottom-[13%] right-[13%] rotate-[-10deg] text-[#963f4b]/40">
        <Gift size={30} strokeWidth={0.8} />
      </div>

      <div className="relative mx-auto grid w-full max-w-[1250px] items-center gap-12 lg:grid-cols-[1fr_0.8fr] lg:gap-20">
        <div className="flex flex-col items-start">
          <div className="mb-8 flex items-center gap-2 rounded-full border border-[#dfcfc2] bg-[#fffaf4]/60 px-4 py-2 backdrop-blur-xl">
            <Sparkles size={13} className="text-[#963f4b]" />
            <span className="text-[9px] uppercase tracking-[0.22em] text-[#927d70]">
              the little holiday edition
            </span>
          </div>

          <p className="mb-5 text-[10px] uppercase tracking-[0.3em] text-[#963f4b]">
            a moment worth keeping
          </p>

          <h1 className="font-serif text-6xl font-normal italic leading-[0.95] tracking-[-2px] text-[#354b40] sm:text-7xl lg:text-[88px]">
            every picture
            <span className="block not-italic">has a little</span>
            <span className="text-[#963f4b]">magic to unfold.</span>
          </h1>

          <p className="mt-7 max-w-md text-sm leading-7 text-[#89776e]">
            capture a little moment, piece it together, and reveal the picture
            waiting underneath.
          </p>
        </div>

        <div className="relative mx-auto flex min-h-[420px] w-full max-w-[440px] flex-col items-center justify-center">
          <div className="absolute left-5 top-8 rotate-[-12deg] text-[#963f4b]/60">
            <Snowflake size={25} strokeWidth={0.8} />
          </div>

          <div className="absolute right-8 top-16 rotate-12 text-[#354b40]/50">
            <Sparkles size={24} strokeWidth={0.8} />
          </div>

          <div className="absolute bottom-14 left-10 rotate-12 text-[#927d70]/60">
            <Gift size={26} strokeWidth={0.8} />
          </div>

          <div className="relative flex flex-col items-center text-center">
            <span className="font-serif text-[150px] italic leading-[0.8] tracking-[-12px] text-[#963f4b]/15">
              01
            </span>

            <div className="relative -mt-8">
              <p className="font-serif text-4xl italic leading-tight text-[#354b40]">
                made of
              </p>
              <p className="font-serif text-5xl italic leading-tight text-[#963f4b]">
                little moments.
              </p>
            </div>

            <div className="my-7 flex items-center gap-3">
              <span className="h-px w-10 bg-[#963f4b]/40" />
              <Sparkles size={13} className="text-[#963f4b]" />
              <span className="h-px w-10 bg-[#963f4b]/40" />
            </div>

            <button
              onClick={() => navigate("/camera")}
              className="group mt-9 flex items-center gap-4 rounded-full bg-[#354b40] px-7 py-4 text-[10px] uppercase tracking-[0.18em] text-[#fffaf4] shadow-[0_8px_25px_rgba(53,75,64,0.16)] transition-all duration-300 hover:-translate-y-1 hover:bg-[#963f4b]"
            >
              <Camera size={16} strokeWidth={1.6} />
              capture your moment
              <ArrowUpRight
                size={15}
                className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </button>
          </div>

          <div className="absolute bottom-8 right-8 rotate-[-10deg] font-serif text-4xl italic text-[#963f4b]/30">
            ✳
          </div>
        </div>
      </div>
    </section>
  );
};

export default WelcomeSection;
