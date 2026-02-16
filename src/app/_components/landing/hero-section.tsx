"use client";

import { motion } from "framer-motion";
import {
  ArrowRight,
  Camera,
  Mic,
  Plus,
  SendHorizontal,
  Upload,
  Wrench,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { PrimaryFlowButton } from "@/components/ui/flow-button";
import { useUser } from "@/lib/useUser";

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

const suggestions = [
  {
    title: "Leaky faucet",
    preview: "Check cartridge wear, tighten fittings, and replace worn seals.",
  },
  {
    title: "Door squeak",
    preview: "Clean hinges, apply lubricant, and test alignment under load.",
  },
  {
    title: "Wall crack",
    preview: "Scrape loose paint, patch evenly, sand flush, then repaint.",
  },
  {
    title: "Toilet running",
    preview:
      "Inspect flapper seal and chain slack, then tune fill-valve height.",
  },
  {
    title: "Dishwasher won't drain",
    preview:
      "Clear filter path, inspect hose path, and test drain cycle safely.",
  },
  {
    title: "Clogged sink",
    preview:
      "Start with trap cleanout, then verify drain path before chemicals.",
  },
  {
    title: "Loose cabinet hinge",
    preview: "Re-seat screws, align plate offsets, and retension hinge fit.",
  },
  {
    title: "Outlet not working",
    preview: "Run safe breaker and GFCI checks before replacing hardware.",
  },
];

const fileToDataUrl = (file: File) =>
  new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => resolve((reader.result as string) ?? "");
    reader.onerror = () => reject(new Error("Failed to read file"));
    reader.readAsDataURL(file);
  });

function WarmRayBackground() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="absolute inset-0 bg-[#fffdf9]" />
      <div className="absolute inset-0 bg-[radial-gradient(60%_48%_at_50%_0%,rgba(255,148,70,0.28),rgba(255,253,249,0)_70%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(45%_35%_at_8%_10%,rgba(255,168,98,0.24),transparent_75%),radial-gradient(42%_34%_at_92%_10%,rgba(255,188,138,0.22),transparent_76%)]" />
      <div className="absolute -bottom-[560px] left-1/2 h-[980px] w-[1180px] -translate-x-1/2 rounded-full border-t-[10px] border-t-[#ffd8b6] opacity-60" />
      <div className="absolute -bottom-[510px] left-1/2 h-[900px] w-[1060px] -translate-x-1/2 rounded-full border-t-[10px] border-t-[#ffc796] opacity-55" />
      <div className="absolute -bottom-[460px] left-1/2 h-[810px] w-[940px] -translate-x-1/2 rounded-full border-t-[10px] border-t-[#ffb170] opacity-50" />
      <div className="absolute -bottom-[410px] left-1/2 h-[720px] w-[820px] -translate-x-1/2 rounded-full border-t-[10px] border-t-[#ff9a4a] opacity-45 shadow-[0_-10px_36px_rgba(255,122,26,0.26)]" />
    </div>
  );
}

export function HeroSection() {
  const router = useRouter();
  const { isAuthenticated, user } = useUser();
  const [message, setMessage] = useState("");
  const [showAttachMenu, setShowAttachMenu] = useState(false);
  const [activeSuggestion, setActiveSuggestion] = useState<string | null>(null);
  const [selectedPhotoFile, setSelectedPhotoFile] = useState<File | null>(null);
  const [isListening, setIsListening] = useState(false);

  const textareaRef = useRef<HTMLTextAreaElement | null>(null);
  const suggestionAreaRef = useRef<HTMLDivElement | null>(null);
  const galleryInputRef = useRef<HTMLInputElement | null>(null);
  const cameraInputRef = useRef<HTMLInputElement | null>(null);
  const recognitionRef = useRef<SpeechRecognitionLike | null>(null);

  const handleStartChat = async (forcedQuery?: string) => {
    const query = (forcedQuery ?? message).trim();
    if (!query && !selectedPhotoFile) return;

    const params = new URLSearchParams();
    params.set("nonce", Date.now().toString(36));
    if (query) params.set("q", query);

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
        // keep text-only flow when image conversion fails
      }
    }

    const target = params.toString() ? `/chat?${params.toString()}` : "/chat";
    router.push(target);
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      void handleStartChat();
    }
  };

  const handlePhotoChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    setSelectedPhotoFile(file);
    event.target.value = "";
    setShowAttachMenu(false);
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
      setMessage(transcript);
    };
    recognition.onerror = () => setIsListening(false);
    recognition.onend = () => setIsListening(false);
    recognitionRef.current = recognition;
    setIsListening(true);
    recognition.start();
  };

  useEffect(() => {
    const textarea = textareaRef.current;
    if (!textarea) return;
    textarea.style.height = "auto";
    textarea.style.height = `${Math.min(textarea.scrollHeight, 220)}px`;
  }, [message]);

  useEffect(() => {
    if (!activeSuggestion) return;
    const handleOutsideClick = (event: MouseEvent) => {
      if (!suggestionAreaRef.current) return;
      if (!suggestionAreaRef.current.contains(event.target as Node)) {
        setActiveSuggestion(null);
      }
    };
    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, [activeSuggestion]);

  useEffect(() => {
    return () => {
      recognitionRef.current?.stop();
    };
  }, []);

  const activeSuggestionMeta =
    suggestions.find((item) => item.title === activeSuggestion) ?? null;
  const scrollingSuggestions = [...suggestions, ...suggestions];
  const firstName = (() => {
    if (!isAuthenticated || !user?.name) return null;
    const cleaned = user.name.trim();
    if (!cleaned) return null;
    return cleaned.split(/\s+/)[0] ?? null;
  })();

  return (
    <section id="home" className="relative overflow-hidden pb-20">
      <WarmRayBackground />

      <div className="relative z-10 mx-auto flex min-h-[74svh] w-full max-w-6xl flex-col items-center justify-center px-4 text-center md:px-6">
        <motion.h1
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="font-display max-w-4xl text-4xl font-semibold tracking-tight text-[#1f2a35] sm:text-5xl lg:text-6xl"
        >
          {firstName ? `Hey ${firstName}, ` : ""}
          What needs{" "}
          <span className="bg-gradient-to-b from-[#ff8a2f] via-[#ff7a1a] to-[#ffb072] bg-clip-text text-transparent italic">
            fixing
          </span>{" "}
          today?
        </motion.h1>
        <p className="mt-3 max-w-2xl text-sm font-medium text-[#5f6f7f] sm:text-base">
          Describe your issue or upload a photo and get a clear fix plan in
          seconds.
        </p>

        <div className="mt-7 w-full max-w-[760px]">
          <div className="relative rounded-3xl border border-[#ecdcc9] bg-white shadow-[0_18px_48px_-32px_rgba(255,122,26,0.55)]">
            <textarea
              ref={textareaRef}
              value={message}
              onChange={(event) => setMessage(event.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Describe your repair problem"
              className="max-h-[220px] min-h-[86px] w-full resize-none bg-transparent px-5 pt-5 pb-3 text-[15px] text-[#1f2a35] placeholder-[#8b98a5] focus:outline-none"
              style={{ height: "86px" }}
            />

            <div className="flex items-center justify-between px-3 pt-1 pb-3">
              <div className="relative flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => setShowAttachMenu((prev) => !prev)}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#ead9c6] bg-[#fff7f0] text-[#9a744f] transition hover:bg-[#ffeede]"
                  aria-label="Attachment options"
                >
                  <Plus
                    className={`h-4 w-4 transition-transform ${
                      showAttachMenu ? "rotate-45" : ""
                    }`}
                  />
                </button>

                {showAttachMenu ? (
                  <>
                    <button
                      type="button"
                      className="fixed inset-0 z-30"
                      onClick={() => setShowAttachMenu(false)}
                      aria-label="Close attachment menu"
                    />
                    <div className="absolute bottom-full left-0 z-40 mb-2 min-w-[185px] rounded-xl border border-[#ecdcc9] bg-white p-1.5 shadow-xl">
                      <button
                        type="button"
                        onClick={() => galleryInputRef.current?.click()}
                        className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-sm text-[#5f6f7f] transition hover:bg-[#fff6ef] hover:text-[#1f2a35]"
                      >
                        <Upload className="h-4 w-4 text-[var(--accent)]" />
                        Upload photo
                      </button>
                      <button
                        type="button"
                        onClick={() => cameraInputRef.current?.click()}
                        className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-sm text-[#5f6f7f] transition hover:bg-[#fff6ef] hover:text-[#1f2a35]"
                      >
                        <Camera className="h-4 w-4 text-[var(--accent)]" />
                        Take photo
                      </button>
                    </div>
                  </>
                ) : null}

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

                <button
                  type="button"
                  className={`inline-flex h-9 w-9 items-center justify-center rounded-full border transition ${
                    isListening
                      ? "border-rose-300 bg-rose-50 text-rose-600"
                      : "border-[#ead9c6] bg-[#fff7f0] text-[#9a744f] hover:bg-[#ffeede]"
                  }`}
                  onClick={handleMicToggle}
                  aria-label={
                    isListening ? "Stop microphone" : "Use microphone"
                  }
                >
                  <Mic
                    className={`h-4 w-4 ${isListening ? "animate-pulse" : ""}`}
                  />
                </button>
              </div>

              <button
                type="button"
                onClick={() => void handleStartChat()}
                disabled={!message.trim() && !selectedPhotoFile}
                className="inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-4 py-2 text-sm font-semibold text-[#2b190a] shadow-[0_0_20px_rgba(255,122,26,0.32)] transition hover:bg-[var(--accent-soft)] disabled:cursor-not-allowed disabled:opacity-45"
              >
                <span className="hidden sm:inline">Start fixing</span>
                <SendHorizontal className="h-4 w-4" />
              </button>
            </div>
          </div>

          {selectedPhotoFile ? (
            <p className="mt-2 text-left text-xs text-[#6d7a86]">
              Photo attached:{" "}
              <span className="font-medium text-[#1f2a35]">
                {selectedPhotoFile.name}
              </span>
            </p>
          ) : null}

          <div
            ref={suggestionAreaRef}
            className="relative mt-4 -mx-4 overflow-hidden sm:mx-0"
          >
            <div className="animate-chip-carousel flex w-max items-center gap-2 px-4 hover:[animation-play-state:paused] sm:px-0">
              {scrollingSuggestions.map((item, index) => (
                <button
                  key={`${item.title}-${index}`}
                  type="button"
                  onClick={() => {
                    setMessage(item.title);
                    setActiveSuggestion((current) =>
                      current === item.title ? null : item.title,
                    );
                  }}
                  className="shrink-0 rounded-full border border-[#ead9c6] bg-white px-3 py-1.5 text-xs font-medium text-[#5f6f7f] transition hover:border-[var(--accent)]/55 hover:text-[#1f2a35]"
                >
                  {item.title}
                </button>
              ))}
            </div>
          </div>

          {activeSuggestionMeta ? (
            <div className="mt-3 w-full max-w-[240px] rounded-lg border border-[#ecdcc9] bg-white p-2.5 text-left shadow-[0_12px_24px_-20px_rgba(255,122,26,0.5)]">
              <p className="text-[11px] font-semibold text-[#1f2a35]">
                {activeSuggestionMeta.title}
              </p>
              <p className="mt-1 text-[11px] leading-relaxed text-[#5f6f7f]">
                {activeSuggestionMeta.preview}
              </p>
              <PrimaryFlowButton
                type="button"
                className="mt-2 h-8 w-full justify-center border-[var(--accent)]/35 bg-[var(--accent)]/14 text-xs text-[#522f15]"
                onClick={() => void handleStartChat(activeSuggestionMeta.title)}
              >
                Repair
                <Wrench className="h-4 w-4" />
              </PrimaryFlowButton>
            </div>
          ) : null}
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <PrimaryFlowButton
            type="button"
            onClick={() => void handleStartChat()}
            className="border-[var(--accent)]/35 bg-[var(--accent)]/14 text-[#522f15]"
          >
            Start a fix
            <ArrowRight className="ml-1 h-4 w-4" />
          </PrimaryFlowButton>
          <PrimaryFlowButton
            type="button"
            onClick={() => {
              const section = document.getElementById("how-it-works");
              section?.scrollIntoView({ behavior: "smooth", block: "start" });
            }}
            className="bg-white text-[var(--text)]"
          >
            See how it works
          </PrimaryFlowButton>
        </div>
      </div>
    </section>
  );
}
