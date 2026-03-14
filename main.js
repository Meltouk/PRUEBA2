const config = {
    type: Phaser.AUTO,
    width: 360,
    height: 640,
    scale: {
        mode: Phaser.Scale.FIT,
        autoCenter: Phaser.Scale.CENTER_BOTH
    },
    physics: {
        default: "arcade",
        arcade: {
            gravity: { y: 0 }, 
            debug: false
        }
    },
    // El orden aquí es importante: la primera es la que arranca
    scene: [Inicio, Juego, GameOver] 
};

const game = new Phaser.Game(config);

if (screen.orientation) { 
    screen.orientation.lock("portrait").catch(function(error){
        console.log("Orientación no bloqueada: ", error);
    });
}