class RocketGameObject extends GameObject {
    constructor() {
        super("Rocket Game Object", {layer: "Rocket"})
        this.addComponent(new RigidBody())
        this.addComponent(new RocketController())
        this.addComponent(new Collider())
        this.addComponent(new Polygon(), { fillStyle: "#3d3d4cff" , points: [new Vector2(0, -2), new Vector2(1, 1), new Vector2(0.1, 0.9), new Vector2(-0.1, 0.9), new Vector2(-1, 1)] })
        this.transform.scale = new Vector2(30, 30)
    }
}