class EndScene extends Scene{
    constructor(){
        super()
        const cameraGameObject = new CameraGameObject()
        cameraGameObject.getComponent(Camera).backgroundColor = "Red"
        this.instantiate(cameraGameObject)

        const titleText = new GameObject("End Text Game", {layer: "UI"})
        titleText.addComponent(new Text(), {fillStyle: "White", text: "Game Over"})
        this.instantiate(titleText, new Vector2(100,100))

        const startText = new GameObject("Restart Text Game Object", {layer: "UI"})
        startText.addComponent(new Text(), {fillStyle:"White", text:"Press Enter button to Restart"})
        this.instantiate(startText, new Vector2(150,150))

        const endSceneControllerGameObject = new GameObject("End Scene Controller Game Object")
        endSceneControllerGameObject.addComponent(new EndSceneController())
        this.instantiate(endSceneControllerGameObject)
    }
}