
import React from 'react';
import { TranslationSet } from '../types';

interface RateListProps {
  T: TranslationSet;
}

const RateList: React.FC<RateListProps> = ({ T }) => {
  return (
    <section id="rates" className="py-12">
      <div className="bg-white rounded-xl shadow-lg p-6 md:p-8">
        <h2 className="text-3xl font-bold text-center mb-8 text-gray-800">{T.rateListTitle}</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {T.rateCategories.map((category) => (
            <div key={category.name}>
              <h3 className="text-xl font-semibold text-blue-700 border-b-2 border-blue-200 pb-2 mb-4">
                {category.name}
              </h3>
              <ul className="space-y-3 text-gray-700">
                {category.items.map((item) => (
                  <li key={item.service} className="flex justify-between items-center">
                    <span>{item.service}</span>
                    <span className="font-semibold text-gray-900 bg-gray-100 px-3 py-1 rounded-md text-sm">{item.rate}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default RateList;
