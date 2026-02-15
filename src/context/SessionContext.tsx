"use client";

import { createContext, useContext, useReducer, type Dispatch, type ReactNode } from 'react';
import type { SessionState, SessionAction, HistoryEntry } from '@/types';

const initialState: SessionState = {
  onboarding: null,
  messages: [],
  history: [],
  starterQuestions: [],
  isOnboardingComplete: false,
};

function sessionReducer(state: SessionState, action: SessionAction): SessionState {
  switch (action.type) {
    case 'SET_ONBOARDING':
      return {
        ...state,
        onboarding: action.payload,
        isOnboardingComplete: true,
      };

    case 'ADD_MESSAGE': {
      const newMessages = [...state.messages, action.payload];
      // If this is a user message, add to history when the next assistant message arrives
      // If this is an assistant message and the previous was a user message, create a history entry
      let newHistory = state.history;
      if (action.payload.role === 'assistant' && state.messages.length > 0) {
        const lastUserMsg = [...state.messages].reverse().find(m => m.role === 'user');
        if (lastUserMsg) {
          const alreadyInHistory = state.history.some(h => h.answerId === action.payload.id);
          if (!alreadyInHistory) {
            const entry: HistoryEntry = {
              id: `history-${Date.now()}`,
              question: lastUserMsg.content.slice(0, 120),
              answerId: action.payload.id,
              timestamp: action.payload.timestamp,
            };
            newHistory = [...state.history, entry];
          }
        }
      }
      return { ...state, messages: newMessages, history: newHistory };
    }

    case 'UPDATE_MESSAGE': {
      const { id, ...updates } = action.payload;
      return {
        ...state,
        messages: state.messages.map(m =>
          m.id === id ? { ...m, ...updates } : m
        ),
      };
    }

    case 'SET_STARTER_QUESTIONS':
      return { ...state, starterQuestions: action.payload };

    case 'RESET_SESSION':
      return { ...initialState };

    default:
      return state;
  }
}

interface SessionContextValue {
  state: SessionState;
  dispatch: Dispatch<SessionAction>;
}

const SessionContext = createContext<SessionContextValue | null>(null);

export function SessionProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(sessionReducer, initialState);

  return (
    <SessionContext.Provider value={{ state, dispatch }}>
      {children}
    </SessionContext.Provider>
  );
}

export function useSession() {
  const context = useContext(SessionContext);
  if (!context) {
    throw new Error('useSession must be used within a SessionProvider');
  }
  return context;
}
