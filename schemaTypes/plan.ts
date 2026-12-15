import { defineType, defineField } from "sanity";

export const plan = defineType({
  name: "plan",
  title: "Plan",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Title",
      type: "localeString",
      validation: (R) => R.required(),
    }),

    defineField({
      name: "shortDescription",
      title: "Short Description",
      type: "localeText",
      validation: (R) => R.required(),
    }),
    defineField({
      name: "description",
      title: "Description",
      type: "localeText",
      validation: (R) => R.required(),
    }),
    defineField({
      name: "price",
      title: "Price",
      type: "object",
      options: { columns: 2 },
      fields: [
        defineField({
          name: "cad",
          title: "CAD (CA$)",
          type: "number",
          validation: (R) => R.required().positive(),
        }),
        defineField({
          name: "usd",
          title: "USD ($)",
          type: "number",
          validation: (R) => R.required().positive(),
        }),
      ],
      validation: (R) => R.required(),
    }),
    defineField({
      name: "oldPrice",
      title: "Old Price",
      type: "object",
      options: { columns: 2 },
      fields: [
        defineField({
          name: "cad",
          title: "CAD (CA$)",
          type: "number",
          validation: (R) => R.positive(),
        }),
        defineField({
          name: "usd",
          title: "USD ($)",
          type: "number",
          validation: (R) => R.positive(),
        }),
      ],
    }),
    defineField({
      name: "image",
      title: "Image",
      type: "image",
      options: { hotspot: true },
      validation: (R) => R.required(),
    }),
    defineField({
      name: "salesCount",
      title: "Number of Sales",
      type: "number",
      initialValue: 0,
      validation: (R) => R.min(0).integer(),
    }),
    defineField({
      name: "isRecommended",
      title: "Highly Recommended",
      type: "boolean",
      description: "Mark this plan as highly recommended",
      initialValue: false,
    }),
    defineField({
      name: "slug",
      title: "Slug",
      type: "slug",
      options: { source: "title.en" },
      validation: (R) => R.required(),
    }),
    defineField({
      name: "seo",
      title: "SEO",
      type: "seo",
    }),
  ],
  preview: {
    select: {
      title: "title.en",
      cad: "price.cad",
      usd: "price.usd",
      media: "image",
    },
    prepare({ title, cad, usd, media }) {
      return { title, subtitle: `CA$${cad ?? "—"} · $${usd ?? "—"}`, media };
    },
  },
});
