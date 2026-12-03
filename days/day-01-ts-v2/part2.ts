export function process(input: string): string {
  // Placeholder: number of lines in the input.
  const numbers: number[] = input
    .split(/\r?\n/)
    .filter(Boolean)
    .map(Number)
    .filter(n => !Number.isNaN(n));

  const nums = new Map<number, boolean>();   
  let numsLen = numbers.length;
  for(let x=0; x<numsLen; x++){
    let element:number = new Map<number, number>();
    let count:number = 0;
    if(!nums.has(numbers[x])){
        count = 1;
        nums.set(numbers[x], count);
    }
    else{
        nums.set(numbers[x], (nums.get(numbers[x])+1));
    }
  }
    const sorted = Array.from(nums).sort((a, b) => b[1] - a[1]);
    const result =  (sorted.at(-1)[0] * sorted.at(-2)[0] * sorted.at(-3)[0]);

    return(result);
}
