class OctoController extends Component {
    start() {
        // this.transform.position = new Vector2(0, 0)
        this.velocity = new Vector2(5, Math.random() * 10)
        

    }
    update() {
        this.transform.position.plusEquals(this.velocity.times(60 * Time.deltaTime))
        
        if (this.transform.position.x > Engine.canvas.width || this.transform.position.x < 0) {
            this.velocity.x *= -1
        }
        if (this.transform.position.y > Engine.canvas.height || this.transform.position.y < 0) {
            this.velocity.y *= -1 
        }
    }
    onCollisionEnter(){
        GameObject.find("Lives Game Object").getComponent(LivesController).lives --
        this.gameObject.destroy()
        // if (other.name == 'Shield Game Object'){
        //     this.gameObject.destroy()
        // }else if(other.name == 'Rocket Game Object'){
        //     this.gameObject.destroy()
        //     GameObject.find("Lives Game Object").getComponent(LivesController).lives -- 
        // }
    

        
    }
}