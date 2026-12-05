import mongoose, { Schema, Model } from "mongoose";

export type PaymentMethod = "razorpay" | "upi_qr" | "bank_transfer";
export type DonationStatus =
  | "created"
  | "paid"
  | "pending_verification"
  | "failed";

export interface IDonation {
  _id?: string;
  amount: number;
  currency: string;
  purpose: string;
  donorName: string;
  donorWhatsapp: string;
  donorEmail: string;
  donorPan?: string;
  blessingNote?: string;
  paymentMethod: PaymentMethod;
  razorpayOrderId?: string;
  razorpayPaymentId?: string;
  razorpaySignature?: string;
  upiReferenceId?: string;
  status: DonationStatus;
  receiptNumber?: string;
  verifiedAt?: Date;
  createdAt?: Date;
  updatedAt?: Date;
}

const DonationSchema = new Schema<IDonation>(
  {
    amount: { type: Number, required: true, min: 1 },
    currency: { type: String, default: "INR" },
    purpose: { type: String, required: true },
    donorName: { type: String, required: true, trim: true },
    donorWhatsapp: { type: String, required: true, trim: true },
    donorEmail: { type: String, required: true, trim: true, lowercase: true },
    donorPan: { type: String, trim: true, uppercase: true, default: "" },
    blessingNote: { type: String, trim: true, default: "" },
    paymentMethod: {
      type: String,
      enum: ["razorpay", "upi_qr", "bank_transfer"],
      required: true,
    },
    razorpayOrderId: { type: String, index: true },
    razorpayPaymentId: { type: String },
    razorpaySignature: { type: String },
    upiReferenceId: { type: String, trim: true },
    status: {
      type: String,
      enum: ["created", "paid", "pending_verification", "failed"],
      default: "created",
    },
    receiptNumber: { type: String },
    verifiedAt: { type: Date },
  },
  { timestamps: true }
);

export const Donation: Model<IDonation> =
  mongoose.models.Donation ||
  mongoose.model<IDonation>("Donation", DonationSchema);

export interface IInquiry {
  _id?: string;
  type: "rescue" | "volunteer" | "general";
  name: string;
  phone: string;
  email?: string;
  location?: string;
  message: string;
  status: "new" | "in_progress" | "resolved";
  createdAt?: Date;
  updatedAt?: Date;
}

const InquirySchema = new Schema<IInquiry>(
  {
    type: {
      type: String,
      enum: ["rescue", "volunteer", "general"],
      default: "general",
    },
    name: { type: String, required: true, trim: true },
    phone: { type: String, required: true, trim: true },
    email: { type: String, trim: true, default: "" },
    location: { type: String, trim: true, default: "" },
    message: { type: String, required: true, trim: true },
    status: {
      type: String,
      enum: ["new", "in_progress", "resolved"],
      default: "new",
    },
  },
  { timestamps: true }
);

export const Inquiry: Model<IInquiry> =
  mongoose.models.Inquiry || mongoose.model<IInquiry>("Inquiry", InquirySchema);

export interface IMediaAsset {
  _id?: string;
  url: string;
  publicId: string;
  folder: string;
  width?: number;
  height?: number;
  format?: string;
  bytes?: number;
  altText?: string;
  usedIn?: string;
  createdAt?: Date;
}

const MediaAssetSchema = new Schema<IMediaAsset>(
  {
    url: { type: String, required: true },
    publicId: { type: String, required: true, unique: true },
    folder: { type: String, default: "niradhar-ashram" },
    width: { type: Number },
    height: { type: Number },
    format: { type: String },
    bytes: { type: Number },
    altText: { type: String, default: "" },
    usedIn: { type: String, default: "general" },
  },
  { timestamps: true }
);

export const MediaAsset: Model<IMediaAsset> =
  mongoose.models.MediaAsset ||
  mongoose.model<IMediaAsset>("MediaAsset", MediaAssetSchema);
