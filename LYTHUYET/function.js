/* 
    Các loại function và cách khai báo
    Tham số và đối số trong hàm
        + parameter(tham số): được lhai báo trực tiếp trong hàm
        + argument( đối số): khi gọi hàm được truyền giá trị

*/

// 1.function declaration
function sayHello() {
    console.log("Xin chào");

};
sayHello();

function login() {
    console.log("nhập email");
    console.log("nhập mk");
};

// 2.function expression
const sum = function () {

};
// 3. arrow function
const addToCart = ()=>{

};
let scores1=[4, 7, 5, 9];
let scores2=[6, 7, 8, 9];
function totalScore(scores){
    let sum = 0;
    for (let i = 0; i < scores.length; i++) {
        sum+=scores[i];
    }
    console.log(` kết quả: ${sum}`);
}
totalScore(scores1);
totalScore(scores2);

let students1=["hoa","thu","lan","ngọc"];
let result=[];



// let studentName = prompt("Mời bạn nhập từ khóa tìm kiếm");
// console.log("studentName", studentName);
// function render(student){
// for (let i = 0; i < student.length; i++) {
//     if (student[i].includes(studentName)) {
//         result.push(student[i]);
//     }
    
// }
// }

// console.log(result);
// render(students1);

// function studentList(students){
//     for (let i = 0; i < students.length; i++) {
//         document.write(students[i]+"<br>");
//     }
// };

// studentList(result);

let mail = prompt("Nhập email:");
function checkEmail(email) {
    if(email.includes("@")) {
        return true;
    }else{
    return false;
    }
};
checkEmail(mail);