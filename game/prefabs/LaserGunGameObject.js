class LaserGunGameObject extends GameObject{
    constructor(){
        super('Laser Gun Game Object', {Layer:"Laser"})
        this.addComponent(new RigidBody())
        this.addComponent(new LaserGunController())
        this.addComponent(new Collider())
        this.addComponent(new Polygon(), {
            fillstyle: "purple", points:[
                new Vector2 (0,1),
                new Vector2 (1,0),
                new Vector2 (0,-1),
                new Vector2 (-1,0)
            ]
        })
        this.transform.scale = new Vector2(2,5)
    }
}