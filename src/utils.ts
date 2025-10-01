export function time(cb: () => any) {
  const start = performance.now();
  const result = cb();
  const end = performance.now();
  console.log(`Execution time: ${end - start} ms`);
  return result;
}
