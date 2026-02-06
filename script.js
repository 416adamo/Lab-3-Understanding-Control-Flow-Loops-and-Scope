let number = -2;

if (number > 0) {console.log("The number is positive")
    } else if (number < 0) {console.log("The number is negative")
    } else {console.log("The number is zero")
    }

    let day = 5;

    switch (day){
        case 1:
            console.log("Sunday");
            break;
        case 2:
            console.log("Monday");
            break;
        case 3:
            console.log("Tuesday");
            break;
        case 4:
            console.log("Wednesday");
            break;
        case 5:
            console.log("Thursday");
            break;
        case 6:
            console.log("Friday");
            break;
        case 7:
            console.log("Saturday");
            break;
        default:
            console.log("invalid day");
    }
    

    console.log("For loop:");
    for (let i = 1; i <= 5; i++){
        console.log(i);
    }

    console.log("While loop");
    let i = 1;

    while (i <= 5) {
        console.log(i);
        i++;
    }

    console.log("Do...while loop");
    let j = 1;

    do {
        console.log(j);
        j++;
        }while (j <= 5);

        console.log("Break example:");
        for (let i = 1; i <= 5; i++) {
            if (i === 3) {
                break;
            }console.log(i);
        }

    console.log("Continue example");
    for (let i = 1; i <= 5; i++) {
        if(i === 3) {
            continue;
        }
        console.log(i);
       }

    let globalVar = "I'm global!";

    function scopeExample(){
        let localVar = "I'm local!";
        console.log(globalVar);
        console.log(localVar);
            }
        scopeExample();

        console.log(globalVar);
        console.log(localVar); //error

    