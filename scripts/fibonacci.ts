#!/usr/bin/env npx ts-node
/**
 * Fibonacci sequence generator with multiple output formats.
 * Supports both iterative and recursive (memoized) implementations.
 */

import { Command } from "commander";

type OutputFormat = "json" | "lines" | "csv";
type Algorithm = "iterative" | "recursive";

interface FibonacciResult {
  sequence: string[];
  count: number;
  timeMs: number;
  algorithm: Algorithm;
}

// Memoization cache for recursive implementation
const memo: Map<number, bigint> = new Map();

/**
 * Generate Fibonacci number at position n using memoized recursion.
 */
function fibRecursive(n: number): bigint {
  if (n <= 0) return 0n;
  if (n === 1) return 1n;

  const cached = memo.get(n);
  if (cached !== undefined) return cached;

  const result = fibRecursive(n - 1) + fibRecursive(n - 2);
  memo.set(n, result);
  return result;
}

/**
 * Generate first N Fibonacci numbers using recursive approach.
 */
function generateFibonacciRecursive(count: number): bigint[] {
  memo.clear();
  const sequence: bigint[] = [];
  for (let i = 0; i < count; i++) {
    sequence.push(fibRecursive(i));
  }
  return sequence;
}

/**
 * Generate first N Fibonacci numbers using iterative approach.
 */
function generateFibonacciIterative(count: number): bigint[] {
  if (count <= 0) return [];
  if (count === 1) return [0n];

  const sequence: bigint[] = [0n, 1n];
  for (let i = 2; i < count; i++) {
    sequence.push(sequence[i - 1] + sequence[i - 2]);
  }
  return sequence.slice(0, count);
}

/**
 * Generate Fibonacci numbers up to a limit using iterative approach.
 */
function generateFibonacciUpToLimit(limit: bigint): bigint[] {
  if (limit < 0n) return [];
  if (limit === 0n) return [0n];

  const sequence: bigint[] = [0n, 1n];
  while (true) {
    const next = sequence[sequence.length - 1] + sequence[sequence.length - 2];
    if (next > limit) break;
    sequence.push(next);
  }
  return sequence;
}

/**
 * Format the output based on the specified format.
 */
function formatOutput(
  sequence: bigint[],
  format: OutputFormat,
  timeMs: number,
  algorithm: Algorithm
): string {
  const stringSequence = sequence.map((n) => n.toString());

  switch (format) {
    case "json":
      const result: FibonacciResult = {
        sequence: stringSequence,
        count: sequence.length,
        timeMs: Math.round(timeMs * 1000) / 1000,
        algorithm,
      };
      return JSON.stringify(result, null, 2);

    case "lines":
      return stringSequence.join("\n");

    case "csv":
      return stringSequence.join(",");

    default:
      throw new Error(`Unknown format: ${format}`);
  }
}

const program = new Command();

program
  .name("fibonacci")
  .description("Generate Fibonacci sequences with multiple output formats")
  .version("1.0.0")
  .option("-c, --count <n>", "Generate first N Fibonacci numbers", parseInt)
  .option("-l, --limit <n>", "Generate Fibonacci numbers up to this limit")
  .option(
    "-f, --format <format>",
    "Output format: json, lines, or csv",
    "json"
  )
  .option(
    "-a, --algorithm <algo>",
    "Algorithm: iterative or recursive",
    "iterative"
  )
  .action((options) => {
    const format = options.format as OutputFormat;
    const algorithm = options.algorithm as Algorithm;

    if (!["json", "lines", "csv"].includes(format)) {
      console.error(`Invalid format: ${format}. Use json, lines, or csv.`);
      process.exit(1);
    }

    if (!["iterative", "recursive"].includes(algorithm)) {
      console.error(
        `Invalid algorithm: ${algorithm}. Use iterative or recursive.`
      );
      process.exit(1);
    }

    if (!options.count && !options.limit) {
      console.error("Please specify --count or --limit");
      process.exit(1);
    }

    if (options.count && options.limit) {
      console.error("Please specify either --count or --limit, not both");
      process.exit(1);
    }

    const startTime = performance.now();
    let sequence: bigint[];

    if (options.count) {
      if (algorithm === "recursive") {
        sequence = generateFibonacciRecursive(options.count);
      } else {
        sequence = generateFibonacciIterative(options.count);
      }
    } else {
      const limit = BigInt(options.limit);
      sequence = generateFibonacciUpToLimit(limit);
    }

    const endTime = performance.now();
    const timeMs = endTime - startTime;

    console.log(formatOutput(sequence, format, timeMs, algorithm));
  });

program.parse();
