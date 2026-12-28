"use client";
import { useState, useRef, useEffect } from "react";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { useLang } from "../context/LangContext";

type Message = { role: "user" | "assistant"; content: string };
type L = { en: string; ar: string };

const SUGGESTIONS = {
  en: [
    "What are Scope 1, 2 and 3?",
    "Which reports can we produce?",
    "Do we need clean data to start?",
    "كيف تعمل قراءة الفواتير؟",
  ],
  ar: [
    "ما هي النطاقات 1 و2 و3؟",
    "ما التقارير التي يمكننا إصدارها؟",
    "هل نحتاج بيانات نظيفة للبدء؟",
    "How does bill reading work?",
  ],
};

const UI = {
  title: { en: "Ask about sustainability", ar: "اسأل عن الاستدامة" },
  subtitle: {
    en: "AI assistant in English and Arabic",
    ar: "مساعد ذكي بالعربية والإنجليزية",
  },
  heading: { en: "What would you like to know?", ar: "ماذا تود أن تعرف؟" },
  intro: {
    en: "Ask about carbon, ESG reporting or how URIMPACT works.",
    ar: "اسأل عن الكربون وتقارير ESG أو كيف تعمل URIMPACT.",
  },
  placeholder: { en: "Type your question", ar: "اكتب سؤالك" },
  note: {
    en: "AI can make mistakes. Check important answers.",
    ar: "قد يخطئ الذكاء الاصطناعي. تحقق من الإجابات المهمة.",
  },
  send: { en: "Send message", ar: "إرسال" },
  close: { en: "Close chat", ar: "إغلاق المحادثة" },
};

function renderMessageContent(text: string) {
  const linkRegex =
    /(https?:\/\/[^\s]+)|([\w.-]+@[\w.-]+\.\w+)|(\+?966\s?5\d{8})/g;
  const parts: (string | JSX.Element)[] = [];
  let lastIndex = 0;
  let match;
  let key = 0;

  while ((match = linkRegex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      parts.push(text.slice(lastIndex, match.index));
    }

    let matched = match[0];
    const trailing = matched.match(/[.,!?;:)]+$/);
    if (trailing) {
      matched = matched.slice(0, -trailing[0].length);
    }

    let href = "";
    if (matched.startsWith("http")) {
      href = matched;
    } else if (matched.includes("@")) {
      href = `mailto:${matched}`;
    } else {
      href = `https://wa.me/${matched.replace(/\D/g, "")}`;
    }

    parts.push(
      <a
        key={key++}
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        dir="ltr"
        className="break-all font-semibold underline"
      >
        {matched}
      </a>,
    );

    lastIndex = match.index + matched.length;
  }

  if (lastIndex < text.length) {
    parts.push(text.slice(lastIndex));
  }

  return parts;
}

function Sparkle() {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M10 5l1.9 6.1L18 13l-6.1 1.9L10 21l-1.9-6.1L2 13l6.1-1.9z" />
      <path d="M18.5 2l.9 2.6 2.6.9-2.6.9-.9 2.6-.9-2.6-2.6-.9 2.6-.9z" />
    </svg>
  );
}

export default function Chat() {
  const { lang } = useLang();
  const pathname = usePathname();
  const isAr = lang === "ar";
  const t = (o: L) => (isAr ? o.ar : o.en);
  const [isOpen, setIsOpen] = useState(false);
  const [atHero, setAtHero] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const check = () =>
      setAtHero(!!document.getElementById("hero") && window.scrollY < 200);
    check();
    window.addEventListener("scroll", check, { passive: true });
    return () => window.removeEventListener("scroll", check);
  }, [pathname]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setIsOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isLoading]);

  const sendMessage = async (text: string) => {
    if (!text.trim() || isLoading) return;

    const userMsg: Message = { role: "user", content: text };
    const updated = [...messages, userMsg];
    setMessages(updated);
    setInput("");
    setIsLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: updated }),
      });
      const data = await res.json();
      if (data.content) {
        setMessages((prev) => [
          ...prev,
          { role: "assistant", content: data.content },
        ]);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div
      dir="ltr"
      className="fixed bottom-4 right-4 z-[999] sm:bottom-5 sm:right-5"
    >
      <AnimatePresence mode="wait" initial={false}>
        {isOpen ? (
          <motion.div
            key="window"
            role="dialog"
            aria-label={t(UI.title)}
            dir={isAr ? "rtl" : "ltr"}
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="flex h-[min(585px,calc(100dvh-40px))] w-[408px] max-w-[calc(100vw-40px)] origin-bottom-right flex-col overflow-hidden rounded-[20px] bg-white text-[#021C3D] shadow-[0_24px_60px_rgba(2,28,61,0.3)]"
          >
            <div className="flex items-center gap-3 border-b border-[#DDE3D5] px-5 py-4">
              <span className="flex h-10 w-10 flex-none items-center justify-center rounded-full bg-[#00804D] text-[#fff]">
                <Sparkle />
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-base font-medium leading-tight">
                  {t(UI.title)}
                </p>
                <p className="mt-0.5 text-sm text-[#021C3D]/65">
                  {t(UI.subtitle)}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label={t(UI.close)}
                className="flex h-9 w-9 flex-none items-center justify-center rounded-full hover:bg-[#021C3D]/5"
              >
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  aria-hidden="true"
                >
                  <path d="M4 4l16 16M20 4L4 20" />
                </svg>
              </button>
            </div>

            <div
              ref={scrollRef}
              aria-live="polite"
              className="flex-1 space-y-3 overflow-y-auto bg-[#F6F7ED] p-5"
            >
              {messages.length === 0 ? (
                <>
                  <p className="max-w-[250px] pt-1 text-[32px] font-medium leading-[1.1] tracking-tight">
                    {t(UI.heading)}
                  </p>
                  <p className="max-w-[250px] pb-3 text-[15px] leading-normal text-[#021C3D]/65">
                    {t(UI.intro)}
                  </p>
                  {SUGGESTIONS[isAr ? "ar" : "en"].map((s) => {
                    const rtl = /[\u0600-\u06FF]/.test(s);
                    return (
                      <button
                        key={s}
                        type="button"
                        dir={rtl ? "rtl" : "ltr"}
                        onClick={() => sendMessage(s)}
                        className="flex w-full items-center justify-between gap-3 rounded-[14px] border border-[#DDE3D5] bg-white px-4 py-3.5 text-start text-[15px] font-medium transition-colors hover:border-[#00804D]"
                      >
                        {s}
                        <svg
                          width="14"
                          height="14"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.2"
                          aria-hidden="true"
                          className={`flex-none text-[#00804D] ${rtl ? "-scale-x-100" : ""}`}
                        >
                          <path d="M5 12h14M13 6l6 6-6 6" />
                        </svg>
                      </button>
                    );
                  })}
                </>
              ) : (
                messages.map((m, i) => (
                  <div
                    key={i}
                    className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}
                  >
                    <div
                      dir="auto"
                      className={`max-w-[85%] whitespace-pre-line rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${m.role === "user" ? "bg-[#021C3D] text-[#fff]" : "bg-white ring-1 ring-[#DDE3D5]"}`}
                    >
                      {renderMessageContent(m.content)}
                    </div>
                  </div>
                ))
              )}

              {isLoading && (
                <div className="flex gap-1.5 py-2">
                  {[0, 1, 2].map((i) => (
                    <span
                      key={i}
                      className="h-1.5 w-1.5 animate-bounce rounded-full bg-[#00804D]"
                      style={{ animationDelay: `${i * 0.15}s` }}
                    />
                  ))}
                </div>
              )}
            </div>

            <div className="border-t border-[#DDE3D5] px-3 pb-3 pt-3">
              <form
                className="relative"
                onSubmit={(e) => {
                  e.preventDefault();
                  sendMessage(input);
                }}
              >
                <input
                  autoFocus
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder={t(UI.placeholder)}
                  aria-label={t(UI.placeholder)}
                  className="h-14 w-full rounded-full border border-[#DDE3D5] bg-[#F6F7ED] pe-16 ps-5 text-base outline-none focus:ring-2 focus:ring-[#00804D]/40"
                />
                <button
                  type="submit"
                  disabled={isLoading || !input.trim()}
                  aria-label={t(UI.send)}
                  className="absolute end-1.5 top-1.5 flex h-11 w-11 items-center justify-center rounded-full bg-[#00804D] text-[#fff] transition-colors disabled:bg-[#DDE1D0] disabled:text-[#021C3D]/60"
                >
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    aria-hidden="true"
                  >
                    <path d="M12 19V5M6 11l6-6 6 6" />
                  </svg>
                </button>
              </form>
              <p className="mt-2.5 text-center text-[13px] text-[#021C3D]/60">
                {t(UI.note)}
              </p>
            </div>
          </motion.div>
        ) : (
          <motion.button
            key="launcher"
            type="button"
            onClick={() => setIsOpen(true)}
            aria-label={t(UI.title)}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            className="group flex h-14 items-center rounded-full bg-white p-1 text-[#021C3D] shadow-[0_10px_30px_rgba(2,28,61,0.25)] ring-1 ring-[#DDE3D5]"
          >
            <span
              className={`hidden sm:grid transition-[grid-template-columns,opacity] duration-500 ease-out group-hover:grid-cols-[1fr] group-hover:opacity-100 group-focus-visible:grid-cols-[1fr] group-focus-visible:opacity-100 motion-reduce:transition-none ${atHero ? "grid-cols-[1fr] opacity-100" : "grid-cols-[0fr] opacity-0"}`}
            >
              <span className="overflow-hidden whitespace-nowrap">
                <span
                  dir={isAr ? "rtl" : "ltr"}
                  className="block pl-5 pr-4 text-base font-medium"
                >
                  {t(UI.title)}
                </span>
              </span>
            </span>
            <span className="flex h-12 w-12 flex-none items-center justify-center rounded-full bg-[#00804D] text-[#fff] transition-colors duration-300 group-hover:bg-[#021C3D] group-focus-visible:bg-[#021C3D]">
              <Sparkle />
            </span>
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}
