let boxes = document.querySelectorAll(".box");
let resetbtn = document.querySelector("#reset");
let newgamebtn = document.querySelector("#new-game");
let msg = document.querySelector("#msg");
let msgContainer = document.querySelector(".msg-container");
let turno = true;
const winpatterns = [
    [0, 1, 2],
    [0, 3, 6],
    [0, 4, 8],
    [1, 4, 7],
    [2, 5, 8],
    [2, 4, 6],
    [3, 4, 5],
    [6, 7, 8],

];
const resetgame = () => {
    turno = 0;
    enablebox();
    msgContainer.classList.add("hide");

}



boxes.forEach((box) => {
    box.addEventListener("click", () => {
        if (turno) {
            box.innerText = "X";
            box.style.color = "blue";
            turno = false;
        }
        else {
            box.innerText = "O";
            box.style.color = "red";
            turno = true;
        }
        box.disabled = true;
        checkwinner();
    });
});
const disablebox = () => {
    for (let box of boxes) {
        box.disabled = true;
    }
};
const enablebox = () => {
    for (let box of boxes) {
        box.disabled = false;
        box.innerText = "";
    }
};
const showWinner = (Winner) => {
    msg.innerText = `Congratulation, Winner is ${Winner}`;
    msgContainer.classList.remove("hide");
    disablebox();
};
const checkwinner = () => {
    for (let pattern of winpatterns) {
        let pos1val = boxes[pattern[0]].innerText;
        let pos2val = boxes[pattern[1]].innerText;
        let pos3val = boxes[pattern[2]].innerText;

        if (pos1val != "" && pos2val != "" && pos3val != "") {
            if (pos1val === pos2val && pos2val === pos3val) {
                console.log("Winner", pos1val);
                showWinner(pos1val);
                return true;
            }
            
        }
    }
    let draw = true;
    for (let box of boxes) {
        if (box.innerText === "") {
            draw = false;
            break;
        }
    }
    if (draw) {
        showDraw();
    }
}
// });
const showDraw = () => {
    msg.innerText = `It's a Draw!`;
    msgContainer.classList.remove("hide");
    disablebox();
};
newgamebtn.addEventListener("click", resetgame);
resetbtn.addEventListener("click", resetgame);

