import { boundary } from './model.ts';

const percentFormat = new Intl.NumberFormat('en-US', { style: 'percent', maximumSignificantDigits: 3 });

export function percent(value: number) {
  if (value > 0 && value < 0.000001) return `${(value * 100).toExponential(1)}%`;
  return percentFormat.format(value);
}

export function label(token: string) {
  if (token === boundary) return 'Stop';
  return token === ' ' ? 'Space' : token;
}

export function title(name: string) {
  return name.replace(/\b[a-z]/g, letter => letter.toUpperCase());
}

export function signed(value: number) {
  return `${value >= 0 ? '+' : ''}${value.toFixed(3)}`;
}
