**Objective:** Create a simple `translationMalay.js` module that exports a function to translate English words to Malay. Use this module in an `index.js` file and demonstrate its usage with user inputs for English words.

## Steps

1. Create a `translationMalay.js` module file.
2. Inside the module, create a `translateToMalay` function that accepts an English word as an argument and returns the Malay translation for that word.
3. Define a basic English-to-Malay dictionary as an object with key-value pairs, where the key is the English word and the value is the Malay translation.
4. Inside the `translateToMalay` function, use a `for of` loop to iterate through the dictionary object. If the English word is found, return the Malay translation. If not found, return "Translation not found".
5. Export the `translateToMalay` function using the export syntax.
6. Create an `index.js` file that imports the `translateToMalay` function from the `translationMalay.js` module.
7. Modify the `index.js` file to use the `prompt()` function to take user input for the English word.
8. Call the `translateToMalay` function with the user input and display the translation using a template literal in a `console.log()` statement.
9. Show the expected output for a sample translation.

<details>
<summary>translationMalay.js Code</summary>

```javascript
const dictionary = {
  "hello": "hai",
  "goodbye": "selamat tinggal",
  "please": "tolong",
  "thank you": "terima kasih",
  "yes": "ya",
  "no": "tidak"
};

function translateToMalay(englishWord) {
  for (const [english, malay] of Object.entries(dictionary)) {
    if (english === englishWord) {
      return malay;
    }
  }
  return "Translation not found";
}

module.exports = translateToMalay;
```
</details>

<details>
<summary>index.js Code</summary>

```javascript
const translateToMalay = require('./translationMalay');

const englishWord = prompt('Enter an English word to translate: ');
const malayTranslation = translateToMalay(englishWord);

console.log(`Translation for '${englishWord}': ${malayTranslation}`);
```
</details>

### Expected Output Example

```
Enter an English word to translate: > hello
Translation for 'hello': hai
```
