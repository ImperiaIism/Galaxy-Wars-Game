# Galaxy Wars

A 2D space-survival game built in vanilla JavaScript and HTML5 Canvas, running on a custom component-based game engine. No frameworks or libraries.

Fly your rocket through an endless starfield, dodge asteroids and enemy rockets, and pick up power-ups to fight back.

![Gameplay screenshot](screenshot.png)

## How to Play

1. Clone or download this repo.
2. Open `myGame.html` in a browser (or run it with VS Code Live Server).
3. Press **Enter** on the start screen to begin.

### Controls

| Key | Action |
|---|---|
| ← / → | Rotate the rocket |
| ↑ | Thrust forward |
| Space | Fire laser (when you have ammo) |
| ↓ | End the run |
| Enter | Start the game |
| Delete | Return to the start screen from the end screen |

### Gameplay

- You start with **3 lives**. Hitting an asteroid costs a life.
- **Enemy rockets** idle off-screen, turn to track you once you're in view, and launch kamikaze dashes at you. One hit ends the game.
- **Power-ups** randomly give you one of two abilities:
  - **Laser gun:** 10 shots that destroy enemy rockets
  - **Shield:** an orbiting shield that blocks incoming enemies

## Engine Features

The engine is modeled after Unity's architecture: game objects made of reusable components, organized into scenes.

- **Component system:** `GameObject`s hold components like `Transform`, `RigidBody`, `Collider`, `Polygon`, `Text` and `Camera`, plus game-specific controller scripts.
- **Scene management:** start, main and end scenes with a `SceneManager` that handles transitions.
- **Collision detection:** polygon collisions using the Separating Axis Theorem (SAT), with configurable collision layers so only the right objects interact.
- **Physics:** velocity, thrust, friction and terminal velocity, scaled by frame time (`Time.deltaTime`) so movement is consistent at any frame rate.
- **Camera:** follows the player, with UI drawn on a separate layer.
- **Infinite starfield:** stars that leave the screen are recycled to new positions instead of creating new objects.
- **Custom vector math:** a `Vector2` class for movement, rotation and collision math.

## Project Structure

```
engine/          Core engine: game loop, scenes, input, time, collisions, vector math
engine/components/  Built-in components (Transform, RigidBody, Collider, Camera...)
game/components/    Gameplay scripts (player, enemies, power-ups, UI)
game/prefabs/       Preconfigured game objects
game/scenes/        Start, main and end scenes
myGame.html         Entry point
```

## Built With

- JavaScript (ES6 classes)
- HTML5 Canvas 2D API

## Author

**Landon Magana**: [landonmagana.com](https://landonmagana.com)
