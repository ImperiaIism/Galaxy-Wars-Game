class EnemyRocketGameObject extends GameObject{
    constructor(){
        super("Enemy Rocket Game Object", {layer: "EnemyRocket"})
        // Add physics first so controller can reference it in start()
        this.addComponent(new RigidBody())
        this.addComponent(new EnemyRocketController())
        this.addComponent(new Collider())
        this.addComponent(new Polygon(), 
        { fillStyle: "yellow" , points: [new Vector2(0, -2), new Vector2(1, 1), new Vector2(0.1, 0.9), new Vector2(-0.1, 0.9), new Vector2(-1, 1)] })
        
        this.transform.scale = new Vector2(30, 30)
    }

}

