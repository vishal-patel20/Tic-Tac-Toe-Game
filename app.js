let boxes=document.querySelectorAll(".box");
let resetbtn=document.querySelector("#reset");
let newgamegtn=document.querySelector("#newgame-btn")
let msgcontainer=document.querySelector(".msg-container")
let msg=document.querySelector("#msg");

let turno=true; //playerx,playery

const    winpatterns=[
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,5,8],
    [2,4,6],
    [3,4,5],
    [6,7,8],
    
];
const resetgame =()=>{
    turno=true;
    enabledboxes();
    msgcontainer.classList.add("hide")
}
boxes.forEach((box)=>{
    box.addEventListener("click",()=>{
        console.log("box was clicked");
        if(turno){
            box.innerText="o"
            turno=false;
        }else{
            box.innerText="x"
            turno=true;
        }
        box.Disabled=true;        
  checkwinner();
    
    })
})
const Disabledboxes=()=>{
    for(let box of  boxes){
        box.disabled=true;
    }
};
const enabledboxes=()=>{
    for(let box of  boxes){
        box.disabled=false;
        box.innerText=""
    }
};
const showwinner=(winner)=>{
    msg.innerText=`congratulation, winner is ${winner}`
    msgcontainer.classList.remove("hide");
    Disabledboxes();
}
const checkwinner=()=>{
    for( let pattern of winpatterns){
        // console.log(pattern[0],pattern[1],pattern[2])
        // console.log(boxes[pattern[0]].innerText,boxes[pattern[1]].innerText,boxes[pattern[2]].innerText)
        // console.log(pattern[0],pattern[1],pattern[2])
        let pos1val=boxes[pattern[0]].innerText;
        let pos2val=boxes[pattern[1]].innerText;
        let pos3val=boxes[pattern[2]].innerText;
        if (pos1val!="" &&pos2val!=""&&pos3val!=""){
            if(pos1val===pos2val&&pos2val==pos3val){
                console.log("winner",pos1val)
                showwinner(pos1val);
            }
        }

    }
};

newgamegtn.addEventListener("click",resetgame);
resetbtn.addEventListener("click",resetgame);