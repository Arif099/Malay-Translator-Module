const dictionary = {
  hello: 'hai',
  goodbye: 'selamat tinggal',
  please: 'tolong',
  'thank you': 'terima kasih',
  yes: 'ya',
  no: 'tidak',
};

const translateToMalay = (engWord) => {
  for (const [english, malay] of Object.entries(dictionary)) {
    if (english === engWord) {
      return malay;
    }
  }
  return 'Translation not found';
};

// const translateToMalay = (engWord) => {
//   const translation = dictionary[engWord];
//   return translation ? translation : "Translation not found";
// };

module.exports = translateToMalay;
