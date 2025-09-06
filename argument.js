// process.argv;
// console.log(process.argv);
// process.argv.forEach((arg, i)=>{
//     console.log(`${i}:${arg}`);
// })
const minimist = require ("minimist");
const newArg = minimist(process.argv.slice(2));
// minimist (newArg);
console.log(newArg.name);