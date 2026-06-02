// // // // // const x=20;
// // // // // const y=30;
// // // // // //0 1 2 3 4
// // // // const arr=["satya","Paddu","Maha","Nageswari"]
// // // // // //usernames.sort()
// // // // // // console.log(usernames[0])
// // // // // // console.log(usernames[2])
// // // // // // console.log(usernames[4])
// // // // // // console.log(usernames[6])
// // // // // // for(i=0;i<arr.length;i++){
// // // // // // console.log(arr[i])}
// // // // // //console.log(usernames)
// // // // // //map filter for each
// // // //  const arr1=[5,8,9,90]
// // // //  const [x,y,...rest]=arr1
// // // //  console.log(rest)
// // // //  console.log(arr1)
// // // //  const e=[]
// // // //  console.log([...arr1,90])
// // // //  console.log("arr".concat("arr1"))
// // // // // //8
// // // // // const filtered_data=arr1.map((x)=>{return (x*2) })
// // // // // console.log(filtered_data)
// // // // // console.log("satya".includes("x"))

// // // // // const obj={uaername:"satya",
// // // // // id:"5678",
// // // // // email:"saaaa"}//key value pair
// // // // // obj.uaername="satya333"
// // // // // obj.phone="2345678"

// // // // // delete obj.email
// // // // // console.log(Object.entries(obj)) 

// // // // const data=`  Hello Goods 
// // // // Morning   `

// // // // console.log(data.replace(/o/g,"y"))
// // // // console.log(data.trim())
// // // // let count=0
// // // // function data(){
// // // // const id=setInterval(function(){

// // // // console.log("Hello User");
// // // // count++
// // // // console.log(count)
// // // // if(count===4){
// // // // clearInterval(id)
// // // // console.log("TSop Interval")}
// // // // },1000)
// // // // console.log(count)

// // // }
// // // //console.log("Hello User")
// // // data()
// // let count=8;
// // function data(){

// // const id=setTimeout(() => {
// // console.log(count)


// //     console.log("Hello Set time")}

// // , 1000)
// // if (count===8){
// // clearTimeout(id)}
// // }

// // data()

// const obj={
// name:"satya",Id:"0000"}
// //console.log(Object.entries(obj))
// //delete obj.Id
// obj.phone="567"
// console.log(obj["name"])
// console.error("Hello Warning")
// var x=5;
// x=7
// x=x+x
// console.log(x)

// console.log("Hello Developer")
// const {add,sub}=require("./02_06_2026.js")

// console.log(add())
// // console.log(sub())
// import {add1} from './02_06_2026.js'
// console.log(add1())
import add from './02_06_2026.js'
console.log(add())