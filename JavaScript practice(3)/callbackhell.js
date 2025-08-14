let h1 = document.querySelector("h1");


// with callbackhell


// function changeColor(color, delay, againChangeColor) {
//     setTimeout(() => {
//         h1.style.color = color;
//         if (againChangeColor) againChangeColor();
//     }, delay);
// }


// changeColor("red", 1000, () => {
//     changeColor("yellow", 1000, () => {
//         changeColor("green", 1000, () => {
//             changeColor("blue", 1000);
//         });
//     });
// });



// with promises

function changeColor(color, delay) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            h1.style.color = color;
            resolve("Color changed successfully.");
        }, delay);
    });
}

let req = changeColor("red", 1000)
    .then(() => {
        console.log("Color is red");
        return changeColor("yellow", 1000);
    })
    .then(() => {
        console.log("Color is yellow");
        return changeColor("green", 1000);
    })
    .then(() => {
        console.log("Color is green")
    });





// function saveToDb(data, success, failure) {
//     let num = Math.floor(Math.random() * 10 + 1);
//     if (num > 5) {
//         success();
//     }
//     else {
//         failure();
//     }
// }

// saveToDb("Utsav", () => {
//     console.log("Stored data1.");
//     saveToDb("success2", () => {
//         console.log("Stored data2.");
//     }, () => {
//         console.log("Failed to stored2.")
//     })
// }, () => {
//     console.log("Failed to stored.")
//     saveToDb("Failed3", () =>
//         console.log("success data 3."),
//         () =>
//             console.log("Failed to stored3."))
// }
// )


// // solution of callback hell--->promises


// function check(data) {
//     return new Promise((resolve, reject) => {

//         let num = Math.floor(Math.random() * 10 + 1);

//         if (num > 5)
//             resolve("Connection is good");
//         else
//             reject("Connection is bad");
//     });
// }

// let request = check("Internet");
// request.then((result) => {
//     console.log("promise is accepted.");
//     console.log("result is -- ", result);
//     return check("connection");
// }
// )
//     .then((result) => {
//         console.log("promise2 is accepted.");
//         console.log("result is -- ", result);
//         return check("Again check");
//     })
//     .then((result) => {
//         console.log("promise3 is accepted");
//         console.log("result is -- ", result);
//     })

//     .catch((error) => {
//         console.log("promise is rejected.");
//         console.log("result is -- ", error);
//     });