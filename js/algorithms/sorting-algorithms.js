/**
 * NexusVerse Algorithms Library - Comprehensive Sorting Engine & Visualizer
 */

(function (root, factory) {
  if (typeof define === 'function' && define.amd) {
    define([], factory);
  } else if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.NexusSorting = factory();
  }
}(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  class SortingAlgorithms {
    static quickSort(arr, compareFn = (a, b) => a - b) {
      const array = [...arr];
      const steps = [];

      function partition(low, high) {
        const pivot = array[high];
        let i = low - 1;
        for (let j = low; j < high; j++) {
          steps.push({ type: 'compare', indices: [j, high] });
          if (compareFn(array[j], pivot) < 0) {
            i++;
            [array[i], array[j]] = [array[j], array[i]];
            steps.push({ type: 'swap', indices: [i, j], snapshot: [...array] });
          }
        }
        [array[i + 1], array[high]] = [array[high], array[i + 1]];
        steps.push({ type: 'swap', indices: [i + 1, high], snapshot: [...array] });
        return i + 1;
      }

      function sort(low, high) {
        if (low < high) {
          const pi = partition(low, high);
          sort(low, pi - 1);
          sort(pi + 1, high);
        }
      }

      sort(0, array.length - 1);
      return { sorted: array, steps };
    }

    static mergeSort(arr, compareFn = (a, b) => a - b) {
      const steps = [];
      const array = [...arr];

      function merge(left, mid, right) {
        const leftArr = array.slice(left, mid + 1);
        const rightArr = array.slice(mid + 1, right + 1);
        let i = 0, j = 0, k = left;

        while (i < leftArr.length && j < rightArr.length) {
          steps.push({ type: 'compare', values: [leftArr[i], rightArr[j]] });
          if (compareFn(leftArr[i], rightArr[j]) <= 0) {
            array[k] = leftArr[i];
            i++;
          } else {
            array[k] = rightArr[j];
            j++;
          }
          steps.push({ type: 'overwrite', index: k, value: array[k], snapshot: [...array] });
          k++;
        }

        while (i < leftArr.length) {
          array[k] = leftArr[i];
          steps.push({ type: 'overwrite', index: k, value: array[k], snapshot: [...array] });
          i++;
          k++;
        }

        while (j < rightArr.length) {
          array[k] = rightArr[j];
          steps.push({ type: 'overwrite', index: k, value: array[k], snapshot: [...array] });
          j++;
          k++;
        }
      }

      function divideAndMerge(left, right) {
        if (left < right) {
          const mid = Math.floor((left + right) / 2);
          divideAndMerge(left, mid);
          divideAndMerge(mid + 1, right);
          merge(left, mid, right);
        }
      }

      divideAndMerge(0, array.length - 1);
      return { sorted: array, steps };
    }

    static heapSort(arr, compareFn = (a, b) => a - b) {
      const array = [...arr];
      const steps = [];
      const n = array.length;

      function heapify(size, rootIdx) {
        let largest = rootIdx;
        const left = 2 * rootIdx + 1;
        const right = 2 * rootIdx + 2;

        if (left < size) {
          steps.push({ type: 'compare', indices: [left, largest] });
          if (compareFn(array[left], array[largest]) > 0) largest = left;
        }

        if (right < size) {
          steps.push({ type: 'compare', indices: [right, largest] });
          if (compareFn(array[right], array[largest]) > 0) largest = right;
        }

        if (largest !== rootIdx) {
          [array[rootIdx], array[largest]] = [array[largest], array[rootIdx]];
          steps.push({ type: 'swap', indices: [rootIdx, largest], snapshot: [...array] });
          heapify(size, largest);
        }
      }

      for (let i = Math.floor(n / 2) - 1; i >= 0; i--) {
        heapify(n, i);
      }

      for (let i = n - 1; i > 0; i--) {
        [array[0], array[i]] = [array[i], array[0]];
        steps.push({ type: 'swap', indices: [0, i], snapshot: [...array] });
        heapify(i, 0);
      }

      return { sorted: array, steps };
    }
  }

  return SortingAlgorithms;
}));
