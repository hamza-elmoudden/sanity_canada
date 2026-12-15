import { defineType, defineField } from "sanity";

export const review = defineType({
  name: "review",
  title: "Review",
  type: "document",
  fields: [
    defineField({
      name: "fullname",
      title: "Full Name",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),

    defineField({
      name: "country",
      title: "Country",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),

    defineField({
      name: "plan",
      title: "Plan",
      type: "reference",
      to: [{ type: "plan" }],
      validation: (Rule) => Rule.required(),
    }),

    defineField({
      name: "stars",
      title: "Stars",
      type: "number",
      description: "Rating from 1 to 5",
      options: {
        list: [1, 2, 3, 4, 5],
      },
      validation: (Rule) => Rule.required().integer().min(1).max(5),
    }),

    defineField({
      name: "createdAt",
      title: "Created Date",
      type: "datetime",
      description: "Date of the review (editable)",
      initialValue: () => new Date().toISOString(),
      validation: (Rule) => Rule.required(),
    }),

    defineField({
      name: "description",
      title: "Description",
      type: "text",
      validation: (Rule) => Rule.required(),
    }),
  ],
  preview: {
    select: { title: "fullname", subtitle: "country", stars: "stars" },
    prepare({ title, subtitle, stars }) {
      return {
        title,
        subtitle: `${"★".repeat(stars || 0)} · ${subtitle || ""}`,
      };
    },
  },
});
