#!/usr/bin/env node
/**
 * Random inspirational quote generator about science and AI.
 * Usage: node quotes.js [--category <cat>] [--json]
 */

const quotes = [
  // Science
  { text: "The important thing is not to stop questioning. Curiosity has its own reason for existence.", author: "Albert Einstein", category: "science" },
  { text: "Nothing in life is to be feared, it is only to be understood.", author: "Marie Curie", category: "science" },
  { text: "The good thing about science is that it's true whether or not you believe in it.", author: "Neil deGrasse Tyson", category: "science" },
  { text: "Somewhere, something incredible is waiting to be known.", author: "Carl Sagan", category: "science" },
  { text: "I would rather have questions that can't be answered than answers that can't be questioned.", author: "Richard Feynman", category: "science" },

  // AI
  { text: "We can only see a short distance ahead, but we can see plenty there that needs to be done.", author: "Alan Turing", category: "ai" },
  { text: "The question of whether a computer can think is no more interesting than the question of whether a submarine can swim.", author: "Edsger Dijkstra", category: "ai" },
  { text: "Machine intelligence is the last invention that humanity will ever need to make.", author: "Nick Bostrom", category: "ai" },
  { text: "The Analytical Engine has no pretensions to originate anything. It can do whatever we know how to order it to perform.", author: "Ada Lovelace", category: "ai" },
  { text: "By far the greatest danger of Artificial Intelligence is that people conclude too early that they understand it.", author: "Eliezer Yudkowsky", category: "ai" },

  // Research
  { text: "Research is what I'm doing when I don't know what I'm doing.", author: "Wernher von Braun", category: "research" },
  { text: "In research the front line is almost always in a fog.", author: "Francis Crick", category: "research" },
  { text: "The most exciting phrase to hear in science is not 'Eureka!' but 'That's funny...'", author: "Isaac Asimov", category: "research" },
  { text: "If we knew what it was we were doing, it would not be called research, would it?", author: "Albert Einstein", category: "research" },
  { text: "An experiment is a question which science poses to Nature, and a measurement is the recording of Nature's answer.", author: "Max Planck", category: "research" },

  // Future
  { text: "The best way to predict the future is to invent it.", author: "Alan Kay", category: "future" },
  { text: "The future belongs to those who believe in the beauty of their dreams.", author: "Eleanor Roosevelt", category: "future" },
  { text: "The only way to do great work is to love what you do.", author: "Steve Jobs", category: "future" },
  { text: "The future is already here — it's just not evenly distributed.", author: "William Gibson", category: "future" },
  { text: "Any sufficiently advanced technology is indistinguishable from magic.", author: "Arthur C. Clarke", category: "future" },
  { text: "We are stuck with technology when what we really want is just stuff that works.", author: "Douglas Adams", category: "future" },
  { text: "The science of today is the technology of tomorrow.", author: "Edward Teller", category: "future" },
];

/**
 * Parse command line arguments.
 * @returns {{ category: string | null, json: boolean }}
 */
function parseArgs() {
  const args = process.argv.slice(2);
  let category = null;
  let json = false;

  for (let i = 0; i < args.length; i++) {
    if (args[i] === "--category" && args[i + 1]) {
      category = args[i + 1].toLowerCase();
      i++;
    } else if (args[i] === "--json") {
      json = true;
    } else if (args[i] === "--help" || args[i] === "-h") {
      console.log(`
Usage: node quotes.js [options]

Options:
  --category <cat>  Filter by category (science, ai, research, future)
  --json            Output as JSON
  --help, -h        Show this help message
`);
      process.exit(0);
    }
  }

  return { category, json };
}

/**
 * Get a random quote, optionally filtered by category.
 * @param {string | null} category
 * @returns {{ text: string, author: string, category: string } | null}
 */
function getRandomQuote(category) {
  let filtered = quotes;

  if (category) {
    filtered = quotes.filter(q => q.category === category);
    if (filtered.length === 0) {
      return null;
    }
  }

  const index = Math.floor(Math.random() * filtered.length);
  return filtered[index];
}

/**
 * Display quote with fancy Unicode box border.
 * @param {{ text: string, author: string, category: string }} quote
 */
function displayQuote(quote) {
  const maxWidth = 62;
  const textLines = wrapText(quote.text, maxWidth - 6);
  const attribution = `— ${quote.author}`;

  // Calculate box width based on content
  const contentWidth = Math.max(
    ...textLines.map(l => l.length),
    attribution.length + 10
  );
  const boxWidth = Math.min(Math.max(contentWidth + 6, 40), maxWidth);

  const topBorder = "╔" + "═".repeat(boxWidth) + "╗";
  const bottomBorder = "╚" + "═".repeat(boxWidth) + "╝";
  const emptyLine = "║" + " ".repeat(boxWidth) + "║";

  console.log(topBorder);
  console.log(emptyLine);

  for (const line of textLines) {
    const quoted = `"${line}"`;
    const padding = boxWidth - quoted.length - 2;
    console.log("║  " + quoted + " ".repeat(Math.max(0, padding)) + "║");
  }

  const attrPadding = boxWidth - attribution.length - 2;
  console.log("║" + " ".repeat(Math.max(2, attrPadding)) + attribution + "  ║");

  console.log(emptyLine);
  console.log(bottomBorder);
}

/**
 * Wrap text to fit within a maximum width.
 * @param {string} text
 * @param {number} maxWidth
 * @returns {string[]}
 */
function wrapText(text, maxWidth) {
  const words = text.split(" ");
  const lines = [];
  let currentLine = "";

  for (const word of words) {
    if (currentLine.length + word.length + 1 <= maxWidth) {
      currentLine += (currentLine ? " " : "") + word;
    } else {
      if (currentLine) lines.push(currentLine);
      currentLine = word;
    }
  }
  if (currentLine) lines.push(currentLine);

  return lines;
}

// Main execution
const { category, json } = parseArgs();
const quote = getRandomQuote(category);

if (!quote) {
  console.error(`No quotes found for category: ${category}`);
  console.error("Available categories: science, ai, research, future");
  process.exit(1);
}

if (json) {
  console.log(JSON.stringify(quote, null, 2));
} else {
  displayQuote(quote);
}
