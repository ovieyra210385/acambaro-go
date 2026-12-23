export const site = {
  name: 'Acámbaro Go', whatsapp: '524172123609', email: '[EDITAR: correo]', hours: '[EDITAR: horario de atención]',
  address: '[EDITAR: domicilio del responsable]', colonies: '[EDITAR: colonias atendidas]',
};
export const legalLinks = [
  { slug: 'aviso-de-privacidad', title: 'Aviso de privacidad' },
  { slug: 'terminos-y-condiciones', title: 'Términos y condiciones' },
  { slug: 'terminos-locales', title: 'Términos para locales' },
  { slug: 'terminos-repartidores', title: 'Términos para repartidores' },
  { slug: 'cancelaciones', title: 'Cancelaciones y devoluciones' },
  { slug: 'terminos-moto-taxi', title: 'Términos de moto-taxi' },
];
export function pageHead(title: string, description: string) {
 return { meta: [{title: `${title} | Acámbaro Go`}, {name:'description',content:description}, {property:'og:title',content:`${title} | Acámbaro Go`}, {property:'og:description',content:description}, {property:'og:type',content:'website'}, {name:'twitter:card',content:'summary_large_image'}] };
}
