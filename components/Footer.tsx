import React from 'react';
import { TranslationSet } from '../types';

interface FooterProps {
  T: TranslationSet;
}

const Footer: React.FC<FooterProps> = ({ T }) => {
  const addressQuery = encodeURIComponent(T.address);
  const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${addressQuery}`;
  const phone = T.contactInfo.split(':')[1]?.trim();
  const whatsappUrl = `https://wa.me/91${phone}`;

  return (
    <footer 
      className="mt-12 py-8 transition-colors duration-500"
      style={{backgroundColor: 'var(--footer-bg)'}}
    >
      <div className="container mx-auto px-4 text-center" style={{color: 'var(--footer-text)'}}>
        
        <div className="max-w-2xl mx-auto mb-8">
            <h3 className="text-xl font-bold mb-4">{T.contactTitle}</h3>
            <div className="flex flex-col md:flex-row justify-center items-center gap-6">
                <a href={googleMapsUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-[var(--accent)] transition-colors">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                    <span className="text-left">{T.address}</span>
                </a>
                <div className="flex flex-col items-center gap-2">
                    <p>{T.contactInfo.split(':')[0]}</p>
                    <div className="flex items-center gap-4">
                        <a href={`tel:${phone}`} className="flex items-center gap-1 hover:text-[var(--accent)] transition-colors">
                             <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                            <span>{phone}</span>
                        </a>
                         <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="hover:text-[var(--accent)] transition-colors" aria-label="WhatsApp">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" viewBox="0 0 24 24" fill="currentColor"><path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.894 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.886-.001 2.269.655 4.357 1.846 6.097l-1.2 4.379 4.461-1.176zM18.33 13.781c-.27-.135-1.612-.797-1.865-.885-.252-.088-.436-.135-.618.135-.182.27-.699.885-.856 1.064s-.309.203-.58.068c-.271-.135-1.146-.425-2.181-1.344s-1.637-2.042-1.838-2.387c-.203-.345-.022-.53.113-.684.116-.135.27-.345.405-.51.135-.165.18-.27.27-.45.09-.18.044-.345-.023-.479-.067-.135-.618-1.494-.845-2.042-.227-.549-.454-.473-.618-.48-.155-.008-.34-.008-.51-.008s-.436.068-.663.345c-.227.277-.867.85-1.064 2.042s-.318 2.308.067 2.654c.385.345.885 1.037 1.01 1.218s.252.293.368.479c.117.187.162.293.227.405.09.165.044.293-.023.405-.068.116-.293.18-.618.315s-1.36.639-1.592.75c-.227.111-.436.165-.618.165-.182 0-.479-.045-.69-.135s-1.01-1.182-1.01-2.207.318-1.782.58-2.207c.252-.405.867-.663 1.064-.81.203-.135.405-.27.618-.405.227-.135.318-.247.454-.425.136-.182.252-.39.297-.58.045-.181.045-.368-.023-.53-.068-.165-.436-.559-.618-.75-.182-.181-.368-.203-.559-.09-.181.111-.479.227-.69.318s-.53.53-.712.81c-.181.27-.368.58-.368.945.0 1.037.512 1.942 1.323 2.68s1.758 1.131 3.203 1.501c.298.068.58.116.885.116.454 0 1.146-.182 1.592-.832.436-.638.436-1.181.3-1.344c-.135-.165-.27-.27-.405-.368z"/></svg>
                        </a>
                    </div>
                </div>
            </div>
        </div>

        <div className="border-t pt-6" style={{borderColor: 'var(--footer-text)', opacity: 0.5}}>
            <p className="text-sm">&copy; {new Date().getFullYear()} {T.title}. All Rights Reserved.</p>
            <p className="text-xs mt-2" style={{opacity: 0.8}}>{T.footerCredit}</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
