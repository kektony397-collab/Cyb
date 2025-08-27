
import React from 'react';
import { TranslationSet } from '../types';

interface FooterProps {
  T: TranslationSet;
}

const Footer: React.FC<FooterProps> = ({ T }) => {
  return (
    <footer className="bg-gray-800 text-white mt-12 py-6">
      <div className="container mx-auto px-4 text-center text-gray-400">
        <p>&copy; {new Date().getFullYear()} {T.title}. All Rights Reserved.</p>
        <p className="text-sm mt-2">{T.footerCredit}</p>
      </div>
    </footer>
  );
};

export default Footer;
