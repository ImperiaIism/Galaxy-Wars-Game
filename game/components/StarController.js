class StarController extends Component {
    start() {
        // Store the screen dimensions
        this.screenWidth = window.innerWidth
        this.screenHeight = window.innerHeight
        
        this.recycleOffset = 100
    }
    update() {
        // Camera's world position
        const cameraPos = Camera.main.transform.position
        const screenLeft = cameraPos.x - this.screenWidth / 2
        const screenRight = cameraPos.x + this.screenWidth / 2
        const screenTop = cameraPos.y - this.screenHeight / 2
        const screenBottom = cameraPos.y + this.screenHeight / 2
         
        const isOutOfBounds = 
            this.transform.position.x < screenLeft - this.recycleOffset ||
            this.transform.position.x > screenRight + this.recycleOffset ||
            this.transform.position.y < screenTop - this.recycleOffset ||
            this.transform.position.y > screenBottom + this.recycleOffset
        
        if (isOutOfBounds) {
            // Recycle the star
            const randomX = screenLeft + Math.random() * this.screenWidth
            const randomY = screenTop + Math.random() * this.screenHeight
            
            this.transform.position = new Vector2(randomX, randomY)
        }
    }
}