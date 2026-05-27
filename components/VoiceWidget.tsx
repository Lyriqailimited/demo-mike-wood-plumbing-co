"use client";
import { useState, useRef, useEffect, useCallback } from "react";

const CONFIG = {
  BACKEND_URL: "https://widget.numbero.org",
  ASSISTANT_ID: "assistant_plumbing_mike_wood_plumbing_co_1779884913",
  BADGE_TEXT: "Wood Family Plumbers",
  TITLE: "Mike Wood Plumbing Co.",
  SUBTITLE: "Your Jacksonville neighbors since 1964",
  START_BUTTON_TEXT: "Talk to a Wood Family Plumber",
  END_BUTTON_TEXT: "End Call",
  STATUS_READY: "Ready — tap to connect",
  STATUS_CONNECTED: "Connected",
  GREETING_TEXT:
    "Hi, you've reached Mike Wood Plumbing Co. We've been serving Jacksonville since 1964. What can we help you with today?",
  CONNECTING_TEXT: "Connecting you now...",
  CONNECTED_TEXT: "Connected — go ahead",
  AGENT_READY_TEXT: "AI receptionist ready",
  DISCONNECTED_TEXT: "Call ended",
  CONNECTION_FAILED_TEXT:
    "Connection failed — please call (904) 725-6367 directly",
  PRIMARY_COLOR: "#1A3A5C",
  ACCENT_COLOR: "#C8860A",
  END_BUTTON_COLOR: "#C62828",
  SUCCESS_COLOR: "#2E7D32",
};

type CallStatus =
  | "idle"
  | "connecting"
  | "connected"
  | "agent-ready"
  | "disconnected"
  | "failed";

export default function VoiceWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [status, setStatus] = useState<CallStatus>("idle");
  const [dots, setDots] = useState("");
  const wsRef = useRef<WebSocket | null>(null);
  const audioContextRef = useRef<AudioContext | null>(null);
  const mediaStreamRef = useRef<MediaStream | null>(null);
  const sourceRef = useRef<MediaStreamAudioSourceNode | null>(null);
  const processorRef = useRef<ScriptProcessorNode | null>(null);
  const playBufferRef = useRef<Float32Array<ArrayBuffer>[]>([]);
  const isPlayingRef = useRef(false);
  const nextPlayTimeRef = useRef(0);

  useEffect(() => {
    if (status !== "connecting") return;
    const interval = setInterval(() => {
      setDots((d) => (d.length >= 3 ? "" : d + "."));
    }, 400);
    return () => clearInterval(interval);
  }, [status]);

  const playAudioChunk = useCallback((base64: string) => {
    if (!audioContextRef.current) return;
    const ctx = audioContextRef.current;
    const raw = atob(base64);
    const arr = new Int16Array(raw.length / 2);
    for (let i = 0; i < arr.length; i++) {
      arr[i] = raw.charCodeAt(i * 2) | (raw.charCodeAt(i * 2 + 1) << 8);
    }
    const float32 = new Float32Array(new ArrayBuffer(arr.length * 4));
    for (let i = 0; i < arr.length; i++) {
      float32[i] = arr[i] / 32768;
    }
    playBufferRef.current.push(float32);
    if (!isPlayingRef.current) {
      isPlayingRef.current = true;
      drainBuffer(ctx);
    }
  }, []);

  const drainBuffer = useCallback((ctx: AudioContext) => {
    if (playBufferRef.current.length === 0) {
      isPlayingRef.current = false;
      return;
    }
    const chunk = playBufferRef.current.shift()!;
    const buffer = ctx.createBuffer(1, chunk.length, 24000);
    buffer.copyToChannel(chunk, 0);
    const src = ctx.createBufferSource();
    src.buffer = buffer;
    src.connect(ctx.destination);
    const now = ctx.currentTime;
    const start = Math.max(now, nextPlayTimeRef.current);
    src.start(start);
    nextPlayTimeRef.current = start + buffer.duration;
    src.onended = () => drainBuffer(ctx);
  }, []);

  const startCall = useCallback(async () => {
    setStatus("connecting");
    try {
      const ctx = new AudioContext({ sampleRate: 24000 });
      audioContextRef.current = ctx;
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: { sampleRate: 24000, channelCount: 1, echoCancellation: true },
      });
      mediaStreamRef.current = stream;
      const source = ctx.createMediaStreamSource(stream);
      sourceRef.current = source;
      const processor = ctx.createScriptProcessor(4096, 1, 1);
      processorRef.current = processor;
      source.connect(processor);
      processor.connect(ctx.destination);

      const ws = new WebSocket(
        `${CONFIG.BACKEND_URL.replace(/^http/, "ws")}/ws/audio/${CONFIG.ASSISTANT_ID}`
      );
      wsRef.current = ws;
      ws.binaryType = "arraybuffer";
      ws.onopen = () => setStatus("connected");
      ws.onmessage = (evt) => {
        if (typeof evt.data === "string") {
          try {
            const msg = JSON.parse(evt.data);
            if (msg.type === "audio") playAudioChunk(msg.data);
            else if (msg.type === "ready") setStatus("agent-ready");
          } catch {}
        }
      };
      ws.onerror = () => setStatus("failed");
      ws.onclose = () => setStatus("disconnected");

      processor.onaudioprocess = (e) => {
        if (ws.readyState !== WebSocket.OPEN) return;
        const input = e.inputBuffer.getChannelData(0);
        const int16 = new Int16Array(input.length);
        for (let i = 0; i < input.length; i++) {
          int16[i] = Math.max(-1, Math.min(1, input[i])) * 32767;
        }
        ws.send(int16.buffer);
      };
    } catch {
      setStatus("failed");
    }
  }, [playAudioChunk]);

  const endCall = useCallback(() => {
    wsRef.current?.close();
    processorRef.current?.disconnect();
    sourceRef.current?.disconnect();
    mediaStreamRef.current?.getTracks().forEach((t) => t.stop());
    audioContextRef.current?.close();
    wsRef.current = null;
    audioContextRef.current = null;
    mediaStreamRef.current = null;
    playBufferRef.current = [];
    isPlayingRef.current = false;
    nextPlayTimeRef.current = 0;
    setStatus("idle");
  }, []);

  const statusText = (() => {
    switch (status) {
      case "idle":
        return CONFIG.STATUS_READY;
      case "connecting":
        return CONFIG.CONNECTING_TEXT + dots;
      case "connected":
        return CONFIG.CONNECTED_TEXT;
      case "agent-ready":
        return CONFIG.AGENT_READY_TEXT;
      case "disconnected":
        return CONFIG.DISCONNECTED_TEXT;
      case "failed":
        return CONFIG.CONNECTION_FAILED_TEXT;
    }
  })();

  const isActive =
    status === "connecting" ||
    status === "connected" ||
    status === "agent-ready";

  return (
    <>
      {/* Floating trigger button */}
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 z-50 flex items-center gap-3 rounded-full px-5 py-3.5 text-white shadow-2xl transition-all duration-300 hover:scale-105 hover:shadow-amber/20"
        style={{ backgroundColor: CONFIG.PRIMARY_COLOR }}
        aria-label="Open voice assistant"
      >
        <svg
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z" />
          <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
          <line x1="12" x2="12" y1="19" y2="22" />
        </svg>
        <span className="hidden text-sm font-medium sm:inline">
          {CONFIG.START_BUTTON_TEXT}
        </span>
      </button>

      {/* Modal overlay */}
      {isOpen && (
        <div className="fixed inset-0 z-[60] flex items-end justify-center sm:items-center">
          <div
            className="absolute inset-0 bg-black/40 backdrop-blur-sm"
            onClick={() => {
              if (!isActive) setIsOpen(false);
            }}
          />
          <div className="relative z-10 mx-4 mb-4 w-full max-w-sm animate-fade-up rounded-2xl bg-white p-6 shadow-2xl sm:mb-0">
            {/* Header */}
            <div className="mb-5 flex items-start justify-between">
              <div>
                <span
                  className="mb-1.5 inline-block rounded-full px-2.5 py-0.5 text-xs font-semibold text-white"
                  style={{ backgroundColor: CONFIG.ACCENT_COLOR }}
                >
                  {CONFIG.BADGE_TEXT}
                </span>
                <h3
                  className="font-display text-xl"
                  style={{ color: CONFIG.PRIMARY_COLOR }}
                >
                  {CONFIG.TITLE}
                </h3>
                <p className="text-sm text-gray-500">{CONFIG.SUBTITLE}</p>
              </div>
              <button
                onClick={() => {
                  if (isActive) endCall();
                  setIsOpen(false);
                }}
                className="rounded-full p-1.5 text-gray-400 transition-colors hover:bg-gray-100 hover:text-gray-600"
                aria-label="Close"
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>
            </div>

            {/* Status indicator */}
            <div className="mb-5 rounded-xl bg-gray-50 p-4">
              <div className="flex items-center gap-2.5">
                <span
                  className={`h-2.5 w-2.5 rounded-full ${
                    isActive ? "animate-pulse" : ""
                  }`}
                  style={{
                    backgroundColor:
                      status === "failed"
                        ? CONFIG.END_BUTTON_COLOR
                        : isActive
                          ? CONFIG.SUCCESS_COLOR
                          : CONFIG.ACCENT_COLOR,
                  }}
                />
                <span className="text-sm font-medium text-gray-700">
                  {statusText}
                </span>
              </div>
              {(status === "connected" || status === "agent-ready") && (
                <p className="mt-2.5 text-sm leading-relaxed text-gray-600">
                  {CONFIG.GREETING_TEXT}
                </p>
              )}
            </div>

            {/* Action button */}
            {!isActive ? (
              <button
                onClick={startCall}
                className="w-full rounded-xl py-3.5 text-sm font-semibold text-white transition-all hover:opacity-90"
                style={{ backgroundColor: CONFIG.PRIMARY_COLOR }}
              >
                {status === "disconnected" || status === "failed"
                  ? "Reconnect"
                  : CONFIG.START_BUTTON_TEXT}
              </button>
            ) : (
              <button
                onClick={endCall}
                className="w-full rounded-xl py-3.5 text-sm font-semibold text-white transition-all hover:opacity-90"
                style={{ backgroundColor: CONFIG.END_BUTTON_COLOR }}
              >
                {CONFIG.END_BUTTON_TEXT}
              </button>
            )}

            <p className="mt-3 text-center text-xs text-gray-400">
              Or call directly:{" "}
              <a
                href="tel:9047256367"
                className="font-medium underline"
                style={{ color: CONFIG.PRIMARY_COLOR }}
              >
                (904) 725-6367
              </a>
            </p>
          </div>
        </div>
      )}
    </>
  );
}
