import React, { useState, useRef } from 'react';
import { motion } from 'motion/react';
import { Upload, X, AlertCircle, FileImage } from 'lucide-react';
import Button from './Button';

interface ImageUploadProps {
  onImageSelect: (file: File | null) => void;
  label?: string;
  helperText?: string;
  error?: string;
  maxSizeMB?: number;
  className?: string;
}

const ImageUpload: React.FC<ImageUploadProps> = ({
  onImageSelect,
  label,
  helperText = "PNG, JPG ou WEBP até 5MB",
  error: externalError,
  maxSizeMB = 5,
  className = '',
}) => {
  const [preview, setPreview] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const validateFile = (file: File): boolean => {
    setError(null);
    
    // Validate type
    const validTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];
    if (!validTypes.includes(file.type)) {
      setError("Formato inválido. Use JPG, PNG ou WEBP.");
      return false;
    }

    // Validate size
    if (file.size > maxSizeMB * 1024 * 1024) {
      setError(`Arquivo muito grande. Máximo ${maxSizeMB}MB.`);
      return false;
    }

    return true;
  };

  const handleFile = (file: File) => {
    if (validateFile(file)) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
      onImageSelect(file);
    } else {
      onImageSelect(null);
    }
  };

  const onFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      handleFile(e.target.files[0]);
    }
  };

  const onDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const onDragLeave = () => {
    setIsDragging(false);
  };

  const onDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  const removeImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    setPreview(null);
    setError(null);
    onImageSelect(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  /*
   * FUTURE FIREBASE STORAGE INTEGRATION:
   * 
   * static async upload(file, path) {
   *   const storageRef = ref(storage, path);
   *   const uploadTask = await uploadBytes(storageRef, file);
   *   return await getDownloadURL(uploadTask.ref);
   * }
   * 
   * static async delete(fullPath) {
   *   const storageRef = ref(storage, fullPath);
   *   await deleteObject(storageRef);
   * }
   */

  return (
    <div className={`w-full space-y-3 ${className}`}>
      {label && (
        <label className="block text-[10px] font-black text-white/40 uppercase tracking-[0.2em] ml-2">
          {label}
        </label>
      )}

      <div
        onClick={() => fileInputRef.current?.click()}
        onDragOver={onDragOver}
        onDragLeave={onDragLeave}
        onDrop={onDrop}
        className={`
          relative cursor-pointer group min-h-[200px] rounded-[2.5rem] border-2 border-dashed flex flex-col items-center justify-center p-8 transition-all duration-300
          ${isDragging 
            ? 'border-accent bg-accent/5' 
            : preview 
              ? 'border-white/20 hover:border-accent/40' 
              : 'border-white/5 bg-white/[0.02] hover:bg-white/5 hover:border-white/10'
          }
          ${(error || externalError) ? 'border-red-500/30 bg-red-500/5' : ''}
        `}
      >
        <input
          type="file"
          ref={fileInputRef}
          onChange={onFileChange}
          accept="image/png, image/jpeg, image/jpg, image/webp"
          className="hidden"
        />

        {preview ? (
          <div className="relative w-full h-full flex flex-col items-center">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="relative rounded-2xl overflow-hidden aspect-video w-full max-w-sm border border-white/10"
            >
              <img src={preview} alt="Preview" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <p className="text-[10px] font-black uppercase text-white tracking-widest">Toque para Alterar</p>
              </div>
            </motion.div>
            
            <Button
              variant="danger"
              size="icon"
              onClick={removeImage}
              className="absolute -top-3 -right-3 rounded-full shadow-2xl z-10"
            >
              <X size={16} />
            </Button>
            
            <div className="mt-4 flex items-center gap-2">
              <FileImage size={14} className="text-accent" />
              <span className="text-[9px] font-black text-white/40 uppercase tracking-widest">Imagem selecionada</span>
            </div>
          </div>
        ) : (
          <div className="text-center">
            <div className="w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center text-white/10 mb-4 mx-auto group-hover:text-accent group-hover:bg-accent/10 transition-all duration-300">
              <Upload size={32} />
            </div>
            <p className="text-sm font-black text-white uppercase italic mb-1">Selecionar Mídia</p>
            <p className="text-[9px] font-bold text-muted uppercase tracking-widest">{helperText}</p>
          </div>
        )}
      </div>

      {(error || externalError) && (
        <div className="flex items-center gap-2 text-red-500 ml-4 animate-shake">
          <AlertCircle size={12} />
          <p className="text-[9px] font-black uppercase tracking-widest">{error || externalError}</p>
        </div>
      )}
    </div>
  );
};

export default ImageUpload;
