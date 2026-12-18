"""Game generation routes."""

from fastapi import params

# Public game generation routes - no authentication required for now.
dependencies: tuple[params.Depends, ...] = ()
