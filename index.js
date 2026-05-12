// run `node index.js` in the terminal

// don't remove this line if are using prompt
const prompt = require('prompt-sync')();

const translateToMalay = require('./translationMalay');

const englishWord = prompt('English word: ');
const malayTranslation = translateToMalay(englishWord);

console.log(`Malay translation for '${englishWord}': ${malayTranslation}`);
