"""Game generation API routes."""

from typing import Literal

from fastapi import APIRouter
from pydantic import BaseModel

router = APIRouter()


class GameRequest(BaseModel):
    description: str
    game_type: Literal["platformer", "arcade", "puzzle", "adventure", "other"] = "other"


class GameResponse(BaseModel):
    id: str
    status: Literal["generating", "completed", "failed"]
    description: str
    html_code: str | None = None
    message: str


@router.post("/generate", response_model=GameResponse, operation_id="generate_game")
async def generate_game(request: GameRequest) -> GameResponse:
    """Generate a 2D game from a text description.

    The agent will create a complete HTML5/JavaScript game based on your description.
    """
    # For now, return a placeholder. The actual generation happens via the agent.
    import uuid
    
    return GameResponse(
        id=str(uuid.uuid4()),
        status="generating",
        description=request.description,
        html_code=None,
        message=f"Game generation started for: {request.description}. The agent is working on it.",
    )


@router.get("/list", response_model=list[GameResponse], operation_id="list_games")
async def list_games() -> list[GameResponse]:
    """List all generated games."""
    # TODO: Implement game listing from database
    return []
