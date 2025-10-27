// Example Sanity schema (for guidance)
// Use this with a Sanity project to create content types for pages & shakti peethas.
export const schema = {
  name: 'default',
  types: [
    {
      name: 'shaktiPeetha',
      title: 'Shakti Peetha',
      type: 'document',
      fields: [
        { name: 'title', type: 'string' },
        { name: 'location', type: 'string' },
        { name: 'description', type: 'text' },
        { name: 'image', type: 'image' },
      ]
    },
    {
      name: 'post',
      title: 'Blog Post',
      type: 'document',
      fields: [
        { name: 'title', type: 'string' },
        { name: 'slug', type: 'slug' },
        { name: 'body', type: 'text' },
      ]
    }
  ]
}
