"use strict";

export function first(array) { return array[0];}

export function second(array) { return array[1]; }

export function third(array) { return array[2]; }

export function fourth(array) { return array[3]; }

export function fifth(array) { return array[4]; }

export function sixth(array) { return array[5]; }

export function seventh(array) { return array[6]; }

export function eighth(array) { return array[7]; }

export function ninth(array) { return array[8]; }

export function tenth(array) { return array[9]; }

export function firstLast(array) { return array[array.length - 1]; }

export function secondLast(array) { return array[array.length - 2]; }

export function thirdLast(array) { return array[array.length - 3]; }

export function fourthLast(array) { return array[array.length - 4]; }

export function fifthLast(array) { return array[array.length - 5]; }

export function sixthLast(array) { return array[array.length - 6]; }

export function seventhLast(array) { return array[array.length - 7]; }

export function eighthLast(array) { return array[array.length - 8]; }

export function ninthLast(array) { return array[array.length - 9]; }

export function last(array) { return array[array.length - 1]; }

export function head(array) { return array.slice(0, 1); }

export function tail(array) { return array.slice(1); }

export function back(array) { return array.slice(-1); }

export function front(array) { return array.slice(0, -1); }

export function push(arrayA, arrayB) { return Array.prototype.push.apply(arrayA, arrayB); }

export function unshift(arrayA, arrayB) { return Array.prototype.unshift.apply(arrayA, arrayB); }

export function merge(arrayA, arrayB) { Array.prototype.push.apply(arrayA, arrayB); }

export function concat(arrayA, elementOrArray2) {
  const arrayB = Array.isArray(elementOrArray2) ?
                   elementOrArray2 :
                    [ elementOrArray2 ];

  Array.prototype.push.apply(arrayA, arrayB);
}

export function splice(arrayA, start, deleteCount = Infinity, arrayB = []) {
  return Array.prototype.splice.call(arrayA, start, deleteCount, ...arrayB);
}

export function clear(array) {
  const start = 0;

  return Array.prototype.splice.call(array, start);
}

export function clone(array) {
  const start = 0;

  return Array.prototype.slice.call(array, start);
}

export function reverse(array) {
  const start = 0;

  return Array.prototype.slice.call(array, start).reverse();
}

export function copy(arrayA, arrayB) {
  const start = 0,
        deleteCount = arrayB.length;  ///

  Array.prototype.splice.call(arrayA, start, deleteCount, ...arrayB);
}

export function filter(array, callback) {
  const deletedElements = [],
        arrayLength = array.length;

  for (let index = arrayLength - 1; index >= 0; index--) {
    const element = array[index],
          passed = callback(element, index);

    if (!passed) {
      const start = index,  ///
            deleteCount = 1,
            deletedElement = Array.prototype.splice.call(array, start, deleteCount).pop();

      deletedElements.unshift(deletedElement);
    }
  }

  return deletedElements;
}

export function prune(array, callback) {
  let deletedElement = undefined;

  Array.prototype.some.call(array, (element, index) => {
    const passed = callback(element, index);

    if (!passed) {
      const start = index,  ///
            deleteCount = 1;

      deletedElement = Array.prototype.splice.call(array, start, deleteCount).pop();  ///

      return true;
    }
  });

  return deletedElement;
}

export function extract(array, callback) {
  let deletedElement = undefined;

  Array.prototype.some.call(array, (element, index) => {
    const passed = callback(element, index);

    if (passed) {
      const start = index,  ///
            deleteCount = 1;

      deletedElement = Array.prototype.splice.call(array, start, deleteCount).pop();  ///

      return true;
    }
  });

  return deletedElement;
}

export function compress(array, callback) {
  let indexB = 0,
      arrayLength = array.length;

  while (indexB < arrayLength) {
    const elementB = array[indexB];

    for (let indexA = arrayLength - 1; indexA > indexB; indexA--) {
      const elementA = array[indexA],
            passed = callback(elementA, elementB);

      if (!passed) {
        const start = indexA, ///
              deleteCount = 1;

        Array.prototype.splice.call(array, start, deleteCount);
      }
    }

    indexB++;

    arrayLength = array.length;
  }
}

export function one(array, callback) {
  let found = false;

  const arrayLength = array.length;

  for (let index = 0; index < arrayLength; index++) {
    const element = array[index],
          passed = callback(element, index);

    if (passed) {
      if (!found) {
        found = true;
      } else {
        found = false;

        break;
      }
    }
  }

  return found;
}

export function each(array, callback) {
  let found = false;

  const arrayLength = array.length;

  for (let index = 0; index < arrayLength; index++) {
    const element = array[index],
          passed = callback(element, index);

    if (passed) {
      found = true;
    } else {
      found = false;

      break;
    }
  }

  return found;
}

export function find(array, callback) {
  const elements = [],
        arrayLength = array.length;

  for (let index = 0; index < arrayLength; index++) {
    const element = array[index],
          passed = callback(element, index);

    if (passed) {
      elements.push(element);
    }
  }

  return elements;
}

export function patch(arrayA, elementB, callback) {
  let found = false;

  const arrayALength = arrayA.length;

  for (let index = 0; index < arrayALength; index++) {
    const elementA = arrayA[index],
          passed = callback(elementA, index);

    if (passed) {
      Array.prototype.push.call(arrayA, elementB);

      found = true;

      break;
    }
  }

  return found;
}

export function replace(arrayA, elementB, callback) {
  let found = false;

  const arrayALength = arrayA.length;

  for (let index = 0; index < arrayALength; index++) {
    const elementA = arrayA[index],
          passed = callback(elementA, index);

    if (passed) {
      const start = index,  ///
            deleteCount = 1;

      Array.prototype.splice.call(arrayA, start, deleteCount, elementB);

      found = true;

      break;
    }
  }

  return found;
}

export function zip(arrayA, arrayB, callback) {
  const array = Array.prototype.map.call(arrayA, (elementA, index) => {
    const elementB = arrayB[index],
          element = callback(elementA, elementB, index);

    return element;
  });

  return array;
}

export function match(arrayA, arrayB, callback) {
  let matches = false;

  const arrayALength = arrayA.length,
        arrayBLength = arrayB.length;

  if (arrayALength === arrayBLength) {
    matches = Array.prototype.every.call(arrayA, (elementA, index) => {
      const elementB = arrayB[index],
            passed = callback(elementA, elementB, index);

      if (passed) {
        return true;
      }
    });
  }

  return matches;
}

export function compare(arrayA, arrayB, callback) {
  let compares = false;

  const arrayALength = arrayA.length,
        arrayBLength = arrayB.length;

  if (arrayALength === arrayBLength) {
    arrayB = clone(arrayB); ///

    compares = Array.prototype.every.call(arrayA,(elementA) => {
      const elementB = extract(arrayB, (elementB) => {
        const passed = callback(elementA, elementB);

        if (passed) {
          return true;
        }
      });

      if (elementB !== undefined) {
        return true;
      }
    });
  }

  return compares;
}

export function correlate(arrayA, arrayB, callback) {
  let correlates;

  arrayB = clone(arrayB); ///

  correlates = Array.prototype.every.call(arrayA,(elementA) => {
    const elementB = extract(arrayB, (elementB) => {
      const passed = callback(elementA, elementB);

      if (passed) {
        return true;
      }
    });

    if (elementB !== undefined) {
      return true;
    }
  });

  return correlates;
}

export function resolve(arrayA, arrayB, callback) {
  let resolved;

  arrayA = clone(arrayA); ///

  for (;;) {
    const arrayALength = arrayA.length;

    if (arrayALength === 0) {
      break;
    }

    let resolved = false;

    Array.prototype.forEach.call(arrayA, (elementA) => {
      const passed = callback(elementA);

      if (passed) {
        const elementB = elementA;  ///

        Array.prototype.push.call(arrayB, elementB);

        resolved = true;
      }
    });

    if (!resolved) {
      break;
    }

    filter(arrayA, (elementA) => {
      const arrayBIncludesElementA = Array.prototype.includes.call(arrayB, elementA);

      if (!arrayBIncludesElementA) {
        return true;
      }
    });
  }

  const arrayALength = arrayA.length;

  resolved = (arrayALength === 0);

  return resolved;
}

export function combine(arrayA, arrayB, callback) {
  arrayA = Array.prototype.slice.call(arrayA);  ///
  arrayB = Array.prototype.slice.call(arrayB);  ///

  const array = [
    ...arrayA,
    ...arrayB
  ];

  compress(array, callback);

  return array;
}

export function augment(arrayA, arrayB, callback) {
  const arrayBLength = arrayB.length;

  for (let index = 0; index < arrayBLength; index++) {
    const element = arrayB[index],
          passed = callback(element, index);

    if (passed) {
      Array.prototype.push.call(arrayA, element);
    }
  }
}

export function separate(array, arrayA, arrayB, callback) {
  const arrayLength = array.length;

  for (let index = 0; index < arrayLength; index++) {
    const element = array[index],
          passed = callback(element, index);

    if (passed) {
      Array.prototype.push.call(arrayA, element);
    } else {
      Array.prototype.push.call(arrayB, element);
    }
  }
}

export function union(arrayA, arrayB, callback) {
  arrayA = Array.prototype.slice.call(arrayA);  ///
  arrayB = Array.prototype.slice.call(arrayB);  ///

  const combinedArray = [
    ...arrayA,
    ...arrayB
  ];

  const array = [],
        combinedArrayLength = combinedArray.length;

  for (let index = 0; index < combinedArrayLength; index++) {
    let found = false;

    const arrayLength = array.length,
          combinedElement = combinedArray[index];

    for (let arrayIndex = 0; arrayIndex < arrayLength; arrayIndex++) {
      const element = array[arrayIndex],
            passed = callback(element, combinedElement);

      if (passed) {
        found = true;

        break;
      }
    }

    if (!found) {
      Array.prototype.push.call(array, combinedElement);
    }
  }

  return array;
}

export function intersection(arrayA, arrayB, callback) {
  const array = [],
        arrayALength = arrayA.length;

  for (let indexA = 0; indexA < arrayALength; indexA++) {
    let found = false;

    const elementA = arrayA[indexA],
          arrayBLength = arrayB.length;

    for (let indexB = 0; indexB < arrayBLength; indexB++) {
      const elementB = arrayB[indexB],
            passed = callback(elementA, elementB);

      if (passed) {
        found = true;

        break;
      }
    }

    if (found) {
      Array.prototype.push.call(array, elementA);
    }
  }

  return array;
}

export function leftDifference(arrayA, arrayB, callback) {
  const array = [],
        arrayALength = arrayA.length;

  for (let indexA = 0; indexA < arrayALength; indexA++) {
    let found = false;

    const elementA = arrayA[indexA],
          arrayBLength = arrayB.length;

    for (let indexB = 0; indexB < arrayBLength; indexB++) {
      const elementB = arrayB[indexB],
            passed = callback(elementA, elementB);

      if (passed) {
        found = true;

        break;
      }
    }

    if (!found) {
      Array.prototype.push.call(array, elementA);
    }
  }

  return array;
}

export function rightDifference(arrayA, arrayB, callback) {
  const array = [],
        arrayBLength = arrayB.length;

  for (let indexB = 0; indexB < arrayBLength; indexB++) {
    let found = false;

    const elementB = arrayB[indexB],
          arrayALength = arrayA.length;

    for (let indexA = 0; indexA < arrayALength; indexA++) {
      const elementA = arrayA[indexA],
            passed = callback(elementA, elementB);

      if (passed) {
        found = true;

        break;
      }
    }

    if (!found) {
      Array.prototype.push.call(array, elementB);
    }
  }

  return array;
}

export function forwardsFind(array, callback) {
  const arrayLength = array.length;

  for (let index = 0; index < arrayLength; index++) {
    const element = array[index],
          passed = callback(element, index);

    if (passed) {
      return element;
    }
  }

  return undefined;
}

export function backwardsFind(array, callback) {
  const arrayLength = array.length;

  for (let index = arrayLength - 1; index >= 0; index--) {
    const element = array[index],
          passed = callback(element, index);

    if (passed) {
      return element;
    }
  }

  return undefined;
}

export function forwardsSome(array, callback) {
  const arrayLength = array.length;

  for (let index = 0; index < arrayLength; index++) {
    const element = array[index],
          passed = callback(element, index);
    
    if (passed) {
      return true;
    }
  }

  return false;
}

export function backwardsSome(array, callback) {
  const arrayLength = array.length;

  for (let index = arrayLength - 1; index >= 0; index--) {
    const element = array[index],
          passed = callback(element, index);

    if (passed) {
      return true;
    }
  }

  return false;
}

export function forwardsEvery(array, callback) {
  const arrayLength = array.length;

  for (let index = 0; index < arrayLength; index++) {
    const element = array[index],
          passed = callback(element, index);

    if (!passed) {
      return false;
    }
  }

  return true;
}

export function backwardsEvery(array, callback) {
  const arrayLength = array.length;

  for (let index = arrayLength - 1; index >= 0; index--) {
    const element = array[index],
          passed = callback(element, index);

    if (!passed) {
      return false;
    }
  }

  return true;
}

export function forwardsReduce(array, callback, initialValue) {
  let value = initialValue; ///

  const arrayLength = array.length;

  for (let index = 0; index < arrayLength; index++) {
    const element = array[index];

    value = callback(value, element, index);
  }

  return value;
}

export function backwardsReduce(array, callback, initialValue) {
  let value = initialValue; ///

  const arrayLength = array.length;

  for (let index = arrayLength - 1; index >= 0; index--) {
    const element = array[index];

    value = callback(value, element, index);
  }

  return value;
}

export function forwardsForEach(array, callback) {
  const arrayLength = array.length;

  for (let index = 0; index < arrayLength; index++) {
    const element = array[index];

    callback(element, index);
  }
}

export function backwardsForEach(array, callback) {
  const arrayLength = array.length;

  for (let index = arrayLength - 1; index >= 0; index--) {
    const element = array[index];

    callback(element, index);
  }
}

export function forwardsFindIndex(array, callback) {
  const arrayLength = array.length;

  for (let index = 0; index < arrayLength; index++) {
    const element = array[index],
          passed = callback(element, index);

    if (passed) {
      return index;
    }
  }

  return -1;
}

export function backwardsFindIndex(array, callback) {
  const arrayLength = array.length;

  for (let index = arrayLength - 1; index >= 0; index--) {
    const element = array[index],
          passed = callback(element, index);

    if (passed) {
      return index;
    }
  }

  return -1;
}

export default {
  first,
  second,
  third,
  fourth,
  fifth,
  sixth,
  seventh,
  eighth,
  ninth,
  firstLast,
  secondLast,
  thirdLast,
  fourthLast,
  fifthLast,
  sixthLast,
  seventhLast,
  eighthLast,
  ninthLast,
  last,
  head,
  tail,
  back,
  front,
  push,
  unshift,
  concat,
  merge,
  clear,
  copy,
  zip,
  match,
  compare,
  correlate,
  resolve,
  one,
  each,
  find,
  clone,
  replace,
  splice,
  filter,
  prune,
  extract,
  patch,
  compress,
  combine,
  reverse,
  augment,
  separate,
  union,
  intersection,
  leftDifference,
  rightDifference,
  forwardsFind,
  backwardsFind,
  forwardsSome,
  backwardsSome,
  forwardsEvery,
  backwardsEvery,
  forwardsReduce,
  backwardsReduce,
  forwardsForEach,
  backwardsForEach,
  forwardsFindIndex,
  backwardsFindIndex
};
