import { useState, useRef, useCallback } from 'react';
import { Upload, Link, Copy, Check, X, Image as ImageIcon, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { uploadImage, deleteImage, type UploadResult } from '@/lib/supabase';

interface UploadedImage {
  id: string;
  file: File;
  preview: string;
  url: string;
  path: string;
  status: 'uploading' | 'complete' | 'error';
  progress: number;
  errorMessage?: string;
}

export function ImageUpload() {
  const [images, setImages] = useState<UploadedImage[]>([]);
  const [isDragging, setIsDragging] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFiles = useCallback(async (files: FileList | null) => {
    if (!files) return;

    const imageFiles = Array.from(files).filter(file => file.type.startsWith('image/'));
    
    for (const file of imageFiles) {
      const id = Math.random().toString(36).substring(2, 10);
      const preview = URL.createObjectURL(file);

      // Add to state with uploading status
      const newImage: UploadedImage = {
        id,
        file,
        preview,
        url: '',
        path: '',
        status: 'uploading',
        progress: 0,
      };

      setImages(prev => [newImage, ...prev]);

      // Simulate progress
      const progressInterval = setInterval(() => {
        setImages(prev => 
          prev.map(img => 
            img.id === id && img.status === 'uploading' && img.progress < 90
              ? { ...img, progress: Math.min(img.progress + Math.random() * 20, 90) }
              : img
          )
        );
      }, 200);

      try {
        // Upload to Supabase
        const result: UploadResult = await uploadImage(file);
        
        clearInterval(progressInterval);

        setImages(prev => 
          prev.map(img => 
            img.id === id 
              ? { ...img, url: result.url, path: result.path, status: 'complete', progress: 100 }
              : img
          )
        );
      } catch (error) {
        clearInterval(progressInterval);
        const errorMessage = error instanceof Error ? error.message : 'Upload failed';
        
        setImages(prev => 
          prev.map(img => 
            img.id === id 
              ? { ...img, status: 'error', progress: 0, errorMessage }
              : img
          )
        );
      }
    }
  }, []);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    handleFiles(e.dataTransfer.files);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    handleFiles(e.target.files);
  };

  const handleCopyUrl = async (id: string, url: string) => {
    try {
      await navigator.clipboard.writeText(url);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  const handleRemove = async (id: string) => {
    const image = images.find(img => img.id === id);
    if (!image) return;

    // Revoke object URL to free memory
    URL.revokeObjectURL(image.preview);

    // If uploaded to Supabase, delete from storage
    if (image.path && image.status === 'complete') {
      try {
        await deleteImage(image.path);
      } catch (error) {
        console.error('Failed to delete from storage:', error);
      }
    }

    setImages(prev => prev.filter(img => img.id !== id));
  };

  const handleRetry = async (id: string) => {
    const image = images.find(img => img.id === id);
    if (!image) return;

    // Reset status
    setImages(prev => 
      prev.map(img => 
        img.id === id 
          ? { ...img, status: 'uploading', progress: 0, errorMessage: undefined }
          : img
      )
    );

    // Simulate progress
    const progressInterval = setInterval(() => {
      setImages(prev => 
        prev.map(img => 
          img.id === id && img.status === 'uploading' && img.progress < 90
            ? { ...img, progress: Math.min(img.progress + Math.random() * 20, 90) }
            : img
        )
      );
    }, 200);

    try {
      const result: UploadResult = await uploadImage(image.file);
      
      clearInterval(progressInterval);

      setImages(prev => 
        prev.map(img => 
          img.id === id 
            ? { ...img, url: result.url, path: result.path, status: 'complete', progress: 100 }
            : img
        )
      );
    } catch (error) {
      clearInterval(progressInterval);
      const errorMessage = error instanceof Error ? error.message : 'Upload failed';
      
      setImages(prev => 
        prev.map(img => 
          img.id === id 
            ? { ...img, status: 'error', progress: 0, errorMessage }
            : img
        )
      );
    }
  };

  const handleClickUpload = () => {
    fileInputRef.current?.click();
  };

  return (
    <section id="upload" className="relative w-full bg-[#0d1310] py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <span className="text-xs uppercase tracking-[0.3em] text-[#c6f6a6] mb-4 block">
            Get Started
          </span>
          <h2 className="font-manrope text-4xl md:text-5xl lg:text-6xl font-bold text-[#f4f4f4] mb-4">
            Upload Your <span className="font-playfair italic font-normal">Images</span>
          </h2>
          <p className="text-[#f4f4f4]/70 text-lg max-w-2xl mx-auto">
            Drag and drop or click to select images. Get instant URLs powered by Supabase.
          </p>
        </div>

        {/* Upload Area */}
        <div
          onClick={handleClickUpload}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          className={`
            relative border-2 border-dashed rounded-2xl p-12 md:p-16
            cursor-pointer transition-all duration-300
            ${isDragging 
              ? 'border-[#c6f6a6] bg-[#c6f6a6]/10' 
              : 'border-[#f4f4f4]/30 bg-[#f4f4f4]/5 hover:border-[#f4f4f4]/50 hover:bg-[#f4f4f4]/10'
            }
          `}
        >
          <input
            ref={fileInputRef}
            type="file"
            multiple
            accept="image/*"
            onChange={handleInputChange}
            className="hidden"
          />
          
          <div className="flex flex-col items-center text-center">
            <div className={`
              w-20 h-20 rounded-full flex items-center justify-center mb-6
              transition-all duration-300
              ${isDragging ? 'bg-[#c6f6a6] scale-110' : 'bg-[#f4f4f4]/10'}
            `}>
              <Upload className={`
                w-10 h-10 transition-colors duration-300
                ${isDragging ? 'text-[#0d1310]' : 'text-[#c6f6a6]'}
              `} />
            </div>
            
            <h3 className="font-manrope text-xl md:text-2xl font-semibold text-[#f4f4f4] mb-2">
              {isDragging ? 'Drop images here' : 'Drag & drop images here'}
            </h3>
            <p className="text-[#f4f4f4]/60 mb-4">
              or click to browse from your device
            </p>
            <div className="flex items-center gap-4 text-sm text-[#f4f4f4]/40">
              <span className="flex items-center gap-1">
                <ImageIcon className="w-4 h-4" />
                JPG, PNG, GIF, WebP
              </span>
              <span>•</span>
              <span>Up to 10MB</span>
            </div>
          </div>
        </div>

        {/* Uploaded Images Grid */}
        {images.length > 0 && (
          <div className="mt-12">
            <h3 className="font-manrope text-xl font-semibold text-[#f4f4f4] mb-6">
              Your Images ({images.length})
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {images.map((image) => (
                <div
                  key={image.id}
                  className="bg-[#f4f4f4]/5 rounded-xl overflow-hidden border border-[#f4f4f4]/10"
                >
                  {/* Image Preview */}
                  <div className="relative aspect-video bg-[#0d1310]">
                    <img
                      src={image.preview}
                      alt={image.file.name}
                      className="w-full h-full object-cover"
                    />
                    
                    {/* Remove Button */}
                    <button
                      onClick={() => handleRemove(image.id)}
                      className="absolute top-2 right-2 w-8 h-8 rounded-full bg-[#0d1310]/80 
                        flex items-center justify-center text-[#f4f4f4]/70 
                        hover:bg-[#0d1310] hover:text-[#f4f4f4] transition-colors z-10"
                    >
                      <X className="w-4 h-4" />
                    </button>

                    {/* Uploading Overlay */}
                    {image.status === 'uploading' && (
                      <div className="absolute inset-0 bg-[#0d1310]/70 flex flex-col items-center justify-center z-0">
                        <Loader2 className="w-8 h-8 text-[#c6f6a6] animate-spin mb-2" />
                        <span className="text-[#f4f4f4] text-sm font-medium">
                          {Math.round(image.progress)}%
                        </span>
                        <div className="w-32 h-1 bg-[#f4f4f4]/20 rounded-full mt-2 overflow-hidden">
                          <div 
                            className="h-full bg-[#c6f6a6] transition-all duration-200"
                            style={{ width: `${image.progress}%` }}
                          />
                        </div>
                      </div>
                    )}

                    {/* Error Overlay */}
                    {image.status === 'error' && (
                      <div className="absolute inset-0 bg-[#0d1310]/80 flex flex-col items-center justify-center z-0">
                        <X className="w-8 h-8 text-red-400 mb-2" />
                        <span className="text-red-400 text-sm font-medium text-center px-4">
                          {image.errorMessage || 'Upload failed'}
                        </span>
                        <button
                          onClick={() => handleRetry(image.id)}
                          className="mt-3 px-4 py-2 bg-[#c6f6a6] text-[#0d1310] rounded-lg text-sm font-medium hover:bg-[#c6f6a6]/90 transition-colors"
                        >
                          Retry
                        </button>
                      </div>
                    )}
                  </div>

                  {/* Image Info */}
                  <div className="p-4">
                    <p className="text-[#f4f4f4] text-sm font-medium truncate mb-1">
                      {image.file.name}
                    </p>
                    <p className="text-[#f4f4f4]/50 text-xs mb-3">
                      {(image.file.size / 1024 / 1024).toFixed(2)} MB
                    </p>

                    {/* URL Display */}
                    {image.status === 'complete' && (
                      <div className="flex items-center gap-2">
                        <div className="flex-1 bg-[#0d1310] rounded-lg px-3 py-2 flex items-center gap-2">
                          <Link className="w-4 h-4 text-[#c6f6a6] flex-shrink-0" />
                          <span className="text-[#f4f4f4]/70 text-xs truncate">
                            {image.url}
                          </span>
                        </div>
                        <Button
                          size="sm"
                          onClick={() => handleCopyUrl(image.id, image.url)}
                          className={`
                            flex-shrink-0 transition-all duration-200
                            ${copiedId === image.id 
                              ? 'bg-[#c6f6a6] text-[#0d1310] hover:bg-[#c6f6a6]' 
                              : 'bg-[#f4f4f4]/10 text-[#f4f4f4] hover:bg-[#c6f6a6] hover:text-[#0d1310]'
                            }
                          `}
                        >
                          {copiedId === image.id ? (
                            <Check className="w-4 h-4" />
                          ) : (
                            <Copy className="w-4 h-4" />
                          )}
                        </Button>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Features Row */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { icon: Upload, label: 'Instant Upload', desc: 'No waiting' },
            { icon: Link, label: 'Direct URLs', desc: 'Ready to use' },
            { icon: Check, label: '99.9% Uptime', desc: 'Always available' },
            { icon: ImageIcon, label: 'All Formats', desc: 'JPG PNG GIF' },
          ].map((feature, index) => (
            <div key={index} className="text-center">
              <feature.icon className="w-6 h-6 text-[#c6f6a6] mx-auto mb-2" />
              <p className="text-[#f4f4f4] font-medium text-sm">{feature.label}</p>
              <p className="text-[#f4f4f4]/50 text-xs">{feature.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
