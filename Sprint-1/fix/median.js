// Fix this implementation
// Start by running the tests for this function
// If you're in the Sprint-1 directory, you can run `npm test -- fix` to run the tests in the fix directory

// Hint: Please consider scenarios when 'list' doesn't have numbers (the function is expected to return null)
// or 'list' has mixed values (the function is expected to sort only numbers).

function calculateMedian(list) {
  const middleIndex = Math.floor(list.length / 2);
  const median = list.splice(middleIndex, 1)[0];
  return median;
}
function calculateMedian(list) {
  // Filter out non-number values from the list
  const numbers = list.filter(item => typeof item === 'number');
  
  // If no numbers are found, return null
  if (numbers.length === 0) {
    return null;
  }

  // Sort the numbers in ascending order
  numbers.sort((a, b) => a - b);

  // Calculate the median
  const middleIndex = Math.floor(numbers.length / 2);
  if (numbers.length % 2 === 0) {
    // If even number of elements, return the average of the two middle elements
    return (numbers[middleIndex - 1] + numbers[middleIndex]) / 2;
  } else {
    // If odd number of elements, return the middle element
    return sorted[middleIndex];
  }
}
module.exports = calculateMedian;
