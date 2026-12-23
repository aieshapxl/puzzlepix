import { Download, RefreshCw, Sparkles } from "lucide-react";

const Result = ({ image, onPlayAgain }) => {
  const handleDownload = () => {
    const photo = new Image();
    photo.crossOrigin = "anonymous";

    photo.onload = () => {
      const canvas = document.createElement("canvas");
      const ctx = canvas.getContext("2d");

      const photoWidth = 880;
      const photoHeight = 660;
      const padding = 24;
      const bottomPadding = 100;

      canvas.width = photoWidth + padding * 2;
      canvas.height = photoHeight + padding + bottomPadding;

      ctx.fillStyle = "#fffaf4";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.drawImage(photo, padding, padding, photoWidth, photoHeight);

      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillStyle = "#78675e";
      ctx.font = "italic 42px Georgia";

      ctx.fillText(
        "a little christmas memory.",
        canvas.width / 2,
        photoHeight + padding + bottomPadding / 2,
      );

      const link = document.createElement("a");
      link.download = "puzzlepix-memory.png";
      link.href = canvas.toDataURL("image/png");

      link.click();
    };

    photo.onerror = () => {
      console.error("unable to create the polaroid download.");
    };

    photo.src = image;
  };

  return (
    <section className="flex min-h-[calc(100svh-190px)] w-full items-center justify-center px-8 py-5 sm:px-12">
      <div className="grid w-full max-w-[1320px] items-center gap-10 lg:grid-cols-[1fr_minmax(0,620px)_1fr] lg:gap-14">
        <div className="flex flex-col items-start">
          <div className="mb-4 flex items-center gap-2 text-[#963f4b]">
            <Sparkles size={12} strokeWidth={1.5} />
            <span className="text-[8px] uppercase tracking-[0.25em]">
              the holiday edition
            </span>
          </div>

          <h1 className="font-serif text-4xl italic leading-[1.05] text-[#354b40] sm:text-5xl">
            a picture,
            <span className="block">reassembled.</span>
          </h1>

          <div className="mt-5 h-px w-12 bg-[#963f4b]/50" />

          <p className="mt-4 max-w-[190px] text-[10px] leading-6 text-[#78675e]">
            every little piece has found its place. your moment is whole again.
          </p>

          <span className="mt-8 font-serif text-sm italic text-[#963f4b]">
            every picture has a puzzle.
          </span>
        </div>

        <div className="relative mx-auto w-full max-w-[620px]">
          <div className="absolute -right-3 -top-5 z-10 flex size-[58px] items-center justify-center rounded-full border border-[#d8c8bc] bg-[#f4eee7] shadow-sm">
            <span className="font-serif text-xs italic text-[#963f4b]">
              saved!
            </span>
          </div>

          <div className="mx-auto w-fit -rotate-2 border border-[#e8dfd5] bg-[#fffaf4] p-3 pb-12 shadow-[0_12px_35px_rgba(65,48,40,0.18)] transition-transform duration-500 hover:rotate-0">
            <img
              src={image}
              alt="completed puzzle photograph"
              className="aspect-[4/3] w-[min(55vw,440px)] object-cover"
            />

            <p className="mt-3 text-center font-serif text-lg italic tracking-wide text-[#78675e]">
              little keepsake.
            </p>
          </div>

          <div className="mt-5 flex items-center justify-between px-1">
            <span className="font-serif text-xs italic text-[#927d70]">
              puzzlepix studio
            </span>
            <span className="text-[8px] uppercase tracking-[0.2em] text-[#927d70]">
              memory no. 001
            </span>
          </div>
        </div>

        <div className="flex flex-col items-start lg:pl-6">
          <span className="font-serif text-3xl italic text-[#963f4b]">
            complete<span className="text-[#b9a9a0]">.</span>
          </span>

          <p className="mt-3 text-[8px] uppercase tracking-[0.2em] text-[#354b40]">
            beautifully done
          </p>

          <p className="mt-2 max-w-[180px] text-[10px] leading-5 text-[#927d70]">
            all nine pieces are back where they belong. keep this little memory.
          </p>

          <button
            onClick={handleDownload}
            className="mt-7 flex items-center gap-2 bg-[#354b40] px-5 py-3.5 text-[8px] uppercase tracking-[0.16em] text-[#fffaf4] transition hover:bg-[#963f4b]"
          >
            <Download size={13} />
            download photograph
          </button>

          <button
            onClick={onPlayAgain}
            className="mt-3 flex items-center gap-2 border-b border-[#963f4b]/40 pb-2 text-[8px] uppercase tracking-[0.16em] text-[#963f4b] transition hover:border-[#354b40] hover:text-[#354b40]"
          >
            <RefreshCw size={12} />
            play again
          </button>

          <div className="mt-9 border-l border-[#963f4b]/40 pl-3">
            <p className="font-serif text-base italic text-[#354b40]">
              keep the moment.
            </p>
            <p className="mt-1 text-[9px] text-[#927d70]">
              the little things matter.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Result;
