class Inicio extends Phaser.Scene {
    constructor() {
        super("Inicio");
    }

    preload() {
        // Imágenes cargadas desde la carpeta correcta "img"
        this.load.image("fondo", "fondo.jpg");
        this.load.image("boton_play", "buton.png");
    }

    create() {
        const ancho = this.scale.width;
        const alto = this.scale.height;

        // Fondo escalado al 100% de la pantalla
        this.add.image(ancho / 2, alto / 2, "fondo").setDisplaySize(ancho, alto);

        // Título centrado
        this.add.text(ancho / 2, alto * 0.3, "El chiken\nvolador", {
            fontSize: "45px",
            fill: "#ffffff",
            align: "center",
            fontStyle: "bold",
            stroke: "#000",
            strokeThickness: 4
        }).setOrigin(0.5);

        // Botón interactivo
        let boton = this.add.image(ancho / 2, alto * 0.6, "boton_play").setInteractive();
        
        // Texto "JUGAR" centrado exactamente sobre el botón
        let textoBoton = this.add.text(ancho / 2, alto * 0.6, "JUGAR", {
            fontSize: "28px",
            fill: "#ffffff",
            fontStyle: "bold"
        }).setOrigin(0.5);
        
        // Acción al presionar el botón
        boton.on("pointerdown", () => {
            // Efecto visual: encoger el botón y el texto
            boton.setScale(0.9);
            textoBoton.setScale(0.9); 
            
            // Retraso de 100 milisegundos para que se note la animación antes de cambiar
            this.time.delayedCall(100, () => {
                // Te manda directamente a la escena de Game Over
                this.scene.start("GameOver"); 
            });
        });

        // Restaurar el tamaño original si sueltan el clic
        boton.on("pointerup", () => {
            boton.setScale(1);
            textoBoton.setScale(1);
        });

        // Restaurar el tamaño si arrastran el mouse/dedo fuera del botón
        boton.on("pointerout", () => {
            boton.setScale(1);
            textoBoton.setScale(1);
        });
    }
}