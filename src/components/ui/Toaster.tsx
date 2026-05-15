"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, CheckCircle, AlertCircle, Info } from "lucide-react";

interface Toast {
  id: string;
  type: "success" | "error" | "info";
  message: string;
}

export function Toaster() {
  const [toasts, setToasts] = useState<Toast[]>([]);

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((toast) => toast.id !== id));
  };

  useEffect(() => {
    if (toasts.length > 0) {
      const timer = setTimeout(() => {
        removeToast(toasts[0].id);
      }, 5000);

      return () => clearTimeout(timer);
    }
  }, [toasts]);

  const getIcon = (type: Toast["type"]) => {
    switch (type) {
      case "success":
        return <CheckCircle className="w-5 h-5 text-cyber-green" />;
      case "error":
        return <AlertCircle className="w-5 h-5 text-cyber-pink" />;
      case "info":
        return <Info className="w-5 h-5 text-cyber-blue" />;
    }
  };

  const getColors = (type: Toast["type"]) => {
    switch (type) {
      case "success":
        return "border-cyber-green/50 bg-cyber-green/10";
      case "error":
        return "border-cyber-pink/50 bg-cyber-pink/10";
      case "info":
        return "border-cyber-blue/50 bg-cyber-blue/10";
    }
  };

  return (
    <div className="fixed bottom-4 right-4 z-50 space-y-2">
      <AnimatePresence>
        {toasts.map((toast) => (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 100 }}
            className={`flex items-center gap-3 p-4 border backdrop-blur-sm ${getColors(
              toast.type
            )} min-w-[300px] max-w-md`}
          >
            {getIcon(toast.type)}
            <p className="flex-1 text-sm font-mono text-cyber-blue">
              {toast.message}
            </p>
            <button
              onClick={() => removeToast(toast.id)}
              className="text-cyber-blue/50 hover:text-cyber-blue transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
