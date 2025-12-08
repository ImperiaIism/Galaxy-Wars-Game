class AbilityController extends Component{
    start(){

    }
    update(){
        
    }
    onCollisionEnter(other){
    
        if(other.name === "Rocket Game Object"){
            const choice = Math.floor(Math.random() * 2)
            console.log("Ability collected, choice:", choice)
            if(choice === 0){
                const rocketController = other.getComponent(RocketController)
                if(rocketController){
                    rocketController.laserAmmo = 10
                    // Show laser UI if it doesn't exist
                    if(!GameObject.find("Laser Ammo Game Object")){
                        SceneManager.getActiveScene().instantiate(new LaserAmmoGameObject(), new Vector2(100, 100))
                    }
                }
            } else {
                // Spawn shield
                const shield = new ShieldGameObject()
                SceneManager.getActiveScene().instantiate(shield, other.transform.position.clone())
                console.log(shield.transform.position)
            }
            this.gameObject.destroy()
        }
    }
}