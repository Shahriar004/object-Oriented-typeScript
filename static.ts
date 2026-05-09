class Counter{
    static count: number = 0;

    increment(){
        return Counter.count = Counter.count + 1;
    }
    decrement(){
        return Counter.count = Counter.count - 1;
    }
}

const constance1 = new Counter;
const constance2 = new Counter;


console.log(constance1.increment());
console.log(constance1.increment());
console.log(constance1.increment());
console.log(constance1.increment());

console.log(constance2.increment());
console.log(constance2.increment());
console.log(constance2.increment());
console.log(constance2.increment());