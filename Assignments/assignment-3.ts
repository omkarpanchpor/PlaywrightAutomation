// Arrays and data types in  typescript

let studentName: string[] = ["Suresh","Mahesh" ,"Naresh"];
let marks: number[]= [75,80,82];

let updatedMarks: number[] = [];

let total: number = 0;

for(let i=0;i< marks.length;i++)
{
   let newMarks = marks[i]! +=10;
    updatedMarks.push(newMarks);
    total += newMarks;
}

console.log("Updated Marks");
for(let i=0;i < studentName.length;i++)
{
    console.log("Student Name is :"+ studentName[i] + " \n Updated Marks :"+ updatedMarks[i]);
}

let avg: number =total/updatedMarks.length;

console.log("Avearage marks is "+avg);

