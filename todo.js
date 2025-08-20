let btn=document.querySelector("button")
let ul=document.querySelector("ul")
let inp=document.querySelector("input")

// btn.addEventListener("click",function(){
//     console.log(inp.value);
//     inp.value="";
// })
btn.addEventListener("click",function(){
    let item=document.createElement("li");
    item.innerText=inp.value;
    let del=document.createElement("button");
    del.innerText="delete";
    del.classList.add("delete");
    item.appendChild(del);
    ul.appendChild(item);
    //console.log(inp.value);
    inp.value="";
})
let del=document.querySelectorAll(".delete");
for(let d of del){
    d.addEventListener("click",function(){
        let par=this.parentElement;
        console.log(par);
    })
}