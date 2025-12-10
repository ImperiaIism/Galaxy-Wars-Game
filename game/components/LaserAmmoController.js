class LaserAmmoController extends Component {
    update() {
        const rocket = GameObject.find("Rocket Game Object")
        if (rocket) {
            const rocketController = rocket.getComponent(RocketController)
            if (rocketController) {
                this.gameObject.getComponent(Text).text = "Lasers: " + rocketController.laserAmmo
            }
        }
    }
}
