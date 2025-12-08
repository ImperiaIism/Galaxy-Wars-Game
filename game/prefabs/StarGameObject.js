class StarGameObject extends GameObject {
    constructor() {
        super('Star Game Object', {layer:""})
        this.addComponent(new StarController())
        this.addComponent(new Polygon(), {
            fillStyle: "White", points: [new Vector2(0, -1),
            new Vector2(1, 0),
            new Vector2(0, 1),
            new Vector2(-1, 0)]
        })
    
        this.transform.scale = new Vector2(5, 5)
    }
}