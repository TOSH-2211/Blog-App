const BASE_URL = 'https://api.oluwasetemi.dev'

// Post type
export interface Post {
  id: string
  title: string
  content: string
  excerpt: string | null
}

// Get all posts
export const getPosts = async (): Promise<Post[]> => {
  const response = await fetch(`${BASE_URL}/posts`)

  if (!response.ok) {
    throw new Error('Failed to fetch posts')
  }

  const data = await response.json()

  // IMPORTANT
  return data.data
}

// Get single post
export const getPostById = async (id: string): Promise<Post> => {
  const response = await fetch(`${BASE_URL}/posts/${id}`)

  if (!response.ok) {
    throw new Error('Failed to fetch post')
  }

  const data = await response.json()

  return data.data
}