/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ZoomIn, ZoomOut, ChevronLeft, ChevronRight, Share2 } from 'lucide-react';

interface LightboxProps {
  images: { url: string; title: string; description?: string }[];
  initialIndex: number;
  onClose: () => void;
}

export default function Lightbox({ images, initialIndex, onClose }: LightboxProps) {
  const [index, setIndex] = useState(initialIndex);
  const [zoom, setZoom] = useState(1);

  const handleNext = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    setZoom(1);
    setIndex((prev) => (prev + 1) % images.length);
  };

  const handlePrev = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    setZoom(1);
    setIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  const currentImage = images[index];

  return (
    <AnimatePresence>
      <div
        className="fixed inset-0 z-50 flex flex-col justify-between bg-black/95 text-white"
        onClick={onClose}
        id="lightbox-backdrop"
      >
        {/* Top bar controls */}
        <div className="flex items-center justify-between p-4 bg-gradient-to-b from-black/60 to-transparent">
          <div className="text-sm font-sans tracking-wide text-gray-300">
            Image {index + 1} of {images.length}
          </div>
          <div className="flex items-center gap-4">
            <button
              onClick={(e) => {
                e.stopPropagation();
                setZoom((prev) => Math.min(prev + 0.25, 2.5));
              }}
              className="p-2 text-gray-300 hover:text-white hover:bg-white/10 rounded-full transition-colors"
              title="Zoom In"
            >
              <ZoomIn className="w-5 h-5" />
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                setZoom((prev) => Math.max(prev - 0.25, 0.75));
              }}
              className="p-2 text-gray-300 hover:text-white hover:bg-white/10 rounded-full transition-colors"
              title="Zoom Out"
            >
              <ZoomOut className="w-5 h-5" />
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                navigator.clipboard.writeText(currentImage.url);
                alert('Image link copied to clipboard!');
              }}
              className="p-2 text-gray-300 hover:text-white hover:bg-white/10 rounded-full transition-colors"
              title="Copy Image Link"
            >
              <Share2 className="w-5 h-5" />
            </button>
            <button
              onClick={onClose}
              className="p-2 text-gray-300 hover:text-white hover:bg-red-500/20 hover:text-red-400 rounded-full transition-all"
              title="Close"
            >
              <X className="w-6 h-6" />
            </button>
          </div>
        </div>

        {/* Center Stage with Nav Buttons */}
        <div className="relative flex-1 flex items-center justify-center p-4 select-none">
          {/* Left Arrow */}
          <button
            onClick={handlePrev}
            className="absolute left-4 z-10 p-3 bg-black/40 hover:bg-white/10 border border-white/10 rounded-full hover:scale-105 transition-all text-white"
            title="Previous"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          {/* Image Display */}
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.3 }}
            className="max-w-full max-h-[75vh] flex items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={currentImage.url}
              alt={currentImage.title}
              style={{ transform: `scale(${zoom})`, transition: 'transform 0.2s ease-out' }}
              className="max-w-full max-h-[75vh] object-contain rounded-lg shadow-2xl border border-white/5 pointer-events-none"
              referrerPolicy="no-referrer"
            />
          </motion.div>

          {/* Right Arrow */}
          <button
            onClick={handleNext}
            className="absolute right-4 z-10 p-3 bg-black/40 hover:bg-white/10 border border-white/10 rounded-full hover:scale-105 transition-all text-white"
            title="Next"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>

        {/* Bottom Metadata Panel */}
        <div className="p-6 bg-gradient-to-t from-black/80 to-transparent text-center flex flex-col items-center">
          <h3 className="font-display text-xl font-bold tracking-tight text-white mb-2">
            {currentImage.title}
          </h3>
          {currentImage.description && (
            <p className="font-sans text-sm text-gray-400 max-w-2xl leading-relaxed">
              {currentImage.description}
            </p>
          )}
        </div>
      </div>
    </AnimatePresence>
  );
}
