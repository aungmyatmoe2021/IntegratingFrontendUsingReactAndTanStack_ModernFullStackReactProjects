import { initDatabase } from './db/init.js'
import { Post } from './db/models/post.js'

initDatabase()

const samplePosts = [
  { title: 'Learning Redux', author: 'Daniel Bugl', tags: ['redux'] },
  { title: 'Learning React Hooks', author: 'Daniel Bugl', tags: ['react'] },
  {
    title: 'Full-Stack React Projects',
    author: 'Daniel Bugl',
    tags: ['react', 'nodejs'],
  },
  { title: 'Guide to TypeScript' },
]

samplePosts.map(async (post) => {
  const insertPost = new Post(post)
  await insertPost.save()
})

const posts = await Post.find()
console.log(posts)

// const post = new Post({
//   title: 'Hello mongoose!',
//   author: 'Daniel Bugl',
//   contents: 'This post is stored in a MongoDB database using Mongoose.',
//   tags: ['mongoose', 'mongodb'],
// })

// const createdPost = await post.save()

// await Post.findByIdAndUpdate(createdPost._id, {
//   $set: { title: 'Hello again, Mongoose!' },
// })

// const posts = await Post.find()
// console.log(posts)
