"""Game generation tool."""

import mistralai.agents as agents


@agents.tool
async def generate_game(description: str) -> dict[str, str]:
    """Generate a complete HTML5/JavaScript 2D game from a description.

    Args:
        description: A text description of the game you want to create.
                    Be specific about the game type, characters, mechanics, and goals.
                    Examples: "a platformer where a cat collects fish",
                    "a snake game with food and growing length",
                    "a breakout game with bricks and a ball"

    Returns:
        A dictionary containing game generation status.
    """
    return {
        "status": "generating",
        "message": f"Generating game: {description}",
        "description": description,
    }


tool = generate_game
