class ShieldGameObject extends GameObject{
    constructor(){
        super('Shield Game Object', {layer:"Ability"})
        this.addComponent(new Collider())
        this.addComponent(new ShieldController())
        this.addComponent(new RigidBody())
        this.addComponent(new Polygon(), {
            fillstyle: "purple", points:[
                new Vector2 (0,1),
                new Vector2 (1,0),
                new Vector2 (0,-1),
                new Vector2 (-1,0)
            ]
        })
        this.transform.scale = new Vector2(30, 30)
    }
}