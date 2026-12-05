export const env = {
  // Database
  mongodbUri: process.env.MONGODB_URI || "",

  // Cloudinary
  cloudinaryCloudName: process.env.CLOUDINARY_CLOUD_NAME || "",
  cloudinaryApiKey: process.env.CLOUDINARY_API_KEY || "",
  cloudinaryApiSecret: process.env.CLOUDINARY_API_SECRET || "",
  cloudinaryFolder: process.env.CLOUDINARY_FOLDER || "niradhar-ashram",

  // Razorpay
  razorpayKeyId:
    process.env.RAZORPAY_KEY_ID || process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID || "",
  razorpayKeySecret: process.env.RAZORPAY_KEY_SECRET || "",
  razorpayWebhookSecret: process.env.RAZORPAY_WEBHOOK_SECRET || "",

  // Admin auth
  adminEmail: process.env.ADMIN_EMAIL || "admin@niradharnoaadhar.org",
  adminPassword: process.env.ADMIN_PASSWORD || "ChangeMeStrongPassword123!",
  adminSessionSecret:
    process.env.ADMIN_SESSION_SECRET ||
    "niradhar-ashram-dev-session-secret-change-in-production",

  // Public defaults (seeded into MongoDB & fallback when DB is empty/unconfigured)
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  siteName:
    process.env.NEXT_PUBLIC_SITE_NAME || "Niradhar No Aadhar",
  siteTagline: process.env.NEXT_PUBLIC_SITE_TAGLINE || "Gujarat, India",
  establishedYear: process.env.NEXT_PUBLIC_ESTABLISHED_YEAR || "2013",
  helpline1: process.env.NEXT_PUBLIC_HELPLINE_1 || "+91 84870 62536",
  helpline2: process.env.NEXT_PUBLIC_HELPLINE_2 || "+91 72260 45509",
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "918487062536",
  instagramHandle:
    process.env.NEXT_PUBLIC_INSTAGRAM_HANDLE || "niradharnoaadhar",
  instagramUrl:
    process.env.NEXT_PUBLIC_INSTAGRAM_URL ||
    "https://instagram.com/niradharnoaadhar",
  linktreeUrl:
    process.env.NEXT_PUBLIC_LINKTREE_URL ||
    "https://linktr.ee/NiradharNoAadhar",
  address:
    process.env.NEXT_PUBLIC_ADDRESS ||
    "Somnath & Mehsana Ashram Campuses, Gujarat, India",

  upiId: process.env.NEXT_PUBLIC_UPI_ID || "niradharnoaadhar@sbi",
  upiPayeeName:
    process.env.NEXT_PUBLIC_UPI_PAYEE_NAME ||
    "Niradhar No Aadhar Manav Seva Trust",
  upiQrImageUrl: process.env.NEXT_PUBLIC_UPI_QR_IMAGE_URL || "",

  bankAccountName:
    process.env.NEXT_PUBLIC_BANK_ACCOUNT_NAME || "Niradhar No Aadhar",
  bankAccountNumber:
    process.env.NEXT_PUBLIC_BANK_ACCOUNT_NUMBER || "3984 5102 7741",
  bankIfsc: process.env.NEXT_PUBLIC_BANK_IFSC || "SBIN0004821",
  bankBranch:
    process.env.NEXT_PUBLIC_BANK_BRANCH || "State Bank of India, Somnath",

  trustRegNo: process.env.NEXT_PUBLIC_TRUST_REG_NO || "E/XXXX/Somnath",
  trust80GNo: process.env.NEXT_PUBLIC_TRUST_80G_NO || "AAXXX0000XF20214",
  trust12ANo: process.env.NEXT_PUBLIC_TRUST_12A_NO || "AAXXX0000XE20214",
  trustPan: process.env.NEXT_PUBLIC_TRUST_PAN || "AAXXX0000X",
};

export function isMongoConfigured(): boolean {
  return Boolean(process.env.MONGODB_URI && process.env.MONGODB_URI.trim());
}

export function isCloudinaryConfigured(): boolean {
  return Boolean(
    process.env.CLOUDINARY_CLOUD_NAME &&
      process.env.CLOUDINARY_API_KEY &&
      process.env.CLOUDINARY_API_SECRET
  );
}

export function isRazorpayConfigured(): boolean {
  const keyId =
    process.env.RAZORPAY_KEY_ID || process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID;
  const secret = process.env.RAZORPAY_KEY_SECRET;
  return Boolean(keyId && secret);
}
