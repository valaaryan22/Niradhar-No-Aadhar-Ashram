import { v2 as cloudinary } from "cloudinary";
import { env, isCloudinaryConfigured } from "./env";

function ensureCloudinaryConfigured() {
  if (!isCloudinaryConfigured()) {
    throw new Error(
      "Cloudinary is not configured. Please set CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, and CLOUDINARY_API_SECRET in .env.local."
    );
  }

  cloudinary.config({
    cloud_name: env.cloudinaryCloudName,
    api_key: env.cloudinaryApiKey,
    api_secret: env.cloudinaryApiSecret,
    secure: true,
  });
}

export interface CloudinaryUploadResult {
  url: string;
  publicId: string;
  width?: number;
  height?: number;
  format?: string;
  bytes?: number;
}

export async function uploadImageBuffer(
  buffer: Buffer,
  options?: { folder?: string; publicId?: string }
): Promise<CloudinaryUploadResult> {
  ensureCloudinaryConfigured();

  const folder = options?.folder
    ? `${env.cloudinaryFolder}/${options.folder}`
    : env.cloudinaryFolder;

  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      {
        folder,
        public_id: options?.publicId,
        resource_type: "image",
        overwrite: true,
      },
      (error, result) => {
        if (error || !result) {
          return reject(error || new Error("Cloudinary upload failed"));
        }
        resolve({
          url: result.secure_url,
          publicId: result.public_id,
          width: result.width,
          height: result.height,
          format: result.format,
          bytes: result.bytes,
        });
      }
    );

    stream.end(buffer);
  });
}

export async function uploadImageFromUrl(
  remoteUrl: string,
  options?: { folder?: string; publicId?: string }
): Promise<CloudinaryUploadResult> {
  ensureCloudinaryConfigured();

  const folder = options?.folder
    ? `${env.cloudinaryFolder}/${options.folder}`
    : env.cloudinaryFolder;

  const result = await cloudinary.uploader.upload(remoteUrl, {
    folder,
    public_id: options?.publicId,
    resource_type: "image",
    overwrite: true,
  });

  return {
    url: result.secure_url,
    publicId: result.public_id,
    width: result.width,
    height: result.height,
    format: result.format,
    bytes: result.bytes,
  };
}

export async function deleteCloudinaryImage(publicId: string): Promise<void> {
  if (!publicId || !isCloudinaryConfigured()) return;
  ensureCloudinaryConfigured();
  await cloudinary.uploader.destroy(publicId, { resource_type: "image" });
}
