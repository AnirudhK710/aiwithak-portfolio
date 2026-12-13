"use client";

import { Send, X } from "lucide-react";
import ReactMarkdown from "react-markdown";
import { FormEvent, useEffect, useRef, useState } from "react";
import type { PortfolioTopic } from "@/lib/portfolioAnswers";
import PortfolioAvatar from "./PortfolioAvatar";

type Message = { role: "user" | "assistant"; content: string };

const starters = [
  "What has Anirudh built?",
  "How did his team evaluate Caffeinated Professor?",
  "Tell me about the published book chapter",
  "How can I contact Anirudh?",
];

const intro: Message = {
  role: "assistant",
  content: "Hi, I’m the AIWITHAK portfolio guide. Ask me what Anirudh built, how he tested it, or where to read his latest research.",
};

export default function PortfolioChat() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<Message[]>([intro]);
  const topic = useRef<PortfolioTopic | null>(null);
  const inFlight = useRef(false);
  const trigger = useRef<HTMLButtonElement>(null);
  const questionBox = useRef<HTMLInputElement>(null);
  const history = useRef<HTMLDivElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (open) closeButton.current?.focus({ preventScroll: true });
  }, [open]);

  useEffect(() => {
    const log = history.current;
    if (log && messages.length > 1) log.scrollTop = log.scrollHeight;
  }, [messages, loading, open]);

  function close(restoreFocus = true) {
    setOpen(false);
    if (restoreFocus) trigger.current?.focus({ preventScroll: true });
  }

  async function askQuestion(question: string) {
    const message = question.trim();
    if (!message || inFlight.current) return;
    inFlight.current = true;
    setLoading(true);
    setInput("");
    setMessages((current) => [...current, { role: "user", content: message }]);
    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message, topic: topic.current }),
        signal: AbortSignal.timeout(8000),
      });
      const data = await response.json();
      if (response.ok && typeof data.topic === "string") topic.current = data.topic;
      const content = data.answer || data.error;
      if (typeof content !== "string") throw new Error("Missing answer");
      setMessages((current) => [...current, { role: "assistant", content }]);
    } catch {
      setMessages((current) => [...current, {
        role: "assistant",
        content: "I couldn’t reach the guide just now. You can still [browse Anirudh’s projects](#selected-work) or [contact him](#contact).",
      }]);
    } finally {
      inFlight.current = false;
      setLoading(false);
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    void askQuestion(input);
  }

  return (
    <>
      <button ref={trigger} type="button" className="portfolio-chat-trigger ak-chat-trigger"
        aria-label={open ? "Close portfolio chat" : "Chat about Anirudh"}
        aria-expanded={open} aria-controls={open ? "portfolio-chat" : undefined}
        onClick={() => open ? close() : setOpen(true)}>
        <PortfolioAvatar />
        <span className="ak-chat-label">{open ? "Close chat" : "Chat about Anirudh"}</span>
        {open && <X size={16} aria-hidden="true" />}
      </button>

      {open && (
        <aside id="portfolio-chat" role="dialog" aria-labelledby="portfolio-chat-title"
          className="portfolio-chat" onKeyDown={(event) => {
            if (event.key === "Escape") { event.stopPropagation(); close(); }
          }}>
          <div className="portfolio-chat-header">
            <div className="portfolio-chat-avatar"><PortfolioAvatar /></div>
            <div>
              <strong id="portfolio-chat-title">AIWITHAK Portfolio Guide</strong>
              <span>About Anirudh, not a live chat with him</span>
            </div>
            <button ref={closeButton} type="button" className="portfolio-chat-close"
              onClick={() => close()} aria-label="Close chatbot">
              <X size={18} aria-hidden="true" />
            </button>
          </div>

          <div ref={history} className="portfolio-chat-messages" role="log"
            aria-label="Chat messages" aria-live="polite">
            {messages.map((message, index) => (
              <div key={index} className={`chat-message chat-message-${message.role}`}>
                {message.role === "assistant" ? (
                  <ReactMarkdown components={{
                    a: ({ href, children }) => <a href={href} onClick={() => {
                      if (href?.startsWith("#")) close(false);
                    }}>{children}</a>,
                  }}>{message.content}</ReactMarkdown>
                ) : message.content}
              </div>
            ))}
            {loading && <div className="chat-message chat-message-assistant" role="status">Finding an answer…</div>}
          </div>

          {messages.length === 1 && (
            <div className="chat-starters" aria-label="Suggest a question">
              {starters.map((starter) => (
                <button type="button" key={starter} onClick={() => {
                  questionBox.current?.focus({ preventScroll: true });
                  void askQuestion(starter);
                }}>{starter}</button>
              ))}
            </div>
          )}

          <form className="portfolio-chat-form" onSubmit={handleSubmit}>
            <input ref={questionBox} value={input} onChange={(event) => setInput(event.target.value)}
              maxLength={600} placeholder="Ask about Anirudh…" aria-label="Your question" />
            <button type="submit" disabled={loading || !input.trim()} aria-label="Send question">
              <Send size={18} aria-hidden="true" />
            </button>
          </form>

          <div className="portfolio-chat-footer">Answers from the public portfolio. <a href="#contact" onClick={() => close(false)}>Contact Anirudh</a></div>
        </aside>
      )}
    </>
  );
}
