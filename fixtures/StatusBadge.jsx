import React from "react";

export const readyColor = "#83b5f4";
export const waitingColor = "#f4e1ae";

export function StatusBadge({ children, color }) {
  return (
    <span style={{
      display: "inline-block",
      padding: "8px 14px",
      borderRadius: "999px",
      background: color,
      color: "#172b21",
      font: "600 16px system-ui, sans-serif",
    }}>
      {children}
    </span>
  );
}
