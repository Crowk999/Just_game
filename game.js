let box = document.querySelectorAll("button");
let reset = document.querySelector("a");
let turnO = true;
let word = document.querySelector("h1");
let turn = document.querySelector("p");


const win_pat=[
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    // Columns
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    // Diagonals
    [0, 4, 8],
    [2, 4, 6]
]
box.forEach((btn)=>{
    btn.addEventListener("click",()=>{
        reset.style.visibility="visible";
        if(turnO){
            btn.innerText="O";
            turnO=false;
            turn.innerText="Turn of X";
        }
        else{
            btn.innerText="X";
            turnO=true;
             turn.innerText="Turn of O";
        }
        btn.disabled=true;
        setTimeout(()=>{
            if(!winner()){
                draw();
            }
        },10);
    })
}
)
winner=()=>{
    for(let patterns of win_pat){
        let[a,b,c]= patterns;
        let val1=box[a].innerText;
        let val2=box[b].innerText;
        let val3=box[c].innerText;
    
        if(val1!=="" &&val2==val1 &&val2==val3){
            reset.innerText="Restart";
            word.innerText=val1+"__WON THE GAME.";
            alert(val1+"__WON");
            turn.innerText="LETS PLAY AGAIN";
            disabled();
            return true;
        } 
    }
}
const disabled=()=>{
    box.forEach((btn) =>{
        btn.disabled=true;
    });
}
const draw=()=>{
    let all_filled=true;
    box.forEach((btn) =>{
        if(btn.innerText===""){
            all_filled=false;
        }
    })
    if(all_filled){
        alert("Its Draw")
        word.innerText="Its__Draw"
        reset.innerText="Restart";
        turn.innerText="LETS TRY ONCE MORE TIME";
    }
}
