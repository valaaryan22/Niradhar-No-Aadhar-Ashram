import mongoose, { Schema, Model } from "mongoose";

export interface IVideoStory {
  _id?: string;
  title: string;
  description: string;
  durationLabel: string;
  thumbnailUrl?: string;
  thumbnailPublicId?: string;
  videoUrl: string;
  autoplayLoop?: boolean;
  order: number;
  isActive: boolean;
  createdAt?: Date;
}

const VideoStorySchema = new Schema<IVideoStory>(
  {
    title: { type: String, required: true },
    description: { type: String, required: true },
    durationLabel: { type: String, required: true },
    thumbnailUrl: { type: String, default: "" },
    thumbnailPublicId: { type: String, default: "" },
    videoUrl: { type: String, required: true },
    autoplayLoop: { type: Boolean, default: true },
    order: { type: Number, default: 0 },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export const VideoStory: Model<IVideoStory> =
  mongoose.models.VideoStory ||
  mongoose.model<IVideoStory>("VideoStory", VideoStorySchema);

export interface ITeamMember {
  _id?: string;
  name: string;
  role: string;
  bio: string;
  imageUrl: string;
  imagePublicId?: string;
  order: number;
  isActive: boolean;
}

const TeamMemberSchema = new Schema<ITeamMember>(
  {
    name: { type: String, required: true },
    role: { type: String, required: true },
    bio: { type: String, required: true },
    imageUrl: { type: String, required: true },
    imagePublicId: { type: String, default: "" },
    order: { type: Number, default: 0 },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export const TeamMember: Model<ITeamMember> =
  mongoose.models.TeamMember ||
  mongoose.model<ITeamMember>("TeamMember", TeamMemberSchema);

export interface ITestimonial {
  _id?: string;
  name: string;
  subtitle: string;
  quote: string;
  initial: string;
  colorVariant: "primary" | "tertiary" | "secondary";
  order: number;
  isActive: boolean;
}

const TestimonialSchema = new Schema<ITestimonial>(
  {
    name: { type: String, required: true },
    subtitle: { type: String, required: true },
    quote: { type: String, required: true },
    initial: { type: String, required: true },
    colorVariant: {
      type: String,
      enum: ["primary", "tertiary", "secondary"],
      default: "primary",
    },
    order: { type: Number, default: 0 },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export const Testimonial: Model<ITestimonial> =
  mongoose.models.Testimonial ||
  mongoose.model<ITestimonial>("Testimonial", TestimonialSchema);
