import React, { useState, useRef } from 'react';
import { motion } from 'motion/react';
import { User, Camera, X } from 'lucide-react';
import Button from './Button';

interface AvatarUploadProps {
  currentImageUrl?: string;
  onImageSelect: (file: File | null) => void;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const AvatarUpload: React.FC<AvatarUploadProps> = ({
  currentImageUrl,
  onImageSelect,
  size = 'md',
  className = '',
}) => {
  const [preview, setPreview] = useState<string | null>(currentImageUrl || null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const sizes = {
    sm: 'w-24 h-24',
    md: 'w-32 h-32',
    lg: 'w-48 h-48',
  };

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
      onImageSelect(file);
    }
  };

  const removeAvatar = (e: React.MouseEvent) => {
    e.stopPropagation();
    setPreview(null);
    onImageSelect(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  return (
    <div className={`relative flex flex-col items-center ${className}`}>
      <div 
        onClick={() => fileInputRef.current?.click()}
        className={`
          relative cursor-pointer group rounded-full overflow-hidden border-2 border-dashed border-white/10 p-1 transition-all hover:border-accent/40
          ${sizes[size]}
        `}
      >
        <div className="w-full h-full rounded-full overflow-hidden bg-white/5 flex items-center justify-center relative">
          {preview ? (
            <img src={preview} alt="Avatar" className="w-full h-full object-cover transition-transform group-hover:scale-110" />
          ) : (
            <User size={size === 'lg' ? 64 : 32} className="text-white/10" />
          )}

          {/* Hover Overlay */}
          <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center gap-2">
            <Camera size={20} className="text-accent" />
            <span className="text-[8px] font-black uppercase text-white tracking-widest text-center">Alterar<br/>Avatar</span>
          </div>
        </div>

        <input
          type="file"
          ref={fileInputRef}
          onChange={handleFile}
          accept="image/*"
          className="hidden"
        />
      </div>

      {preview && (
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          className="mt-4"
        >
          <Button
            variant="ghost"
            size="sm"
            onClick={removeAvatar}
            className="rounded-full text-red-500 hover:text-red-400"
          >
            <X size={14} className="mr-2" /> Remover
          </Button>
        </motion.div>
      )}
    </div>
  );
};

export default AvatarUpload;
