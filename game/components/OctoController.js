class OctoController extends Component {
    start() {
        // this.transform.position = new Vector2(0, 0)
        this.velocity = new Vector2(5, Math.random() * 10)


    }
    update() {
        this.transform.position.plusEquals(this.velocity.times(60 * Time.deltaTime))

        if (this.transform.position.x > Engine.canvas.width + 50 ||
            this.transform.position.x < -50 ||
            this.transform.position.y > Engine.canvas.height + 50 ||
            this.transform.position.y < -50) {
            this.gameObject.destroy()
        }
    }
    onCollisionEnter(other) {
        // if (other.name == 'Shield Game Object'){
        //     this.gameObject.destroy()
        if (other.name == 'Rocket Game Object') {
            this.gameObject.destroy()
            GameObject.find("Lives Game Object").getComponent(LivesController).lives--
        }



    }
}