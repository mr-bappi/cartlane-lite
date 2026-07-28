export function __(text, domain = 'cartlane') {
  const i18n = typeof window !== 'undefined' ? window.wp?.i18n : null;

  if (i18n && typeof i18n.__ === 'function') {
    return i18n.__(text, domain);
  }

  return text;
}


export function _x(text, context, domain = 'cartlane') {
  const i18n = typeof window !== 'undefined' ? window.wp?.i18n : null;

  if (i18n && typeof i18n._x === 'function') {
    return i18n._x(text, context, domain);
  }

  return text;
}

export function sprintf(format, ...args) {
  const i18n = typeof window !== 'undefined' ? window.wp?.i18n : null;

  if (i18n && typeof i18n.sprintf === 'function') {
    return i18n.sprintf(format, ...args);
  }

  let index = 0;
  return String(format).replace(/%(?:(\d+)\$)?[sd]/g, (_match, position) => {
    if (position) {
      return String(args[Number(position) - 1] ?? '');
    }

    return String(args[index++] ?? '');
  });
}
