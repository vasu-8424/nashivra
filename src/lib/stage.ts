export function pctX(px: number): string {
  return `${((px / 1366) * 100).toFixed(4)}%`;
}

export function pctY(px: number): string {
  return `${((px / 768) * 100).toFixed(4)}%`;
}

export function u(px: number): string {
  return `calc(${px} * 100cqw / 1366)`;
}
