export const sectionHeading = {
  name: 'heading',
  type: 'group',
  interfaceName: 'SectionHeading',
  fields: [
    { name: 'eyebrow', type: 'text', admin: { description: 'Small italic label above the heading.' } },
    { name: 'before', type: 'text', required: true },
    { name: 'emphasis', type: 'text', required: true, admin: { description: 'Rendered in the serif italic font.' } },
    { name: 'after', type: 'text' },
    { name: 'description', type: 'textarea' },
  ],
}
