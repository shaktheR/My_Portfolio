import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';

export default function Lightbox({ items, index, onClose, onIndex }) {
  const open = index !== null && index >= 0;

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onIndex((index + 1) % items.length);
      if (e.key === 'ArrowLeft') onIndex((index - 1 + items.length) % items.length);
    };
    document.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [open, index, items.length, onClose, onIndex]);

  const item = open ? items[index] : null;

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-50 flex flex-col bg-ink/95 p-4 text-paper md:p-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          role="dialog"
          aria-modal="true"
          aria-label="Image viewer"
          onClick={onClose}
        >
          <div className="flex justify-end">
            <button autoFocus onClick={onClose} aria-label="Close image viewer" className="p-2 hover:text-moss">
              <X size={26} />
            </button>
          </div>
          <div className="relative flex min-h-0 flex-1 items-center justify-center" onClick={(e) => e.stopPropagation()}>
            {items.length > 1 && (
              <button onClick={() => onIndex((index - 1 + items.length) % items.length)} aria-label="Previous image" className="absolute left-0 z-10 p-2 hover:text-moss">
                <ChevronLeft size={32} />
              </button>
            )}
            <AnimatePresence mode="wait">
              <motion.img
                key={item.id}
                src={item.image_url}
                alt={item.description || 'Gallery image'}
                className="max-h-full max-w-full object-contain"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25 }}
              />
            </AnimatePresence>
            {items.length > 1 && (
              <button onClick={() => onIndex((index + 1) % items.length)} aria-label="Next image" className="absolute right-0 z-10 p-2 hover:text-moss">
                <ChevronRight size={32} />
              </button>
            )}
          </div>
          {item.description && <p className="mx-auto mt-4 max-w-2xl text-center text-sm text-paper/80">{item.description}</p>}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
