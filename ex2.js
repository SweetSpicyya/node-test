const fs = require('fs');


const a = (filePath) => {
    return new Promise((resolve, reject) => {
        const data = fs.readFileSync(filePath, 'utf-8');
        console.log(data)
        resolve(data);
    })
}


console.log('test1');
const aa = a('toysData.json');
console.log('test2');
console.log('test3');
console.log('test4');
console.log('test5');