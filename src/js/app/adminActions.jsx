import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { normalizeAppRoute } from './routes.js';

const AdminActionContext = createContext(null);
let handlerSequence = 0;

function createHandlerId() {
  handlerSequence += 1;
  return `handler-${handlerSequence}`;
}

export function AdminActionProvider({ children }) {
  const location = useLocation();
  const currentPath = normalizeAppRoute(location.pathname);
  const handlersRef = useRef(new Map());
  const savedTimerRef = useRef(null);
  const savingRef = useRef(false);
  const [dirty, setDirty] = useState(false);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  const clearSavedTimer = useCallback(() => {
    if (savedTimerRef.current) {
      window.clearTimeout(savedTimerRef.current);
      savedTimerRef.current = null;
    }
  }, []);

  const setDirtyState = useCallback((nextDirty) => {
    setDirty(Boolean(nextDirty));
    if (nextDirty) {
      clearSavedTimer();
      setSaved(false);
    }
  }, [clearSavedTimer]);

  const registerSaveHandler = useCallback((handler) => {
    if (typeof handler !== 'function') {
      return () => {};
    }

    const id = createHandlerId();
    handlersRef.current.set(id, { handler, path: currentPath });

    return () => {
      handlersRef.current.delete(id);
    };
  }, [currentPath]);

  const collectWindowSaveTasks = useCallback(() => {
    if (typeof window === 'undefined') {
      return [];
    }

    const tasks = [];
    window.dispatchEvent(
      new window.CustomEvent('cartlane:save-current-page', {
        detail: {
          register(task) {
            if (task) {
              tasks.push(Promise.resolve(task));
            }
          },
        },
      })
    );

    return tasks;
  }, []);

  const saveCurrentPage = useCallback(async () => {
    if (savingRef.current) {
      return false;
    }

    const registeredHandlers = Array.from(handlersRef.current.values())
      .filter((entry) => entry.path === currentPath)
      .map((entry) => entry.handler);
    const saveTasks = registeredHandlers.length > 0
      ? registeredHandlers.map((handler) => Promise.resolve().then(handler))
      : collectWindowSaveTasks();

    if (saveTasks.length === 0) {
      return false;
    }

    savingRef.current = true;
    setSaving(true);
    clearSavedTimer();
    setSaved(false);

    const results = await Promise.allSettled(saveTasks);

    savingRef.current = false;
    setSaving(false);

    const allOk = results.every((result) => result.status === 'fulfilled');
    if (allOk) {
      setDirty(false);
      setSaved(true);
      if (typeof window !== 'undefined') {
        savedTimerRef.current = window.setTimeout(() => {
          savedTimerRef.current = null;
          setSaved(false);
        }, 1400);
      }
    }

    return allOk;
  }, [clearSavedTimer, collectWindowSaveTasks, currentPath]);

  useEffect(() => {
    setDirty(false);
    setSaving(false);
    setSaved(false);
    savingRef.current = false;
    clearSavedTimer();
  }, [clearSavedTimer, currentPath]);

  useEffect(() => () => clearSavedTimer(), [clearSavedTimer]);

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;

    const handleDirtyState = (event) => {
      setDirtyState(Boolean(event?.detail?.dirty));
    };

    window.addEventListener('cartlane:dirty-state', handleDirtyState);
    return () => window.removeEventListener('cartlane:dirty-state', handleDirtyState);
  }, [setDirtyState]);

  useEffect(() => {
    if (typeof window === 'undefined' || !dirty) return undefined;

    const handleBeforeUnload = (event) => {
      event.preventDefault();
      event.returnValue = '';
    };

    window.addEventListener('beforeunload', handleBeforeUnload);
    return () => window.removeEventListener('beforeunload', handleBeforeUnload);
  }, [dirty]);

  const value = useMemo(() => ({
    dirty,
    saved,
    saving,
    setDirtyState,
    registerSaveHandler,
    saveCurrentPage,
  }), [dirty, registerSaveHandler, saveCurrentPage, saved, saving, setDirtyState]);

  return (
    <AdminActionContext.Provider value={value}>
      {children}
    </AdminActionContext.Provider>
  );
}

export function useAdminPageActions() {
  const context = useContext(AdminActionContext);
  if (!context) {
    throw new Error('useAdminPageActions must be used within AdminActionProvider');
  }

  return context;
}
