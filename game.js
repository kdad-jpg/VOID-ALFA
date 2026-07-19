let gameEnded = false;

let score = 0;

let scoreText = document.getElementById("score");


setInterval(function() {

    if (!gameEnded) {

        score++;

        scoreText.innerHTML = "SCORE: " + score;

    }

}, 1000);



let player = document.getElementById("player");

let position = 50;

let jumping = false;



document.addEventListener("keydown", function(event) {


    if (gameEnded) {
        return;
    }


    if (event.key === "ArrowRight") {

        position += 10;

        if (position > 750) {
            position = 750;
        }

        player.style.left = position + "px";

    }


    if (event.key === "ArrowLeft") {

        position -= 10;

        if (position < 0) {
            position = 0;
        }

        player.style.left = position + "px";

    }


    if (event.code === "Space" && jumping === false) {

        jump();

    }

});



function jump() {

    jumping = true;

    let height = 0;


    let up = setInterval(function() {


        if (gameEnded) {

            clearInterval(up);

            return;

        }


        height += 5;

        player.style.bottom = height + 20 + "px";


        if (height >= 100) {


            clearInterval(up);


            let down = setInterval(function() {


                if (gameEnded) {

                    clearInterval(down);

                    return;

                }


                height -= 5;

                player.style.bottom = height + 20 + "px";


                if (height <= 0) {

                    clearInterval(down);

                    jumping = false;

                }


            }, 20);

        }


    }, 20);

}




function createObstacle() {


    if (gameEnded) {
        return;
    }


    let obstacle = document.createElement("div");


    obstacle.className = "obstacle";


    document.getElementById("game").appendChild(obstacle);



    let position = 800;



    let move = setInterval(function(){


        if (gameEnded) {

            clearInterval(move);

            obstacle.remove();

            return;

        }



        position -= 5;


        obstacle.style.left = position + "px";



        checkCollision(player, obstacle);



        if (position < -50) {


            clearInterval(move);


            obstacle.remove();


        }



    }, 20);


}



setInterval(createObstacle, 3000);





function checkCollision(player, obstacle) {


    let playerRect = player.getBoundingClientRect();


    let obstacleRect = obstacle.getBoundingClientRect();



    if (

        playerRect.left < obstacleRect.right &&

        playerRect.right > obstacleRect.left &&

        playerRect.top < obstacleRect.bottom &&

        playerRect.bottom > obstacleRect.top

    ) {


        gameOver();


    }


}





function gameOver() {

    if (gameEnded) return;

    gameEnded = true;

    document.getElementById("game").style.display = "none";

    document.getElementById("score").style.display = "none";

    document.getElementById("finalScore").textContent = score;

    document.getElementById("gameOver").style.display = "block";

}
document.getElementById("restartButton").addEventListener("click", function () {
    location.reload();
});