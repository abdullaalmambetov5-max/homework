// let user = [
//     {
//         name: "Akylai",
//         age: 16,
//         city: "Aksy",
//         id:1

//     },
//        {
//         name: "Berdian",
//         age: 22,
//         city: "Bishkek",
//         id:2
//        },
//        {
//         name: "Aijan",
//         age: 16,
//         city: "Toktogyl",
//         id:3
//        },

// ]

// let result = document.querySelector(".result")

// result.innerHTML = user.map((card) => {
//     return `<div>
//     <h1>${card.name}</h1>
//     <h5>${card.city}</h5>
//     <p>${card.age}</p>
//     </div>`
// }).join("")

// console.log(user);

// let qwe1 = document.querySelector(".qwe1")


// function getTodos2(){
//     fetch("https://jsonplaceholder.typicode.com/todos/").then((response) => {
//         return response.json()

//     }).then((todo) => {
//         console.log(todo);
//         qwe1.innerHTML = todo.map((item) => {
//             return `<div class="qaz1">
//              <h1>${item.userId}</h1>
//             <h3>${item.id}</h3>
//             <h5>${item.title}</h5>
//             <p>${item.completed}</p>
//             </div>`
//            }).join("")
//     })
// }

// getTodos2()





// let qwe2 = document.querySelector(".qwe2")


// function getTodos2(){
//     fetch("https://jsonplaceholder.typicode.com/posts").then((response) => {
//         return response.json()
//     }).then((todo) => {
//         console.log(todo);
//         qwe2.innerHTML = todo.map((item) => {
//             return `<div class="qaz2">
//              <h1>${item.userId}</h1>
//             <h3>${item.id}</h3>
//             <h5>${item.title}</h5>
//             <p>${item.body}</p>
//             </div>`
//            }).join("")
//     })
// }

// getTodos2()








// let qwe = document.querySelector(".qwe")


// function getTodos3(){
//     fetch("https://jsonplaceholder.typicode.com/users").then((response) => {
//         return response.json()
//     }).then((todo) => {
//         console.log(todo);
//         qwe.innerHTML = todo.map((item) => {
//             return `<div class="data">
//             <h1>${item.title}</h1>
//             <h3>${item.email}</h3>
//             <h5>${item.address.city}</h5>
//             </div>`
//            }).join("")
//     })
// }

// getTodos3()
let qwe1 = document.querySelector(".qwe1");

function getTodos() {
    fetch("https://jsonplaceholder.typicode.com/todos/")
        .then(response => response.json())
        .then(todo => {
            console.log(todo);
            qwe1.innerHTML = todo.map(item => {
                return `<div class="qaz1">
                    <h1>${item.userId}</h1>
                    <h3>${item.id}</h3>
                    <h5>${item.title}</h5>
                    <p>${item.completed}</p>
                </div>`;
            }).join("");
        });
}
getTodos();



let qwe2 = document.querySelector(".qwe2");

function getPosts() {
    fetch("https://jsonplaceholder.typicode.com/posts")
        .then(response => response.json())
        .then(posts => {
            console.log(posts);
            qwe2.innerHTML = posts.map(item => {
                return `<div class="qaz2">
                    <h1>${item.userId}</h1>
                    <h3>${item.id}</h3>
                    <h5>${item.title}</h5>
                    <p>${item.body}</p>
                </div>`;
            }).join("");
        });
}
getPosts();



let qwe = document.querySelector(".qwe");

function getUsers() {
    fetch("https://jsonplaceholder.typicode.com/users")
        .then(response => response.json())
        .then(users => {
            console.log(users);
            qwe.innerHTML = users.map(item => {
                return `<div class="data">
                    <h1>${item.name}</h1>
                    <h3>${item.email}</h3>
                    <h5>${item.address.city}</h5>
                </div>`;
            }).join("");
        });
}
getUsers();
