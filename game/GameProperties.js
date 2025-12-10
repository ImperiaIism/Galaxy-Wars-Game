class GameProperties{
    layers = ["foreground", "Asteroid", "Shield", "Rocket", "Laser", "Platform", "Ability", "EnemyRocket"]
    collisionLayers = [["Rocket", "Asteroid"], ["Platform", "Rocket"], ["Asteroid", "Platform"], ["Shield", "Asteroid"], ["Ability", "Rocket"], ["Rocket", "EnemyRocket"], ["Laser", "EnemyRocket"], ["Shield", "EnemyRocket"]]
}