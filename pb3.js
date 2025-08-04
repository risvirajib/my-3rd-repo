/** Problem -03 ( Medicine Planner ) */
var lastDay = 11 ;
//write your code here


// var lastday = 6;
var lastday = 4;

for ( var day = 1; day <= lastday; day++) {
    if ( day % 3 == 0) {
        console.log( day + " - medicine"); 
}
else{
console.log(day + " - rest")
}
 }