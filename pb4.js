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



