/* -------------------------------------------------------------------------- */
/*                         Function #1 sumOfArray(arr)                        */
/* -------------------------------------------------------------------------- */
/* 
  const randomNumbers = () => {
    let numArr = [];
    for (let i = 0; i < 100; i++) numArr.push(Math.floor(Math.random() * 100));
    return numArr;
  };

  I realized I can't use a random array because I don't know what to expect
  However, if you know of a way it can be done, please let me know!
*/

const randomNumbers = [1, 2, 3, 4, 5, 6, 7, 8, 9]; // sum is 45

// create the sum function
function sumOfArray(arr) {
  let sum = 0;
  for (let i = 0; i < arr.length; i++) {
    sum += arr[i];
  }
  return sum;
}

test(`Test for function: sumOfArray(arr)`, () => {
  const result = sumOfArray(randomNumbers);
  expect(result).not.toBeNull();
  expect(result).toBeDefined();
  expect(result).toBe(45);
});

/* -------------------------------------------------------------------------- */
/*                       Function #2 reverseString(str)                       */
/* -------------------------------------------------------------------------- */
const myString = "Hello, I am a string. Can you please reverse me?";

function reverseString(str) {
  let newString = "";
  for (let i = str.length - 1; i >= 0; i--) {
    newString += str[i];
  }
  return newString;
}

// NOT A VERY GOOD ONE FOR ME 😭 I FOUND THIS TO BE VERY HARD
test(`Test for function: reverseString(str)`, () => {
  expect(myString).not.toBeNull();
  expect(myString).toBeDefined();
  expect(reverseString(myString)).not.toBeNull();
  expect(reverseString(myString)).toBeDefined();
  expect(reverseString(myString)).toMatch(
    /\?em esrever esaelp uoy naC .gnirts a ma I ,olleH/
  );
});

/* -------------------------------------------------------------------------- */
/*                        Function #3 isPalindrome(str)                       */
/* -------------------------------------------------------------------------- */
const myPalindrome = "mom";
// reusing the reverseString(str) function
function isPalindrome(str) {
  if (str === reverseString(str)) {
    return true;
  } else {
    return false;
  }
}

test(`Test for function: isPalindrome(str)`, () => {
  expect(myPalindrome).not.toBeNull();
  expect(myPalindrome).toBeDefined();
  expect(isPalindrome(myPalindrome)).not.toBeNull();
  expect(isPalindrome(myPalindrome)).toBeDefined();
  expect(isPalindrome(myPalindrome)).toBeTruthy();
});

/* -------------------------------------------------------------------------- */
/*                          Function #4 findMax(arr)                          */
/* -------------------------------------------------------------------------- */
function findMax(arr) {
  let theMax = arr[0];
  arr.forEach((num) => {
    if (num > theMax) {
      theMax = num;
    }
  });
  return theMax;
}

test(`Test for function: findMax(str)`, () => {
  expect(findMax(randomNumbers)).not.toBeNull();
  expect(findMax(randomNumbers)).toBeDefined();
  expect(findMax(randomNumbers)).not.toBeNaN();
  expect(findMax(randomNumbers)).toBe(9);
});

/* -------------------------------------------------------------------------- */
/*                      Function #5 capitalizeWords(str)                      */
/* -------------------------------------------------------------------------- */
const aString = "hello, i am a string. can you please reverse me?";

function capitalizeWords(str) {
  return str
    .split(" ")
    .map((word) => word[0].toUpperCase() + word.slice(1))
    .join(" ");
}

console.log(capitalizeWords(aString));

test(`Test for function: capitalizeWords(str)`, () => {
  expect(capitalizeWords(aString)).not.toBeNull();
  expect(capitalizeWords(aString)).toBeDefined();
});

/* -------------------------------------------------------------------------- */
/*                        Function #6 countVowels(str)                        */
/* -------------------------------------------------------------------------- */
const justAnotherString = "hello, i am a string. can you please reverse me?";

function countVowels(str) {
  let numberOfVowels = 0;
  let vowels = str.match(/[aeiou]/gi);
  vowels.forEach((vowel) => {
    numberOfVowels++;
  });
  return numberOfVowels;
}

test(`Test for function: countVowels(str)`, () => {
  expect(countVowels(justAnotherString)).not.toBeNull();
  expect(countVowels(justAnotherString)).toBeDefined();
  expect(countVowels(justAnotherString)).not.toBeNaN();
  expect(countVowels(justAnotherString)).toBe(16);
});
