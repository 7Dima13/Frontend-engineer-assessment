import React, { useState } from "react";
import type { InputHTMLAttributes } from "react";
import "./Input.css";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  clearable?: boolean; 
}

export const Input: React.FC<InputProps> = ({
  type = "text",
  clearable = false,
  ...props
}) => {
  const [value, setValue] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleClear = () => setValue("");
  const togglePassword = () => setShowPassword(!showPassword);

  const inputType = type === "password" ? (showPassword ? "text" : "password") : type;

  return (
    <div className="input-wrapper">
      <input
        {...props}
        type={inputType}
        value={value}
        onChange={(e) => setValue(e.target.value)}
        className="input-field"
      />
      
      {type === "password" && (
        <button
          type="button"
          onClick={togglePassword}
          className="input-icon"
          aria-label="Toggle password visibility"
        >
          {showPassword ? "🙈" : "👁️"}
        </button>
          )}
          
      {clearable && value && (
        <button
          type="button"
          onClick={handleClear}
          className="input-clear"
          aria-label="Clear input"
        >
          ✖
        </button>
      )}
    </div>
  );
};