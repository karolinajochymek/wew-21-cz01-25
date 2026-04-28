export function generateRandomNumber(minVal: number, maxVal: number): number {
  return Math.floor(Math.random() * maxVal) + minVal;
}

export function generateRandomNumbersArray(
  minVal: number,
  maxVal: number,
  maxLength: number = 10,
): number[] {
  const array: number[] = [];
  for (let i = 0; i < maxLength; i++) {
    array.push(Math.floor(Math.random() * maxVal) + minVal);
  }
  return [...new Set(array)];
}

export function generateRandomLettersText(maxLength: number = 10): string {
  const characters = 'abcdefghijklmnopqrstuvwxyz';
  const array: string[] = [];
  for (let i = 0; i < maxLength; i++) {
    array.push(characters.charAt(Math.floor(Math.random() * characters.length)));
  }
  return array.join('');
}
