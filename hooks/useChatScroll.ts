
import React, { useRef, useEffect } from 'react';
import type { Message } from '../types';

export function useChatScroll(dep: Message[]): React.RefObject<HTMLDivElement> {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (ref.current) {
      ref.current.scrollTop = ref.current.scrollHeight;
    }
  }, [dep]);
  return ref;
}
