"""Game code validation tool."""

import mistralai.agents as agents


@agents.tool
async def validate_game_code(code: str) -> dict[str, str]:
    """Validate HTML5/JavaScript game code for common issues.

    Args:
        code: The HTML/JavaScript code to validate.

    Returns:
        A dictionary containing validation results and any issues found.
    """
    issues = []
    if "<canvas" not in code.lower():
        issues.append("Missing <canvas> element")
    if "requestAnimationFrame" not in code:
        issues.append("Missing requestAnimationFrame for game loop")
    if "addEventListener" not in code and "onkeydown" not in code and "onclick" not in code:
        issues.append("Missing event listeners for user input")

    return {
        "valid": str(len(issues) == 0),
        "issues": str(issues),
        "message": "Code looks good!" if len(issues) == 0 else f"Found {len(issues)} issue(s)",
    }


tool = validate_game_code
