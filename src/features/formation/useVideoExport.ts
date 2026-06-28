import { useRef, useCallback, useState } from "react";

/**
 * Hook to record the Three.js WebGL canvas via MediaRecorder
 * and download the result as a WebM video.
 */
export function useVideoExport() {
  const recorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const [isRecording, setIsRecording] = useState(false);

  /** Start recording from the given renderer's canvas */
  const startRecording = useCallback((canvas: HTMLCanvasElement) => {
    chunksRef.current = [];
    const stream = canvas.captureStream(30); // 30fps
    const recorder = new MediaRecorder(stream, {
      mimeType: "video/webm;codecs=vp9",
    });
    recorder.ondataavailable = (e) => {
      if (e.data.size > 0) chunksRef.current.push(e.data);
    };
    recorderRef.current = recorder;
    recorder.start();
    setIsRecording(true);
  }, []);

  /** Stop recording and trigger download */
  const stopRecording = useCallback((filename: string) => {
    return new Promise<void>((resolve) => {
      const recorder = recorderRef.current;
      if (!recorder || recorder.state === "inactive") {
        setIsRecording(false);
        resolve();
        return;
      }
      recorder.onstop = () => {
        const blob = new Blob(chunksRef.current, { type: "video/webm" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = filename;
        a.click();
        URL.revokeObjectURL(url);
        chunksRef.current = [];
        recorderRef.current = null;
        setIsRecording(false);
        resolve();
      };
      recorder.stop();
    });
  }, []);

  return { isRecording, startRecording, stopRecording };
}
