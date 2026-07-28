import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs) {
  return twMerge(clsx(inputs));
}

export function decodeHtmlEntities(value) {
  if (typeof document === 'undefined') return String(value ?? '');
  const el = document.createElement('textarea');
  el.innerHTML = String(value ?? '');
  return el.value.replace(/\u00a0/g, ' ').trim();
}

export function stripHtmlTags(value) {
  const input = String(value ?? '');
  const output = [];
  let insideTag = false;

  for (const character of input) {
    if (character === '<') {
      insideTag = true;
      output.push(' ');
      continue;
    }

    if (character === '>' && insideTag) {
      insideTag = false;
      continue;
    }

    if (!insideTag) {
      output.push(character);
    }
  }

  return output.join('');
}

export function normalizeWhitespace(value) {
  const input = String(value ?? '');
  const output = [];
  let pendingSpace = false;

  for (const character of input) {
    if (character.trim() === '') {
      pendingSpace = output.length > 0;
      continue;
    }

    if (pendingSpace) {
      output.push(' ');
      pendingSpace = false;
    }

    output.push(character);
  }

  return output.join('').trim();
}
