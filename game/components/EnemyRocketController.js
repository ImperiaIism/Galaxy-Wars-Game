class EnemyRocketController extends Component {
    start(){
        this.rigidBody = this.gameObject.getComponent(RigidBody)
        this.isKamikaze = false
        this.rotationSpeed = 1.5 // radians per second when idling/turning
        this.kamikazeSpeed = 200
        this.kamikazeTimer = 0
        this.kamikazeDuration = 2 // seconds
        this.faceThreshold = 0.95 // dot product threshold for "facing" the rocket
    }
    update(){
        const rocket = GameObject.find("Rocket Game Object")
        if(!rocket) return

        const camera = Camera.main
        const cameraPos = camera.transform.position
        const halfW = window.innerWidth / 2
        const halfH = window.innerHeight / 2

        const pos = this.transform.position

        // Check if enemy is inside the camera view centered on cameraPos
        const inView = pos.x >= cameraPos.x - halfW && pos.x <= cameraPos.x + halfW && pos.y >= cameraPos.y - halfH && pos.y <= cameraPos.y + halfH

        const toRocket = rocket.transform.position.minus(pos)
        const toRocketDir = toRocket.normalize()

        // forward vector based on rotation convention used in the project
        const forward = new Vector2(Math.sin(this.transform.rotation), -Math.cos(this.transform.rotation))

        if(this.isKamikaze){
            // accumulate timer and stop kamikaze after duration
            this.kamikazeTimer += Time.deltaTime
            if(this.kamikazeTimer >= this.kamikazeDuration){
                // stop kamikaze and reset timer
                this.isKamikaze = false
                this.kamikazeTimer = 0
                // optionally zero velocity so it can resume other behavior
                this.rigidBody.velocity = new Vector2(0,0)
                return
            }
            this.rigidBody.velocity = toRocketDir.times(this.kamikazeSpeed)
        }

        if(!inView){
            // Idle rotation when off-screen
            this.transform.rotation += this.rotationSpeed * Time.deltaTime
        } else {
            // When in view, try to point at rocket
            const desiredRot = Math.atan2(toRocketDir.x, -toRocketDir.y)
            // shortest angle difference
            let diff = desiredRot - this.transform.rotation
            while(diff > Math.PI) diff -= Math.PI*2
            while(diff < -Math.PI) diff += Math.PI*2
            // clamp turn rate
            const maxTurn = this.rotationSpeed * Time.deltaTime
            diff = Math.max(-maxTurn, Math.min(maxTurn, diff))
            this.transform.rotation += diff

            // check if we are pointing closely enough to kamikaze
            const dot = forward.dot(toRocketDir)
            if(dot > this.faceThreshold){
                this.isKamikaze = true
                this.rigidBody.velocity = toRocketDir.times(this.kamikazeSpeed)
            }
        }
    }
    onCollisionEnter(other) {
        console.log("Enemy Rocket collided with", other?.name)
        this.gameObject.destroy()
        // instantiate explosion, award score, etc.
    }
}

