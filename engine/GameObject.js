class GameObject {
    components = []
    hasStarted = false
    markForDelete = false
    name = "[NO NAME]"

    layer = ""
    tag = ""
    
    constructor(name, options){
        Object.assign(this, options)
        this.addComponent(new Transform())
        this.name = name
    }
    start() {
        for (const component of this.components) {
            component.start()
        }
    }
    update() {
        for (const component of this.components) {
            component.update()
        }
    }
    draw(ctx) {
        for (const component of this.components) {
            ctx.save()
            const worldMatrix = this.transform.getWorldMatrix()
            ctx.setTransform(ctx.getTransform().multiply(worldMatrix))
            component.draw(ctx)
            ctx.restore()
        }
    }
    addComponent(component, values){
        this.components.push(component)
        component.gameObject = this
        Object.assign(component, values)
    }
    get transform(){
        return this.components[0]
    }
    destroy(){
        this.markForDestroy = true
    }
    getComponent(type) {
        return this.components.find(go => go instanceof type)
    }
    static find(name) {
        return SceneManager.getActiveScene().gameObjects.find(go => go.name == name)
    }
}