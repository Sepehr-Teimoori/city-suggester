import React, { useState, useMemo } from "react";
import cities from "../data/cities";

function levenshtein(a, b) {
  const m = a.length;
  const n = b.length;
  const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));

  for (let i = 0; i <= m; i++) dp[i][0] = i;
  for (let j = 0; j <= n; j++) dp[0][j] = j;

  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      dp[i][j] = Math.min(
        dp[i - 1][j] + 1,
        dp[i][j - 1] + 1,
        dp[i - 1][j - 1] + cost
      );
    }
  }
  return dp[m][n];
}

export default function CityInput() {
  const [value, setValue] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(-1);

  const suggestions = useMemo(() => {
    if (!value) return [];
    const scored = cities.map((city) => ({
      city,
      score: levenshtein(value, city),
    }));
    scored.sort((a, b) => {
      if (a.score !== b.score) return a.score - b.score;
      return a.city.localeCompare(b.city);
    });
    return scored.slice(0, 5).map((s) => s.city);
  }, [value]);

  function onChange(e) {
    setValue(e.target.value);
    setSelectedIndex(-1);
  }

  function onKeyDown(e) {
    if (e.key === "ArrowDown") {
      setSelectedIndex((i) => Math.min(i + 1, suggestions.length - 1));
    } else if (e.key === "ArrowUp") {
      setSelectedIndex((i) => Math.max(i - 1, -1));
    } else if (e.key === "Enter") {
      if (selectedIndex >= 0 && selectedIndex < suggestions.length) {
        setValue(suggestions[selectedIndex]);
        setSelectedIndex(-1);
      }
    } else if (e.key === "Escape") {
      setSelectedIndex(-1);
    }
  }

  function onSuggestionClick(idx) {
    setValue(suggestions[idx]);
    setSelectedIndex(-1);
  }

  return (
    <div className="input-container">
      <div className="fancy-input-wrapper">
        <input
          className="fancy-input"
          value={value}
          onChange={onChange}
          onKeyDown={onKeyDown}
          placeholder="نام شهر را وارد کنید..."
          aria-label="city-input"
        />
      </div>

      {value && (
        <div className="suggestions">
          {suggestions.length === 0 ? (
            <div className="no-suggestion">پیشنهاد یافت نشد</div>
          ) : (
            suggestions.map((s, idx) => (
              <div
                key={s}
                className={`suggestion ${
                  idx === selectedIndex ? "active" : ""
                }`}
                onMouseDown={() => onSuggestionClick(idx)}
              >
                {s}
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}
