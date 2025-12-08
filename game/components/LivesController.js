class LivesController extends Component{
    lives = 3
    update(){
        this.gameObject.getComponent(Text).text = "Lives: " + this.lives
        console.log("Lives:", this.lives)
    }
}
