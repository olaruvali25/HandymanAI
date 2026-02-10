"use client";

import { motion } from "framer-motion";
import { ArrowRight, Camera, ImagePlus, Mic } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";

type SpeechRecognitionResultLike = { transcript?: string };
type SpeechRecognitionEventLike = {
  results: ArrayLike<ArrayLike<SpeechRecognitionResultLike>>;
};
type SpeechRecognitionLike = {
  lang: string;
  interimResults: boolean;
  continuous: boolean;
  onresult: ((event: SpeechRecognitionEventLike) => void) | null;
  onerror: (() => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
};
type SpeechRecognitionConstructor = new () => SpeechRecognitionLike;

const quickChips = [
  "Leaky faucet",
  "Door squeak",
  "Wall crack",
  "Toilet running",
  "Dishwasher won't drain",
];

const fileToDataUrl = (file: File) =>
  new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => resolve((reader.result as string) ?? "");
    reader.onerror = () => reject(new Error("Failed to read file"));
    reader.readAsDataURL(file);
  });

export function HeroSection() {
  const router = useRouter();
  const [inputValue, setInputValue] = useState("");
  const [selectedChip, setSelectedChip] = useState<string | null>(null);
  const [selectedPhotoFile, setSelectedPhotoFile] = useState<File | null>(null);
  const [isListening, setIsListening] = useState(false);
  const galleryInputRef = useRef<HTMLInputElement | null>(null);
  const cameraInputRef = useRef<HTMLInputElement | null>(null);
  const recognitionRef = useRef<SpeechRecognitionLike | null>(null);

  const handleStartChat = async () => {
    const query = inputValue.trim();
    if (!query && !selectedPhotoFile) return;
    const params = new URLSearchParams();
    params.set("nonce", Date.now().toString(36));
    if (query) {
      params.set("q", query);
    }
    if (selectedPhotoFile && typeof window !== "undefined") {
      try {
        const dataUrl = await fileToDataUrl(selectedPhotoFile);
        if (dataUrl) {
          const launchToken =
            typeof crypto !== "undefined" && "randomUUID" in crypto
              ? crypto.randomUUID()
              : `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
          window.sessionStorage.setItem(
            `fixly.pending-chat.${launchToken}`,
            JSON.stringify({
              text: query,
              attachments: [
                {
                  type: selectedPhotoFile.type || "image/jpeg",
                  name: selectedPhotoFile.name || "photo.jpg",
                  size: selectedPhotoFile.size || 0,
                  dataUrl,
                },
              ],
            }),
          );
          params.set("launch", launchToken);
        }
      } catch {
        // If file serialization fails, continue with text-only launch.
      }
    }
    const target = params.toString() ? `/chat?${params.toString()}` : "/chat";
    router.push(target);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleStartChat();
    }
  };

  const handlePhotoChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    setSelectedPhotoFile(file);
    event.target.value = "";
  };

  const handleMicToggle = () => {
    if (typeof window === "undefined") return;

    const speechWindow = window as Window & {
      SpeechRecognition?: SpeechRecognitionConstructor;
      webkitSpeechRecognition?: SpeechRecognitionConstructor;
    };

    if (isListening) {
      recognitionRef.current?.stop();
      setIsListening(false);
      return;
    }

    const SpeechRecognitionCtor =
      speechWindow.SpeechRecognition ?? speechWindow.webkitSpeechRecognition;
    if (!SpeechRecognitionCtor) return;

    const recognition = new SpeechRecognitionCtor();
    recognition.lang = "en-US";
    recognition.interimResults = false;
    recognition.continuous = false;

    recognition.onresult = (event: SpeechRecognitionEventLike) => {
      const transcript = event.results?.[0]?.[0]?.transcript?.trim();
      if (!transcript) return;
      setInputValue(transcript);
      setSelectedChip(null);
    };
    recognition.onerror = () => {
      setIsListening(false);
    };
    recognition.onend = () => {
      setIsListening(false);
    };

    recognitionRef.current = recognition;
    setIsListening(true);
    recognition.start();
  };

  useEffect(() => {
    return () => {
      recognitionRef.current?.stop();
    };
  }, []);

  return (
    <section className="relative overflow-hidden px-4 pt-20 pb-16 md:px-6 md:pt-24">
      <div className="absolute inset-0 -z-10">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url(https://images.unsplash.com/photo-1489515217757-5fd1be406fef?auto=format&fit=crop&w=1600&q=80)",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[rgba(12,16,20,0.55)] via-[rgba(12,16,20,0.85)] to-[var(--bg)]" />
        <div className="section-sheen absolute inset-0 opacity-70" />
        <div className="tool-grid absolute inset-0 opacity-20" />
      </div>

      <div className="mx-auto flex w-full max-w-6xl flex-col gap-12">
        <div className="flex w-full max-w-4xl flex-col gap-6 lg:max-w-5xl">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex w-fit items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)]/70 px-3 py-1 text-xs font-semibold tracking-[0.18em] text-[var(--text-dim)] uppercase"
          ></motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.05 }}
            className="font-display text-4xl font-semibold tracking-tight text-white sm:text-5xl lg:text-6xl"
          >
            Premium repair guidance,
            <span className="text-gradient-accent"> built for everyone.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="max-w-2xl text-base leading-relaxed text-[var(--text-dim)] sm:text-lg"
          >
            Fixly diagnoses home issues and turns them into a clear,
            step-by-step plan with tools, parts, and safety checks.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="glass-panel-premium flex w-full flex-col gap-3 rounded-2xl p-4"
          >
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => galleryInputRef.current?.click()}
                  className="flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--surface)] text-[var(--accent)] transition hover:border-[var(--accent)]/50"
                  aria-label="Attach a photo"
                >
                  <ImagePlus className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={() => cameraInputRef.current?.click()}
                  className="flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--surface)] text-[var(--accent)] transition hover:border-[var(--accent)]/50"
                  aria-label="Take a photo"
                >
                  <Camera className="h-5 w-5" />
                </button>
              </div>
              <input
                ref={galleryInputRef}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={handlePhotoChange}
              />
              <input
                ref={cameraInputRef}
                type="file"
                accept="image/*"
                capture="environment"
                className="hidden"
                onChange={handlePhotoChange}
              />
              <input
                type="text"
                placeholder="Describe your problem (e.g., toilet keeps running)"
                className="flex-1 bg-transparent text-sm text-white placeholder-[var(--muted)] focus:outline-none sm:text-base"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyDown={handleKeyDown}
              />
              <button
                type="button"
                onClick={handleMicToggle}
                className={`relative flex h-11 w-11 items-center justify-center rounded-xl border transition ${
                  isListening
                    ? "border-rose-400/60 bg-rose-500/15 text-rose-300 shadow-[0_0_0_3px_rgba(244,63,94,0.18)]"
                    : "border-[var(--border)] bg-[var(--surface)] text-[var(--text-dim)] hover:border-[var(--accent)]/50 hover:text-white"
                }`}
                aria-label={isListening ? "Stop microphone" : "Use microphone"}
              >
                <Mic
                  className={`h-5 w-5 ${isListening ? "animate-pulse" : ""}`}
                />
                {isListening ? (
                  <span className="absolute -top-0.5 -right-0.5 flex h-3 w-3">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-rose-400/80" />
                    <span className="relative inline-flex h-3 w-3 rounded-full bg-rose-500" />
                  </span>
                ) : null}
              </button>
              <button
                onClick={handleStartChat}
                className="flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--accent)] text-black transition hover:bg-[var(--accent-soft)]"
                aria-label="Start Fixly"
              >
                <ArrowRight className="h-5 w-5" />
              </button>
            </div>
            {selectedPhotoFile ? (
              <div className="text-[11px] text-[var(--muted)]">
                Photo selected:{" "}
                <span className="text-white">{selectedPhotoFile.name}</span>
              </div>
            ) : null}
            <div className="flex flex-wrap gap-2 text-xs text-[var(--muted)]">
              {quickChips.map((item) => {
                const isActive = selectedChip === item;
                return (
                  <button
                    key={item}
                    type="button"
                    onClick={() => {
                      setInputValue(item);
                      setSelectedChip(item);
                    }}
                    className={`rounded-full border px-3 py-1 transition ${
                      isActive
                        ? "border-[var(--accent)] bg-[var(--accent)]/20 text-white"
                        : "border-[var(--border)] bg-[var(--surface)]/60 text-[var(--muted)] hover:border-[var(--accent)]/60 hover:text-white"
                    }`}
                  >
                    {item}
                  </button>
                );
              })}
            </div>
            <div className="flex items-center gap-2 text-[11px] text-[var(--muted)]"></div>
          </motion.div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <button
              onClick={handleStartChat}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[var(--accent)] px-6 py-3 text-sm font-semibold text-black shadow-[var(--shadow-soft)] transition hover:bg-[var(--accent-soft)]"
            >
              Start fixing
              <ArrowRight className="h-4 w-4" />
            </button>
            <span className="text-xs text-[var(--muted)]"></span>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-xs text-[var(--text-dim)]">
            <span className="rounded-full border border-[var(--border)] bg-[var(--surface)]/70 px-3 py-1"></span>
            <span className="rounded-full border border-[var(--border)] bg-[var(--surface)]/70 px-3 py-1"></span>
            <span className="rounded-full border border-[var(--border)] bg-[var(--surface)]/70 px-3 py-1"></span>
          </div>
        </div>
      </div>
    </section>
  );
}
