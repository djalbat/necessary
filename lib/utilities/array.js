"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
function _export(target, all) {
    for(var name in all)Object.defineProperty(target, name, {
        enumerable: true,
        get: Object.getOwnPropertyDescriptor(all, name).get
    });
}
_export(exports, {
    get augment () {
        return augment;
    },
    get back () {
        return back;
    },
    get backwardsEvery () {
        return backwardsEvery;
    },
    get backwardsFind () {
        return backwardsFind;
    },
    get backwardsFindIndex () {
        return backwardsFindIndex;
    },
    get backwardsForEach () {
        return backwardsForEach;
    },
    get backwardsReduce () {
        return backwardsReduce;
    },
    get backwardsSome () {
        return backwardsSome;
    },
    get clear () {
        return clear;
    },
    get clone () {
        return clone;
    },
    get combine () {
        return combine;
    },
    get compare () {
        return compare;
    },
    get compress () {
        return compress;
    },
    get concat () {
        return concat;
    },
    get copy () {
        return copy;
    },
    get correlate () {
        return correlate;
    },
    get default () {
        return _default;
    },
    get each () {
        return each;
    },
    get eighth () {
        return eighth;
    },
    get eighthLast () {
        return eighthLast;
    },
    get extract () {
        return extract;
    },
    get fifth () {
        return fifth;
    },
    get fifthLast () {
        return fifthLast;
    },
    get filter () {
        return filter;
    },
    get find () {
        return find;
    },
    get first () {
        return first;
    },
    get firstLast () {
        return firstLast;
    },
    get forwardsEvery () {
        return forwardsEvery;
    },
    get forwardsFind () {
        return forwardsFind;
    },
    get forwardsFindIndex () {
        return forwardsFindIndex;
    },
    get forwardsForEach () {
        return forwardsForEach;
    },
    get forwardsReduce () {
        return forwardsReduce;
    },
    get forwardsSome () {
        return forwardsSome;
    },
    get fourth () {
        return fourth;
    },
    get fourthLast () {
        return fourthLast;
    },
    get front () {
        return front;
    },
    get head () {
        return head;
    },
    get intersection () {
        return intersection;
    },
    get last () {
        return last;
    },
    get leftDifference () {
        return leftDifference;
    },
    get match () {
        return match;
    },
    get merge () {
        return merge;
    },
    get ninth () {
        return ninth;
    },
    get ninthLast () {
        return ninthLast;
    },
    get one () {
        return one;
    },
    get patch () {
        return patch;
    },
    get prune () {
        return prune;
    },
    get push () {
        return push;
    },
    get replace () {
        return replace;
    },
    get resolve () {
        return resolve;
    },
    get reverse () {
        return reverse;
    },
    get rightDifference () {
        return rightDifference;
    },
    get second () {
        return second;
    },
    get secondLast () {
        return secondLast;
    },
    get separate () {
        return separate;
    },
    get seventh () {
        return seventh;
    },
    get seventhLast () {
        return seventhLast;
    },
    get sixth () {
        return sixth;
    },
    get sixthLast () {
        return sixthLast;
    },
    get splice () {
        return splice;
    },
    get tail () {
        return tail;
    },
    get tenth () {
        return tenth;
    },
    get third () {
        return third;
    },
    get thirdLast () {
        return thirdLast;
    },
    get union () {
        return union;
    },
    get unshift () {
        return unshift;
    },
    get zip () {
        return zip;
    }
});
function first(array) {
    return array[0];
}
function second(array) {
    return array[1];
}
function third(array) {
    return array[2];
}
function fourth(array) {
    return array[3];
}
function fifth(array) {
    return array[4];
}
function sixth(array) {
    return array[5];
}
function seventh(array) {
    return array[6];
}
function eighth(array) {
    return array[7];
}
function ninth(array) {
    return array[8];
}
function tenth(array) {
    return array[9];
}
function firstLast(array) {
    return array[array.length - 1];
}
function secondLast(array) {
    return array[array.length - 2];
}
function thirdLast(array) {
    return array[array.length - 3];
}
function fourthLast(array) {
    return array[array.length - 4];
}
function fifthLast(array) {
    return array[array.length - 5];
}
function sixthLast(array) {
    return array[array.length - 6];
}
function seventhLast(array) {
    return array[array.length - 7];
}
function eighthLast(array) {
    return array[array.length - 8];
}
function ninthLast(array) {
    return array[array.length - 9];
}
function last(array) {
    return array[array.length - 1];
}
function head(array) {
    return array.slice(0, 1);
}
function tail(array) {
    return array.slice(1);
}
function back(array) {
    return array.slice(-1);
}
function front(array) {
    return array.slice(0, -1);
}
function push(arrayA, arrayB) {
    return Array.prototype.push.apply(arrayA, arrayB);
}
function unshift(arrayA, arrayB) {
    return Array.prototype.unshift.apply(arrayA, arrayB);
}
function merge(arrayA, arrayB) {
    Array.prototype.push.apply(arrayA, arrayB);
}
function concat(arrayA, elementOrArray2) {
    const arrayB = Array.isArray(elementOrArray2) ? elementOrArray2 : [
        elementOrArray2
    ];
    Array.prototype.push.apply(arrayA, arrayB);
}
function splice(arrayA, start, deleteCount = Infinity, arrayB = []) {
    return Array.prototype.splice.call(arrayA, start, deleteCount, ...arrayB);
}
function clear(array) {
    const start = 0;
    return Array.prototype.splice.call(array, start);
}
function clone(array) {
    const start = 0;
    return Array.prototype.slice.call(array, start);
}
function reverse(array) {
    const start = 0;
    return Array.prototype.slice.call(array, start).reverse();
}
function copy(arrayA, arrayB) {
    const start = 0, deleteCount = arrayB.length; ///
    Array.prototype.splice.call(arrayA, start, deleteCount, ...arrayB);
}
function filter(array, callback) {
    const deletedElements = [], arrayLength = array.length;
    for(let index = arrayLength - 1; index >= 0; index--){
        const element = array[index], passed = callback(element, index);
        if (!passed) {
            const start = index, deleteCount = 1, deletedElement = Array.prototype.splice.call(array, start, deleteCount).pop();
            deletedElements.unshift(deletedElement);
        }
    }
    return deletedElements;
}
function prune(array, callback) {
    let deletedElement = undefined;
    Array.prototype.some.call(array, (element, index)=>{
        const passed = callback(element, index);
        if (!passed) {
            const start = index, deleteCount = 1;
            deletedElement = Array.prototype.splice.call(array, start, deleteCount).pop(); ///
            return true;
        }
    });
    return deletedElement;
}
function extract(array, callback) {
    let deletedElement = undefined;
    Array.prototype.some.call(array, (element, index)=>{
        const passed = callback(element, index);
        if (passed) {
            const start = index, deleteCount = 1;
            deletedElement = Array.prototype.splice.call(array, start, deleteCount).pop(); ///
            return true;
        }
    });
    return deletedElement;
}
function compress(array, callback) {
    let indexB = 0, arrayLength = array.length;
    while(indexB < arrayLength){
        const elementB = array[indexB];
        for(let indexA = arrayLength - 1; indexA > indexB; indexA--){
            const elementA = array[indexA], passed = callback(elementA, elementB);
            if (!passed) {
                const start = indexA, deleteCount = 1;
                Array.prototype.splice.call(array, start, deleteCount);
            }
        }
        indexB++;
        arrayLength = array.length;
    }
}
function one(array, callback) {
    let found = false;
    const arrayLength = array.length;
    for(let index = 0; index < arrayLength; index++){
        const element = array[index], passed = callback(element, index);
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
function each(array, callback) {
    let found = false;
    const arrayLength = array.length;
    for(let index = 0; index < arrayLength; index++){
        const element = array[index], passed = callback(element, index);
        if (passed) {
            found = true;
        } else {
            found = false;
            break;
        }
    }
    return found;
}
function find(array, callback) {
    const elements = [], arrayLength = array.length;
    for(let index = 0; index < arrayLength; index++){
        const element = array[index], passed = callback(element, index);
        if (passed) {
            elements.push(element);
        }
    }
    return elements;
}
function patch(arrayA, elementB, callback) {
    let found = false;
    const arrayALength = arrayA.length;
    for(let index = 0; index < arrayALength; index++){
        const elementA = arrayA[index], passed = callback(elementA, index);
        if (passed) {
            Array.prototype.push.call(arrayA, elementB);
            found = true;
            break;
        }
    }
    return found;
}
function replace(arrayA, elementB, callback) {
    let found = false;
    const arrayALength = arrayA.length;
    for(let index = 0; index < arrayALength; index++){
        const elementA = arrayA[index], passed = callback(elementA, index);
        if (passed) {
            const start = index, deleteCount = 1;
            Array.prototype.splice.call(arrayA, start, deleteCount, elementB);
            found = true;
            break;
        }
    }
    return found;
}
function zip(arrayA, arrayB, callback) {
    const array = Array.prototype.map.call(arrayA, (elementA, index)=>{
        const elementB = arrayB[index], element = callback(elementA, elementB, index);
        return element;
    });
    return array;
}
function match(arrayA, arrayB, callback) {
    let matches = false;
    const arrayALength = arrayA.length, arrayBLength = arrayB.length;
    if (arrayALength === arrayBLength) {
        matches = Array.prototype.every.call(arrayA, (elementA, index)=>{
            const elementB = arrayB[index], passed = callback(elementA, elementB, index);
            if (passed) {
                return true;
            }
        });
    }
    return matches;
}
function compare(arrayA, arrayB, callback) {
    let compares = false;
    const arrayALength = arrayA.length, arrayBLength = arrayB.length;
    if (arrayALength === arrayBLength) {
        arrayB = clone(arrayB); ///
        compares = Array.prototype.every.call(arrayA, (elementA)=>{
            const elementB = extract(arrayB, (elementB)=>{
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
function correlate(arrayA, arrayB, callback) {
    let correlates;
    arrayB = clone(arrayB); ///
    correlates = Array.prototype.every.call(arrayA, (elementA)=>{
        const elementB = extract(arrayB, (elementB)=>{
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
function resolve(arrayA, arrayB, callback) {
    let resolved;
    arrayA = clone(arrayA); ///
    for(;;){
        const arrayALength = arrayA.length;
        if (arrayALength === 0) {
            break;
        }
        let resolved = false;
        Array.prototype.forEach.call(arrayA, (elementA)=>{
            const passed = callback(elementA);
            if (passed) {
                const elementB = elementA; ///
                Array.prototype.push.call(arrayB, elementB);
                resolved = true;
            }
        });
        if (!resolved) {
            break;
        }
        filter(arrayA, (elementA)=>{
            const arrayBIncludesElementA = Array.prototype.includes.call(arrayB, elementA);
            if (!arrayBIncludesElementA) {
                return true;
            }
        });
    }
    const arrayALength = arrayA.length;
    resolved = arrayALength === 0;
    return resolved;
}
function combine(arrayA, arrayB, callback) {
    arrayA = Array.prototype.slice.call(arrayA); ///
    arrayB = Array.prototype.slice.call(arrayB); ///
    const array = [
        ...arrayA,
        ...arrayB
    ];
    compress(array, callback);
    return array;
}
function augment(arrayA, arrayB, callback) {
    const arrayBLength = arrayB.length;
    for(let index = 0; index < arrayBLength; index++){
        const element = arrayB[index], passed = callback(element, index);
        if (passed) {
            Array.prototype.push.call(arrayA, element);
        }
    }
}
function separate(array, arrayA, arrayB, callback) {
    const arrayLength = array.length;
    for(let index = 0; index < arrayLength; index++){
        const element = array[index], passed = callback(element, index);
        if (passed) {
            Array.prototype.push.call(arrayA, element);
        } else {
            Array.prototype.push.call(arrayB, element);
        }
    }
}
function union(arrayA, arrayB, callback) {
    arrayA = Array.prototype.slice.call(arrayA); ///
    arrayB = Array.prototype.slice.call(arrayB); ///
    const combinedArray = [
        ...arrayA,
        ...arrayB
    ];
    const array = [], combinedArrayLength = combinedArray.length;
    for(let index = 0; index < combinedArrayLength; index++){
        let found = false;
        const arrayLength = array.length, combinedElement = combinedArray[index];
        for(let arrayIndex = 0; arrayIndex < arrayLength; arrayIndex++){
            const element = array[arrayIndex], passed = callback(element, combinedElement);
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
function intersection(arrayA, arrayB, callback) {
    const array = [], arrayALength = arrayA.length;
    for(let indexA = 0; indexA < arrayALength; indexA++){
        let found = false;
        const elementA = arrayA[indexA], arrayBLength = arrayB.length;
        for(let indexB = 0; indexB < arrayBLength; indexB++){
            const elementB = arrayB[indexB], passed = callback(elementA, elementB);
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
function leftDifference(arrayA, arrayB, callback) {
    const array = [], arrayALength = arrayA.length;
    for(let indexA = 0; indexA < arrayALength; indexA++){
        let found = false;
        const elementA = arrayA[indexA], arrayBLength = arrayB.length;
        for(let indexB = 0; indexB < arrayBLength; indexB++){
            const elementB = arrayB[indexB], passed = callback(elementA, elementB);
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
function rightDifference(arrayA, arrayB, callback) {
    const array = [], arrayBLength = arrayB.length;
    for(let indexB = 0; indexB < arrayBLength; indexB++){
        let found = false;
        const elementB = arrayB[indexB], arrayALength = arrayA.length;
        for(let indexA = 0; indexA < arrayALength; indexA++){
            const elementA = arrayA[indexA], passed = callback(elementA, elementB);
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
function forwardsFind(array, callback) {
    const arrayLength = array.length;
    for(let index = 0; index < arrayLength; index++){
        const element = array[index], passed = callback(element, index);
        if (passed) {
            return element;
        }
    }
    return undefined;
}
function backwardsFind(array, callback) {
    const arrayLength = array.length;
    for(let index = arrayLength - 1; index >= 0; index--){
        const element = array[index], passed = callback(element, index);
        if (passed) {
            return element;
        }
    }
    return undefined;
}
function forwardsSome(array, callback) {
    const arrayLength = array.length;
    for(let index = 0; index < arrayLength; index++){
        const element = array[index], passed = callback(element, index);
        if (passed) {
            return true;
        }
    }
    return false;
}
function backwardsSome(array, callback) {
    const arrayLength = array.length;
    for(let index = arrayLength - 1; index >= 0; index--){
        const element = array[index], passed = callback(element, index);
        if (passed) {
            return true;
        }
    }
    return false;
}
function forwardsEvery(array, callback) {
    const arrayLength = array.length;
    for(let index = 0; index < arrayLength; index++){
        const element = array[index], passed = callback(element, index);
        if (!passed) {
            return false;
        }
    }
    return true;
}
function backwardsEvery(array, callback) {
    const arrayLength = array.length;
    for(let index = arrayLength - 1; index >= 0; index--){
        const element = array[index], passed = callback(element, index);
        if (!passed) {
            return false;
        }
    }
    return true;
}
function forwardsReduce(array, callback, initialValue) {
    let value = initialValue; ///
    const arrayLength = array.length;
    for(let index = 0; index < arrayLength; index++){
        const element = array[index];
        value = callback(value, element, index);
    }
    return value;
}
function backwardsReduce(array, callback, initialValue) {
    let value = initialValue; ///
    const arrayLength = array.length;
    for(let index = arrayLength - 1; index >= 0; index--){
        const element = array[index];
        value = callback(value, element, index);
    }
    return value;
}
function forwardsForEach(array, callback) {
    const arrayLength = array.length;
    for(let index = 0; index < arrayLength; index++){
        const element = array[index];
        callback(element, index);
    }
}
function backwardsForEach(array, callback) {
    const arrayLength = array.length;
    for(let index = arrayLength - 1; index >= 0; index--){
        const element = array[index];
        callback(element, index);
    }
}
function forwardsFindIndex(array, callback) {
    const arrayLength = array.length;
    for(let index = 0; index < arrayLength; index++){
        const element = array[index], passed = callback(element, index);
        if (passed) {
            return index;
        }
    }
    return -1;
}
function backwardsFindIndex(array, callback) {
    const arrayLength = array.length;
    for(let index = arrayLength - 1; index >= 0; index--){
        const element = array[index], passed = callback(element, index);
        if (passed) {
            return index;
        }
    }
    return -1;
}
const _default = {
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIi4uLy4uL3NyYy91dGlsaXRpZXMvYXJyYXkuanMiXSwic291cmNlc0NvbnRlbnQiOlsiXCJ1c2Ugc3RyaWN0XCI7XG5cbmV4cG9ydCBmdW5jdGlvbiBmaXJzdChhcnJheSkgeyByZXR1cm4gYXJyYXlbMF07fVxuXG5leHBvcnQgZnVuY3Rpb24gc2Vjb25kKGFycmF5KSB7IHJldHVybiBhcnJheVsxXTsgfVxuXG5leHBvcnQgZnVuY3Rpb24gdGhpcmQoYXJyYXkpIHsgcmV0dXJuIGFycmF5WzJdOyB9XG5cbmV4cG9ydCBmdW5jdGlvbiBmb3VydGgoYXJyYXkpIHsgcmV0dXJuIGFycmF5WzNdOyB9XG5cbmV4cG9ydCBmdW5jdGlvbiBmaWZ0aChhcnJheSkgeyByZXR1cm4gYXJyYXlbNF07IH1cblxuZXhwb3J0IGZ1bmN0aW9uIHNpeHRoKGFycmF5KSB7IHJldHVybiBhcnJheVs1XTsgfVxuXG5leHBvcnQgZnVuY3Rpb24gc2V2ZW50aChhcnJheSkgeyByZXR1cm4gYXJyYXlbNl07IH1cblxuZXhwb3J0IGZ1bmN0aW9uIGVpZ2h0aChhcnJheSkgeyByZXR1cm4gYXJyYXlbN107IH1cblxuZXhwb3J0IGZ1bmN0aW9uIG5pbnRoKGFycmF5KSB7IHJldHVybiBhcnJheVs4XTsgfVxuXG5leHBvcnQgZnVuY3Rpb24gdGVudGgoYXJyYXkpIHsgcmV0dXJuIGFycmF5WzldOyB9XG5cbmV4cG9ydCBmdW5jdGlvbiBmaXJzdExhc3QoYXJyYXkpIHsgcmV0dXJuIGFycmF5W2FycmF5Lmxlbmd0aCAtIDFdOyB9XG5cbmV4cG9ydCBmdW5jdGlvbiBzZWNvbmRMYXN0KGFycmF5KSB7IHJldHVybiBhcnJheVthcnJheS5sZW5ndGggLSAyXTsgfVxuXG5leHBvcnQgZnVuY3Rpb24gdGhpcmRMYXN0KGFycmF5KSB7IHJldHVybiBhcnJheVthcnJheS5sZW5ndGggLSAzXTsgfVxuXG5leHBvcnQgZnVuY3Rpb24gZm91cnRoTGFzdChhcnJheSkgeyByZXR1cm4gYXJyYXlbYXJyYXkubGVuZ3RoIC0gNF07IH1cblxuZXhwb3J0IGZ1bmN0aW9uIGZpZnRoTGFzdChhcnJheSkgeyByZXR1cm4gYXJyYXlbYXJyYXkubGVuZ3RoIC0gNV07IH1cblxuZXhwb3J0IGZ1bmN0aW9uIHNpeHRoTGFzdChhcnJheSkgeyByZXR1cm4gYXJyYXlbYXJyYXkubGVuZ3RoIC0gNl07IH1cblxuZXhwb3J0IGZ1bmN0aW9uIHNldmVudGhMYXN0KGFycmF5KSB7IHJldHVybiBhcnJheVthcnJheS5sZW5ndGggLSA3XTsgfVxuXG5leHBvcnQgZnVuY3Rpb24gZWlnaHRoTGFzdChhcnJheSkgeyByZXR1cm4gYXJyYXlbYXJyYXkubGVuZ3RoIC0gOF07IH1cblxuZXhwb3J0IGZ1bmN0aW9uIG5pbnRoTGFzdChhcnJheSkgeyByZXR1cm4gYXJyYXlbYXJyYXkubGVuZ3RoIC0gOV07IH1cblxuZXhwb3J0IGZ1bmN0aW9uIGxhc3QoYXJyYXkpIHsgcmV0dXJuIGFycmF5W2FycmF5Lmxlbmd0aCAtIDFdOyB9XG5cbmV4cG9ydCBmdW5jdGlvbiBoZWFkKGFycmF5KSB7IHJldHVybiBhcnJheS5zbGljZSgwLCAxKTsgfVxuXG5leHBvcnQgZnVuY3Rpb24gdGFpbChhcnJheSkgeyByZXR1cm4gYXJyYXkuc2xpY2UoMSk7IH1cblxuZXhwb3J0IGZ1bmN0aW9uIGJhY2soYXJyYXkpIHsgcmV0dXJuIGFycmF5LnNsaWNlKC0xKTsgfVxuXG5leHBvcnQgZnVuY3Rpb24gZnJvbnQoYXJyYXkpIHsgcmV0dXJuIGFycmF5LnNsaWNlKDAsIC0xKTsgfVxuXG5leHBvcnQgZnVuY3Rpb24gcHVzaChhcnJheUEsIGFycmF5QikgeyByZXR1cm4gQXJyYXkucHJvdG90eXBlLnB1c2guYXBwbHkoYXJyYXlBLCBhcnJheUIpOyB9XG5cbmV4cG9ydCBmdW5jdGlvbiB1bnNoaWZ0KGFycmF5QSwgYXJyYXlCKSB7IHJldHVybiBBcnJheS5wcm90b3R5cGUudW5zaGlmdC5hcHBseShhcnJheUEsIGFycmF5Qik7IH1cblxuZXhwb3J0IGZ1bmN0aW9uIG1lcmdlKGFycmF5QSwgYXJyYXlCKSB7IEFycmF5LnByb3RvdHlwZS5wdXNoLmFwcGx5KGFycmF5QSwgYXJyYXlCKTsgfVxuXG5leHBvcnQgZnVuY3Rpb24gY29uY2F0KGFycmF5QSwgZWxlbWVudE9yQXJyYXkyKSB7XG4gIGNvbnN0IGFycmF5QiA9IEFycmF5LmlzQXJyYXkoZWxlbWVudE9yQXJyYXkyKSA/XG4gICAgICAgICAgICAgICAgICAgZWxlbWVudE9yQXJyYXkyIDpcbiAgICAgICAgICAgICAgICAgICAgWyBlbGVtZW50T3JBcnJheTIgXTtcblxuICBBcnJheS5wcm90b3R5cGUucHVzaC5hcHBseShhcnJheUEsIGFycmF5Qik7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBzcGxpY2UoYXJyYXlBLCBzdGFydCwgZGVsZXRlQ291bnQgPSBJbmZpbml0eSwgYXJyYXlCID0gW10pIHtcbiAgcmV0dXJuIEFycmF5LnByb3RvdHlwZS5zcGxpY2UuY2FsbChhcnJheUEsIHN0YXJ0LCBkZWxldGVDb3VudCwgLi4uYXJyYXlCKTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGNsZWFyKGFycmF5KSB7XG4gIGNvbnN0IHN0YXJ0ID0gMDtcblxuICByZXR1cm4gQXJyYXkucHJvdG90eXBlLnNwbGljZS5jYWxsKGFycmF5LCBzdGFydCk7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBjbG9uZShhcnJheSkge1xuICBjb25zdCBzdGFydCA9IDA7XG5cbiAgcmV0dXJuIEFycmF5LnByb3RvdHlwZS5zbGljZS5jYWxsKGFycmF5LCBzdGFydCk7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiByZXZlcnNlKGFycmF5KSB7XG4gIGNvbnN0IHN0YXJ0ID0gMDtcblxuICByZXR1cm4gQXJyYXkucHJvdG90eXBlLnNsaWNlLmNhbGwoYXJyYXksIHN0YXJ0KS5yZXZlcnNlKCk7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBjb3B5KGFycmF5QSwgYXJyYXlCKSB7XG4gIGNvbnN0IHN0YXJ0ID0gMCxcbiAgICAgICAgZGVsZXRlQ291bnQgPSBhcnJheUIubGVuZ3RoOyAgLy8vXG5cbiAgQXJyYXkucHJvdG90eXBlLnNwbGljZS5jYWxsKGFycmF5QSwgc3RhcnQsIGRlbGV0ZUNvdW50LCAuLi5hcnJheUIpO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gZmlsdGVyKGFycmF5LCBjYWxsYmFjaykge1xuICBjb25zdCBkZWxldGVkRWxlbWVudHMgPSBbXSxcbiAgICAgICAgYXJyYXlMZW5ndGggPSBhcnJheS5sZW5ndGg7XG5cbiAgZm9yIChsZXQgaW5kZXggPSBhcnJheUxlbmd0aCAtIDE7IGluZGV4ID49IDA7IGluZGV4LS0pIHtcbiAgICBjb25zdCBlbGVtZW50ID0gYXJyYXlbaW5kZXhdLFxuICAgICAgICAgIHBhc3NlZCA9IGNhbGxiYWNrKGVsZW1lbnQsIGluZGV4KTtcblxuICAgIGlmICghcGFzc2VkKSB7XG4gICAgICBjb25zdCBzdGFydCA9IGluZGV4LCAgLy8vXG4gICAgICAgICAgICBkZWxldGVDb3VudCA9IDEsXG4gICAgICAgICAgICBkZWxldGVkRWxlbWVudCA9IEFycmF5LnByb3RvdHlwZS5zcGxpY2UuY2FsbChhcnJheSwgc3RhcnQsIGRlbGV0ZUNvdW50KS5wb3AoKTtcblxuICAgICAgZGVsZXRlZEVsZW1lbnRzLnVuc2hpZnQoZGVsZXRlZEVsZW1lbnQpO1xuICAgIH1cbiAgfVxuXG4gIHJldHVybiBkZWxldGVkRWxlbWVudHM7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBwcnVuZShhcnJheSwgY2FsbGJhY2spIHtcbiAgbGV0IGRlbGV0ZWRFbGVtZW50ID0gdW5kZWZpbmVkO1xuXG4gIEFycmF5LnByb3RvdHlwZS5zb21lLmNhbGwoYXJyYXksIChlbGVtZW50LCBpbmRleCkgPT4ge1xuICAgIGNvbnN0IHBhc3NlZCA9IGNhbGxiYWNrKGVsZW1lbnQsIGluZGV4KTtcblxuICAgIGlmICghcGFzc2VkKSB7XG4gICAgICBjb25zdCBzdGFydCA9IGluZGV4LCAgLy8vXG4gICAgICAgICAgICBkZWxldGVDb3VudCA9IDE7XG5cbiAgICAgIGRlbGV0ZWRFbGVtZW50ID0gQXJyYXkucHJvdG90eXBlLnNwbGljZS5jYWxsKGFycmF5LCBzdGFydCwgZGVsZXRlQ291bnQpLnBvcCgpOyAgLy8vXG5cbiAgICAgIHJldHVybiB0cnVlO1xuICAgIH1cbiAgfSk7XG5cbiAgcmV0dXJuIGRlbGV0ZWRFbGVtZW50O1xufVxuXG5leHBvcnQgZnVuY3Rpb24gZXh0cmFjdChhcnJheSwgY2FsbGJhY2spIHtcbiAgbGV0IGRlbGV0ZWRFbGVtZW50ID0gdW5kZWZpbmVkO1xuXG4gIEFycmF5LnByb3RvdHlwZS5zb21lLmNhbGwoYXJyYXksIChlbGVtZW50LCBpbmRleCkgPT4ge1xuICAgIGNvbnN0IHBhc3NlZCA9IGNhbGxiYWNrKGVsZW1lbnQsIGluZGV4KTtcblxuICAgIGlmIChwYXNzZWQpIHtcbiAgICAgIGNvbnN0IHN0YXJ0ID0gaW5kZXgsICAvLy9cbiAgICAgICAgICAgIGRlbGV0ZUNvdW50ID0gMTtcblxuICAgICAgZGVsZXRlZEVsZW1lbnQgPSBBcnJheS5wcm90b3R5cGUuc3BsaWNlLmNhbGwoYXJyYXksIHN0YXJ0LCBkZWxldGVDb3VudCkucG9wKCk7ICAvLy9cblxuICAgICAgcmV0dXJuIHRydWU7XG4gICAgfVxuICB9KTtcblxuICByZXR1cm4gZGVsZXRlZEVsZW1lbnQ7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBjb21wcmVzcyhhcnJheSwgY2FsbGJhY2spIHtcbiAgbGV0IGluZGV4QiA9IDAsXG4gICAgICBhcnJheUxlbmd0aCA9IGFycmF5Lmxlbmd0aDtcblxuICB3aGlsZSAoaW5kZXhCIDwgYXJyYXlMZW5ndGgpIHtcbiAgICBjb25zdCBlbGVtZW50QiA9IGFycmF5W2luZGV4Ql07XG5cbiAgICBmb3IgKGxldCBpbmRleEEgPSBhcnJheUxlbmd0aCAtIDE7IGluZGV4QSA+IGluZGV4QjsgaW5kZXhBLS0pIHtcbiAgICAgIGNvbnN0IGVsZW1lbnRBID0gYXJyYXlbaW5kZXhBXSxcbiAgICAgICAgICAgIHBhc3NlZCA9IGNhbGxiYWNrKGVsZW1lbnRBLCBlbGVtZW50Qik7XG5cbiAgICAgIGlmICghcGFzc2VkKSB7XG4gICAgICAgIGNvbnN0IHN0YXJ0ID0gaW5kZXhBLCAvLy9cbiAgICAgICAgICAgICAgZGVsZXRlQ291bnQgPSAxO1xuXG4gICAgICAgIEFycmF5LnByb3RvdHlwZS5zcGxpY2UuY2FsbChhcnJheSwgc3RhcnQsIGRlbGV0ZUNvdW50KTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICBpbmRleEIrKztcblxuICAgIGFycmF5TGVuZ3RoID0gYXJyYXkubGVuZ3RoO1xuICB9XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBvbmUoYXJyYXksIGNhbGxiYWNrKSB7XG4gIGxldCBmb3VuZCA9IGZhbHNlO1xuXG4gIGNvbnN0IGFycmF5TGVuZ3RoID0gYXJyYXkubGVuZ3RoO1xuXG4gIGZvciAobGV0IGluZGV4ID0gMDsgaW5kZXggPCBhcnJheUxlbmd0aDsgaW5kZXgrKykge1xuICAgIGNvbnN0IGVsZW1lbnQgPSBhcnJheVtpbmRleF0sXG4gICAgICAgICAgcGFzc2VkID0gY2FsbGJhY2soZWxlbWVudCwgaW5kZXgpO1xuXG4gICAgaWYgKHBhc3NlZCkge1xuICAgICAgaWYgKCFmb3VuZCkge1xuICAgICAgICBmb3VuZCA9IHRydWU7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBmb3VuZCA9IGZhbHNlO1xuXG4gICAgICAgIGJyZWFrO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIHJldHVybiBmb3VuZDtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGVhY2goYXJyYXksIGNhbGxiYWNrKSB7XG4gIGxldCBmb3VuZCA9IGZhbHNlO1xuXG4gIGNvbnN0IGFycmF5TGVuZ3RoID0gYXJyYXkubGVuZ3RoO1xuXG4gIGZvciAobGV0IGluZGV4ID0gMDsgaW5kZXggPCBhcnJheUxlbmd0aDsgaW5kZXgrKykge1xuICAgIGNvbnN0IGVsZW1lbnQgPSBhcnJheVtpbmRleF0sXG4gICAgICAgICAgcGFzc2VkID0gY2FsbGJhY2soZWxlbWVudCwgaW5kZXgpO1xuXG4gICAgaWYgKHBhc3NlZCkge1xuICAgICAgZm91bmQgPSB0cnVlO1xuICAgIH0gZWxzZSB7XG4gICAgICBmb3VuZCA9IGZhbHNlO1xuXG4gICAgICBicmVhaztcbiAgICB9XG4gIH1cblxuICByZXR1cm4gZm91bmQ7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBmaW5kKGFycmF5LCBjYWxsYmFjaykge1xuICBjb25zdCBlbGVtZW50cyA9IFtdLFxuICAgICAgICBhcnJheUxlbmd0aCA9IGFycmF5Lmxlbmd0aDtcblxuICBmb3IgKGxldCBpbmRleCA9IDA7IGluZGV4IDwgYXJyYXlMZW5ndGg7IGluZGV4KyspIHtcbiAgICBjb25zdCBlbGVtZW50ID0gYXJyYXlbaW5kZXhdLFxuICAgICAgICAgIHBhc3NlZCA9IGNhbGxiYWNrKGVsZW1lbnQsIGluZGV4KTtcblxuICAgIGlmIChwYXNzZWQpIHtcbiAgICAgIGVsZW1lbnRzLnB1c2goZWxlbWVudCk7XG4gICAgfVxuICB9XG5cbiAgcmV0dXJuIGVsZW1lbnRzO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gcGF0Y2goYXJyYXlBLCBlbGVtZW50QiwgY2FsbGJhY2spIHtcbiAgbGV0IGZvdW5kID0gZmFsc2U7XG5cbiAgY29uc3QgYXJyYXlBTGVuZ3RoID0gYXJyYXlBLmxlbmd0aDtcblxuICBmb3IgKGxldCBpbmRleCA9IDA7IGluZGV4IDwgYXJyYXlBTGVuZ3RoOyBpbmRleCsrKSB7XG4gICAgY29uc3QgZWxlbWVudEEgPSBhcnJheUFbaW5kZXhdLFxuICAgICAgICAgIHBhc3NlZCA9IGNhbGxiYWNrKGVsZW1lbnRBLCBpbmRleCk7XG5cbiAgICBpZiAocGFzc2VkKSB7XG4gICAgICBBcnJheS5wcm90b3R5cGUucHVzaC5jYWxsKGFycmF5QSwgZWxlbWVudEIpO1xuXG4gICAgICBmb3VuZCA9IHRydWU7XG5cbiAgICAgIGJyZWFrO1xuICAgIH1cbiAgfVxuXG4gIHJldHVybiBmb3VuZDtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIHJlcGxhY2UoYXJyYXlBLCBlbGVtZW50QiwgY2FsbGJhY2spIHtcbiAgbGV0IGZvdW5kID0gZmFsc2U7XG5cbiAgY29uc3QgYXJyYXlBTGVuZ3RoID0gYXJyYXlBLmxlbmd0aDtcblxuICBmb3IgKGxldCBpbmRleCA9IDA7IGluZGV4IDwgYXJyYXlBTGVuZ3RoOyBpbmRleCsrKSB7XG4gICAgY29uc3QgZWxlbWVudEEgPSBhcnJheUFbaW5kZXhdLFxuICAgICAgICAgIHBhc3NlZCA9IGNhbGxiYWNrKGVsZW1lbnRBLCBpbmRleCk7XG5cbiAgICBpZiAocGFzc2VkKSB7XG4gICAgICBjb25zdCBzdGFydCA9IGluZGV4LCAgLy8vXG4gICAgICAgICAgICBkZWxldGVDb3VudCA9IDE7XG5cbiAgICAgIEFycmF5LnByb3RvdHlwZS5zcGxpY2UuY2FsbChhcnJheUEsIHN0YXJ0LCBkZWxldGVDb3VudCwgZWxlbWVudEIpO1xuXG4gICAgICBmb3VuZCA9IHRydWU7XG5cbiAgICAgIGJyZWFrO1xuICAgIH1cbiAgfVxuXG4gIHJldHVybiBmb3VuZDtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIHppcChhcnJheUEsIGFycmF5QiwgY2FsbGJhY2spIHtcbiAgY29uc3QgYXJyYXkgPSBBcnJheS5wcm90b3R5cGUubWFwLmNhbGwoYXJyYXlBLCAoZWxlbWVudEEsIGluZGV4KSA9PiB7XG4gICAgY29uc3QgZWxlbWVudEIgPSBhcnJheUJbaW5kZXhdLFxuICAgICAgICAgIGVsZW1lbnQgPSBjYWxsYmFjayhlbGVtZW50QSwgZWxlbWVudEIsIGluZGV4KTtcblxuICAgIHJldHVybiBlbGVtZW50O1xuICB9KTtcblxuICByZXR1cm4gYXJyYXk7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBtYXRjaChhcnJheUEsIGFycmF5QiwgY2FsbGJhY2spIHtcbiAgbGV0IG1hdGNoZXMgPSBmYWxzZTtcblxuICBjb25zdCBhcnJheUFMZW5ndGggPSBhcnJheUEubGVuZ3RoLFxuICAgICAgICBhcnJheUJMZW5ndGggPSBhcnJheUIubGVuZ3RoO1xuXG4gIGlmIChhcnJheUFMZW5ndGggPT09IGFycmF5Qkxlbmd0aCkge1xuICAgIG1hdGNoZXMgPSBBcnJheS5wcm90b3R5cGUuZXZlcnkuY2FsbChhcnJheUEsIChlbGVtZW50QSwgaW5kZXgpID0+IHtcbiAgICAgIGNvbnN0IGVsZW1lbnRCID0gYXJyYXlCW2luZGV4XSxcbiAgICAgICAgICAgIHBhc3NlZCA9IGNhbGxiYWNrKGVsZW1lbnRBLCBlbGVtZW50QiwgaW5kZXgpO1xuXG4gICAgICBpZiAocGFzc2VkKSB7XG4gICAgICAgIHJldHVybiB0cnVlO1xuICAgICAgfVxuICAgIH0pO1xuICB9XG5cbiAgcmV0dXJuIG1hdGNoZXM7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBjb21wYXJlKGFycmF5QSwgYXJyYXlCLCBjYWxsYmFjaykge1xuICBsZXQgY29tcGFyZXMgPSBmYWxzZTtcblxuICBjb25zdCBhcnJheUFMZW5ndGggPSBhcnJheUEubGVuZ3RoLFxuICAgICAgICBhcnJheUJMZW5ndGggPSBhcnJheUIubGVuZ3RoO1xuXG4gIGlmIChhcnJheUFMZW5ndGggPT09IGFycmF5Qkxlbmd0aCkge1xuICAgIGFycmF5QiA9IGNsb25lKGFycmF5Qik7IC8vL1xuXG4gICAgY29tcGFyZXMgPSBBcnJheS5wcm90b3R5cGUuZXZlcnkuY2FsbChhcnJheUEsKGVsZW1lbnRBKSA9PiB7XG4gICAgICBjb25zdCBlbGVtZW50QiA9IGV4dHJhY3QoYXJyYXlCLCAoZWxlbWVudEIpID0+IHtcbiAgICAgICAgY29uc3QgcGFzc2VkID0gY2FsbGJhY2soZWxlbWVudEEsIGVsZW1lbnRCKTtcblxuICAgICAgICBpZiAocGFzc2VkKSB7XG4gICAgICAgICAgcmV0dXJuIHRydWU7XG4gICAgICAgIH1cbiAgICAgIH0pO1xuXG4gICAgICBpZiAoZWxlbWVudEIgIT09IHVuZGVmaW5lZCkge1xuICAgICAgICByZXR1cm4gdHJ1ZTtcbiAgICAgIH1cbiAgICB9KTtcbiAgfVxuXG4gIHJldHVybiBjb21wYXJlcztcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGNvcnJlbGF0ZShhcnJheUEsIGFycmF5QiwgY2FsbGJhY2spIHtcbiAgbGV0IGNvcnJlbGF0ZXM7XG5cbiAgYXJyYXlCID0gY2xvbmUoYXJyYXlCKTsgLy8vXG5cbiAgY29ycmVsYXRlcyA9IEFycmF5LnByb3RvdHlwZS5ldmVyeS5jYWxsKGFycmF5QSwoZWxlbWVudEEpID0+IHtcbiAgICBjb25zdCBlbGVtZW50QiA9IGV4dHJhY3QoYXJyYXlCLCAoZWxlbWVudEIpID0+IHtcbiAgICAgIGNvbnN0IHBhc3NlZCA9IGNhbGxiYWNrKGVsZW1lbnRBLCBlbGVtZW50Qik7XG5cbiAgICAgIGlmIChwYXNzZWQpIHtcbiAgICAgICAgcmV0dXJuIHRydWU7XG4gICAgICB9XG4gICAgfSk7XG5cbiAgICBpZiAoZWxlbWVudEIgIT09IHVuZGVmaW5lZCkge1xuICAgICAgcmV0dXJuIHRydWU7XG4gICAgfVxuICB9KTtcblxuICByZXR1cm4gY29ycmVsYXRlcztcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIHJlc29sdmUoYXJyYXlBLCBhcnJheUIsIGNhbGxiYWNrKSB7XG4gIGxldCByZXNvbHZlZDtcblxuICBhcnJheUEgPSBjbG9uZShhcnJheUEpOyAvLy9cblxuICBmb3IgKDs7KSB7XG4gICAgY29uc3QgYXJyYXlBTGVuZ3RoID0gYXJyYXlBLmxlbmd0aDtcblxuICAgIGlmIChhcnJheUFMZW5ndGggPT09IDApIHtcbiAgICAgIGJyZWFrO1xuICAgIH1cblxuICAgIGxldCByZXNvbHZlZCA9IGZhbHNlO1xuXG4gICAgQXJyYXkucHJvdG90eXBlLmZvckVhY2guY2FsbChhcnJheUEsIChlbGVtZW50QSkgPT4ge1xuICAgICAgY29uc3QgcGFzc2VkID0gY2FsbGJhY2soZWxlbWVudEEpO1xuXG4gICAgICBpZiAocGFzc2VkKSB7XG4gICAgICAgIGNvbnN0IGVsZW1lbnRCID0gZWxlbWVudEE7ICAvLy9cblxuICAgICAgICBBcnJheS5wcm90b3R5cGUucHVzaC5jYWxsKGFycmF5QiwgZWxlbWVudEIpO1xuXG4gICAgICAgIHJlc29sdmVkID0gdHJ1ZTtcbiAgICAgIH1cbiAgICB9KTtcblxuICAgIGlmICghcmVzb2x2ZWQpIHtcbiAgICAgIGJyZWFrO1xuICAgIH1cblxuICAgIGZpbHRlcihhcnJheUEsIChlbGVtZW50QSkgPT4ge1xuICAgICAgY29uc3QgYXJyYXlCSW5jbHVkZXNFbGVtZW50QSA9IEFycmF5LnByb3RvdHlwZS5pbmNsdWRlcy5jYWxsKGFycmF5QiwgZWxlbWVudEEpO1xuXG4gICAgICBpZiAoIWFycmF5QkluY2x1ZGVzRWxlbWVudEEpIHtcbiAgICAgICAgcmV0dXJuIHRydWU7XG4gICAgICB9XG4gICAgfSk7XG4gIH1cblxuICBjb25zdCBhcnJheUFMZW5ndGggPSBhcnJheUEubGVuZ3RoO1xuXG4gIHJlc29sdmVkID0gKGFycmF5QUxlbmd0aCA9PT0gMCk7XG5cbiAgcmV0dXJuIHJlc29sdmVkO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gY29tYmluZShhcnJheUEsIGFycmF5QiwgY2FsbGJhY2spIHtcbiAgYXJyYXlBID0gQXJyYXkucHJvdG90eXBlLnNsaWNlLmNhbGwoYXJyYXlBKTsgIC8vL1xuICBhcnJheUIgPSBBcnJheS5wcm90b3R5cGUuc2xpY2UuY2FsbChhcnJheUIpOyAgLy8vXG5cbiAgY29uc3QgYXJyYXkgPSBbXG4gICAgLi4uYXJyYXlBLFxuICAgIC4uLmFycmF5QlxuICBdO1xuXG4gIGNvbXByZXNzKGFycmF5LCBjYWxsYmFjayk7XG5cbiAgcmV0dXJuIGFycmF5O1xufVxuXG5leHBvcnQgZnVuY3Rpb24gYXVnbWVudChhcnJheUEsIGFycmF5QiwgY2FsbGJhY2spIHtcbiAgY29uc3QgYXJyYXlCTGVuZ3RoID0gYXJyYXlCLmxlbmd0aDtcblxuICBmb3IgKGxldCBpbmRleCA9IDA7IGluZGV4IDwgYXJyYXlCTGVuZ3RoOyBpbmRleCsrKSB7XG4gICAgY29uc3QgZWxlbWVudCA9IGFycmF5QltpbmRleF0sXG4gICAgICAgICAgcGFzc2VkID0gY2FsbGJhY2soZWxlbWVudCwgaW5kZXgpO1xuXG4gICAgaWYgKHBhc3NlZCkge1xuICAgICAgQXJyYXkucHJvdG90eXBlLnB1c2guY2FsbChhcnJheUEsIGVsZW1lbnQpO1xuICAgIH1cbiAgfVxufVxuXG5leHBvcnQgZnVuY3Rpb24gc2VwYXJhdGUoYXJyYXksIGFycmF5QSwgYXJyYXlCLCBjYWxsYmFjaykge1xuICBjb25zdCBhcnJheUxlbmd0aCA9IGFycmF5Lmxlbmd0aDtcblxuICBmb3IgKGxldCBpbmRleCA9IDA7IGluZGV4IDwgYXJyYXlMZW5ndGg7IGluZGV4KyspIHtcbiAgICBjb25zdCBlbGVtZW50ID0gYXJyYXlbaW5kZXhdLFxuICAgICAgICAgIHBhc3NlZCA9IGNhbGxiYWNrKGVsZW1lbnQsIGluZGV4KTtcblxuICAgIGlmIChwYXNzZWQpIHtcbiAgICAgIEFycmF5LnByb3RvdHlwZS5wdXNoLmNhbGwoYXJyYXlBLCBlbGVtZW50KTtcbiAgICB9IGVsc2Uge1xuICAgICAgQXJyYXkucHJvdG90eXBlLnB1c2guY2FsbChhcnJheUIsIGVsZW1lbnQpO1xuICAgIH1cbiAgfVxufVxuXG5leHBvcnQgZnVuY3Rpb24gdW5pb24oYXJyYXlBLCBhcnJheUIsIGNhbGxiYWNrKSB7XG4gIGFycmF5QSA9IEFycmF5LnByb3RvdHlwZS5zbGljZS5jYWxsKGFycmF5QSk7ICAvLy9cbiAgYXJyYXlCID0gQXJyYXkucHJvdG90eXBlLnNsaWNlLmNhbGwoYXJyYXlCKTsgIC8vL1xuXG4gIGNvbnN0IGNvbWJpbmVkQXJyYXkgPSBbXG4gICAgLi4uYXJyYXlBLFxuICAgIC4uLmFycmF5QlxuICBdO1xuXG4gIGNvbnN0IGFycmF5ID0gW10sXG4gICAgICAgIGNvbWJpbmVkQXJyYXlMZW5ndGggPSBjb21iaW5lZEFycmF5Lmxlbmd0aDtcblxuICBmb3IgKGxldCBpbmRleCA9IDA7IGluZGV4IDwgY29tYmluZWRBcnJheUxlbmd0aDsgaW5kZXgrKykge1xuICAgIGxldCBmb3VuZCA9IGZhbHNlO1xuXG4gICAgY29uc3QgYXJyYXlMZW5ndGggPSBhcnJheS5sZW5ndGgsXG4gICAgICAgICAgY29tYmluZWRFbGVtZW50ID0gY29tYmluZWRBcnJheVtpbmRleF07XG5cbiAgICBmb3IgKGxldCBhcnJheUluZGV4ID0gMDsgYXJyYXlJbmRleCA8IGFycmF5TGVuZ3RoOyBhcnJheUluZGV4KyspIHtcbiAgICAgIGNvbnN0IGVsZW1lbnQgPSBhcnJheVthcnJheUluZGV4XSxcbiAgICAgICAgICAgIHBhc3NlZCA9IGNhbGxiYWNrKGVsZW1lbnQsIGNvbWJpbmVkRWxlbWVudCk7XG5cbiAgICAgIGlmIChwYXNzZWQpIHtcbiAgICAgICAgZm91bmQgPSB0cnVlO1xuXG4gICAgICAgIGJyZWFrO1xuICAgICAgfVxuICAgIH1cblxuICAgIGlmICghZm91bmQpIHtcbiAgICAgIEFycmF5LnByb3RvdHlwZS5wdXNoLmNhbGwoYXJyYXksIGNvbWJpbmVkRWxlbWVudCk7XG4gICAgfVxuICB9XG5cbiAgcmV0dXJuIGFycmF5O1xufVxuXG5leHBvcnQgZnVuY3Rpb24gaW50ZXJzZWN0aW9uKGFycmF5QSwgYXJyYXlCLCBjYWxsYmFjaykge1xuICBjb25zdCBhcnJheSA9IFtdLFxuICAgICAgICBhcnJheUFMZW5ndGggPSBhcnJheUEubGVuZ3RoO1xuXG4gIGZvciAobGV0IGluZGV4QSA9IDA7IGluZGV4QSA8IGFycmF5QUxlbmd0aDsgaW5kZXhBKyspIHtcbiAgICBsZXQgZm91bmQgPSBmYWxzZTtcblxuICAgIGNvbnN0IGVsZW1lbnRBID0gYXJyYXlBW2luZGV4QV0sXG4gICAgICAgICAgYXJyYXlCTGVuZ3RoID0gYXJyYXlCLmxlbmd0aDtcblxuICAgIGZvciAobGV0IGluZGV4QiA9IDA7IGluZGV4QiA8IGFycmF5Qkxlbmd0aDsgaW5kZXhCKyspIHtcbiAgICAgIGNvbnN0IGVsZW1lbnRCID0gYXJyYXlCW2luZGV4Ql0sXG4gICAgICAgICAgICBwYXNzZWQgPSBjYWxsYmFjayhlbGVtZW50QSwgZWxlbWVudEIpO1xuXG4gICAgICBpZiAocGFzc2VkKSB7XG4gICAgICAgIGZvdW5kID0gdHJ1ZTtcblxuICAgICAgICBicmVhaztcbiAgICAgIH1cbiAgICB9XG5cbiAgICBpZiAoZm91bmQpIHtcbiAgICAgIEFycmF5LnByb3RvdHlwZS5wdXNoLmNhbGwoYXJyYXksIGVsZW1lbnRBKTtcbiAgICB9XG4gIH1cblxuICByZXR1cm4gYXJyYXk7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBsZWZ0RGlmZmVyZW5jZShhcnJheUEsIGFycmF5QiwgY2FsbGJhY2spIHtcbiAgY29uc3QgYXJyYXkgPSBbXSxcbiAgICAgICAgYXJyYXlBTGVuZ3RoID0gYXJyYXlBLmxlbmd0aDtcblxuICBmb3IgKGxldCBpbmRleEEgPSAwOyBpbmRleEEgPCBhcnJheUFMZW5ndGg7IGluZGV4QSsrKSB7XG4gICAgbGV0IGZvdW5kID0gZmFsc2U7XG5cbiAgICBjb25zdCBlbGVtZW50QSA9IGFycmF5QVtpbmRleEFdLFxuICAgICAgICAgIGFycmF5Qkxlbmd0aCA9IGFycmF5Qi5sZW5ndGg7XG5cbiAgICBmb3IgKGxldCBpbmRleEIgPSAwOyBpbmRleEIgPCBhcnJheUJMZW5ndGg7IGluZGV4QisrKSB7XG4gICAgICBjb25zdCBlbGVtZW50QiA9IGFycmF5QltpbmRleEJdLFxuICAgICAgICAgICAgcGFzc2VkID0gY2FsbGJhY2soZWxlbWVudEEsIGVsZW1lbnRCKTtcblxuICAgICAgaWYgKHBhc3NlZCkge1xuICAgICAgICBmb3VuZCA9IHRydWU7XG5cbiAgICAgICAgYnJlYWs7XG4gICAgICB9XG4gICAgfVxuXG4gICAgaWYgKCFmb3VuZCkge1xuICAgICAgQXJyYXkucHJvdG90eXBlLnB1c2guY2FsbChhcnJheSwgZWxlbWVudEEpO1xuICAgIH1cbiAgfVxuXG4gIHJldHVybiBhcnJheTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIHJpZ2h0RGlmZmVyZW5jZShhcnJheUEsIGFycmF5QiwgY2FsbGJhY2spIHtcbiAgY29uc3QgYXJyYXkgPSBbXSxcbiAgICAgICAgYXJyYXlCTGVuZ3RoID0gYXJyYXlCLmxlbmd0aDtcblxuICBmb3IgKGxldCBpbmRleEIgPSAwOyBpbmRleEIgPCBhcnJheUJMZW5ndGg7IGluZGV4QisrKSB7XG4gICAgbGV0IGZvdW5kID0gZmFsc2U7XG5cbiAgICBjb25zdCBlbGVtZW50QiA9IGFycmF5QltpbmRleEJdLFxuICAgICAgICAgIGFycmF5QUxlbmd0aCA9IGFycmF5QS5sZW5ndGg7XG5cbiAgICBmb3IgKGxldCBpbmRleEEgPSAwOyBpbmRleEEgPCBhcnJheUFMZW5ndGg7IGluZGV4QSsrKSB7XG4gICAgICBjb25zdCBlbGVtZW50QSA9IGFycmF5QVtpbmRleEFdLFxuICAgICAgICAgICAgcGFzc2VkID0gY2FsbGJhY2soZWxlbWVudEEsIGVsZW1lbnRCKTtcblxuICAgICAgaWYgKHBhc3NlZCkge1xuICAgICAgICBmb3VuZCA9IHRydWU7XG5cbiAgICAgICAgYnJlYWs7XG4gICAgICB9XG4gICAgfVxuXG4gICAgaWYgKCFmb3VuZCkge1xuICAgICAgQXJyYXkucHJvdG90eXBlLnB1c2guY2FsbChhcnJheSwgZWxlbWVudEIpO1xuICAgIH1cbiAgfVxuXG4gIHJldHVybiBhcnJheTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGZvcndhcmRzRmluZChhcnJheSwgY2FsbGJhY2spIHtcbiAgY29uc3QgYXJyYXlMZW5ndGggPSBhcnJheS5sZW5ndGg7XG5cbiAgZm9yIChsZXQgaW5kZXggPSAwOyBpbmRleCA8IGFycmF5TGVuZ3RoOyBpbmRleCsrKSB7XG4gICAgY29uc3QgZWxlbWVudCA9IGFycmF5W2luZGV4XSxcbiAgICAgICAgICBwYXNzZWQgPSBjYWxsYmFjayhlbGVtZW50LCBpbmRleCk7XG5cbiAgICBpZiAocGFzc2VkKSB7XG4gICAgICByZXR1cm4gZWxlbWVudDtcbiAgICB9XG4gIH1cblxuICByZXR1cm4gdW5kZWZpbmVkO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gYmFja3dhcmRzRmluZChhcnJheSwgY2FsbGJhY2spIHtcbiAgY29uc3QgYXJyYXlMZW5ndGggPSBhcnJheS5sZW5ndGg7XG5cbiAgZm9yIChsZXQgaW5kZXggPSBhcnJheUxlbmd0aCAtIDE7IGluZGV4ID49IDA7IGluZGV4LS0pIHtcbiAgICBjb25zdCBlbGVtZW50ID0gYXJyYXlbaW5kZXhdLFxuICAgICAgICAgIHBhc3NlZCA9IGNhbGxiYWNrKGVsZW1lbnQsIGluZGV4KTtcblxuICAgIGlmIChwYXNzZWQpIHtcbiAgICAgIHJldHVybiBlbGVtZW50O1xuICAgIH1cbiAgfVxuXG4gIHJldHVybiB1bmRlZmluZWQ7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBmb3J3YXJkc1NvbWUoYXJyYXksIGNhbGxiYWNrKSB7XG4gIGNvbnN0IGFycmF5TGVuZ3RoID0gYXJyYXkubGVuZ3RoO1xuXG4gIGZvciAobGV0IGluZGV4ID0gMDsgaW5kZXggPCBhcnJheUxlbmd0aDsgaW5kZXgrKykge1xuICAgIGNvbnN0IGVsZW1lbnQgPSBhcnJheVtpbmRleF0sXG4gICAgICAgICAgcGFzc2VkID0gY2FsbGJhY2soZWxlbWVudCwgaW5kZXgpO1xuICAgIFxuICAgIGlmIChwYXNzZWQpIHtcbiAgICAgIHJldHVybiB0cnVlO1xuICAgIH1cbiAgfVxuXG4gIHJldHVybiBmYWxzZTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGJhY2t3YXJkc1NvbWUoYXJyYXksIGNhbGxiYWNrKSB7XG4gIGNvbnN0IGFycmF5TGVuZ3RoID0gYXJyYXkubGVuZ3RoO1xuXG4gIGZvciAobGV0IGluZGV4ID0gYXJyYXlMZW5ndGggLSAxOyBpbmRleCA+PSAwOyBpbmRleC0tKSB7XG4gICAgY29uc3QgZWxlbWVudCA9IGFycmF5W2luZGV4XSxcbiAgICAgICAgICBwYXNzZWQgPSBjYWxsYmFjayhlbGVtZW50LCBpbmRleCk7XG5cbiAgICBpZiAocGFzc2VkKSB7XG4gICAgICByZXR1cm4gdHJ1ZTtcbiAgICB9XG4gIH1cblxuICByZXR1cm4gZmFsc2U7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBmb3J3YXJkc0V2ZXJ5KGFycmF5LCBjYWxsYmFjaykge1xuICBjb25zdCBhcnJheUxlbmd0aCA9IGFycmF5Lmxlbmd0aDtcblxuICBmb3IgKGxldCBpbmRleCA9IDA7IGluZGV4IDwgYXJyYXlMZW5ndGg7IGluZGV4KyspIHtcbiAgICBjb25zdCBlbGVtZW50ID0gYXJyYXlbaW5kZXhdLFxuICAgICAgICAgIHBhc3NlZCA9IGNhbGxiYWNrKGVsZW1lbnQsIGluZGV4KTtcblxuICAgIGlmICghcGFzc2VkKSB7XG4gICAgICByZXR1cm4gZmFsc2U7XG4gICAgfVxuICB9XG5cbiAgcmV0dXJuIHRydWU7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBiYWNrd2FyZHNFdmVyeShhcnJheSwgY2FsbGJhY2spIHtcbiAgY29uc3QgYXJyYXlMZW5ndGggPSBhcnJheS5sZW5ndGg7XG5cbiAgZm9yIChsZXQgaW5kZXggPSBhcnJheUxlbmd0aCAtIDE7IGluZGV4ID49IDA7IGluZGV4LS0pIHtcbiAgICBjb25zdCBlbGVtZW50ID0gYXJyYXlbaW5kZXhdLFxuICAgICAgICAgIHBhc3NlZCA9IGNhbGxiYWNrKGVsZW1lbnQsIGluZGV4KTtcblxuICAgIGlmICghcGFzc2VkKSB7XG4gICAgICByZXR1cm4gZmFsc2U7XG4gICAgfVxuICB9XG5cbiAgcmV0dXJuIHRydWU7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBmb3J3YXJkc1JlZHVjZShhcnJheSwgY2FsbGJhY2ssIGluaXRpYWxWYWx1ZSkge1xuICBsZXQgdmFsdWUgPSBpbml0aWFsVmFsdWU7IC8vL1xuXG4gIGNvbnN0IGFycmF5TGVuZ3RoID0gYXJyYXkubGVuZ3RoO1xuXG4gIGZvciAobGV0IGluZGV4ID0gMDsgaW5kZXggPCBhcnJheUxlbmd0aDsgaW5kZXgrKykge1xuICAgIGNvbnN0IGVsZW1lbnQgPSBhcnJheVtpbmRleF07XG5cbiAgICB2YWx1ZSA9IGNhbGxiYWNrKHZhbHVlLCBlbGVtZW50LCBpbmRleCk7XG4gIH1cblxuICByZXR1cm4gdmFsdWU7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBiYWNrd2FyZHNSZWR1Y2UoYXJyYXksIGNhbGxiYWNrLCBpbml0aWFsVmFsdWUpIHtcbiAgbGV0IHZhbHVlID0gaW5pdGlhbFZhbHVlOyAvLy9cblxuICBjb25zdCBhcnJheUxlbmd0aCA9IGFycmF5Lmxlbmd0aDtcblxuICBmb3IgKGxldCBpbmRleCA9IGFycmF5TGVuZ3RoIC0gMTsgaW5kZXggPj0gMDsgaW5kZXgtLSkge1xuICAgIGNvbnN0IGVsZW1lbnQgPSBhcnJheVtpbmRleF07XG5cbiAgICB2YWx1ZSA9IGNhbGxiYWNrKHZhbHVlLCBlbGVtZW50LCBpbmRleCk7XG4gIH1cblxuICByZXR1cm4gdmFsdWU7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBmb3J3YXJkc0ZvckVhY2goYXJyYXksIGNhbGxiYWNrKSB7XG4gIGNvbnN0IGFycmF5TGVuZ3RoID0gYXJyYXkubGVuZ3RoO1xuXG4gIGZvciAobGV0IGluZGV4ID0gMDsgaW5kZXggPCBhcnJheUxlbmd0aDsgaW5kZXgrKykge1xuICAgIGNvbnN0IGVsZW1lbnQgPSBhcnJheVtpbmRleF07XG5cbiAgICBjYWxsYmFjayhlbGVtZW50LCBpbmRleCk7XG4gIH1cbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGJhY2t3YXJkc0ZvckVhY2goYXJyYXksIGNhbGxiYWNrKSB7XG4gIGNvbnN0IGFycmF5TGVuZ3RoID0gYXJyYXkubGVuZ3RoO1xuXG4gIGZvciAobGV0IGluZGV4ID0gYXJyYXlMZW5ndGggLSAxOyBpbmRleCA+PSAwOyBpbmRleC0tKSB7XG4gICAgY29uc3QgZWxlbWVudCA9IGFycmF5W2luZGV4XTtcblxuICAgIGNhbGxiYWNrKGVsZW1lbnQsIGluZGV4KTtcbiAgfVxufVxuXG5leHBvcnQgZnVuY3Rpb24gZm9yd2FyZHNGaW5kSW5kZXgoYXJyYXksIGNhbGxiYWNrKSB7XG4gIGNvbnN0IGFycmF5TGVuZ3RoID0gYXJyYXkubGVuZ3RoO1xuXG4gIGZvciAobGV0IGluZGV4ID0gMDsgaW5kZXggPCBhcnJheUxlbmd0aDsgaW5kZXgrKykge1xuICAgIGNvbnN0IGVsZW1lbnQgPSBhcnJheVtpbmRleF0sXG4gICAgICAgICAgcGFzc2VkID0gY2FsbGJhY2soZWxlbWVudCwgaW5kZXgpO1xuXG4gICAgaWYgKHBhc3NlZCkge1xuICAgICAgcmV0dXJuIGluZGV4O1xuICAgIH1cbiAgfVxuXG4gIHJldHVybiAtMTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGJhY2t3YXJkc0ZpbmRJbmRleChhcnJheSwgY2FsbGJhY2spIHtcbiAgY29uc3QgYXJyYXlMZW5ndGggPSBhcnJheS5sZW5ndGg7XG5cbiAgZm9yIChsZXQgaW5kZXggPSBhcnJheUxlbmd0aCAtIDE7IGluZGV4ID49IDA7IGluZGV4LS0pIHtcbiAgICBjb25zdCBlbGVtZW50ID0gYXJyYXlbaW5kZXhdLFxuICAgICAgICAgIHBhc3NlZCA9IGNhbGxiYWNrKGVsZW1lbnQsIGluZGV4KTtcblxuICAgIGlmIChwYXNzZWQpIHtcbiAgICAgIHJldHVybiBpbmRleDtcbiAgICB9XG4gIH1cblxuICByZXR1cm4gLTE7XG59XG5cbmV4cG9ydCBkZWZhdWx0IHtcbiAgZmlyc3QsXG4gIHNlY29uZCxcbiAgdGhpcmQsXG4gIGZvdXJ0aCxcbiAgZmlmdGgsXG4gIHNpeHRoLFxuICBzZXZlbnRoLFxuICBlaWdodGgsXG4gIG5pbnRoLFxuICBmaXJzdExhc3QsXG4gIHNlY29uZExhc3QsXG4gIHRoaXJkTGFzdCxcbiAgZm91cnRoTGFzdCxcbiAgZmlmdGhMYXN0LFxuICBzaXh0aExhc3QsXG4gIHNldmVudGhMYXN0LFxuICBlaWdodGhMYXN0LFxuICBuaW50aExhc3QsXG4gIGxhc3QsXG4gIGhlYWQsXG4gIHRhaWwsXG4gIGJhY2ssXG4gIGZyb250LFxuICBwdXNoLFxuICB1bnNoaWZ0LFxuICBjb25jYXQsXG4gIG1lcmdlLFxuICBjbGVhcixcbiAgY29weSxcbiAgemlwLFxuICBtYXRjaCxcbiAgY29tcGFyZSxcbiAgY29ycmVsYXRlLFxuICByZXNvbHZlLFxuICBvbmUsXG4gIGVhY2gsXG4gIGZpbmQsXG4gIGNsb25lLFxuICByZXBsYWNlLFxuICBzcGxpY2UsXG4gIGZpbHRlcixcbiAgcHJ1bmUsXG4gIGV4dHJhY3QsXG4gIHBhdGNoLFxuICBjb21wcmVzcyxcbiAgY29tYmluZSxcbiAgcmV2ZXJzZSxcbiAgYXVnbWVudCxcbiAgc2VwYXJhdGUsXG4gIHVuaW9uLFxuICBpbnRlcnNlY3Rpb24sXG4gIGxlZnREaWZmZXJlbmNlLFxuICByaWdodERpZmZlcmVuY2UsXG4gIGZvcndhcmRzRmluZCxcbiAgYmFja3dhcmRzRmluZCxcbiAgZm9yd2FyZHNTb21lLFxuICBiYWNrd2FyZHNTb21lLFxuICBmb3J3YXJkc0V2ZXJ5LFxuICBiYWNrd2FyZHNFdmVyeSxcbiAgZm9yd2FyZHNSZWR1Y2UsXG4gIGJhY2t3YXJkc1JlZHVjZSxcbiAgZm9yd2FyZHNGb3JFYWNoLFxuICBiYWNrd2FyZHNGb3JFYWNoLFxuICBmb3J3YXJkc0ZpbmRJbmRleCxcbiAgYmFja3dhcmRzRmluZEluZGV4XG59O1xuIl0sIm5hbWVzIjpbImF1Z21lbnQiLCJiYWNrIiwiYmFja3dhcmRzRXZlcnkiLCJiYWNrd2FyZHNGaW5kIiwiYmFja3dhcmRzRmluZEluZGV4IiwiYmFja3dhcmRzRm9yRWFjaCIsImJhY2t3YXJkc1JlZHVjZSIsImJhY2t3YXJkc1NvbWUiLCJjbGVhciIsImNsb25lIiwiY29tYmluZSIsImNvbXBhcmUiLCJjb21wcmVzcyIsImNvbmNhdCIsImNvcHkiLCJjb3JyZWxhdGUiLCJlYWNoIiwiZWlnaHRoIiwiZWlnaHRoTGFzdCIsImV4dHJhY3QiLCJmaWZ0aCIsImZpZnRoTGFzdCIsImZpbHRlciIsImZpbmQiLCJmaXJzdCIsImZpcnN0TGFzdCIsImZvcndhcmRzRXZlcnkiLCJmb3J3YXJkc0ZpbmQiLCJmb3J3YXJkc0ZpbmRJbmRleCIsImZvcndhcmRzRm9yRWFjaCIsImZvcndhcmRzUmVkdWNlIiwiZm9yd2FyZHNTb21lIiwiZm91cnRoIiwiZm91cnRoTGFzdCIsImZyb250IiwiaGVhZCIsImludGVyc2VjdGlvbiIsImxhc3QiLCJsZWZ0RGlmZmVyZW5jZSIsIm1hdGNoIiwibWVyZ2UiLCJuaW50aCIsIm5pbnRoTGFzdCIsIm9uZSIsInBhdGNoIiwicHJ1bmUiLCJwdXNoIiwicmVwbGFjZSIsInJlc29sdmUiLCJyZXZlcnNlIiwicmlnaHREaWZmZXJlbmNlIiwic2Vjb25kIiwic2Vjb25kTGFzdCIsInNlcGFyYXRlIiwic2V2ZW50aCIsInNldmVudGhMYXN0Iiwic2l4dGgiLCJzaXh0aExhc3QiLCJzcGxpY2UiLCJ0YWlsIiwidGVudGgiLCJ0aGlyZCIsInRoaXJkTGFzdCIsInVuaW9uIiwidW5zaGlmdCIsInppcCIsImFycmF5IiwibGVuZ3RoIiwic2xpY2UiLCJhcnJheUEiLCJhcnJheUIiLCJBcnJheSIsInByb3RvdHlwZSIsImFwcGx5IiwiZWxlbWVudE9yQXJyYXkyIiwiaXNBcnJheSIsInN0YXJ0IiwiZGVsZXRlQ291bnQiLCJJbmZpbml0eSIsImNhbGwiLCJjYWxsYmFjayIsImRlbGV0ZWRFbGVtZW50cyIsImFycmF5TGVuZ3RoIiwiaW5kZXgiLCJlbGVtZW50IiwicGFzc2VkIiwiZGVsZXRlZEVsZW1lbnQiLCJwb3AiLCJ1bmRlZmluZWQiLCJzb21lIiwiaW5kZXhCIiwiZWxlbWVudEIiLCJpbmRleEEiLCJlbGVtZW50QSIsImZvdW5kIiwiZWxlbWVudHMiLCJhcnJheUFMZW5ndGgiLCJtYXAiLCJtYXRjaGVzIiwiYXJyYXlCTGVuZ3RoIiwiZXZlcnkiLCJjb21wYXJlcyIsImNvcnJlbGF0ZXMiLCJyZXNvbHZlZCIsImZvckVhY2giLCJhcnJheUJJbmNsdWRlc0VsZW1lbnRBIiwiaW5jbHVkZXMiLCJjb21iaW5lZEFycmF5IiwiY29tYmluZWRBcnJheUxlbmd0aCIsImNvbWJpbmVkRWxlbWVudCIsImFycmF5SW5kZXgiLCJpbml0aWFsVmFsdWUiLCJ2YWx1ZSJdLCJtYXBwaW5ncyI6IkFBQUE7Ozs7Ozs7Ozs7O1FBcWFnQkE7ZUFBQUE7O1FBdlhBQztlQUFBQTs7UUEwbEJBQztlQUFBQTs7UUE1REFDO2VBQUFBOztRQTBJQUM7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