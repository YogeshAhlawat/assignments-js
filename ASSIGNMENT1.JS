let books = [
  {
    bookId: 101,
    title: "C Programming",
    author: "Dennis Ritchie",
    category: "Programming",
    copies: 5
  },
  {
    bookId: 102,
    title: "JavaScript: The Good Parts",
    author: "Douglas Crockford",
    category: "Programming",
    copies: 3
  },
  {
    bookId: 103,
    title: "Introduction to Algorithms",
    author: "Thomas H. Cormen",
    category: "Algorithms",
    copies: 4
  },
  {
    bookId: 104,
    title: "Clean Code",
    author: "Robert C. Martin",
    category: "Programming",
    copies: 6
  },
  {
    bookId: 105,
    title: "The Pragmatic Programmer",
    author: "Andrew Hunt",
    category: "Software Engineering",
    copies: 2
  },
  {
    bookId: 106,
    title: "Design Patterns",
    author: "Erich Gamma",
    category: "Software Engineering",
    copies: 4
  },
  {
    bookId: 107,
    title: "Compilers: Principles, Techniques, and Tools",
    author: "Alfred Aho",
    category: "Computer Science",
    copies: 3
  },
  {
    bookId: 108,
    title: "Artificial Intelligence: A Modern Approach",
    author: "Stuart Russell",
    category: "AI",
    copies: 5
  },
  {
    bookId: 109,
    title: "Database System Concepts",
    author: "Abraham Silberschatz",
    category: "Databases",
    copies: 4
  },
  {
    bookId: 110,
    title: "Computer Networking",
    author: "James Kurose",
    category: "Networking",
    copies: 3
  },
  {
    bookId: 111,
    title: "The Mythical Man-Month",
    author: "Fred Brooks",
    category: "Software Engineering",
    copies: 2
  },
  {
    bookId: 112,
    title: "Head First Design Patterns",
    author: "Eric Freeman",
    category: "Software Engineering",
    copies: 5
  },
  {
    bookId: 113,
    title: "You Don't Know JS",
    author: "Kyle Simpson",
    category: "Programming",
    copies: 7
  },
  {
    bookId: 114,
    title: "Operating System Concepts",
    author: "Abraham Silberschatz",
    category: "Operating Systems",
    copies: 4
  },
  {
    bookId: 115,
    title: "Learning Web Design",
    author: "Jennifer Robbins",
    category: "Web Development",
    copies: 6
  }
];
function booklength(){
let num = books.length;
return num;
}
function Task1(){
    for(let i=0;i<booklength();i++){
        console.log("BookId : " ,books[i].bookId);
         console.log("Title : ",books[i].title);
          console.log("Author : ",books[i].author);
           console.log("Category : ",books[i].category);
            console.log("Copies : ",books[i].copies);
            console.log(" ");
    }
}
function Task2(){
    console.log("Total Books : ",booklength());
    console.log("")
}
function Task3(){
    for(let i=0;i<booklength();i++){
        if(books[i].copies<3){
            console.log(books[i].title,"-", books[i].copies);
        } 
    }
    console.log("")
}
function Task4(){
    let id = prompt("Enter book id:");
    console.log("Enter Book Id:" + id);
    let check = false;
    for(let i=0;i<booklength();i++){
        if(id == books[i].bookId){
            console.log("Book Found");
            console.log("Title : ",books[i].title);
            console.log("Author : ",books[i].author);
            check = true;
            break;
        }  
    }
    if(check == false){
    console.log("Book Not Found");
    }
console.log("");
}
function Task5(){
let categories = [];
let counts = [];
for (let i = 0; i < booklength(); i++) {
  let currentCat = books[i].category;
  let index = -1;
  for (let j = 0; j < categories.length; j++) {
    if (categories[j] == currentCat) {
      index = j;
      break;
    }
  }
  if (index !== -1) {
    counts[index] = counts[index] + 1;
  } else {
    categories.push(currentCat);
    counts.push(1);
  }
}
for (let k = 0; k < categories.length; k++) {
  console.log(categories[k], ":",counts[k]);
}
console.log("")
}
function Task6(){
let max = books[0].copies;
let category ;
for( let i = 1 ; i < booklength() ; i++){
    if(max < books[i].copies){
        max = books[i].copies;
        category = books[i].category;
    }
}
console.log("Most Available Book:");
console.log(category ,"-",max ,"Copies");
console.log("");
}
function Task7(){
for(let i = 0 ; i < booklength() ; i++){
    if(5 <= books[i].copies){
        console.log(books[i].category , " - Available");
    }
    else if(3 <= books[i].copies && 4 >= books[i].copies){
        console.log(books[i].category," - Limited");
    }
    else if(3 > books[i].copies){
        console.log(books[i].category , " - Critical");
    }
}
console.log("")
}
function Task8(){
    let available = 0;
     let limited = 0;
      let critical = 0;
for(let i = 0 ; i < booklength() ; i++){
    if(5 <= books[i].copies){
       available++;
    }
    else if(3 <= books[i].copies && 4 >= books[i].copies){
       limited++;
    }
    else if(3 > books[i].copies){
        critical++;
    }
}
console.log("Available : ", available);
console.log("Limited : ", limited);
console.log("Critical : ", critical);
console.log("")
}
function Task9(){
    for(let i = 0 ; i < booklength() ; i++){
        if(books[i].category == "Programming"){
            console.log("BookId : " ,books[i].bookId);
         console.log("Title : ",books[i].title);
          console.log("Author : ",books[i].author);
           console.log("Category : ",books[i].category);
            console.log("Copies : ",books[i].copies);
            console.log(" ");
        }
    }
}
function Task10(){
console.log("----------LIBRARY REPORT----------");
console.log("Total Book Record:",booklength());
    let available = 0;
     let limited = 0;
      let critical = 0;
for(let i = 0 ; i < booklength() ; i++){
    if(5 <= books[i].copies){
       available++;
    }
    else if(3 <= books[i].copies && 4 >= books[i].copies){
       limited++;
    }
    else if(3 > books[i].copies){
        critical++;
    }
}
let max = books[0].copies;
for( let i = 1 ; i < booklength() ; i++){
    if(max < books[i].copies){
        max = books[i].copies;
    }
}
console.log("Available Books: ", available);
console.log("Limited Books: ", limited);
console.log("Critical Books: ", critical);
console.log("Highest Copies Available:",max);
console.log("----------END OF REPORT-----------");
}
Task1();
Task2();
Task3();
Task4();
Task5();
Task6();
Task7();
Task8();
Task9();
Task10();