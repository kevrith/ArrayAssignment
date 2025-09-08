// QUESTION 1
// Method 1: Using a for loop (iterating backwards)
function reverseArray(arr) {
    const reversed = [];
    for (let i = arr.length - 1; i >= 0; i--) {
        reversed.push(arr[i]);
    }
    return reversed;
}

// Method 2: Using a for loop (iterating forwards)
function reverseArrayV2(arr) {
    const reversed = [];
    for (let i = 0; i < arr.length; i++) {
        reversed.unshift(arr[i]);
    }
    return reversed;
}

// Method 3: Using two pointers approach (more memory efficient)
function reverseArrayV3(arr) {
    const reversed = [...arr]; // Create a copy
    let left = 0;
    let right = reversed.length - 1;
    
    while (left < right) {
        // Swap elements
        const temp = reversed[left];
        reversed[left] = reversed[right];
        reversed[right] = temp;
        
        left++;
        right--;
    }
    
    return reversed;
}

// Method 4: Using recursion
function reverseArrayV4(arr) {
    // Base case
    if (arr.length <= 1) {
        return arr;
    }
    
    // Recursive case: take last element + reverse of remaining array
    return [arr[arr.length - 1], ...reverseArrayV4(arr.slice(0, -1))];
}

// Test all methods
const a = [1, 2, 3, 4, 5];
const b = ['a', 'b', 'c', 'd'];

console.log("Original array:", a);
console.log("Method 1 (backward loop):", reverseArray(a));
console.log("Method 2 (forward loop + unshift):", reverseArrayV2(a));
console.log("Method 3 (two pointers):", reverseArrayV3(a));
console.log("Method 4 (recursion):", reverseArrayV4(a));

console.log("\nTesting with strings:", b);
console.log("Reversed:", reverseArray(b));

// QUESTION 2

// Method 1: Using a for loop (most straightforward)
function findMax(arr) {
    // Handle empty array
    if (arr.length === 0) {
        return undefined; // or throw new Error("Array is empty")
    }
    
    let max = arr[0]; // Start with first element
    for (let i = 1; i < arr.length; i++) {
        if (arr[i] > max) {
            max = arr[i];
        }
    }
    return max;
}

// Method 2: Using reduce
function findMaxV2(arr) {
    if (arr.length === 0) {
        return undefined;
    }
    
    return arr.reduce((max, current) => current > max ? current : max);
}
// Test all methods
const testArray1 = [30, 17, 122, 99, 100, 59];
const testArray2 = [-5, -2, -10, -1, -8];
const testArray5 = [3.14, 2.71, 1.41, 1.73, 2.23];
console.log ("QUESTION 2")

console.log("Test Array 1:", testArray1);
console.log("Method 1 (for loop):", findMax(testArray1));
console.log("Method 2 (reduce):", findMaxV2(testArray1));

console.log("\nTest with negative numbers:", testArray2);
console.log("Max:", findMax(testArray2));

// QUESTION 3
//Using Set 
function removeDuplicates(arr) {
    return [...new Set(arr)];
}
const testNumbers = [1, 2, 3, 2, 4, 1, 5, 3];
const testStrings = ['apple', 'banana', 'apple', 'cherry', 'banana'];

console.log ("QUESTION 3")

console.log("=== Testing with Numbers ===");
console.log("Original:", testNumbers);
console.log("Set Method:", removeDuplicates(testNumbers));
console.log("\n=== Testing with Strings ===");
console.log("Original:", testStrings);
console.log("Removed Duplicate:", removeDuplicates(testStrings));

// QUESTION 4
// Using built-in flat() method
function flattenArray(arr, depth = Infinity) {
    return arr.flat(depth);
}
const test1 = [1, [2, 3], [4, [5, 6]]];
console.log ("QUESTION 4")
console.log("=== Testing Different Flattening Methods ===");

console.log("Original:", test1);
console.log("Method 1 (flat()):", flattenArray(test1));

// QUESTION 5
// Using filter
function countOccurrences(arr, value) {
    return arr.filter(item => item === value).length;
}
console.log ("QUESTION 5")
console.log("Array:", testNumbers);
console.log("Count of 2 (filter):", countOccurrences(testNumbers, 2));
console.log("Array:", testStrings);
console.log("Count of 'apple':", countOccurrences(testStrings, 'apple'));
console.log("Count of 'cherry':", countOccurrences(testStrings, 'cherry'));
console.log("Count of 'grape' (not found):", countOccurrences(testStrings, 'grape'));