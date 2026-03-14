class GameOver extends Phaser.Scene {
    constructor() {
        super("GameOver");
    }

    create(data) {
        let ancho = this.scale.width;
        let alto = this.scale.height;

        this.add.image(ancho / 2, alto / 2, "fondo").setDisplaySize(ancho, alto);

        this.add.text(ancho / 2, alto * 0.4, "GAME OVER", {
            fontSize: "50px",
            fill: "#ff0000",
            fontStyle: "bold"
        }).setOrigin(0.5);

        this.add.text(ancho / 2, alto * 0.55, "Puntos: " + (data.puntos || 0), {
            fontSize: "30px",
            fill: "#ffffff"
        }).setOrigin(0.5);

        this.add.text(ancho / 2, alto * 0.7, "TOCA PARA REINTENTAR", {
            fontSize: "20px",
            fill: "#ffffff"
        }).setOrigin(0.5);

        this.input.once("pointerdown", () => {
            this.scene.start("Inicio");
        });
    }
}