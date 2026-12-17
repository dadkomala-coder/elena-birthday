import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { useEffect, useRef, useState, type FormEvent } from "react";

import { HOPES_MAX, HOPES_MIN } from "@/lib/forecast";
import { getBirthdayForecast } from "@/lib/forecast.functions";

import { burstConfetti } from "./confetti";

const IDEAS = [
  "Pass maths without crying",
  "Read 30 books",
  "Travel somewhere new",
  "Finally get the Minecraft server running",
];

export function HopesForecast() {
  const [hopes, setHopes] = useState("");
  const resultRef = useRef<HTMLDivElement>(null);
  const forecastFn = useServerFn(getBirthdayForecast);
  const mutation = useMutation({ mutationFn: (text: string) => forecastFn({ data: { hopes: text } }) });

  const forecast = mutation.data?.forecast ?? null;
  const error = mutation.isError
    ? "Something went wrong sending your hopes. Please try again."
    : (mutation.data?.error ?? null);
  const trimmed = hopes.trim();
  const ready = trimmed.length >= HOPES_MIN && !mutation.isPending;

  useEffect(() => {
    if (!forecast) return;
    resultRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
    burstConfetti(resultRef.current, 26);
  }, [forecast]);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (ready) mutation.mutate(trimmed);
  };

  const addIdea = (idea: string) =>
    setHopes((h) => (h.trim() ? `${h.trim().replace(/[.,;]$/, "")}, ${idea.toLowerCase()}` : idea).slice(0, HOPES_MAX));

  return (
    <div className="card hopes reveal-up">
      <form onSubmit={submit}>
        <label className="number" htmlFor="hopes-input">
          Your hopes for seventeen
        </label>
        <textarea
          id="hopes-input"
          value={hopes}
          onChange={(e) => setHopes(e.target.value)}
          maxLength={HOPES_MAX}
          rows={4}
          placeholder="Big ones, tiny ones, silly ones. Whatever you're hoping this year brings."
        />
        <div className="hopes-ideas">
          {IDEAS.map((idea) => (
            <button key={idea} type="button" className="tag" onClick={() => addIdea(idea)}>
              + {idea}
            </button>
          ))}
        </div>
        <div className="hopes-foot">
          <button type="submit" className="btn" disabled={!ready}>
            {mutation.isPending
              ? "Consulting the forecasters…"
              : forecast
                ? "Forecast again ✿"
                : "Get my forecast ✿"}
          </button>
          <span className="hopes-count">
            {hopes.length}/{HOPES_MAX}
          </span>
        </div>
      </form>
      <div aria-live="polite">
        {error && !mutation.isPending && (
          <p className="hopes-error" role="alert">
            {error}
          </p>
        )}
        {forecast && !mutation.isPending && (
          <div className="note forecast" ref={resultRef} data-testid="forecast">
            <strong>Your official forecast:</strong>
            {forecast.split(/\n{2,}/).map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
