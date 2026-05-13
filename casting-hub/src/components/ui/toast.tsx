import * as React from "react"
import { cn } from "@/lib/utils"

const ToastContext = React.createContext<{
  toasts: { id: string; title: string; description?: string; variant?: 'default' | 'destructive' }[];
  addToast: (toast: { title: string; description?: string; variant?: 'default' | 'destructive' }) => void;
  removeToast: (id: string) => void;
} | null>(null);

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = React.useState<{ id: string; title: string; description?: string; variant?: 'default' | 'destructive' }[]>([]);

  const addToast = React.useCallback((toast: { title: string; description?: string; variant?: 'default' | 'destructive' }) => {
    const id = Math.random().toString(36).substring(2, 9);
    setToasts(prev => [...prev, { ...toast, id }]);
    setTimeout(() => removeToast(id), 5000);
  }, []);

  const removeToast = React.useCallback((id: string) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  }, []);

  return (
    <ToastContext.Provider value={{ toasts, addToast, removeToast }}>
      {children}
      <div className="fixed bottom-4 right-4 z-50 space-y-2">
        {toasts.map(toast => (
          <div
            key={toast.id}
            className={cn(
              "rounded-lg border p-4 shadow-lg min-w-[300px]",
              toast.variant === 'destructive' 
                ? 'bg-destructive text-destructive-foreground border-destructive' 
                : 'bg-background text-foreground'
            )}
          >
            <h4 className="font-semibold">{toast.title}</h4>
            {toast.description && (
              <p className="text-sm opacity-90 mt-1">{toast.description}</p>
            )}
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const context = React.useContext(ToastContext);
  if (!context) {
    throw new Error('useToast must be used within a ToastProvider');
  }
  return context;
}
