class LaserAmmoGameObject extends GameObject{
    constructor(){
        super("Laser Ammo Game Object", {layer: "UI"})
        this.addComponent(new Text(), { fillStyle: "yellow"})
        this.addComponent(new LaserAmmoController())
    }
}
