class PlatformGameObject extends GameObject {
    constructor() {
        super("Platform Game Object", {layer:"Platform"})
        //this.addComponent(new RigidBody())
        this.addComponent(new Polygon(), { fillStyle: "#00007aff", points: [new Vector2(-1, -1), new Vector2(-1, 1), new Vector2(1, 1), new Vector2(1, -1)] })
        this.addComponent(new Collider())
        this.transform.scale = new Vector2(200, 100)
    }
}