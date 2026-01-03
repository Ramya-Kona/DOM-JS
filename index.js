// let btn1=document.getElementById("btn1")
// let btn2 = document.getElementById("btn2")
// btn1.onclick = ()=>{
//     // alert('enter a name')
//     document.body.style.background="red"
//     btn2.remove();
// }
// btn2.ondblclick = ()=>{
//     alert('button2')
// }

// let btn1=document.getElementById("btn1")
// let container=document.getElementsByClassName("container")[0]
// btn1.onclick=()=>{
//     // container.remove();
//     container.style.opacity="0"
// }

 async function getData(){
     let res = await fetch("https://fakestoreapi.com/products")
     try{
        if(!res.ok){
            throw new Error("API getting error")
        }
        let products=await res.json();
        // console.log(products);
        showData(products)
     }catch(error){
        console.log(error.message)
     }
 }
 function showData(products){
    let container=document.getElementById("container");
    products.forEach(obj =>{
        let item = document.createElement("div");
        item.innerHTML = `
        <img src='${obj.image}'>
        <p> Title  : ${obj.title}</p>
        <p> Price : ${obj.price}</p>
        <p> Description : ${obj.description}</p>
        `
        
        let btn1 = document.createElement("button")
        btn1.innerHTML = "Remove"
        btn1.onclick = ()=>{
            item.remove();
        }
        item.append(btn1);
        container.append(item)
        
    })
 }