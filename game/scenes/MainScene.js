class MainScene extends Scene{
    constructor(){
        super()
        const numStars = 100
        const cameraPos = Camera.main.transform.position

        const cameraGameObject = new CameraGameObject()
        cameraGameObject.getComponent(Camera).backgroundColor = "black"
        this.instantiate(cameraGameObject)
        for (let i = 0; i < numStars; i++){

                    const x = Math.random() * cameraPos.x * 2
                    const y = Math.random() * cameraPos.y * 2
                    this.instantiate(new StarGameObject(), new Vector2(x, y))
                }
        this.instantiate(new RocketGameObject(), new Vector2(700, 570))
        this.instantiate(new EnemyRocketGameObject(), new Vector2(700, -500))
        //child.transform.position = new Vector2(10, 0)
        //this.instantiate(new RocketGameObject(), new Vector2(700, 570))
        this.instantiate(new OctoGameObject(), new Vector2(100, 100))
        this.instantiate(new OctoGameObject(), new Vector2(100,450))
        this.instantiate(new OctoGameObject(), new Vector2(100,250))
        this.instantiate(new OctoGameObject(), new Vector2(125,250))
        this.instantiate(new AbilityGameObject(), new Vector2(500, -500))
        this.instantiate(new PlatformGameObject(), new Vector2(700, 700))

        //UI
        this.instantiate(new LivesGameObject(), new Vector2(100, 50))

    }
}