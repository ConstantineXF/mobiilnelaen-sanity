export default {
  name: 'testimonial',
  title: 'Отзыв',
  type: 'document',
  fields: [
    { name: 'authorName', title: 'Имя автора', type: 'string', validation: (Rule: any) => Rule.required() },
    { name: 'reviewText', title: 'Текст отзыва', type: 'text' },
    { name: 'device', title: 'Устройство', type: 'string', description: 'Например: iPhone 15 или Android' },
{
  name: 'rating',
  title: 'Hinnang (1-5)', // Оценка (1-5)
  type: 'number',
  validation: (Rule: any) => Rule.required().min(1).max(5),
},
  ],
};