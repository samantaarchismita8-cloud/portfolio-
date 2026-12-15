"use client";
import { useState, useEffect } from "react";
import { RotateCcw, Play, Pause } from "lucide-react";
import { traceSort } from "@/lib/quicksort";
const steps = traceSort([7, 3, 9, 1, 6, 2, 8, 4, 5]);
export default function SortDemo() {
  const [index, setIndex] = useState(0),
    [playing, setPlaying] = useState(false);
  const { values, pivot, note } = steps[index];
  const end = index === steps.length - 1;
  useEffect(() => {
    if (!playing) return;
    if (end) {
      setPlaying(false);
      return;
    }
    const timer = setTimeout(() => setIndex((i) => i + 1), 1000);
    return () => clearTimeout(timer);
  }, [playing, index, end]);
  return (
    <div className="sort">
      <div className="flex justify-between items-center">
        <strong>Quick Sort</strong>
        <small>Interactive illustration</small>
      </div>
      <div className="bars">
        {values.map((v, i) => (
          <div
            key={v}
            style={{
              height: v * 9 + 16 + "%",
              left: (i * 100) / values.length + "%",
            }}
            className={pivot === i ? "pivot" : ""}
          >
            {v}
          </div>
        ))}
      </div>
      <p aria-live="polite">{note}</p>
      <div className="flex gap-2">
        <button
          onClick={() => {
            if (end) setIndex(0);
            setPlaying(!playing);
          }}
        >
          {playing ? <Pause /> : <Play />}
          {playing ? "Pause" : end ? "Replay" : "Run sort"}
        </button>
        <button disabled={end || playing} onClick={() => setIndex(index + 1)}>
          Step
        </button>
        <button
          aria-label="Reset sorting"
          onClick={() => {
            setPlaying(false);
            setIndex(0);
          }}
        >
          <RotateCcw />
        </button>
      </div>
    </div>
  );
}
