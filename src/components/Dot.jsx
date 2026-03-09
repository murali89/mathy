import { useRef, useCallback } from 'react';

export default function Dot({ id, color, onDrop }) {
  const ref = useRef(null);
  const startPos = useRef(null);
  const cloneRef = useRef(null);

  const handleStart = useCallback((clientX, clientY) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    startPos.current = {
      x: clientX - rect.left,
      y: clientY - rect.top,
      origLeft: rect.left,
      origTop: rect.top,
    };

    // Create a dragging clone
    const clone = el.cloneNode(true);
    clone.style.position = 'fixed';
    clone.style.left = `${rect.left}px`;
    clone.style.top = `${rect.top}px`;
    clone.style.zIndex = '9999';
    clone.style.pointerEvents = 'none';
    clone.style.transition = 'none';
    document.body.appendChild(clone);
    cloneRef.current = clone;

    el.style.opacity = '0.3';
  }, []);

  const handleMove = useCallback((clientX, clientY) => {
    if (!startPos.current || !cloneRef.current) return;
    cloneRef.current.style.left = `${clientX - startPos.current.x}px`;
    cloneRef.current.style.top = `${clientY - startPos.current.y}px`;
  }, []);

  const handleEnd = useCallback((clientX, clientY) => {
    if (!startPos.current) return;
    const el = ref.current;
    if (el) el.style.opacity = '1';

    if (cloneRef.current) {
      cloneRef.current.remove();
      cloneRef.current = null;
    }

    // Find the drop target under the pointer
    const target = document.elementFromPoint(clientX, clientY);
    if (target) {
      const cell = target.closest('[data-cell-index]');
      if (cell) {
        const cellIndex = parseInt(cell.dataset.cellIndex, 10);
        onDrop(id, color, cellIndex);
      }
    }
    startPos.current = null;
  }, [id, color, onDrop]);

  const onPointerDown = useCallback((e) => {
    e.preventDefault();
    ref.current?.setPointerCapture(e.pointerId);
    handleStart(e.clientX, e.clientY);
  }, [handleStart]);

  const onPointerMove = useCallback((e) => {
    if (!startPos.current) return;
    e.preventDefault();
    handleMove(e.clientX, e.clientY);
  }, [handleMove]);

  const onPointerUp = useCallback((e) => {
    handleEnd(e.clientX, e.clientY);
  }, [handleEnd]);

  return (
    <div
      ref={ref}
      className="dot"
      style={{ background: color, touchAction: 'none' }}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
    />
  );
}
