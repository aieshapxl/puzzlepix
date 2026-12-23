import { Heart, Sparkles } from "lucide-react";

const Footer = () => {
  return (
    <footer className="mt-auto border-t border-[#354b40]/10 bg-[#354b40] px-8 py-5">
      <div className="mx-auto flex max-w-[1380px] flex-col items-center justify-between gap-3 sm:flex-row">
        <span className="font-serif text-xl italic tracking-[-1px] text-[#fffaf4]">
          Puzzlepix<span className="text-[#d99a9d]">.</span>
        </span>

        <div className="flex items-center gap-2 text-[10px] tracking-wide text-[#e5d9d0]">
          <Sparkles size={12} className="text-[#d99a9d]" />
          <span>little moments, lovely memories.</span>
          <Heart size={11} className="fill-[#d99a9d] text-[#d99a9d]" />
        </div>

        <span className="text-[9px] uppercase tracking-[0.15em] text-[#c6b8aa]">
          © {new Date().getFullYear()} puzzlepix
        </span>
      </div>
    </footer>
  );
};

export default Footer;
