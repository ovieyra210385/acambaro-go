import { createFileRoute, notFound, Link } from '@tanstack/react-router';
import { legalContent } from '@/lib/legal';
import { pageHead } from '@/lib/site';
export const Route=createFileRoute('/legal/$slug')({
 loader:({params})=>{const content=legalContent[params.slug];if(!content)throw notFound();return content;},
 head:({loaderData})=>pageHead(loaderData?.title??'Documento no encontrado',loaderData?.intro??'Documentos legales de Acámbaro Go.'),
 component:LegalPage,
 errorComponent:()=> <div className="legal-page"><h1>No pudimos abrir este documento</h1><Link to="/">Volver al inicio</Link></div>,
 notFoundComponent:()=> <div className="legal-page"><h1>Documento no encontrado</h1><Link to="/">Volver al inicio</Link></div>,
});
function LegalPage(){const content=Route.useLoaderData();return <main className="legal-page"><Link to="/" className="back-link">← Volver al inicio</Link><span className="eyebrow">ACÁMBARO GO · DOCUMENTOS LEGALES</span><h1>{content.title}</h1><p className="legal-intro">{content.intro}</p>{content.sections.map(([title,text])=><section key={title}><h2>{title}</h2><p>{text}</p></section>)}<p className="legal-note">Los campos [EDITAR] requieren información real del responsable. Este texto base necesita revisión legal antes de publicar.</p></main>;}
