
import { Language, TranslationSet } from '../types';

export const translations: Record<Language, TranslationSet> = {
  [Language.English]: {
    title: 'Shree Brahmani Cyber Cafe',
    servicesTitle: 'Our Services',
    services: [
      { title: 'Xerox & Color Xerox', description: 'High-quality black & white and color copies.' },
      { title: 'Passport Size Photo', description: 'Instant photos for all your official needs.' },
      { title: 'Aadhaar Address Change', description: 'Update your address on your Aadhaar card.' },
      { title: 'PAN & Voter ID Card', description: 'Apply for new cards or make corrections.' },
      { title: 'Govt. Scheme Forms', description: 'Assistance with filling various government scheme forms.' },
      { title: 'Multilingual Typing', description: 'Typing services in Gujarati, Hindi, and English.' },
    ],
    rateListTitle: 'Rate List',
    rateCategories: [
      {
        name: 'Printing & Xerox',
        items: [
          { service: 'B/W Single Side Xerox', rate: '₹2' },
          { service: 'B/W Double Side Xerox', rate: '₹3' },
          { service: 'Color Xerox', rate: '₹5' },
          { service: 'B/W Mobile Print PDF', rate: '₹10' },
          { service: 'Color Print Out', rate: '₹15' },
        ],
      },
      {
        name: 'Photo & Lamination',
        items: [
          { service: 'Passport Size Photo (8, 12, 16 copies)', rate: '₹30, ₹50, ₹80' },
          { service: 'Lamination (Small / A4)', rate: '₹20 / ₹30' },
        ],
      },
      {
        name: 'ID Card Services',
        items: [
          { service: 'Aadhaar Card Download', rate: '₹30' },
          { service: 'Aadhaar/PAN Card Print', rate: '₹50' },
          { service: 'New PAN Card', rate: '₹300' },
          { service: 'Voter ID Card', rate: '₹200' },
          { service: 'Ration Card KYC', rate: '₹100' },
          { service: 'Aadhaar to PAN Card Link', rate: '₹1200' },
        ],
      },
      {
        name: 'Online Forms & Applications',
        items: [
          { service: 'All Govt. Exam Forms (Scheme)', rate: '₹300' },
          { service: 'PM Kisan, Property Card', rate: '₹100' },
          { service: 'College, ITI, Diploma Admission', rate: '₹200' },
          { service: 'RTE, Gyan Sadhna, Navodaya Forms', rate: '₹300' },
          { service: 'Scholarship Form', rate: '₹200' },
        ],
      },
    ],
    paymentNotice: 'Request to make payment after Aadhaar, PAN Card, and PF processes are completed.',
    contactTitle: 'Contact & Address',
    address: 'Durga chowk, IOC Rd, Gujarat Housing Board, Chandkheda, Ahmedabad, Gujarat 382424',
    contactInfo: 'Brijesh Vyas: 7990026995',
    footerCredit: 'Created By Yash K Pathak',
  },
  [Language.Hindi]: {
    title: 'श्री ब्रह्माणी साइबर कैफे',
    servicesTitle: 'हमारी सेवाएँ',
    services: [
      { title: 'ज़ेरॉक्स और कलर ज़ेरॉक्स', description: 'उच्च गुणवत्ता वाली ब्लैक एंड व्हाइट और रंगीन प्रतियां।' },
      { title: 'पासपोर्ट साइज फोटो', description: 'आपकी सभी आधिकारिक जरूरतों के लिए तत्काल तस्वीरें।' },
      { title: 'आधार पता बदलें', description: 'अपने आधार कार्ड पर अपना पता अपडेट करें।' },
      { title: 'पैन और वोटर आईडी कार्ड', description: 'नए कार्ड के लिए आवेदन करें या सुधार करें।' },
      { title: 'सरकारी योजना फॉर्म', description: 'विभिन्न सरकारी योजनाओं के फॉर्म भरने में सहायता।' },
      { title: 'बहुभाषी टाइपिंग', description: 'गुजराती, हिंदी और अंग्रेजी में टाइपिंग सेवाएं।' },
    ],
    rateListTitle: 'दर सूची',
    rateCategories: [
      {
        name: 'प्रिंटिंग और ज़ेरॉक्स',
        items: [
          { service: 'B/W सिंगल साइड ज़ेरॉक्स', rate: '₹2' },
          { service: 'B/W डबल साइड ज़ेरॉक्स', rate: '₹3' },
          { service: 'कलर ज़ेरॉक्स', rate: '₹5' },
          { service: 'B/W मोबाइल प्रिंट PDF', rate: '₹10' },
          { service: 'कलर प्रिंट आउट', rate: '₹15' },
        ],
      },
      {
        name: 'फोटो और लेमिनेशन',
        items: [
          { service: 'पासपोर्ट साइज फोटो (8, 12, 16 प्रतियां)', rate: '₹30, ₹50, ₹80' },
          { service: 'लेमिनेशन (छोटा / A4)', rate: '₹20 / ₹30' },
        ],
      },
      {
        name: 'आईडी कार्ड सेवाएं',
        items: [
          { service: 'आधार कार्ड डाउनलोड', rate: '₹30' },
          { service: 'आधार/पैन कार्ड प्रिंट', rate: '₹50' },
          { service: 'नया पैन कार्ड', rate: '₹300' },
          { service: 'वोटर आईडी कार्ड', rate: '₹200' },
          { service: 'राशन कार्ड KYC', rate: '₹100' },
          { service: 'आधार से पैन कार्ड लिंक', rate: '₹1200' },
        ],
      },
      {
        name: 'ऑनलाइन फॉर्म और आवेदन',
        items: [
          { service: 'सभी सरकारी परीक्षा फॉर्म (योजना)', rate: '₹300' },
          { service: 'पीएम किसान, प्रॉपर्टी कार्ड', rate: '₹100' },
          { service: 'कॉलेज, आईटीआई, डिप्लोमा प्रवेश', rate: '₹200' },
          { service: 'आरटीई, ज्ञान साधना, नवोदय फॉर्म', rate: '₹300' },
          { service: 'छात्रवृत्ति फॉर्म', rate: '₹200' },
        ],
      },
    ],
    paymentNotice: 'आधार कार्ड, पैन कार्ड और पीएफ की प्रक्रिया पूरी होने के बाद भुगतान करने का अनुरोध है।',
    contactTitle: 'संपर्क और पता',
    address: 'दुर्गा चौक, आईओसी रोड, गुजरात हाउसिंग बोर्ड, चांदखेड़ा, अहमदाबाद, गुजरात 382424',
    contactInfo: 'बृजेश व्यास: 7990026995',
    footerCredit: 'यश के पाठक द्वारा बनाया गया',
  },
  [Language.Gujarati]: {
    title: 'શ્રી બ્રહ્માણી સાયબર કાફે',
    servicesTitle: 'અમારી સેવાઓ',
    services: [
      { title: 'ઝેરોક્ષ - કલર ઝેરોક્ષ', description: 'ઉચ્ચ ગુણવત્તાવાળી બ્લેક એન્ડ વ્હાઇટ અને કલર કોપી.' },
      { title: 'પાસપોર્ટ ફોટો', description: 'તમારી બધી સત્તાવાર જરૂરિયાતો માટે ત્વરિત ફોટા.' },
      { title: 'આધાર કાર્ડ એડ્રેસ બદલવું', description: 'તમારા આધાર કાર્ડ પર તમારું સરનામું અપડેટ કરો.' },
      { title: 'પાન કાર્ડ, મતદાન કાર્ડ', description: 'નવા કાર્ડ માટે અરજી કરો અથવા સુધારા કરો.' },
      { title: 'સરકારી યોજનાના ફોર્મ', description: 'વિવિધ સરકારી યોજનાના ફોર્મ ભરવામાં સહાય.' },
      { title: 'ગુજરાતી / હિન્દી / અંગ્રેજી ટાઇપીંગ', description: 'ગુજરાતી, હિન્દી અને અંગ્રેજીમાં ટાઇપિંગ સેવાઓ.' },
    ],
    rateListTitle: 'ભાવ પત્રક',
    rateCategories: [
      {
        name: 'પ્રિન્ટીંગ અને ઝેરોક્ષ',
        items: [
          { service: 'બ્લેક/વ્હાઇટ સિંગલ સાઇડ ઝેરોક્ષ', rate: '₹૨' },
          { service: 'બ્લેક/વ્હાઇટ ડબલ સાઇડ ઝેરોક્ષ', rate: '₹૩' },
          { service: 'કલર ઝેરોક્ષ', rate: '₹૫' },
          { service: 'B/W મોબાઇલ પ્રિન્ટ PDF', rate: '₹૧૦' },
          { service: 'કલર પ્રિન્ટ આઉટ', rate: '₹૧૫' },
        ],
      },
      {
        name: 'ફોટો અને લેમિનેશન',
        items: [
          { service: 'પાસપોર્ટ સાઇઝ ફોટો (૮, ૧૨, ૧૬ નકલ)', rate: '₹૩૦, ₹૫૦, ₹૮૦' },
          { service: 'લેમિનેશન (નાનું / A4)', rate: '₹૨૦ / ₹૩૦' },
        ],
      },
      {
        name: 'આઈડી કાર્ડ સેવાઓ',
        items: [
          { service: 'આધારકાર્ડ ડાઉનલોડ', rate: '₹૩૦' },
          { service: 'આધારકાર્ડ પ્રિન્ટ, પાનકાર્ડ પ્રિન્ટ', rate: '₹૫૦' },
          { service: 'નવું પાનકાર્ડ', rate: '₹૩૦૦' },
          { service: 'વોટર-આઈડી', rate: '₹૨૦૦' },
          { service: 'રેશન-કાર્ડ KYC', rate: '₹૧૦૦' },
          { service: 'આધારકાર્ડ થી પાનકાર્ડ લિંક', rate: '₹૧૨૦૦' },
        ],
      },
      {
        name: 'ઓનલાઈન ફોર્મ અને અરજીઓ',
        items: [
          { service: 'તમામ સરકારી પરીક્ષા ફોર્મ (યોજના)', rate: '₹૩૦૦' },
          { service: 'પીએમ કિસાન, પ્રોપર્ટી કાર્ડ', rate: '₹૧૦૦' },
          { service: 'કોલેજ, ITI, ડિપ્લોમા એડમિશન', rate: '₹૨૦૦' },
          { service: 'RTE, જ્ઞાન સાધના, નવોદય ફોર્મ', rate: '₹૩૦૦' },
          { service: 'શિષ્યવૃત્તિ ફોર્મ', rate: '₹૨૦૦' },
        ],
      },
    ],
    paymentNotice: 'આધાર કાર્ડ, પાનકાર્ડ, પીએફ ની પ્રોસેસ પછી, પેમેન્ટ આપી દેવા વિનંતી.',
    contactTitle: 'સંપર્ક અને સરનામું',
    address: 'દુર્ગા ચોક, IOC રોડ, ગુજરાત હાઉસિંગ બોર્ડ, ચાંદખેડા, અમદાવાદ, ગુજરાત 382424',
    contactInfo: 'બ્રિજેશ વ્યાસ: 7990026995',
    footerCredit: 'યશ કે પાઠક દ્વારા નિર્મિત',
  },
};