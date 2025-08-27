import React from 'react';
import { TranslationSet } from '../types';

interface PaymentNoticeProps {
  T: TranslationSet;
}

const PaymentNotice: React.FC<PaymentNoticeProps> = ({ T }) => {
  return (
    <div 
      className="my-8 border-l-4 p-4 rounded-r-lg shadow" 
      style={{
        backgroundColor: 'var(--notice-bg)',
        borderColor: 'var(--notice-border)',
        color: 'var(--notice-text)'
      }}
      role="alert"
    >
      <p className="font-semibold">{T.paymentNotice}</p>
    </div>
  );
};

export default PaymentNotice;