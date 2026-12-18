// Задача 1. Цена за билет
let myAge = 16;
let ticketPrice = 0;


if(myAge >= 18) {
    console.log("Цена за билет 1000сом")
} else if (myAge <= 17){
    console.log("Цена за билет 500 сом")
}

// Задача 2. Четное и нечетное

const myNumber = 6;

if(myNumber % 2 === 0 ) {
    console.log("Ваше число четное")
} else {
    console.log("Ваше число нечетное")
}

// Задача 3. Доход, расход

const myMoney = 0;

if(myMoney > 0) {
    console.log("Ваш доход "+myMoney+"")
} else if(myMoney < 0) {
    console.log("Ваш расход "+myMoney+"")
} else {
    console.log("Расходов и доходов нет")
}

// Задача 4. Доставка

const sum = 2000;

if(sum >=3000) {
    console.log("Ваша доставка беспратная")
} else {
    console.log("Ваша доставка платная")
}