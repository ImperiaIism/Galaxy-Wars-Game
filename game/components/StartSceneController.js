class StartSceneController extends Component{
    start(){

    }
    update(){
        if(Input.keysDown.includes("Enter")){
            SceneManager.loadScene(new MainScene())
            console.log(SceneManager.currentScene)
        }
    }
}