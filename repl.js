// REPL : READ EVALUATE PRINT LOOP
const repl = require('repl');
const local = repl.start("$ ");
local.on("exit",()=>{
    console.log("exiting REPL");
    process.exit();
});