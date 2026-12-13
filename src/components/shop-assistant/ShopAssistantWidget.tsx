"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useDispatch } from "react-redux";
import { toast } from "sonner";
import { Minus, Send, ShoppingCart, X } from "lucide-react";
import { addToCart } from "@/redux/slices/CartSlice";
import {
  IShopAssistantProduct,
  IShopAssistantTurn,
  useSendShopAssistantMessageMutation,
} from "@/redux/features/shopAssistant/shopAssistant.api";

interface IChatMessage {
  id: string;
  role: "user" | "model";
  text: string;
  products?: IShopAssistantProduct[];
  /** Tappable answers/follow-ups the assistant offered with this reply. */
  quickReplies?: string[];
  isError?: boolean;
}

/** The server accepts at most 16 earlier turns. */
const MAX_HISTORY_TURNS = 16;

const GREETING =
  "আসসালামু আলাইকুম! আপনার ত্বক, চুল বা স্বাস্থ্যের কোন সমস্যার জন্য পণ্য খুঁজছেন? সমস্যাটা লিখুন, আমি আমাদের পণ্য থেকে সাজেস্ট করব।\n\nHi! Tell me what you need help with and I'll suggest products from our shop.";

/** Common questions shown under the greeting; tapping one sends it. */
const STARTER_QUESTIONS = [
  "ব্রণ আর দাগের জন্য কী ভালো?",
  "আমার ত্বক খুব শুষ্ক",
  "চুল পড়া কমাতে চাই",
  "মুখের কালো দাগ দূর করতে চাই",
  "What products do you sell?",
];

/** A row of tappable chips; each one sends its text as the customer's message. */
function QuickReplies({
  options,
  onPick,
  disabled,
}: {
  options: string[];
  onPick: (text: string) => void;
  disabled?: boolean;
}) {
  return (
    <div className="flex flex-wrap gap-1.5">
      {options.map((text) => (
        <button
          key={text}
          type="button"
          onClick={() => onPick(text)}
          disabled={disabled}
          className="rounded-full border border-amber-300 bg-white px-3 py-1.5 text-left text-xs font-medium text-[#1e2a38] shadow-sm transition-colors hover:border-amber-400 hover:bg-amber-50 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {text}
        </button>
      ))}
    </div>
  );
}

const hasOffer = (p: IShopAssistantProduct) =>
  typeof p.discountPrice === "number" &&
  p.discountPrice > 0 &&
  p.discountPrice < p.price;

const errorText = (err: unknown) => {
  const data = (err as { data?: { message?: unknown } })?.data;
  if (data && typeof data.message === "string") return data.message;
  return "Something went wrong. Please try again.";
};

/**
 * What the model said earlier, as text the server can send back to it.
 * The suggested slugs are included so follow-up questions ("is the first
 * one good for oily skin?") still know which products were meant.
 */
const toTurnText = (m: IChatMessage) =>
  m.products && m.products.length > 0
    ? `${m.text}\n(Suggested products: ${m.products.map((p) => p.slug).join(", ")})`
    : m.text;

/**
 * The butterfly "F" from the Farin Fusion logo, gold on the site's navy.
 * The source PNG has a lot of empty space around the mark, so it is zoomed in.
 */
function LogoMark({ size }: { size: number }) {
  return (
    <span
      className="relative block shrink-0 overflow-hidden rounded-full bg-[#1e2a38] ring-1 ring-amber-400/70"
      style={{ width: size, height: size }}
    >
      <Image
        src="/assets/Farin-Fusion-01.png"
        alt="Farin Fusion"
        fill
        sizes={`${size * 2}px`}
        className="scale-[1.6] object-cover"
      />
    </span>
  );
}

/** How long the "Shop with AI" bubble stays in and out. */
const TEASER_HIDDEN_MS = 5000;
const TEASER_SHOWN_MS = 3500;

/** The closed state: a round button with a bubble that pops out now and then. */
function LauncherButton({ onOpen }: { onOpen: () => void }) {
  const [showTeaser, setShowTeaser] = useState(false);

  useEffect(() => {
    const timer = setTimeout(
      () => setShowTeaser((shown) => !shown),
      showTeaser ? TEASER_SHOWN_MS : TEASER_HIDDEN_MS,
    );
    return () => clearTimeout(timer);
  }, [showTeaser]);

  return (
    <div className="fixed bottom-3 right-3 z-50 sm:bottom-5 sm:right-5 max-lg:bottom-[calc(1.25rem+env(safe-area-inset-bottom))] max-lg:left-1/2 max-lg:right-auto max-lg:-translate-x-1/2">
      {/* The button below carries the label, so the bubble is visual only. */}
      <div
        aria-hidden="true"
        onClick={onOpen}
        className={`absolute bottom-full right-0 mb-2.5 origin-bottom-right cursor-pointer whitespace-nowrap rounded-2xl border border-amber-400/60 bg-[#1e2a38] px-3.5 py-2 shadow-xl transition-all duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] motion-reduce:transition-none max-lg:left-1/2 max-lg:right-auto max-lg:mb-4 max-lg:origin-bottom max-lg:-translate-x-1/2 max-lg:[body[data-action-bar]_&]:hidden ${
          showTeaser
            ? "translate-y-0 scale-100 opacity-100"
            : "pointer-events-none translate-y-8 scale-0 opacity-0"
        }`}
      >
        <p className="text-[13px] font-bold leading-tight text-amber-400">
          ✨ Shop with AI
        </p>
        <p className="text-[11px] leading-tight text-gray-300">
          Find the right product
        </p>
        {/* Tail pointing down at the middle of the button. */}
        <span className="absolute -bottom-[5px] right-[29px] max-lg:right-[calc(50%-5px)] h-2.5 w-2.5 rotate-45 border-b border-r border-amber-400/60 bg-[#1e2a38]" />
      </div>

      <button
        type="button"
        onClick={onOpen}
        aria-label="Open Shop with AI"
        className="relative flex h-[68px] w-[68px] max-lg:h-[60px] max-lg:w-[60px] max-lg:origin-bottom max-lg:[body[data-action-bar]_&]:scale-[0.72] items-center justify-center overflow-hidden rounded-full shadow-lg transition-[transform,box-shadow] duration-300 hover:scale-105 hover:shadow-xl hover:shadow-fuchsia-500/30"
      >
        {/* Spinning RGB border: only the 5px ring around the navy padding shows. */}
        <span
          aria-hidden="true"
          className="absolute inset-0 animate-spin [animation-duration:3s] motion-reduce:animate-none"
          style={{
            background:
              "conic-gradient(#ff0040, #ffb000, #30ff60, #00d0ff, #6040ff, #ff00c8, #ff0040)",
          }}
        />
        <span className="relative flex h-[58px] w-[58px] max-lg:h-[50px] max-lg:w-[50px] items-center justify-center rounded-full bg-[#1e2a38]">
          <LogoMark size={48} />
        </span>
      </button>
    </div>
  );
}

/** Common Banglish words, to show the thinking steps in Bangla for Banglish writers too. */
const BANGLISH_WORDS = new Set([
  "ami", "amar", "apni", "apnar", "ki", "kivabe", "kemon", "korbo", "kori",
  "kore", "korte", "ache", "achhe", "nai", "onek", "valo", "bhalo", "jonno",
  "chai", "lagbe", "koto", "dam", "hoy", "hobe", "theke", "kono", "eta", "ota",
  "keno", "amake", "dite", "parbo", "pari", "khub", "shudhu", "kichu",
]);

const isBanglaMessage = (text: string) => {
  if (/[ঀ-৿]/.test(text)) return true;
  const words = text.toLowerCase().match(/[a-z]+/g) ?? [];
  return words.filter((w) => BANGLISH_WORDS.has(w)).length >= 2;
};

type MessageKind = "product" | "problem" | "shop" | "general";

/**
 * Keyword hints for what the customer's message is about, in English,
 * Banglish and Bangla. Only used to pick the loading text, so a wrong guess
 * just shows slightly less fitting text; the answer itself is unaffected.
 */
const KIND_HINTS: { kind: MessageKind; latin: RegExp; bangla: string[] }[] = [
  {
    // A question about a specific product: price, usage, ingredients...
    kind: "product",
    latin:
      /\b(price|dam|daam|cost|how to use|use korbo|use kor\w*|kivabe|kibhabe|kibabe|ingredients?|upadan|size|ml|stock|available|reviews?|rating|original|asol|compare|difference|parthokko|this one|first one|second one|eta|ota|eita|oita|ei product|prothom ta)\b/i,
    bangla: ["দাম", "কিভাবে", "কীভাবে", "ব্যবহার", "উপাদান", "সাইজ", "রিভিউ", "আসল", "পার্থক্য", "স্টক", "এটা", "ওটা", "প্রথমটা"],
  },
  {
    // A skin, hair or health problem.
    kind: "problem",
    latin:
      /\b(acne|pimples?|bron|brone|dry|oily|dark ?spots?|spots?|daag|dag|wrinkles?|hair ?fall|chul ?pora|chul ?pore|dandruff|khuski|khushki|itch\w*|chulkani|allerg\w*|rash\w*|sun ?burn|tan|tanning|pigment\w*|melasma|mesta|blackheads?|whiteheads?|pores?|dull|sensitive|problem|somossa|shomossa|issue|weight|ojon|gas|acidity|pain|betha|batha|fata|cracked)\b/i,
    bangla: ["সমস্যা", "ব্রণ", "দাগ", "শুষ্ক", "তৈলাক্ত", "চুল পড়", "খুশকি", "চুলকানি", "অ্যালার্জি", "এলার্জি", "ব্যথা", "ওজন", "গ্যাস", "মেছতা", "ফাটা"],
  },
  {
    // A general question about the shop's range.
    kind: "shop",
    latin:
      /\b(sell|selling|products|brands?|categor\w*|offers?|discount\w*|sale|collection|new arrivals?|best ?sell\w*|ki ki|kon kon|all products?|sob product\w*)\b/i,
    bangla: ["কি কি", "কী কী", "কোন কোন", "ব্র্যান্ড", "অফার", "ছাড়", "ডিসকাউন্ট", "ক্যাটাগরি", "সব পণ্য", "কালেকশন"],
  },
];

const detectMessageKind = (text: string): MessageKind =>
  KIND_HINTS.find(
    (h) => h.latin.test(text) || h.bangla.some((w) => text.includes(w)),
  )?.kind ?? "general";

const THINKING_STEPS: Record<MessageKind, { en: string[]; bn: string[] }> = {
  problem: {
    en: ["Understanding your concern", "Looking through our products", "Picking the best match for you"],
    bn: ["আপনার সমস্যাটা বুঝছি", "আমাদের পণ্যগুলো দেখছি", "আপনার জন্য সেরা পণ্য বাছাই করছি"],
  },
  product: {
    en: ["Reading your question", "Checking the product details", "Preparing your answer"],
    bn: ["আপনার প্রশ্নটা পড়ছি", "পণ্যের তথ্য দেখে নিচ্ছি", "উত্তর তৈরি করছি"],
  },
  shop: {
    en: ["Reading your question", "Going through our collection", "Preparing your answer"],
    bn: ["আপনার প্রশ্নটা পড়ছি", "আমাদের কালেকশন দেখছি", "উত্তর তৈরি করছি"],
  },
  general: {
    en: ["Reading your message", "Looking up the information", "Preparing your answer"],
    bn: ["আপনার মেসেজটা পড়ছি", "তথ্য খুঁজে দেখছি", "উত্তর তৈরি করছি"],
  },
};
const STEP_INTERVAL_MS = 2200;

/** Shown while the assistant works: what it is doing, step by step. */
function ThinkingIndicator({ message }: { message: string }) {
  const texts = THINKING_STEPS[detectMessageKind(message)];
  const steps = isBanglaMessage(message) ? texts.bn : texts.en;
  const [step, setStep] = useState(0);

  useEffect(() => {
    const timer = setInterval(
      () => setStep((s) => Math.min(s + 1, steps.length - 1)),
      STEP_INTERVAL_MS,
    );
    return () => clearInterval(timer);
  }, [steps.length]);

  return (
    <div className="flex items-center gap-2.5" role="status" aria-live="polite">
      <span className="animate-pulse">
        <LogoMark size={28} />
      </span>
      <div className="flex items-center gap-2 rounded-2xl rounded-bl-sm bg-white px-3 py-2 text-sm text-gray-600 shadow-sm">
        <span key={step} className="animate-in fade-in duration-500">
          {steps[step]}
        </span>
        <span className="flex items-center gap-1" aria-hidden="true">
          {[0, 150, 300].map((delay) => (
            <span
              key={delay}
              className="h-1.5 w-1.5 animate-bounce rounded-full bg-amber-400"
              style={{ animationDelay: `${delay}ms` }}
            />
          ))}
        </span>
      </div>
    </div>
  );
}

function ProductSuggestion({ product }: { product: IShopAssistantProduct }) {
  const dispatch = useDispatch();
  const offer = hasOffer(product);
  const image = product.images[0];

  const handleAdd = () => {
    dispatch(
      addToCart({
        _id: product._id,
        slug: product.slug,
        title: product.title,
        price: product.price,
        discountPrice: product.discountPrice ?? 0,
        images: product.images,
        availableStock: product.availableStock,
        quantity: 1,
      }),
    );
    toast.success(`${product.title} added to cart!`);
  };

  return (
    <div className="flex items-center gap-3 rounded-xl border border-gray-100 bg-white p-2 shadow-sm">
      <Link
        href={`/product/${product.slug}`}
        className="relative h-14 w-14 shrink-0 overflow-hidden rounded-lg bg-gray-50"
      >
        {image && (
          <Image
            src={image}
            alt={product.title}
            fill
            sizes="56px"
            className="object-cover"
          />
        )}
      </Link>
      <div className="min-w-0 flex-1">
        <Link
          href={`/product/${product.slug}`}
          className="line-clamp-2 text-[13px] font-semibold leading-snug text-gray-900 hover:text-amber-500"
        >
          {product.title}
        </Link>
        <p className="mt-0.5 text-[13px] font-bold text-gray-900">
          ৳ {(offer ? product.discountPrice! : product.price).toLocaleString()}
          {offer && (
            <span className="ml-1.5 text-[11px] font-normal text-gray-400 line-through">
              ৳ {product.price.toLocaleString()}
            </span>
          )}
        </p>
      </div>
      <button
        type="button"
        onClick={handleAdd}
        aria-label={`Add ${product.title} to cart`}
        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#1e2a38] text-white transition-colors hover:bg-amber-400 hover:text-[#1e2a38]"
      >
        <ShoppingCart size={15} />
      </button>
    </div>
  );
}

export default function ShopAssistantWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  // Kept only in memory: closing the tab ends the conversation.
  const [messages, setMessages] = useState<IChatMessage[]>([]);
  const [sendMessage, { isLoading }] = useSendShopAssistantMessageMutation();

  const bottomRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isOpen, isLoading]);

  useEffect(() => {
    if (isOpen) textareaRef.current?.focus();
  }, [isOpen]);

  /** Sends the typed text, or a tapped suggestion when one is given. */
  const handleSend = async (picked?: string) => {
    const text = (picked ?? input).trim();
    if (!text || isLoading) return;

    const history: IShopAssistantTurn[] = messages
      .filter((m) => !m.isError)
      .map((m) => ({ role: m.role, text: toTurnText(m).slice(0, 3000) }))
      .slice(-MAX_HISTORY_TURNS);

    setMessages((prev) => [
      ...prev,
      { id: crypto.randomUUID(), role: "user", text },
    ]);
    if (picked === undefined) setInput("");

    try {
      const res = await sendMessage({ message: text.slice(0, 1000), history }).unwrap();
      setMessages((prev) => [
        ...prev,
        {
          id: crypto.randomUUID(),
          role: "model",
          text: res.data.reply,
          products: res.data.products,
          quickReplies: res.data.quickReplies ?? [],
        },
      ]);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        {
          id: crypto.randomUUID(),
          role: "model",
          text: errorText(err),
          isError: true,
        },
      ]);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <>
      {isOpen ? (
        <button
          type="button"
          onClick={() => setIsOpen(false)}
          aria-label="Close Shop with AI"
          className="fixed bottom-3 right-3 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#1e2a38] text-amber-400 shadow-lg ring-2 ring-amber-400/60 transition-[box-shadow,background-color] duration-300 ease-out hover:bg-[#263548] hover:ring-amber-400 sm:bottom-5 sm:right-5 max-lg:bottom-[calc(1.25rem+env(safe-area-inset-bottom))] max-lg:left-1/2 max-lg:right-auto max-lg:-translate-x-1/2 max-lg:[body[data-action-bar]_&]:scale-[0.8]"
        >
          <X size={24} />
        </button>
      ) : (
        <LauncherButton onOpen={() => setIsOpen(true)} />
      )}

      {isOpen && (
        <div className="fixed bottom-[88px] right-4 z-50 flex h-[min(600px,calc(100dvh-7rem))] sm:bottom-24 max-lg:bottom-[calc(var(--bottom-nav,0px)+2rem)] max-lg:h-[min(600px,calc(100dvh-var(--bottom-nav,0px)-4rem))] w-[440px] max-w-[calc(100vw-2rem)] flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-2xl">
          <div className="flex items-center gap-3 bg-[#1e2a38] px-4 py-3 text-white">
            <LogoMark size={40} />
            <div className="min-w-0 flex-1">
              <p className="text-sm font-bold leading-tight text-amber-400">
                Shop with AI
              </p>
              <p className="text-xs text-gray-300">
                Farin Fusion · Tell us your problem, get product suggestions
              </p>
            </div>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Minimize chat"
              title="Minimize"
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-gray-300 transition-colors hover:bg-white/10 hover:text-amber-400"
            >
              <Minus size={20} />
            </button>
          </div>

          <div className="flex-1 space-y-3 overflow-y-auto bg-gray-50 px-3 py-4 [scrollbar-color:#d1d5db_transparent] [scrollbar-width:thin]">
            <div className="max-w-[85%] whitespace-pre-wrap rounded-2xl rounded-bl-sm bg-white px-3 py-2 text-sm leading-relaxed text-gray-800 shadow-sm">
              {GREETING}
            </div>

            {messages.length === 0 && (
              <QuickReplies
                options={STARTER_QUESTIONS}
                onPick={handleSend}
                disabled={isLoading}
              />
            )}

            {messages.map((msg, index) =>
              msg.role === "user" ? (
                <div key={msg.id} className="flex justify-end">
                  <p className="max-w-[85%] whitespace-pre-wrap rounded-2xl rounded-br-sm bg-[#1e2a38] px-3 py-2 text-sm leading-relaxed text-white">
                    {msg.text}
                  </p>
                </div>
              ) : (
                <div key={msg.id} className="space-y-2">
                  <p
                    className={`max-w-[85%] whitespace-pre-wrap rounded-2xl rounded-bl-sm px-3 py-2 text-sm leading-relaxed shadow-sm ${
                      msg.isError
                        ? "bg-red-50 text-red-700"
                        : "bg-white text-gray-800"
                    }`}
                  >
                    {msg.text}
                  </p>
                  {msg.products && msg.products.length > 0 && (
                    <div className="space-y-2">
                      {msg.products.map((p) => (
                        <ProductSuggestion key={p._id} product={p} />
                      ))}
                    </div>
                  )}
                  {/* Only the latest reply's options; older ones are out of date. */}
                  {index === messages.length - 1 &&
                    !isLoading &&
                    msg.quickReplies &&
                    msg.quickReplies.length > 0 && (
                      <QuickReplies
                        options={msg.quickReplies}
                        onPick={handleSend}
                      />
                    )}
                </div>
              ),
            )}

            {isLoading && (
              <ThinkingIndicator
                message={
                  [...messages].reverse().find((m) => m.role === "user")
                    ?.text ?? ""
                }
              />
            )}

            <div ref={bottomRef} />
          </div>

          <div className="flex items-center gap-2.5 border-t border-gray-100 bg-white p-3">
            <textarea
              ref={textareaRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              rows={3}
              maxLength={1000}
              placeholder="আপনার সমস্যা লিখুন... / Describe your problem..."
              className="max-h-36 min-h-[76px] flex-1 resize-none overflow-y-auto rounded-xl border border-gray-200 px-3 py-2 text-sm leading-relaxed outline-none [scrollbar-width:none] focus:border-amber-400 [&::-webkit-scrollbar]:hidden"
            />
            <button
              type="button"
              onClick={() => handleSend()}
              disabled={!input.trim() || isLoading}
              aria-label="Send message"
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#1e2a38] text-amber-400 shadow-sm transition-colors hover:bg-[#263548] disabled:cursor-not-allowed disabled:bg-gray-200 disabled:text-gray-400"
            >
              <Send size={18} className="-ml-0.5 mt-0.5" />
            </button>
          </div>
        </div>
      )}
    </>
  );
}
