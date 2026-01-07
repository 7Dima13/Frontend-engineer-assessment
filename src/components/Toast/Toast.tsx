import React, { useEffect, useState } from "react";
import "./Toast.css";

export type ToastType = "success" | "error" | "info";

interface ToastProps {
  message: string;
  type?: ToastType;
  duration?: number;       
  onClose?: () => void;   
}

export const Toast: React.FC<ToastProps> = ({
  message,
  type = "info",
  duration = 3000,
  onClose,
}) => {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    if (duration === 0) return; // якщо duration 0 — не приховувати автоматично
    const timer = setTimeout(() => setVisible(false), duration);
    return () => clearTimeout(timer);
  }, [duration]);

  useEffect(() => {
  if (duration === 0) return; 
  const showTimer = setTimeout(() => setVisible(true), 0);
  const timer = setTimeout(() => setVisible(false), duration);
    return () => {
      clearTimeout(showTimer);
      clearTimeout(timer)
    };
}, [message, type, duration]); 

  
  useEffect(() => {
    if (!visible && onClose) {
      onClose();
    }
  }, [visible, onClose]);

  if (!visible) return null;

  return (
    <div className={`toast toast-${type}`}>
      <span>{message}</span>
      <button className="toast-close" onClick={() => setVisible(false)}>
        ✖
      </button>
    </div>
  );
};
