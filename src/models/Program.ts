import mongoose, { Schema, Model } from "mongoose";

export type ProgramCategory =
  | "food"
  | "shelter"
  | "rescue"
  | "medical"
  | "essentials";

export interface IProgram {
  _id?: string;
  title: string;
  slug: string;
  category: ProgramCategory;
  badge: string;
  tag: string;
  description: string;
  suggestedAmount: number;
  imageUrl: string;
  imagePublicId?: string;
  homeActionLabel?: string;
  isFeaturedOnHome: boolean;
  order: number;
  isActive: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}

const ProgramSchema = new Schema<IProgram>(
  {
    title: { type: String, required: true },
    slug: { type: String, required: true, unique: true },
    category: {
      type: String,
      enum: ["food", "shelter", "rescue", "medical", "essentials"],
      required: true,
    },
    badge: { type: String, required: true },
    tag: { type: String, required: true },
    description: { type: String, required: true },
    suggestedAmount: { type: Number, required: true, default: 501 },
    imageUrl: { type: String, required: true },
    imagePublicId: { type: String, default: "" },
    homeActionLabel: { type: String, default: "Support This Program" },
    isFeaturedOnHome: { type: Boolean, default: false },
    order: { type: Number, default: 0 },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export const Program: Model<IProgram> =
  mongoose.models.Program || mongoose.model<IProgram>("Program", ProgramSchema);
