import { useContext, useEffect } from "react";
import { Camera, RotateCcw, X, Check, RefreshCw, Sparkles } from "lucide-react";
import { useNavigate } from "react-router";
import { MyCamera } from "../context/MyCamera";

const CameraSection = () => {
  const navigate = useNavigate();

  const {
    videoRef,
    cameraReady,
    capturedImage,
    error,
    startCamera,
    stopCamera,
    capturePhoto,
    retakePhoto,
    resetCamera,
    confirmPhoto,
  } = useContext(MyCamera);

  useEffect(() => {
    if (!capturedImage) startCamera();

    return () => stopCamera();
  }, []);

  const handleClose = () => {
    resetCamera();
    navigate("/");
  };

  const handleConfirm = () => {
    const image = confirmPhoto();

    if (image) {
      
      navigate("/puzzle", {
        state: {image}
      })
    }
  };

  return (
    <section className="mx-auto flex min-h-[calc(100svh-96px)] w-full max-w-[1380px] items-center justify-center px-6 py-8 sm:px-10 lg:px-16">
      <div className="grid w-full max-w-6xl items-center gap-8 lg:grid-cols-[180px_minmax(0,620px)_180px] lg:justify-between lg:gap-8">
        {/* left side */}
        <div className="flex flex-row items-center justify-between gap-4 lg:flex-col lg:items-start lg:justify-center">
          <div>
            <div className="mb-3 flex items-center gap-2 text-[#963f4b]">
              <Sparkles size={13} />
              <span className="text-[9px] uppercase tracking-[0.2em]">
                your little moment
              </span>
            </div>

            <span className="font-serif text-3xl italic text-[#963f4b]">
              01
            </span>

            <p className="mt-2 text-[9px] uppercase tracking-[0.2em] text-[#354b40]">
              frame your moment
            </p>

            <p className="mt-1 hidden text-[10px] leading-5 text-[#927d70] lg:block">
              find your light and capture something lovely.
            </p>
          </div>

          <button
            onClick={handleClose}
            className="flex shrink-0 items-center gap-2 text-[9px] uppercase tracking-[0.16em] text-[#927d70] transition hover:text-[#963f4b] lg:mt-8"
          >
            <X size={14} />
            leave camera
          </button>
        </div>

        {/* centred camera */}
        <div className="relative mx-auto w-full max-w-[620px]">
          <div className="absolute -right-3 -top-4 z-10 rounded-full border border-[#d8c8bc] bg-[#e9ded5] px-4 py-2.5 shadow-md">
            <span className="font-serif text-xs italic text-[#963f4b]">
              say cheese!
            </span>
          </div>

          <div className="border border-[#d6c7bd] bg-[#e9ded5] p-2.5 shadow-[0_20px_55px_rgba(53,45,40,0.13)] sm:p-3">
            <div className="relative aspect-[4/3] overflow-hidden bg-[#514b45]">
              {capturedImage ? (
                <img
                  src={capturedImage}
                  alt="your captured photograph"
                  className="h-full w-full object-cover"
                />
              ) : (
                <video
                  ref={videoRef}
                  autoPlay
                  muted
                  playsInline
                  className="h-full w-full -scale-x-100 object-cover"
                  style={{
                    filter:
                      "grayscale(100%) sepia(18%) contrast(85%) brightness(108%) blur(0.35px)",
                  }}
                />
              )}

              {!cameraReady && !capturedImage && !error && (
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 text-[#fffaf4]">
                  <RefreshCw size={20} className="animate-spin" />
                  <span className="text-[9px] uppercase tracking-[0.2em]">
                    finding your light...
                  </span>
                </div>
              )}

              {error && (
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-[#354b40] px-8 text-center text-[#fffaf4]">
                  <Camera size={25} />
                  <p className="max-w-sm text-xs leading-6">{error}</p>
                  <button
                    onClick={startCamera}
                    className="border-b border-[#d9c9c2] pb-1 text-[9px] uppercase tracking-[0.2em]"
                  >
                    try again
                  </button>
                </div>
              )}

              {cameraReady && !capturedImage && (
                <div className="pointer-events-none absolute inset-0">
                  <div className="absolute inset-6 border border-white/20" />
                  <div className="absolute bottom-4 left-4 text-[8px] uppercase tracking-[0.2em] text-white/70">
                    puzzlepix studio
                  </div>
                </div>
              )}
            </div>

            <div className="flex items-center justify-between px-2 pb-1 pt-3">
              <span className="font-serif text-base italic text-[#354b40]">
                {capturedImage
                  ? "a moment captured."
                  : "the perfect little frame."}
              </span>

              <span className="text-[8px] uppercase tracking-[0.2em] text-[#927d70]">
                {capturedImage ? "ready to reveal" : "live preview"}
              </span>
            </div>
          </div>
        </div>

        {/* right side controls */}
        <div className="flex flex-row items-center justify-between gap-5 lg:flex-col lg:items-start lg:justify-center">
          <div>
            <span className="font-serif text-3xl italic text-[#963f4b]">
              02
            </span>

            <p className="mt-2 text-[9px] uppercase tracking-[0.2em] text-[#354b40]">
              {capturedImage ? "happy with this one?" : "ready when you are"}
            </p>

            <p className="mt-1 hidden text-[10px] leading-5 text-[#927d70] lg:block">
              {capturedImage
                ? "retake it or use this photograph."
                : "take your time. there's no rush."}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 lg:mt-8 lg:flex-col lg:items-stretch">
            {capturedImage ? (
              <>
                <button
                  onClick={retakePhoto}
                  className="flex items-center justify-center gap-2 border border-[#b9a9a0] px-4 py-3 text-[9px] uppercase tracking-[0.14em] text-[#78675e] transition hover:bg-[#e9ded5]"
                >
                  <RotateCcw size={13} />
                  retake
                </button>

                <button
                  onClick={handleConfirm}
                  className="flex items-center justify-center gap-2 bg-[#354b40] px-4 py-3 text-[9px] uppercase tracking-[0.14em] text-[#fffaf4] transition hover:bg-[#963f4b]"
                >
                  <Check size={14} />
                  use photo
                </button>
              </>
            ) : (
              <button
                onClick={capturePhoto}
                disabled={!cameraReady}
                className="flex items-center justify-center gap-2 bg-[#354b40] px-4 py-3.5 text-[9px] uppercase tracking-[0.14em] text-[#fffaf4] transition hover:bg-[#963f4b] disabled:cursor-not-allowed disabled:opacity-40"
              >
                <Camera size={15} />
                capture
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default CameraSection;

