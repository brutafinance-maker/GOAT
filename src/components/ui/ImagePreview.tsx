import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ExternalLink } from 'lucide-react';
import Button from './Button';

interface ImagePreviewProps {
  src: string;
  onRemove?: () => void;
  label?: string;
  className?: string;
}

const ImagePreview: React.FC<ImagePreviewProps> = ({
  src,
  onRemove,
  label,
  className = '',
}) => {
  return (
    <AnimatePresence>
      {src && (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.9 }}
          className={`relative group rounded-[2rem] overflow-hidden border border-white/10 aspect-video bg-white/5 ${className}`}
        >
          <img
            src={src}
            alt={label || "Preview"}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
          
          {/* Overlay */}
          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3">
            {onRemove && (
              <Button
                variant="danger"
                size="icon"
                onClick={onRemove}
                className="rounded-full shadow-lg"
              >
                <X size={18} />
              </Button>
            )}
            <a 
              href={src} 
              target="_blank" 
              rel="noreferrer"
              className="p-3 bg-white/10 backdrop-blur-md rounded-full text-white hover:bg-white/20 transition-all border border-white/10"
            >
              <ExternalLink size={18} />
            </a>
          </div>

          {label && (
            <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent">
              <span className="text-[10px] font-black uppercase tracking-widest text-white">{label}</span>
            </div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ImagePreview;
