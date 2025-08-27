
import React from 'react';
import { TranslationSet } from '../types';

interface PaymentNoticeProps {
  T: TranslationSet;
}

const PaymentNotice: React.FC<PaymentNoticeProps> = ({ T }) => {
  return (
    <div className="my-8 bg-yellow-100 border-l-4 border-yellow-500 text-yellow-800 p-4 rounded-r-lg shadow" role="alert">
      <p className="font-semibold">{T.paymentNotice}</p>
    </div>
  );
};

export default PaymentNotice;
