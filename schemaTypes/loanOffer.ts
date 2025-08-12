// Правильный код для файла loanOffer.ts
export default {
  name: 'loanOffer',
  title: 'Laenupakkumine', // Название на эстонском
  type: 'document',
  fields: [
    { 
      name: 'providerName', 
      title: 'Laenuandja nimi', // Название на эстонском
      type: 'string', 
      validation: (Rule: any) => Rule.required() 
    },
    { 
  name: 'slug',
  title: 'Unikaalne lingi nimi (Slug)',
  type: 'slug',
  options: {
    source: 'providerName', // Автоматически генерирует из названия кредитора
    maxLength: 96,
  },
  validation: (Rule: any) => Rule.required(),
},
    { 
      name: 'logo', 
      title: 'Logo', 
      type: 'image' 
    },
    {
      name: 'loanType',
      title: 'Laenu tüüp', // Название на эстонском
      type: 'string',
      description: 'Näiteks: krediidikonto, kiirlaen, autolaen',
      validation: (Rule: any) => Rule.required(),
    },
    { 
      name: 'interestRate', 
      title: 'Intressimäär (tekstina)', // Название на эстонском
      type: 'string' 
    },
    { 
      name: 'maxAmount', 
      title: 'Maksimaalne summa (€)', // Название на эстонском
      type: 'number' 
    },
    { 
      name: 'maxTerm', 
      title: 'Maksimaalne tähtaeg (kuudes)', // Название на эстонском
      type: 'number' 
    },
    {
      name: 'features',
      title: 'Eripakkumised / Omadused', // Название на эстонском
      type: 'array',
      of: [{type: 'string'}],
      description: 'Lisa siia turunduspunktid nimekirjana'
    },
    {
      name: 'contractFee',
      title: 'Lepingutasu (tekstina)', // Название на эстонском
      type: 'string'
    },
    {
      name: 'adminFee',
      title: 'Haldustasu (tekstina)', // Название на эстонском
      type: 'string'
    },
    { 
      name: 'offerUrl', 
      title: 'Pakkumise link', // Название на эстонском
      type: 'url',
      validation: (Rule: any) => Rule.required()
    },
  ],
  preview: {
    select: {
      title: 'providerName',
      subtitle: 'loanType'
    }
  }
};