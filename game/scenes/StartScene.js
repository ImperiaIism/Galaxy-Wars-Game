class StartScene extends Scene{
    constructor(){
        super()

        const camera = new CameraGameObject()
        camera.getComponent(Camera).backgroundColor = "White"
        this.instantiate(camera)
        this.screenWidth = window.innerWidth
        this.screenHeight = window.innerHeight

        const titleText = new GameObject("Title Text Game", {layer: "UI"})
        titleText.addComponent(new Text(), {fillStyle: "Grey", text: "Game Title", font: "100px 'Times New Roman'"})
        this.instantiate(titleText, new Vector2(this.screenWidth/3+20,this.screenHeight/4))

        const startText = new GameObject("Start Text Game Object", {layer: "UI"})
        startText.addComponent(new Text(), {fillStyle:"Grey", text:"Press Enter button to Start"})
        this.instantiate(startText, new Vector2(this.screenWidth/3,500))

        const startSceneControllerGameObject = new GameObject("Start Scene Controller Game Object")
        startSceneControllerGameObject.addComponent(new StartSceneController())
        this.instantiate(startSceneControllerGameObject)
    }
}