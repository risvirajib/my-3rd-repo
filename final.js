/** Problem -01 ( Divide the Asset ) */
var area = 800;
//write your code here


var area = 100;
var result = area / 2 ;
console.log(result);



/** Problem -02 ( Cycle or Laptop ) */
var money = 10000;
//write your code here

// var  money = 45000;
// var  money = 10000;
var  money = 9999

var money = 45000;
if ( money >= 25000){
    console.log("laptop");
}
else if ( money >= 10000){
    console.log("cysle");
}
else {
    console.log("chocolate");
}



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


 /** Problem 04 - (Delete / Store) */
var fileName= "pdfData.jpg";
//write your code here



/** Problem 04 - (Delete / Store) */
var files = [
  "result.pdf",
  "data.docx",
  "pdfData.jpg",
  "#exp.mp4",
  "docx.txt",
  "docx.xpdf",
  "slipdf.txt"
];

for (var i = 0; i < files.length; i++) {
  var fileName = files[i];

  if (
    fileName.startsWith("#") ||
    fileName.endsWith(".pdf") ||
    fileName.endsWith(".docx")
  ) {
    console.log(fileName);
    console.log("Store");
  } else {
    console.log(fileName);
    console.log("Delete");
  }
}



/** Problem 05 - ( PH Email Generator )  */
var student= { name: "jhankar" , roll: 1014 ,department: "cse" };
//write your code here



var student = { name:" risvi", roll:2323, department:"cse"};
 var email = student.name + student.roll + ' . ' + student.department + " cse"; 
 console.log(email);



  /** Problem 06 :  (Current Salary )  */
var experience = 30;
var starting_Salary = 45000;
//write your code here


var experience = 40 ;
var startingsalary = 30000; 
var current_salary = starting_Salary * Math.pow( 1.05, experience);
console.log(current_salary.toFixed(2));
