	
	const buttons = document.querySelectorAll(".place");
    var player = 1;
    var x = '<i class="fa-solid fa-x"></i>';
    var o = '<i class="fa-solid fa-o"></i>';

    function clear_(){
        buttons.forEach((button, index) => {
            button.innerHTML = "";
            button.value = "";
            player = 1;
        });
    }

    function show(winner, val){
        const tit = document.getElementById("tit");
        const viewer = document.querySelector(".winner");
        if(val == 1){
            if(winner == 1){
                //X wins
                tit.innerHTML = '<i class="fa-solid fa-x"></i> Winner <i class="fa-solid fa-x"></i>';
                tit.style.color = 'red';
                viewer.style.display = "flex";
            }else{
                if(winner == 2){
                    //O wins
                    tit.innerHTML = '<i class="fa-solid fa-o"></i> Winner <i class="fa-solid fa-o"></i>';
                    tit.style.color = 'DodgerBlue';
                    viewer.style.display = "flex";
                }else{
                    //Draw
                    tit.innerHTML = '<i class="fa-solid fa-equals"></i> Draw <i class="fa-solid fa-equals"></i>';
                    tit.style.color = 'white';
                    viewer.style.display = "flex";
                }
            }
        }else{
            viewer.style.display = "none";
            clear_()
        }
    }

    buttons.forEach((button, index) => {
        button.addEventListener("click", () => {
            if(!button.value){
                if(player == 1){
                    button.innerHTML = x;
                    button.value = 1;
                    player = 2;
                }else{
                    button.innerHTML = o;
                    button.value = 2;
                    player = 1;
                }
            }

            let board = Array(buttons.length).fill(null);
            var count = 0;
            buttons.forEach((button, index) => {
                board[index] = button.value;
                if(button.value){
                    count++;
                }
            });

            var winner = 0;
            //ROWS
            if(board[0] != "" && (board[0] == board[1] && board[1] == board[2])){
                winner = board[0];
            }
            if(board[3] != "" && (board[3] == board[4] && board[4] == board[5])){
                winner = board[3];
            }
            if(board[6] != "" && (board[6] == board[7] && board[7] == board[8])){
                winner = board[6];
            }
            //COLUMNS
            if(board[0] != "" && (board[0] == board[3] && board[3] == board[6])){
                winner = board[0];
            }
            if(board[1] != "" && (board[1] == board[4] && board[4] == board[7])){
                winner = board[1];
            }
            if(board[2] != "" && (board[2] == board[5] && board[5] == board[8])){
                winner = board[2];
            }
            //VERTICALS
            if(board[0] != "" && (board[0] == board[4] && board[4] == board[8])){
                winner = board[0];
            }
            if(board[6] != "" && (board[6] == board[4] && board[4] == board[2])){
                winner = board[6];
            }
            if(winner == 1){
                // Vencedor (X)
                show(winner, 1);
            }
            if(winner == 2){
                // Vencedor (O)
                show(winner, 1);
            }
            if(count == 9 && winner == 0){
                // Empate
                show(0, 1);
            }
        });
    });