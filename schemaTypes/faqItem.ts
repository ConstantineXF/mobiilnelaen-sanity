// Полный и исправленный код для файла faqItem.ts

export default {
  name: 'faqItem',
  title: 'Küsimus-Vastus (KKK)', // Название на эстонском
  type: 'document',
  fields: [
    { 
      name: 'question', 
      title: 'Küsimus', 
      type: 'string', 
      validation: (Rule: any) => Rule.required() 
    },
    { 
      name: 'answer', 
      title: 'Vastus', 
      type: 'array', 
      of: [{ type: 'block' }] 
    },
    { 

      name: 'category', 
      title: 'Kategooria',
      type: 'string',
      options: {
        list: [
          { title: 'Mobiilne laen', value: 'mobiilne-laen' },
          { title: 'Kiirlaen', value: 'kiirlaen' },
          { title: 'SMS laen', value: 'sms-laen' },
          { title: 'Krediidikonto', value: 'krediidikonto' },
          { title: 'Krediidiliin', value: 'krediidiliin' },
              { title: 'Väikelaen', value: 'väikelaen' }, 
    { title: 'Autolaen', value: 'autolaen' }, 
    { title: 'Krediitkaart', value: 'krediitkaart' }, 
        ],
      },
      validation: (Rule: any) => Rule.required(),
    },
    { 
      name: 'tags',
      title: 'Teemad / Märksõnad',
      type: 'array',
      of: [{type: 'string'}],
      options: {
        layout: 'tags'
      },
      description: 'Näiteks: maksehäirega, ilma konto väljavõtteta, 15 minutiga'
    },
  ],
};