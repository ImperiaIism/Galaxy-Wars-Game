class ShieldController extends Component {
    start(){

    }
    update(){
        const rot = this.transform.rotation += 0.05;
        
        const spin = 4;
        this.transform.position.x = Math.cos(rot) * spin;
        this.transform.position.y = Math.sin(rot) * spin;
        console.log(this.transform.position);
    }
}