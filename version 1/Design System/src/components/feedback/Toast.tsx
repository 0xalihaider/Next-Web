'use client';

import { createContext, useCallback, useContext, useState, type ReactNode } from 'react';
import { Toast as T } from 'radix-ui';
import { CircleAlert, CircleCheck, Info, X } from 'lucide-react';
import { IconButton } from '../actions/IconButton';
import './feedback.css';

interface ToastItem { id: number; title: string; description?: string; tone?: 'info' | 'success' | 'danger' }
const ToastContext = createContext<(t: Omit<ToastItem, 'id'>) => void>(() => {});

/** Wrap the app once. Toasts are announced politely and pause on hover/focus. */
export function ToastProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<ToastItem[]>([]);
  const push = useCallback((t: Omit<ToastItem, 'id'>) => setItems((list) => [...list.slice(-2), { ...t, id: Date.now() + Math.random() }]), []);
  const icons = { info: Info, success: CircleCheck, danger: CircleAlert };
  return (
    <ToastContext.Provider value={push}>
      <T.Provider swipeDirection="right" duration={5000}>
        {children}
        {items.map((t) => {
          const Icon = icons[t.tone ?? 'info'];
          return (
            <T.Root key={t.id} className="wt-toast" data-tone={t.tone ?? 'info'} type={t.tone === 'danger' ? 'foreground' : 'background'} onOpenChange={(open) => !open && setItems((l) => l.filter((x) => x.id !== t.id))}>
              <Icon aria-hidden="true" />
              <div>
                <T.Title className="wt-toast__title">{t.title}</T.Title>
                {t.description && <T.Description className="wt-toast__description">{t.description}</T.Description>}
              </div>
              <T.Close asChild>
                <IconButton label="Dismiss notification" icon={<X aria-hidden />} size="sm" />
              </T.Close>
            </T.Root>
          );
        })}
        <T.Viewport className="wt-toast-viewport" />
      </T.Provider>
    </ToastContext.Provider>
  );
}

/** const toast = useToast(); toast({ title: 'Workflow published', tone: 'success' }) */
export function useToast() {
  return useContext(ToastContext);
}
