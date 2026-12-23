import { createContext, useEffect, useRef, useState } from "react";

export const MyCamera = createContext();

export const MyCameraProvider = ({ children }) => {
  const videoRef = useRef(null);
  const streamRef = useRef(null);

  const [stream, setStream] = useState(null);
  const [cameraReady, setCameraReady] = useState(false);
  const [capturedImage, setCapturedImage] = useState(null);
  const [error, setError] = useState("");

  const startCamera = async () => {
    try {
      setError("");
      setCameraReady(false);

      if (!navigator.mediaDevices?.getUserMedia) {
        throw new Error("camera access is not supported by this browser.");
      }

      streamRef.current?.getTracks().forEach((track) => track.stop());

      const cameraStream = await navigator.mediaDevices.getUserMedia({
        video: {
          facingMode: "user",
          width: { ideal: 1280 },
          height: { ideal: 960 },
        },
        audio: false,
      });

      streamRef.current = cameraStream;
      setStream(cameraStream);
    } catch (err) {
      setError(
        err.message ||
          "unable to access your camera. please check your browser permissions.",
      );
    }
  };

  useEffect(() => {
    const video = videoRef.current;

    if (!stream || !video) return;

    video.srcObject = stream;

    video
      .play()
      .then(() => setCameraReady(true))
      .catch(() => setError("unable to start the camera preview."));
  }, [stream, capturedImage]);

  const stopCamera = () => {
    streamRef.current?.getTracks().forEach((track) => track.stop());

    streamRef.current = null;
    setStream(null);
    setCameraReady(false);
  };

  const capturePhoto = () => {
    const video = videoRef.current;

    if (!video || !video.videoWidth) return;

    const canvas = document.createElement("canvas");
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;

    const context = canvas.getContext("2d");

    if (!context) return;

    context.filter =
      "grayscale(100%) sepia(18%) contrast(85%) brightness(108%) blur(0.35px)";

      context.translate(canvas.width, 0);
      context.scale(-1, 1);
      context.drawImage(video, 0, 0, canvas.width, canvas.height);

    const imageData = context.getImageData(0, 0, canvas.width, canvas.height);

    const pixels = imageData.data;

    for (let i = 0; i < pixels.length; i += 4) {
      const grain = (Math.random() - 0.5) * 18;

      pixels[i] += grain;
      pixels[i + 1] += grain;
      pixels[i + 2] += grain;
    }

    context.putImageData(imageData, 0, 0);

    setCapturedImage(canvas.toDataURL("image/jpeg", 0.92));
    stopCamera();
  };

  const retakePhoto = async () => {
    setCapturedImage(null);
    await startCamera();
  };

  const resetCamera = () => {
    stopCamera();
    setCapturedImage(null);
    setError("");
  };

  const confirmPhoto = () => capturedImage;

  useEffect(() => {
    return () => {
      streamRef.current?.getTracks().forEach((track) => track.stop());
    };
  }, []);

  return (
    <MyCamera.Provider
      value={{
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
      }}
    >
      {children}
    </MyCamera.Provider>
  );
};
