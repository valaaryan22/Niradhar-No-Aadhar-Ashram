import mongoose, { Schema, Model } from "mongoose";

export type GalleryCategory =
  | "rescue"
  | "annakshetra"
  | "somnath"
  | "health"
  | "reunion";

export interface IGalleryItem {
  _id?: string;
  title: string;
  description: string;
  category: GalleryCategory;
  categoryLabel: string;
  imageUrl: string;
  imagePublicId?: string;
  heightClass: string;
  isFeaturedOnHome: boolean;
  homeLabel?: string;
  order: number;
  isActive: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}

const GalleryItemSchema = new Schema<IGalleryItem>(
  {
    title: { type: String, required: true },
    description: { type: String, required: true },
    category: {
      type: String,
      enum: ["rescue", "annakshetra", "somnath", "health", "reunion"],
      required: true,
    },
    categoryLabel: { type: String, required: true },
    imageUrl: { type: String, required: true },
    imagePublicId: { type: String, default: "" },
    heightClass: { type: String, default: "h-72" },
    isFeaturedOnHome: { type: Boolean, default: false },
    homeLabel: { type: String, default: "" },
    order: { type: Number, default: 0 },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export const GalleryItem: Model<IGalleryItem> =
  mongoose.models.GalleryItem ||
  mongoose.model<IGalleryItem>("GalleryItem", GalleryItemSchema);
