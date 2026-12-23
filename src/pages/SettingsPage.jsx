import {
  ArrowLeft,
  ArrowUpRight,
  Camera,
  Gift,
  Heart,
  Sparkles,
  TreePine,
} from "lucide-react";
import { useNavigate } from "react-router";

const SettingsPage = () => {
  const navigate = useNavigate();

  return (
    <section className="relative mx-auto flex min-h-[calc(100svh-190px)] max-w-[1380px] items-center overflow-hidden px-8 py-12 sm:px-14">
      <div className="pointer-events-none absolute right-[8%] top-[12%] rotate-[-8deg] text-[#354b40]/40">
        <TreePine size={42} strokeWidth={0.8} />
      </div>

      <div className="grid w-full items-center gap-16 lg:grid-cols-[1fr_1fr]">
        <div className="relative">
          <span className="mb-6 inline-flex items-center gap-2 text-[9px] uppercase tracking-[0.25em] text-[#963f4b]">
            <Gift size={15} strokeWidth={1.5} />a little something about us
          </span>

          <h1 className="font-serif text-6xl italic leading-[0.95] tracking-[-2px] text-[#354b40] sm:text-7xl lg:text-[88px]">
            behind the
            <span className="block text-[#963f4b]">little pieces.</span>
          </h1>

          <p className="mt-7 max-w-md text-sm leading-7 text-[#78675e]">
            puzzlepix is a little corner for turning everyday photographs into
            something playful. capture a moment, piece it together, and keep the
            finished picture close.
          </p>

          <button
            onClick={() => navigate("/")}
            className="group mt-9 flex items-center gap-3 rounded-full bg-[#354b40] px-7 py-4 text-[9px] uppercase tracking-[0.18em] text-[#fffaf4] transition-all duration-300 hover:-translate-y-1 hover:bg-[#963f4b]"
          >
            <TreePine size={16} strokeWidth={1.5} />
            back to home
            <ArrowLeft
              size={15}
              className="transition-transform duration-300 group-hover:-translate-x-1"
            />
          </button>
        </div>

        <div className="relative mx-auto w-full max-w-[490px]">
          <div className="absolute -right-5 -top-8 rotate-12 text-[#963f4b]/50">
            <Sparkles size={30} strokeWidth={0.8} />
          </div>

          <div className="absolute -bottom-8 -left-8 -rotate-12 text-[#354b40]/50">
            <TreePine size={38} strokeWidth={0.8} />
          </div>

          <div className="border-y border-[#927d70]/30 py-8">
            <div className="flex items-start gap-5">
              <span className="font-serif text-3xl italic text-[#963f4b]">
                01
              </span>
              <div>
                <h2 className="font-serif text-3xl italic text-[#354b40]">
                  capture
                </h2>
                <p className="mt-2 max-w-xs text-xs leading-6 text-[#927d70]">
                  start with a photograph of a moment you would like to keep.
                </p>
              </div>
            </div>

            <div className="my-8 ml-12 h-px bg-[#927d70]/20" />

            <div className="flex items-start gap-5">
              <span className="font-serif text-3xl italic text-[#963f4b]">
                02
              </span>
              <div>
                <h2 className="font-serif text-3xl italic text-[#354b40]">
                  piece together
                </h2>
                <p className="mt-2 max-w-xs text-xs leading-6 text-[#927d70]">
                  rearrange the scattered pieces until the photograph comes
                  together.
                </p>
              </div>
            </div>

            <div className="my-8 ml-12 h-px bg-[#927d70]/20" />

            <div className="flex items-start gap-5">
              <span className="font-serif text-3xl italic text-[#963f4b]">
                03
              </span>
              <div>
                <h2 className="font-serif text-3xl italic text-[#354b40]">
                  keep forever
                </h2>
                <p className="mt-2 max-w-xs text-xs leading-6 text-[#927d70]">
                  complete the puzzle and save your photograph as a little
                  keepsake.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-6 flex items-center justify-between">
            <span className="flex items-center gap-2 font-serif text-sm italic text-[#927d70]">
              made with a little{" "}
              <Heart size={12} className="fill-[#963f4b] text-[#963f4b]" />
            </span>
            <span className="text-[8px] uppercase tracking-[0.2em] text-[#a18e82]">
              puzzlepix studio
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SettingsPage;
