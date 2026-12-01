import { defineType, defineField } from "sanity";

export const order = defineType({
  name: "order",
  title: "Order",
  type: "document",
  fields: [
    defineField({
      name: "fullname",
      title: "Full Name",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),

    defineField({
      name: "phone",
      title: "Phone",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),

    defineField({
      name: "email",
      title: "Email",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),

    defineField({
      name: "currency",
      title: "Currency",
      description: "Currency the customer was viewing prices in when ordering.",
      type: "string",
      options: {
        list: [
          { title: "Canadian dollar (CA$)", value: "CAD" },
          { title: "US dollar ($)", value: "USD" },
        ],
        layout: "radio",
        direction: "horizontal",
      },
      readOnly: true,
    }),

    {
      name: "plan",
      title: "Selected Plan",
      type: "reference",
      to: [{ type: "plan" }],
    },
  ],
});
