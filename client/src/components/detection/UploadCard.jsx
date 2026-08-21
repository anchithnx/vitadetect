import React, { useCallback, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { UploadCloud, ImageOff, X, Camera, ScanEye, Layers } from 'lucide-react';

const ACCEPTED_TYPES = ['image/jpeg', 'image/jpg', 'image/png'];
const MAX_SIZE_MB = 8;
const MAX_FILES = 4;

/**
 * Multi-image upload card.
 *
 * Props:
 *   files           – File[]          currently selected files (managed by parent)
 *   onFilesChange   – (File[]) => void  called whenever the list changes
 */
export default function UploadCard({ files = [], onFilesChange }) {
  const [dragActive, setDragActive] = useState(false);
  const [error, setError] = useState('');
  const inputRef = useRef(null);

  const validateFile = (f) => {
    if (!ACCEPTED_TYPES.includes(f.type)) return `"${f.name}" is not a JPG or PNG.`;
    if (f.size > MAX_SIZE_MB * 1024 * 1024) return `"${f.name}" exceeds ${MAX_SIZE_MB} MB.`;
    return '';
  };

  const addFiles = useCallback((incoming) => {
    const incomingArr = Array.from(incoming);
    const remaining = MAX_FILES - files.length;

    if (remaining <= 0) {
      setError(`You can upload a maximum of ${MAX_FILES} images.`);
      return;
    }

    // Validate each new file
    for (const f of incomingArr.slice(0, remaining)) {
      const err = validateFile(f);
      if (err) { setError(err); return; }
    }

    setError('');
    const toAdd = incomingArr.slice(0, remaining);
    // Deduplicate by name + size to avoid accidental re-adds
    const existing = new Set(files.map(f => `${f.name}|${f.size}`));
    const unique = toAdd.filter(f => !existing.has(`${f.name}|${f.size}`));
    onFilesChange([...files, ...unique]);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [files, onFilesChange]);

  const removeFile = (index) => {
    const next = files.filter((_, i) => i !== index);
    onFilesChange(next);
    setError('');
  };

  const onDrop = (e) => {
    e.preventDefault();
    setDragActive(false);
    addFiles(e.dataTransfer.files);
  };

  const canAddMore = files.length < MAX_FILES;

  return (
    <div className="space-y-4">
      {/* Thumbnail grid */}
      {files.length > 0 && (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          <AnimatePresence>
            {files.map((file, idx) => {
              const url = URL.createObjectURL(file);
              return (
                <motion.div
                  key={`${file.name}-${file.size}-${idx}`}
                  initial={{ opacity: 0, scale: 0.88 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.88 }}
                  transition={{ duration: 0.22 }}
                  className="relative group rounded-xl overflow-hidden border border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 aspect-square"
                >
                  <img
                    src={url}
                    alt={`Upload ${idx + 1}`}
                    className="w-full h-full object-cover"
                    onLoad={() => URL.revokeObjectURL(url)}
                  />
                  {/* Overlay with file name on hover */}
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors flex items-end p-2 opacity-0 group-hover:opacity-100">
                    <span className="text-[10px] text-white font-mono truncate">{file.name}</span>
                  </div>
                  {/* Remove button */}
                  <button
                    onClick={() => removeFile(idx)}
                    className="absolute right-1.5 top-1.5 flex h-6 w-6 items-center justify-center rounded-full bg-white/90 dark:bg-slate-800/90 text-slate-600 dark:text-slate-300 shadow hover:text-danger hover:bg-white transition-colors"
                    aria-label={`Remove photo ${idx + 1}`}
                  >
                    <X size={12} />
                  </button>
                  {/* Index badge */}
                  <div className="absolute left-1.5 top-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-primary text-white text-[10px] font-bold shadow">
                    {idx + 1}
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      )}

      {/* Drop zone — stays visible while user can still add more photos */}
      {canAddMore && (
        <div>
          <motion.div
            onDragOver={(e) => { e.preventDefault(); setDragActive(true); }}
            onDragLeave={() => setDragActive(false)}
            onDrop={onDrop}
            onClick={() => inputRef.current?.click()}
            whileHover={{ scale: 1.01 }}
            className={`flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed transition-colors ${
              dragActive
                ? 'border-primary bg-primary-50 dark:bg-primary-500/10'
                : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-surface-cardDark'
            } ${files.length > 0 ? 'p-8' : 'p-14'}`}
          >
            <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary-50 text-primary dark:bg-primary-500/10">
              {files.length === 0 ? <UploadCloud size={26} /> : <Camera size={22} />}
            </div>

            {files.length === 0 ? (
              <>
                <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
                  Drag & drop your photos here
                </h3>
                <p className="mt-2 text-sm text-slate-500 dark:text-slate-400 text-center max-w-xs">
                  Upload <strong>1–4 photos</strong> of different visible areas
                  <span className="text-primary font-medium"> (eyes, tongue, nails, skin)</span> for
                  a more accurate result — JPG or PNG, up to {MAX_SIZE_MB} MB each.
                </p>
              </>
            ) : (
              <p className="text-sm font-medium text-slate-600 dark:text-slate-300">
                Add another photo
                <span className="ml-1 text-xs text-slate-400">({files.length}/{MAX_FILES} selected)</span>
              </p>
            )}

            <div className="mt-4 flex gap-3">
              <span className="btn-primary !px-5 !py-2.5 text-sm">
                <Camera size={15} />
                {files.length === 0 ? 'Choose Photos' : 'Add Photo'}
              </span>
            </div>

            <input
              ref={inputRef}
              type="file"
              accept={ACCEPTED_TYPES.join(',')}
              multiple
              className="hidden"
              onChange={(e) => addFiles(e.target.files)}
            />
          </motion.div>

          {/* Region hint chips — only shown before first upload */}
          {files.length === 0 && (
            <div className="mt-3 flex flex-wrap gap-2 justify-center">
              {['Eyes', 'Tongue', 'Nails', 'Skin'].map((region) => (
                <span
                  key={region}
                  className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-1 text-xs text-slate-500 dark:text-slate-400"
                >
                  <ScanEye size={11} className="text-primary" />
                  {region}
                </span>
              ))}
            </div>
          )}

          {error && (
            <p className="mt-3 flex items-center gap-2 text-sm text-danger">
              <ImageOff size={16} /> {error}
            </p>
          )}
        </div>
      )}

      {/* When all 4 slots are filled, show a summary bar instead of the drop zone */}
      {!canAddMore && (
        <div className="flex items-center gap-3 rounded-xl border border-emerald-200 dark:border-emerald-500/30 bg-emerald-50 dark:bg-emerald-500/10 px-4 py-3 text-sm text-emerald-700 dark:text-emerald-300">
          <Layers size={16} className="shrink-0" />
          <span>
            <strong>{MAX_FILES} photos selected</strong> — remove one to swap it out.
          </span>
        </div>
      )}
    </div>
  );
}