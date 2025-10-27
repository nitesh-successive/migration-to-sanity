import {Schema} from '@sanity/schema'
// constant to run for relation

const defaultSchema = Schema.compile({
  name: 'myBlog',
  types: [
    {
      type: 'object',
      name: 'blogPost',
      fields: [
        {
          title: 'Title',
          type: 'string',
          name: 'title',
        },
        {
          title: 'Body',
          name: 'body',
          type: 'array',
          of: [{type: 'block'}],
        },
      ],
    },
  ],
})

// The compiled schema type for the content type that holds the block array
// get some default block schema for html conversion for all
export const DEFAULTBLOCKTYPE = defaultSchema
  .get('blogPost')
  .fields.find((field) => field.name === 'body').type