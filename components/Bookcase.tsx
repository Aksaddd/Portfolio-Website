import { BOOKS, SHELVES, type Book } from "@/data/books";

/** Relative luminance of a #rrggbb color, 0 (black) to 1 (white). */
function luminance(hex: string) {
  const n = parseInt(hex.slice(1), 16);
  const [r, g, b] = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((v) => {
    const c = v / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

/** Small stable number from a string, so each book keeps its size between renders. */
function hash(s: string) {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0;
  return h;
}

function Spine({ book }: { book: Book }) {
  const [a, b] = book.cover;
  const h = hash(book.title);
  // Longer titles get a thicker spine; heights vary a little, like a real shelf.
  const long = book.title.length > 22;
  const width = long ? 28 : Math.min(24, Math.max(18, 11 + book.title.length * 0.5));
  const height = 106 + (h % 5) * 6;
  const ink = luminance(a) > 0.45 ? "#1b1a17" : "#f4efe4";

  return (
    <li
      title={`${book.title} — ${book.author}`}
      className="group relative shrink-0 rounded-[3px] transition-transform duration-300 ease-out hover:-translate-y-1.5"
      style={{
        width,
        height,
        // Shaded edges make the flat color read as a rounded spine.
        background: `linear-gradient(90deg, rgba(0,0,0,0.35) 0%, rgba(0,0,0,0) 14%, rgba(255,255,255,0.12) 30%, rgba(0,0,0,0) 55%, rgba(0,0,0,0.3) 100%), linear-gradient(180deg, ${a}, ${b})`,
        boxShadow: "inset 0 0 0 1px rgba(0,0,0,0.25), 0 2px 4px rgba(0,0,0,0.4)",
      }}
    >
      {/* Head and tail bands, as on a cloth binding */}
      <span className="absolute inset-x-0 top-1.5 h-px" style={{ background: ink, opacity: 0.35 }} />
      <span className="absolute inset-x-0 bottom-1.5 h-px" style={{ background: ink, opacity: 0.35 }} />
      <span
        className="absolute inset-x-0 top-3 bottom-3 flex items-center justify-center overflow-hidden"
        style={{ color: ink }}
      >
        <span
          className={`font-serif text-[0.5rem] leading-[1.1] overflow-hidden max-h-full ${
            long ? "text-center [display:-webkit-box] [-webkit-box-orient:vertical] [-webkit-line-clamp:2]" : "whitespace-nowrap text-ellipsis"
          }`}
          style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}
        >
          {book.title}
        </span>
      </span>
    </li>
  );
}

/**
 * Every course book in the Eureka library as a spine on a wooden case, one
 * shelf per Eureka shelf. Hover a spine to lift it; its tooltip names the author.
 */
export default function Bookcase() {
  return (
    <div
      className="rounded-lg p-2 md:p-2.5"
      style={{
        background: "linear-gradient(180deg, #3a2716 0%, #2a1b0f 100%)",
        boxShadow: "inset 0 0 0 1px rgba(255,220,170,0.08), 0 20px 40px -20px rgba(0,0,0,0.8)",
      }}
    >
      {SHELVES.map((s) => {
        const books = BOOKS.filter((b) => b.shelf === s.id);
        if (books.length === 0) return null;
        return (
          <div key={s.id} className="mb-2 last:mb-0">
            {/* back of the compartment */}
            <div
              className="relative rounded-sm px-2 pt-6 overflow-x-auto [scrollbar-width:thin]"
              style={{
                background:
                  "linear-gradient(180deg, #120c07 0%, #1c130b 70%, #24180d 100%)",
                boxShadow: "inset 0 10px 18px -8px rgba(0,0,0,0.9)",
              }}
            >
              <p className="absolute left-2 top-1.5 font-mono text-[0.55rem] tracking-[0.25em] uppercase text-[#c9a77c]/80">
                {s.name} <span className="text-[#c9a77c]/50">· {books.length}</span>
              </p>
              <ul className="flex items-end gap-px min-w-max">
                {books.map((b) => (
                  <Spine key={b.title} book={b} />
                ))}
              </ul>
            </div>
            {/* the plank the books stand on */}
            <div
              className="h-2 rounded-b-sm"
              style={{
                background: "linear-gradient(180deg, #6b4a2b 0%, #4a321c 60%, #3a2716 100%)",
                boxShadow: "0 3px 6px rgba(0,0,0,0.5)",
              }}
            />
          </div>
        );
      })}
    </div>
  );
}
