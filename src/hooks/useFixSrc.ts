const useFixSrc = (src: string) => {
  const fixedSrc = src.replace(
    'https://truthful-simplicity-production.up.railway.app',
    'https://blogger-api-889893107835.asia-southeast2.run.app'
  );

  return fixedSrc;
};

export default useFixSrc;
