import React from "react";

export default function ProgressCircle({ value = 65, size = 48, stroke = 6, color = "#2563EB" }) {
  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (value / 100) * circumference;

  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="inline-block">
      <defs>
        <filter id="shadow" x="-50%" y="-50%" width="200%" height="200%">
          <feDropShadow dx="0" dy="1" stdDeviation="1" floodColor="#000" floodOpacity="0.08" />
        </filter>
      </defs>
      <g transform={`translate(${size / 2}, ${size / 2})`}>
        <circle
          r={radius}
          fill="none"
          stroke="#E6EEF9"
          strokeWidth={stroke}
        />
        <circle
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          style={{ transition: "stroke-dashoffset 0.6s ease" }}
          transform="rotate(-90)"
          filter="url(#shadow)"
        />
        <text x="0" y="4" textAnchor="middle" fontSize="10" fill="#1f2937" fontWeight="600">
          {value}%
        </text>
      </g>
    </svg>
  );
}
