var a = 10;
var b = 2;

function sum(a, b) {
    this.a = a;
    this.b = b;
    return this.a + this.b;
}

console.log(sum(30,40));

for(let i=0 ; i<3; i++){
    setTimeout(function (){
     console.log(i);
    },1000);
}


for(var i=0 ; i<3; i++){
    setTimeout(function (){
     console.log(i);
    },1000);
}
