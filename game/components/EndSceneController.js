class EndSceneController extends Component{
    start(){

    }
    update(){
        if(Input.keysDown.includes("Delete")){
            SceneManager.loadScene(new StartScene())
        }
    }
}