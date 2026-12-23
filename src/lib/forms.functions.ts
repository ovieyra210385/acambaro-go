import { createServerFn } from '@tanstack/react-start';
import { formSchema } from './forms';
export const submitForm = createServerFn({method:'POST'})
.inputValidator((data: unknown) => formSchema.parse(data))
.handler(async ({data}) => {
 const {supabaseAdmin} = await import('@/integrations/supabase/client.server');
 const id = crypto.randomUUID();
 const {error} = await supabaseAdmin.from('contact_submissions').insert({id,form_type:data.formType,name:data.name,contact:data.contact,details:data.details});
 if(error) {console.error('No se pudo guardar solicitud', error.code); return {ok:false};}
 if(!data.trap) {
  const {notifyOwner} = await import('@lovable.dev/email-js');
  const result = await notifyOwner({subject:`Acámbaro Go: nueva solicitud de ${data.formType}`,text:`Nombre: ${data.name}\nContacto: ${data.contact}\n${Object.entries(data.details).map(([key,value]) => `${key}: ${value}`).join('\n')}`}, {apiKey:process.env['LOVABLE_API_KEY'],idempotencyKey:`form-${id}`});
  console.log('owner notification', JSON.stringify(result));
 }
 return {ok:true};
});
