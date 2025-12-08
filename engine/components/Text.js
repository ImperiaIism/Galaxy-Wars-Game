class Text extends Component {
    fillStyle = "magenta"
    text = "[NO TEXT]"
    font = "50px 'Times New Roman'"
    draw(ctx) {
        ctx.fillStyle = this.fillStyle
        ctx.font = this.font

        ctx.fillText(this.text, 0, 0)
        
    }
}