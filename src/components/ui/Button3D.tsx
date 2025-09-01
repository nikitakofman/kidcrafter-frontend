"use client";

import React from "react";

interface Button3DProps {
  children: React.ReactNode;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  variant?: "primary" | "secondary";
  size?: "small" | "medium" | "large";
  fullWidth?: boolean;
  className?: string;
  disabled?: boolean;
}

export default function Button3D({
  children,
  onClick,
  type = "button",
  variant = "primary",
  size = "medium",
  fullWidth = false,
  className = "",
  disabled = false,
}: Button3DProps) {
  const getSizeClasses = () => {
    switch (size) {
      case "small":
        return "px-4 py-2 text-sm";
      case "large":
        return "px-8 py-4 text-lg";
      case "medium":
      default:
        return "px-6 py-3 text-base";
    }
  };

  const getVariantColors = () => {
    if (variant === "primary") {
      return {
        bg: "var(--color-peachy-orange)",
        shadow: "#E85D04",
        shadowLight: "#E85D0441",
        border: "#FF8A4C",
        text: "white",
      };
    } else {
      return {
        bg: "var(--color-lilac)",
        shadow: "#8B5CF6",
        shadowLight: "#8B5CF641",
        border: "#A78BFA",
        text: "white",
      };
    }
  };

  const colors = getVariantColors();
  const sizeClasses = getSizeClasses();

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`
        ${fullWidth ? "w-full" : ""}
        ${sizeClasses}
        cursor-pointer select-none
        active:translate-y-1
        transition-all duration-150
        rounded-full border font-semibold
        ${disabled ? "opacity-50 cursor-not-allowed" : ""}
        ${className}
      `}
      style={{
        background: colors.bg,
        color: colors.text,
        borderColor: colors.border,
        boxShadow: disabled
          ? "none"
          : `0 6px 0 0 ${colors.shadow}, 0 10px 0 0 ${colors.shadowLight}`,
        fontFamily: "var(--font-body)",
      }}
      onMouseDown={(e) => {
        if (!disabled) {
          e.currentTarget.style.boxShadow = `0 0px 0 0 ${colors.shadow}, 0 0px 0 0 ${colors.shadowLight}`;
          e.currentTarget.style.borderBottomWidth = "0px";
        }
      }}
      onMouseUp={(e) => {
        if (!disabled) {
          e.currentTarget.style.boxShadow = `0 6px 0 0 ${colors.shadow}, 0 10px 0 0 ${colors.shadowLight}`;
          e.currentTarget.style.borderBottomWidth = "1px";
        }
      }}
      onMouseLeave={(e) => {
        if (!disabled) {
          e.currentTarget.style.boxShadow = `0 6px 0 0 ${colors.shadow}, 0 10px 0 0 ${colors.shadowLight}`;
          e.currentTarget.style.borderBottomWidth = "1px";
        }
      }}
    >
      <span className="flex items-center justify-center">
        {children}
      </span>
    </button>
  );
}