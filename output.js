// const x = "1";
// const y = "2";
// console.log(x,y);
// console.log("I am %s and my age is %d", "mayank",21,"and this is not funny");
// console.count("Flag");
// console.count("Flag");
// console.count("Flag");
// console.count("Flag");
// fu =()=> console.trace();
// fu2 =()=> fu();
// fu2();
// sum=()=>{
// console.log(2+2);
// }
// measureTime=()=>{
//     console.time("");
//     sum();
//     console.timeEnd("");   
// }
// measureTime();
const chalk = require("chalk");
const proBar = require("progress");
const bar =     new proBar("down [:bar] :rate/bps :percent :etas",{total:20});
const timer = setInterval(() => {
    bar.tick();
    if (bar.complete){
        clearInterval(timer);
    }
}, 100);

console.log(chalk.green("Thixs is  in"));