const CLOUD_NAME = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME as string | undefined;
const UPLOAD_PRESET = import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET as string | undefined;
const DEFAULT_FOLDER =
  (import.meta.env.VITE_CLOUDINARY_FOLDER as string | undefined) || "haanav-eviors";

export const isCloudinaryConfigured = Boolean(
  CLOUD_NAME &&
    UPLOAD_PRESET &&
    !CLOUD_NAME.includes("your-cloudinary") &&
    !UPLOAD_PRESET.includes("your-unsigned")
);

export interface CloudinaryUploadResult {
  secureUrl: string;
  publicId: string;
  width: number;
  height: number;
}

export async function uploadImageToCloudinary(
  file: File,
  subFolder?: string
): Promise<CloudinaryUploadResult> {
  if (!isCloudinaryConfigured || !CLOUD_NAME || !UPLOAD_PRESET) {
    throw new Error(
      "Cloudinary is not configured. Add VITE_CLOUDINARY_CLOUD_NAME and VITE_CLOUDINARY_UPLOAD_PRESET to your .env file."
    );
  }

  if (!file.type.startsWith("image/")) {
    throw new Error("Please select a valid image file (PNG, JPG, WEBP, etc.).");
  }

  const maxBytes = 10 * 1024 * 1024;
  if (file.size > maxBytes) {
    throw new Error("Image size must be under 10 MB.");
  }

  const formData = new FormData();
  formData.append("file", file);
  formData.append("upload_preset", UPLOAD_PRESET);
  const folder = subFolder ? `${DEFAULT_FOLDER}/${subFolder}` : DEFAULT_FOLDER;
  formData.append("folder", folder);

  const endpoint = `https://api.cloudinary.com/v1_1/${CLOUD_NAME}/image/upload`;
  const response = await fetch(endpoint, {
    method: "POST",
    body: formData,
  });

  const data = await response.json();
  if (!response.ok) {
    const message =
      data?.error?.message || `Cloudinary upload failed (${response.status}).`;
    throw new Error(message);
  }

  return {
    secureUrl: data.secure_url as string,
    publicId: data.public_id as string,
    width: data.width as number,
    height: data.height as number,
  };
}
