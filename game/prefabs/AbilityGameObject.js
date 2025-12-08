class AbilityGameObject extends GameObject{
    constructor(){
        super('Ability Game Object', {layer:"Ability"})
        this.addComponent(new Collider())
        this.addComponent(new AbilityController())
        this.addComponent(new Polygon(), {
            fillstyle: "Purple", points:[
                new Vector2 (0,1),
                new Vector2 (1,0),
                new Vector2 (2,1),
                new Vector2 (1,2)
            ]
        })
        this.transform.scale = new Vector2(30, 30)
    }
}