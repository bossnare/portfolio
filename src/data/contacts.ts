// Names and descriptions live in messages/*.json under `Contact.items.<key>`.
export const contacts = [
  {
    key: 'email',
    icon: 'mail',
    link: 'mailto:razafimangagervaischristo@gmail.com',
    contact: 'razafimangagervaischristo@gmail.com',
  },
  {
    key: 'call',
    icon: 'phone',
    link: 'tel:+261382742449',
    contact: '+261 38 27 424 49',
  },
  {
    key: 'whatsapp',
    icon: 'message',
    contact: "LET'S GO CHRIS",
    link: 'https://wa.me/261382742449',
  },
];

export type Contact = (typeof contacts)[number];
