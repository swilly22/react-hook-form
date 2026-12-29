export default <T>(data: T[], indexA: number, indexB: number): void => {
  const tmp = data[indexA];
  data[indexA] = data[indexB];
  data[indexB] = tmp;
};
