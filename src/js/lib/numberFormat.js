export function groupIntegerDigits(value, separator = ',') {
  const digits = String(value ?? '');

  if (digits.length <= 3) {
    return digits;
  }

  const firstGroupLength = digits.length % 3 || 3;
  const groups = [digits.slice(0, firstGroupLength)];

  for (let index = firstGroupLength; index < digits.length; index += 3) {
    groups.push(digits.slice(index, index + 3));
  }

  return groups.join(separator);
}
