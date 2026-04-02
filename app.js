// synhronous JavaScript

// Asynchronous JavaScript

// console.log('1');
// console.log('2');

// setTimeout(() => {
//     console.log('hello' );
// }, 5000);

// console.log('3');
// console.log('4');

// HTTP Request 

const getTodos = (resurse) => {

    return new Promise((resolve, reject) => {
        const request = new XMLHttpRequest();

    request.addEventListener('readystatechange', () => {
// console.log(request, request.readyState);
        if(request.readyState === 4 && request.status === 200) {
            const data = JSON.parse(request.responseText)
            resolve(data)
        } else if (request.readyState === 4) {
            reject('malumotni olishdi iloji yo\'q')
        }
    });

// open the request
    request.open('GET', resurse);

// send the request
    request.send();
    });
    
}

getTodos('todo/ahkror.json')
.then((data) => {
    console.log(data);
    return getTodos('todo/suhrob.json');
})
.then((data) => {
    console.log(data);
    return getTodos('todo/donior.json');
})
.then((data) => {
    console.log(data);
})
.catch((err) => {
    console.log(err);
});

// getTodos('todo/suhrob.json', (err, data) => {
//     console.log(data);
//     getTodos('todo/donior.json', (err, data) => {
//         console.log(data);
//     });
// });


// 1 open the request
// 2 send the request
// 3 readystate changes to 4
// 4 response is ready 

// callback function


// promise

// const internet = true;

// const getData = () => {
//     return new Promise((resolve, reject) => {
//         if(internet) {
//             resolve('malumot olindi');
//         } else {
//             reject('malumotni olishda xatolik yuz berdi');
//         }
// });
// }

// getData().then((data) => {
//     console.log(data);
// }).catch((err) => {
//     console.log(err);
// })
