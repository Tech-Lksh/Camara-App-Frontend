import React, { useEffect, useRef } from "react";
import { uploadPhoto } from "./api";

export default function CameraScreen() {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);

  // Camera permission (ONCE)
  useEffect(() => {
    navigator.mediaDevices
      .getUserMedia({ video: true })
      .then((stream) => {
        videoRef.current.srcObject = stream;
      })
      .catch((err) => {
        alert("Camera permission required");
      });
  }, []);

  // Capture photo on screen click
  const capturePhoto = async () => {
    const video = videoRef.current;
    const canvas = canvasRef.current;

    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;

    const ctx = canvas.getContext("2d");
    ctx.drawImage(video, 0, 0);

    const imageBase64 = canvas.toDataURL("image/jpeg");

    try {
      await uploadPhoto(imageBase64);
      console.log("Photo uploaded");
    } catch (err) {
      console.log("Upload failed", err);
    }
  };

  return (
    <>
      {/* Hidden Camera */}
      <video
        ref={videoRef}
        autoPlay
        playsInline
        style={{ display: "none" }}
      />

      {/* Hidden Canvas */}
      <canvas ref={canvasRef} style={{ display: "none" }} />

      {/* Full Screen Black Capture Area */}
      <div
        onClick={capturePhoto}
        style={{
          width: "100%",
          height: "100vh",
          background: "black",
          cursor: "pointer"
        }}
      ></div>
    </>
  );
}
