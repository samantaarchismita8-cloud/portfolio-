// Educational animation for this portfolio, separate from the C coursework.
export function traceSort(input: number[]) {
  const values = input.slice();
  const steps = [
    { values: values.slice(), pivot: -1, note: "Start with an unsorted list." },
  ];
  function partition(start: number, end: number) {
    if (end <= start) return;
    const pivot = values[end];
    steps.push({
      values: values.slice(),
      pivot: end,
      note: "Choose " + pivot + " as the pivot.",
    });
    let slot = start;
    for (let i = start; i < end; i++) {
      if (values[i] < pivot) {
        [values[i], values[slot]] = [values[slot], values[i]];
        slot++;
      }
    }
    [values[slot], values[end]] = [values[end], values[slot]];
    steps.push({
      values: values.slice(),
      pivot: slot,
      note: "Place " + pivot + " between the smaller and larger values.",
    });
    partition(start, slot - 1);
    partition(slot + 1, end);
  }
  partition(0, values.length - 1);
  steps.push({
    values: values.slice(),
    pivot: -1,
    note: "Sorted from smallest to largest.",
  });
  return steps;
}
