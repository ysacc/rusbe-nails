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
['Gel Polish',20,'Color y brillo para tus uñas.',2],
['Reforzamiento (Rubber o Dipping)',25,'Refuerzo para tu uña natural.',3],
['Builder Gel / Gel de construcción',30,'Construcción y estructura en gel.',13],
['Polygel',45,'Forma y longitud personalizadas.',0],
['Sistema acrílico',50,'Extensiones con estilo propio.',8],
['Dual System en Polygel',50,'Extensiones con moldes duales.',4],
['Esculpido en acrílico',55,'Diseño y forma esculpida.',10]
] as const;
export const contact='https://wa.me/message/YGY2LYC7H43PN1';
export const book=(text:string)=>'https://wa.me/51907597268?text='+encodeURIComponent('Hola Rusbe Nails, '+text);
export const socials=[['Instagram','https://www.instagram.com/rusbenails_13'],['TikTok','https://www.tiktok.com/@rusbe.nails'],['Facebook','https://www.facebook.com/share/1cHctqHoxM/']] as const;