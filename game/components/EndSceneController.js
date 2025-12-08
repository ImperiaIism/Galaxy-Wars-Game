class EndSceneController extends Component{
    start(){

    }
    update(){
        if(Input.keysDown.includes("Enter")){
            SceneManager.loadScene(new StartScene())
        }
    }
}