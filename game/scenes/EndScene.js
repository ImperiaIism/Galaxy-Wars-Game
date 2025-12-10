class EndScene extends Scene{
    constructor(){
        super()
        const cameraGameObject = new CameraGameObject()
        cameraGameObject.getComponent(Camera).backgroundColor = "Red"
        this.instantiate(cameraGameObject)
        this.screenWidth = window.innerWidth
        this.screenHeight = window.innerHeight

        const titleText = new GameObject("End Text Game", {layer: "UI"})
        titleText.addComponent(new Text(), {fillStyle: "White", text: "Game Over", font: "100px 'Times New Roman'"})
        this.instantiate(titleText, new Vector2(this.screenWidth/3+50,this.screenHeight/4))

        const startText = new GameObject("Restart Text Game Object", {layer: "UI"})
        startText.addComponent(new Text(), {fillStyle:"White", text:"Press Delete button to Restart"})
        this.instantiate(startText, new Vector2(this.screenWidth/3,500))

        const endSceneControllerGameObject = new GameObject("End Scene Controller Game Object")
        endSceneControllerGameObject.addComponent(new EndSceneController())
        this.instantiate(endSceneControllerGameObject)
    }
}