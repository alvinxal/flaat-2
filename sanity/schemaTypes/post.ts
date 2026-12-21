import { defineArrayMember, defineField, defineType } from "sanity";

export const post = defineType({
  name: "post",
  title: "Blog",
  type: "document",
  fields: [
    defineField({
      name: "titleId",
      title: "Title (ID)",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "titleEn",
      title: "Title (EN)",
      type: "string",
    }),
    defineField({
      name: "slugId",
      title: "Slug (ID)",
      type: "slug",
      options: { source: "titleId" },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "slugEn",
      title: "Slug (EN)",
      type: "slug",
      options: { source: "titleEn" },
    }),
    defineField({
      name: "excerptId",
      title: "Excerpt (ID)",
      type: "text",
      rows: 3,
    }),
    defineField({
      name: "excerptEn",
      title: "Excerpt (EN)",
      type: "text",
      rows: 3,
    }),
    defineField({
      name: "author",
      title: "Author",
      type: "reference",
      to: [{ type: "author" }],
    }),
    defineField({
      name: "mainImage",
      title: "Main Image",
      type: "image",
      options: { hotspot: true },
      fields: [
        defineField({
          name: "alt",
          title: "Alt",
          type: "string",
        }),
      ],
    }),
    defineField({
      name: "categories",
      title: "Categories",
      type: "array",
      of: [defineArrayMember({ type: "reference", to: [{ type: "category" }] })],
    }),
    defineField({
      name: "publishedAt",
      title: "Published at",
      type: "datetime",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "bodyId",
      title: "Body (ID)",
      type: "blockContent",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "bodyEn",
      title: "Body (EN)",
      type: "blockContent",
    }),
  ],
  preview: {
    select: {
      title: "titleId",
      author: "author.name",
      media: "mainImage",
    },
    prepare({ title, author, media }) {
      return {
        title,
        subtitle: author ? `by ${author}` : undefined,
        media,
      };
    },
  },
});
