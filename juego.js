class Juego extends Phaser.Scene {
    constructor() {
        super("Juego");
    }

    preload() {
        // Cargamos lo que falte por si acaso
        this.load.image("bird", "bird.jpg");
        this.load.image("pipe", "pipe.png");
    }

    create() {
        const ancho = this.scale.width;
        const alto = this.scale.height;

        this.add.image(ancho / 2, alto / 2, "fondo").setDisplaySize(ancho, alto);

        this.player = this.physics.add.sprite(ancho * 0.2, alto / 2, "bird");
        this.player.setCollideWorldBounds(true);
        this.player.body.setGravityY(1000);

        this.input.on("pointerdown", () => {
            this.player.setVelocityY(-350);
        });

        this.puntos = 0;
        this.textoPuntos = this.add.text(20, 20, "Puntos: 0", { fontSize: "30px", fill: "#fff" });
    }

    update() {
        if (this.player.y >= this.scale.height || this.player.y <= 0) {
            this.scene.start("GameOver", { puntos: this.puntos });
        }
    }
}