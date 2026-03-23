const DEFAULT_LOAD_TIMEOUT = 3000;

export function delayPromise<P>(
  func: () => Promise<P>,
  timeout: number = DEFAULT_LOAD_TIMEOUT,
): () => Promise<P> {
  return () =>
    new Promise((resolve) => {
      setTimeout(resolve, timeout);
    }).then(func);
}
