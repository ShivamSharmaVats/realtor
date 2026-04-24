"use client";

import { FormEvent, useState } from "react";

const intentLabels = {
  buy: "buy",
  sell: "sell",
  rent: "rent",
} as const;

interface AreaFinderFormProps {
  buttonLabel: string;
}

export function AreaFinderForm({ buttonLabel }: AreaFinderFormProps): React.JSX.Element {
  const [area, setArea] = useState("");
  const [intent, setIntent] = useState<keyof typeof intentLabels>("buy");
  const [result, setResult] = useState("");

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const cleaned = area.trim();
    if (!cleaned) {
      setResult("Please enter a city, ZIP, or region so we can guide you.");
      return;
    }

    setResult(
      `Great choice. For ${cleaned}, we will prepare your ${intentLabels[intent]} plan and suggest your next best step.`,
    );
  };

  return (
    <>
      <form className="area-finder-form" onSubmit={onSubmit}>
        <input
          id="areaName"
          value={area}
          onChange={(event) => setArea(event.target.value)}
          type="text"
          placeholder="City or ZIP"
        />
        <select
          id="intent"
          aria-label="Your goal"
          value={intent}
          onChange={(event) => setIntent(event.target.value as keyof typeof intentLabels)}
        >
          <option value="buy">I want to buy</option>
          <option value="sell">I want to sell</option>
          <option value="rent">I want to rent</option>
        </select>
        <button type="submit" className="button">
          {buttonLabel}
        </button>
      </form>
      <p className="area-result" aria-live="polite">
        {result}
      </p>
    </>
  );
}
