import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'upperCaseByLastIndx',
})
export class UpperCaseByLastIndxPipe implements PipeTransform {
  transform(value: string, upperIndexes: number[]): string {
    if (!value || !upperIndexes || upperIndexes.length === 0) {
      return value;
    }
    const chars = value.split('');
    upperIndexes.forEach((indexFromLast) => {
      const pos = chars.length - 1 - indexFromLast;
      if (pos >= 0) {
        chars[pos] = chars[pos].toUpperCase();
      }
    });
    return chars.join('');
  }
}
