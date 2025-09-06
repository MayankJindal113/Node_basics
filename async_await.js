const newD = async ()=>{
    let a = await "HELLO_WORLD";
    console.log(a);
}

console.log(1);
async ()=>{
    await newD();
}
console.log(2);
