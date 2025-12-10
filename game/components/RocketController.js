class RocketController extends Component {
    terminalVelocity = 300
    thrustPower = 200
    angle = 0
    rot_speed = 0.08
    friction = 0.98

    start() {
        this.nextRight = true
        this.canFly = false
        this.frame = 0
        this.rigidBody = this.gameObject.getComponent(RigidBody)
        //this.rigidBody.gravity = new Vector2(0, 150)
        this.initialX = this.transform.position.x
        //Laser Ammo
        this.laserAmmo = 0
        this.spacePressed = false
    }
    update() {
        // Ensure rigidBody exists
        if(!this.rigidBody){
            this.rigidBody = this.gameObject.getComponent(RigidBody)
            if(this.rigidBody) this.rigidBody.gravity = this.rigidBody.gravity || new Vector2(0,150)
            else return // can't update physics without a rigid body
        }

        //this.rigidBody.velocity.x = 0
        this.frame++

        const rot = this.transform.rotation
        const forward = new Vector2(Math.sin(rot), -Math.cos(rot))

        console.log(Input.keysDown)

        if (Input.keysDown.includes("ArrowLeft")) {
            this.transform.rotation -= 4 * Time.deltaTime
        }
        if (Input.keysDown.includes("ArrowRight")) {
            this.transform.rotation += 4 * Time.deltaTime
        }
        if (Input.keysDown.includes("ArrowUp")) {
            // change velocity by acceleration (thrust)
            const dv = forward.times(this.thrustPower * Time.deltaTime)
            this.rigidBody.velocity = this.rigidBody.velocity.plus(dv)
        }
        
        // Fire laser on spacebar
        const spaceIsDown = Input.keysDown.includes("Space")
        if (spaceIsDown && !this.spacePressed && this.laserAmmo > 0) {
            const laser = new LaserGunGameObject()
            const laserDir = this.transform.position.plus(forward.times(10))
            SceneManager.getActiveScene().instantiate(laser, laserDir)
            
            const laserRigidBody = laser.getComponent(RigidBody)
            if (laserRigidBody) {
                laserRigidBody.velocity = forward.times(500)
            }
            this.laserAmmo--
        }
        this.spacePressed = spaceIsDown

        // Terminal velocity
        const speed = this.rigidBody.velocity.magnitude
        if (speed > this.terminalVelocity){
            this.rigidBody.velocity = this.rigidBody.velocity.normalize().times(this.terminalVelocity)
        }

        if (GameObject.find("Lives Game Object").getComponent(LivesController).lives == 0 || Input.keysDown.includes("ArrowDown") ){
            this.gameObject.destroy()
            SceneManager.loadScene(new EndScene())
            console.log(SceneManager.currentScene)
        }
        
        
        //Camera Movement
        Camera.main.transform.position.y = this.transform.position.y
        Camera.main.transform.position.x = this.initialX

        
}
    onCollisionEnter(other){
        //console.log("Rocket collided with")
        // Resets the Rockets movement // Will need to change later  // Can be used for powerup
        /*if(this.rigidBody) {
            this.rigidBody.velocity = new Vector2(0,0)
        }*/
        // if we hit an octo, tell it it was hit
        // const octo = other.getComponent?.(OctoController)
        // if(octo && octo.onHit) {
        //     octo.onHit(this.gameObject)
        // }
        if (other.name == "Enemy Rocket Game Object"){
            this.gameObject.destroy()
            SceneManager.loadScene(new EndScene())
        }
    }
    
    
}