export const image=(suffix:string)=>'/images/'+encodeURIComponent('WhatsApp Image 2026-11-29 at '+suffix+'.jpeg');
export const logo=image('2.14.07 PM');
export const photos=[
['2.14.01 PM','Pastel degradado','Color'],
['2.14.02 PM','Azul suave y animal print','Nail art'],
['2.13.57 PM','Francesa rosa con detalles','Natural'],
['2.13.58 PM (2)','Francesa dorada','Natural'],
['2.13.58 PM (3)','Menta y destellos','Color'],
['2.13.58 PM (4)','Francesa multicolor','Color'],
['2.13.58 PM','Pedicure con detalles','Pedicure'],
['2.13.59 PM (1)','Flores y abejitas','Nail art'],
['2.13.59 PM','Blanco lechoso','Natural'],
['2.14.00 PM (1)','Flores doradas','Nail art'],
['2.14.00 PM (2)','Rosa floral','Nail art'],
['2.14.00 PM','Francesa y lunares','Nail art'],
['2.14.01 PM (1)','Brillos y francesa','Nail art'],
['2.14.01 PM (2)','Lavanda suave','Natural']
].map(([file,title,category])=>({src:image(file),title,category}));
export const services=[
['Esmaltado en gel',30,'Color y brillo para tus uñas naturales.',2],
['Reforzamiento (Rubber o Dipping)',45,'Incluye técnica Rubber o Dipping para reforzar la uña natural.',3],
['Builder Gel / Gel de construcción',50,'Construcción y estructura en gel.',13],
['Polygel',60,'Sistema de extensión hasta el largo N.º 3.',0],
['Soft Gel',50,'Sistema de extensión Soft Gel hasta el largo N.º 3.',12],
['Acrílico',60,'Sistema de extensión acrílica hasta el largo N.º 3.',8],
['Dual System en Polygel',65,'Extensiones con moldes duales hasta el largo N.º 3.',4],
['Esculpido en acrílico',65,'Diseño y forma esculpida hasta el largo N.º 3.',10]
] as const;
export const contact='https://wa.me/message/YGY2LYC7H43PN1';
export const book=(text:string)=>'https://wa.me/51907597268?text='+encodeURIComponent('Hola Rusbe Nails, '+text);
export const socials=[['Instagram','https://www.instagram.com/rusbenails_13'],['TikTok','https://www.tiktok.com/@rusbe.nails'],['Facebook','https://www.facebook.com/share/1cHctqHoxM/']] as const;