// while loop

// while(condition){
    // code 
    // inc/dec
// }

// print 1 to 5
// let i = 1
//  while(i <= 5){
//     console.log(i)
//     i++
//  }

// sum of digits 
// 1234


// let num = 1234
// let sum = 0

// while (num > 0){
//     let digit = num % 10 
//     sum = sum +  digit 
//     num = Math.floor(num / 10)
// }
// console.log ("sum of digit:",sum)

// palindrome number 
// kisi bhi number ko revers kro to vo apne original num ke barbr hota hai 

// let num = 121
// let original = num
// let reverse = 0

// while(num > 0){
// let digit = num % 10 
// reverse = reverse * 10 + digit
// num = Math.floor(num/10)
// }
// if (original == original){
//     console.log("Palindrome")
// }else{
//     console.log("Not palindrome")
// }
// let num = 123
// let original = num
// let reverse = 0

// while(num > 0){
// let digit = num % 10 
// reverse = reverse * 10 + digit
// num = Math.floor(num/10)
// }
// if (original == reverse){
//     console.log("Palindrome")
// }else{
//     console.log("Not palindrome")
// }

// password retry system

// const prompt = require("prompt-sync")();

// let password = ""
// let attempts = 3

// while (attempts > 0){
//     password = prompt("Enter Password :")
//     if (password == "1234"){
//         console.log(" ✅️Login Successfull")
//         break
//     }else{
//         attempts--
//         console.log(" 🔴wrong password")
//         console.log("Remaining Attempts :", attempts)
//     }
// }
// if (attempts == 0){
//     console.log("🔴 Account Locked")
// }

// print 1-10
// for(let i = 0 ; i <= 10 ; i++){
//     if(i === 3){
//         break
//     }
//     console.log(i)
// }

// break
// 1-100
// i = 33
// for(let i = 1; i <=100; i++){
//     if(i === 33){
//         break;

//     }
//     console.log(i)
// }

// continue
// 1-10
// for(let i = 1; i <=10; i++){
//     if(i === 4){
//         continue;
//     }
//     console.log(i)
// }

// menu - Driven program
const prompt = require("prompt-sync")();

let choice = 0
while (choice !== 5){
    console.log("=====Menu=====")
    console.log("1. Addition")
    console.log("2. Substraction")
    console.log("3. Multiplication")
    console.log("4. Division ")
    console.log("5. Exit")

    choice = Number (prompt("Enter your choice"))

    if (choice >= 1 && choice <= 4){
        let num1 = Number (prompt ("Enter your number: "))
        let num2 = Number (prompt ("Enter your number: "))

        if (choice === 1){
            console.log("Result =", num1 + num2)
        }
        else if (choice === 2){
            console.log("Result =", num1 - num2)
        }
                else if (choice === 3){
            console.log("Result =", num1 * num2)
        }
                else if (choice === 4){
            console.log("Result =", num1 / num2)
        }
    }

                else if (choice === 5){
            console.log("Thankyou")
                }
        else {
         copnsole.log("Invaild condition")
        }
    }




