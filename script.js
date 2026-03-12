let prm  = fetch(`https://jsonplaceholder.typicode.com/users`)

// prm.then((res)=>res.json()).then((val)=>console.log(val))

// prm
//     .then(
//         (val)=> {
//             console.log(val)
//             val.json()
//         }
//     )

// prm
//     .then(
//         val => val.json()
//     ).then(
//         (val)=>{
//             console.log(val)
//             console.log('Data loaded')
//         }
//     )

// prm
//     .then(
//         val => val.json()
//     ).then(
//         (val) =>{
//             console.log(val.length)
//         }
//     )

// prm
//     .then(val=> val.json())
//     .catch((err)=> console.log(err))

// const prom = new Promise((res,rej)=>{
//     res('Hello')
// })
// prom.then(val => console.log(val))

// const prom = new Promise((res,rej)=>{
//     rej('Something went wrong')
// })
// prom.catch(err => console.log(err))

// prm
//     .then(val=> val.json())
//     .then(val => console.log(val))

// const prom = new Promise((res,rej)=> {
//     setTimeout(() => {
//         res('Resolved')
//     }, 2000);
// })
// prom.then(val => console.log(val))

// const prom1 = new Promise(res => {
//     res('Step1')
// })
// prom1.then(val=> console.log(val))
// const prom2 = new Promise(res => {
//     res('Step2')
// })
// prom2.then(val=> console.log(val))

// async function res() {
//     let ans = await prm
//     let finalans = await ans.json()
//     console.log(finalans)
// }   
// res()

// async function abc() {
//     await new Promise(res => setTimeout(res, 1000)).then(()=>{
//         console.log('Resolved')
//     })
// }
// abc()

// async function abc() {
//     let ans = await prm
//     let finaAns = await ans.json()
//     console.log(finaAns)
//     console.log('Finished fetching')
// }
// abc()


// try {
//     let a = JSON.parse('json data')
// } catch (error) {
//     console.log('error')
// }

// function abc(){
//     console.error('Invalid input');
// }
// abc()

// try {
//     throw new error('Something went wrong')
// } catch (error) {
//     console.log('Error occured')
// }

// try {
//     throw new error('Something went wrong')
// } catch (error) {
//     console.log("Error occured")
// }finally{
//     console.log('Always runs')
// }

// async function abc() {
//     try {
//         let ans = await prm
//         let finalans = await ans.json()
//         console.log(finalans) 
//     } catch (error) {
//         console.log('Error occured')
//     }
// }
// abc()

// import {name} from './utils.js'
// console.log(name)

// import add  from "./utils.js"
// add(5,6)
