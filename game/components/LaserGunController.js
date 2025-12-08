class LaserGunController extends Component{
    start(){
        this.rigidBody = this.gameObject.getComponent(RigidBody)
    }
    update(){
        // Destroy laser if goes off-screen
        const cameraPos = Camera.main.transform.position
        const screenWidth = window.innerWidth
        const screenHeight = window.innerHeight
        
        if (this.transform.position.x < cameraPos.x - screenWidth ||
            this.transform.position.x > cameraPos.x + screenWidth ||
            this.transform.position.y < cameraPos.y - screenHeight ||
            this.transform.position.y > cameraPos.y + screenHeight) {
            this.gameObject.destroy()
        }
    }
}
