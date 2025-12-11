import mongoose, { Schema } from 'mongoose'

export const Post = mongoose.model(
  'post',
  new Schema(
    {
      title: { type: String, required: true },
      author: String,
      contents: String,
      tags: [String],
    },
    { timestamps: true },
  ),
)
