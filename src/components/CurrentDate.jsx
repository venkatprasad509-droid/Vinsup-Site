"use client";
import { useEffect, useState } from "react";

// Pages are built ahead of time, so today's date is filled in by the browser.
export default function CurrentDate({ format }) {
  const [text, setText] = useState("");
  useEffect(() => setText(format(new Date())), [format]);
  return text;
}

const year = (d) => String(d.getFullYear());
const longDate = (d) =>
  d.toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });

export const CurrentYear = () => <CurrentDate format={year} />;
export const CurrentLongDate = () => <CurrentDate format={longDate} />;
