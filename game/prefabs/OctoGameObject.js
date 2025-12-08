class OctoGameObject extends GameObject {
    constructor() {
        super('Enemy Game Object', {layer:"Asteroid"})
        this.addComponent(new OctoController())
        this.addComponent(new Collider())
        this.addComponent(new Polygon(), {
            fillStyle: "#7D5B36", points: [new Vector2(0, -1),
            new Vector2(0.70, -0.70),
            new Vector2(1, 0),
            new Vector2(0.70, 0.70),
            new Vector2(0, 1),
            new Vector2(-0.70, 0.70),
            new Vector2(-1, 0),
            new Vector2(-0.70, -0.70)]
        })
        //Change the fillstyle to make it a circle
        this.transform.scale = new Vector2(15, 15)
    }
    
}