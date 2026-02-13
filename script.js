// Helper برای شفل کردن آرایه
function shuffle(array) {
    for (let i = array.length-1; i>0; i--){
        let j = Math.floor(Math.random()*(i+1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

// ساخت جدول کامل 9x9
function generateFullBoard() {
    let base = [
        [1,2,3,4,5,6,7,8,9],
        [4,5,6,7,8,9,1,2,3],
        [7,8,9,1,2,3,4,5,6],
        [2,3,4,5,6,7,8,9,1],
        [5,6,7,8,9,1,2,3,4],
        [8,9,1,2,3,4,5,6,7],
        [3,4,5,6,7,8,9,1,2],
        [6,7,8,9,1,2,3,4,5],
        [9,1,2,3,4,5,6,7,8]
    ];
    return base.map(row => shuffle([...row]));
}

// حذف خانه‌ها بر اساس سطح سختی
function removeCells(board, level="easy") {
    let empties;
    if(level=="easy") empties = 30;
    else if(level=="normal") empties = 40;
    else empties = 50; // hard

    let flat = board.flat();
    for(let i=0;i<empties;i++){
        let idx;
        do { idx = Math.floor(Math.random()*81); } while(flat[idx]==0);
        flat[idx]=0;
    }
    return flat;
}

let puzzle=[], board=[], selected=null;
const boardDiv=document.getElementById("board");

function setLevel(level){
    let full = generateFullBoard();
    puzzle = removeCells(full, level);
    board=[...puzzle];
    selected=null;
    draw();
    validate();
}

function draw(){
    boardDiv.innerHTML="";
    board.forEach((v,i)=>{
        let d=document.createElement("div");
        d.className="cell";
        if(puzzle[i]!=0) d.classList.add("fixed");
        if(i%3==2) d.classList.add("bold-right");
        if(Math.floor(i/9)%3==2) d.classList.add("bold-bottom");
        d.innerText = v==0?"":v;
        d.onclick = ()=>select(i);
        boardDiv.appendChild(d);
    });
}

function select(i){
    if(puzzle[i]!=0) return;
    document.querySelectorAll(".cell").forEach(c=>c.classList.remove("selected"));
    boardDiv.children[i].classList.add("selected");
    selected=i;
}

function place(n){ if(selected==null) return; board[selected]=n; validate(); draw(); }

function validate(){
    boardDiv.querySelectorAll(".cell").forEach(c=>c.classList.remove("wrong"));
    for(let i=0;i<81;i++){
        if(board[i]==0) continue;
        if(!valid(i,board[i])) boardDiv.children[i].classList.add("wrong");
    }
}

function valid(pos,num){
    let r=Math.floor(pos/9), c=pos%9;
    for(let i=0;i<9;i++){
        if(i!=c && board[r*9+i]==num) return false;
        if(i!=r && board[i*9+c]==num) return false;
    }
    let br=Math.floor(r/3)*3, bc=Math.floor(c/3)*3;
    for(let i=0;i<3;i++) for(let j=0;j<3;j++){
        let p=(br+i)*9+bc+j;
        if(p!=pos && board[p]==num) return false;
    }
    return true;
}

function solve(){ backtrack(); draw(); }
function backtrack(){
    for(let i=0;i<81;i++){
        if(board[i]==0){
            for(let n=1;n<=9;n++){
                board[i]=n;
                if(valid(i,n) && backtrack()) return true;
            }
            board[i]=0;
            return false;
        }
    }
    return true;
}

function reset(){ board=[...puzzle]; selected=null; draw(); }

// شماره‌ها برای انتخاب
const nums=document.getElementById("numbers");
for(let i=1;i<=9;i++){
    let d=document.createElement("div");
    d.className="num";
    d.innerText=i;
    d.onclick=()=>place(i);
    nums.appendChild(d);
}

setLevel("easy"); // شروع اولیه