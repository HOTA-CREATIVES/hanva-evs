import React, { useRef, useState } from "react";
import { TbUpload, TbPhoto, TbCheck, TbAlertCircle } from "react-icons/tb";
import {
  isCloudinaryConfigured,
  uploadImageToCloudinary,
} from "../../lib/cloudinary";

interface PresetOption {
  label: string;
  url: string;
}

interface ImageUploadFieldProps {
  value: string;
  onChange: (url: string) => void;
  folder: string;
  label?: string;
  presets?: PresetOption[];
}

export default function ImageUploadField({
  value,
  onChange,
  folder,
  label = "Project Image",
  presets,
}: ImageUploadFieldProps) {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState("");
  const [uploadSuccess, setUploadSuccess] = useState(false);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploadError("");
    setUploadSuccess(false);
    setUploading(true);
    try {
      const result = await uploadImageToCloudinary(file, folder);
      onChange(result.secureUrl);
      setUploadSuccess(true);
    } catch (err: unknown) {
      setUploadError(
        err instanceof Error ? err.message : "Image upload failed."
      );
    } finally {
      setUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  };

  return (
    <div className="space-y-2.5">
      <div className="flex items-center justify-between gap-2">
        <label className="block text-xs font-bold uppercase tracking-wider text-zinc-700">
          {label}
        </label>
        <span
          className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${
            isCloudinaryConfigured
              ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
              : "bg-amber-50 text-amber-700 border border-amber-200"
          }`}
        >
          {isCloudinaryConfigured ? "Cloudinary Unsigned Ready" : "Cloudinary Env Missing"}
        </span>
      </div>

      {/* Preview + Upload Button */}
      <div className="flex items-center gap-4">
        <div className="w-24 h-20 rounded-xl overflow-hidden bg-zinc-100 border border-zinc-200 shrink-0 flex items-center justify-center">
          {value ? (
            <img
              src={value}
              alt="Preview"
              className="w-full h-full object-cover"
            />
          ) : (
            <TbPhoto className="w-6 h-6 text-zinc-400" />
          )}
        </div>

        <div className="flex-1 space-y-2">
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            className="hidden"
          />
          <button
            type="button"
            disabled={uploading}
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-zinc-950 text-white text-xs font-bold uppercase tracking-wider hover:bg-zinc-800 disabled:opacity-60 transition-colors cursor-pointer"
          >
            <TbUpload className="w-4 h-4 text-orion-orange" />
            {uploading ? "Uploading to Cloudinary..." : "Upload Image"}
          </button>

          {uploadSuccess && (
            <p className="text-[11px] font-semibold text-emerald-700 inline-flex items-center gap-1 ml-2">
              <TbCheck className="w-3.5 h-3.5" /> Uploaded
            </p>
          )}
          {uploadError && (
            <p className="text-[11px] font-medium text-red-600 flex items-center gap-1">
              <TbAlertCircle className="w-3.5 h-3.5 shrink-0" /> {uploadError}
            </p>
          )}
        </div>
      </div>

      {/* Direct URL Input */}
      <input
        type="text"
        value={value}
        onChange={(e) => {
          setUploadSuccess(false);
          onChange(e.target.value);
        }}
        placeholder="https://res.cloudinary.com/... or /assets/..."
        className="w-full px-3.5 py-2 rounded-xl border border-zinc-200 text-xs focus:border-orion-orange outline-none"
      />

      {/* Optional Presets */}
      {presets && presets.length > 0 && (
        <div className="flex flex-wrap gap-1.5">
          {presets.map((preset) => (
            <button
              type="button"
              key={preset.url}
              onClick={() => onChange(preset.url)}
              className={`px-2 py-1 rounded-md text-[10px] font-semibold border transition-colors cursor-pointer ${
                value === preset.url
                  ? "bg-orion-orange text-zinc-950 border-orion-orange"
                  : "bg-zinc-50 text-zinc-600 border-zinc-200 hover:bg-zinc-100"
              }`}
            >
              {preset.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
