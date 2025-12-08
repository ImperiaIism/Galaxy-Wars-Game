class LivesGameObject extends GameObject{
    constructor(){
        super("Lives Game Object", {layer: "UI"})
        this.addComponent(new Text(), { fillStyle: "white"})
        this.addComponent(new LivesController())
    }
}