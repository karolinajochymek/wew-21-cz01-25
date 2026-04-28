import { Pipe, PipeTransform } from '@angular/core';

import { generateRandomLettersText, generateRandomNumber } from '../utils/pseudo-random-generator';

// NOTE: This pipe calls Math.random() on every transform() invocation.
// With OnPush + zoneless change detection it fires only when the parent's
// signals change — less frequently than with Zone.js default CD.
// See lesson notes on pipe purity vs frequency of execution.
@Pipe({
  name: 'textGenerator',
})
export class TextGeneratorPipe implements PipeTransform {
  transform(value: unknown): string {
    const generatedTxt = generateRandomLettersText(generateRandomNumber(5, 10));
    return `${value} of ${generatedTxt}`;
  }
}
