"""Reader reactions (Cheer, Inspiring) on newsletter stories. Public, and stores no personal data."""

from __future__ import annotations

from typing import Dict, Literal

from fastapi import APIRouter
from psycopg import errors
from pydantic import BaseModel, Field

from ...core.db import DB_SCHEMA, get_conn

router = APIRouter()

TABLE = f"{DB_SCHEMA}.newsletter_reactions"


class Reaction(BaseModel):
    post: str = Field(pattern=r"^[a-z0-9-]{1,60}$")
    kind: Literal["cheer", "insp"]
    on: bool
    # Random id the reader's browser makes up, so one browser counts once per story.
    visitor: str = Field(pattern=r"^[A-Za-z0-9-]{16,64}$")


@router.get("/api/public/newsletter/reactions")
def get_reactions():
    counts: Dict[str, Dict[str, int]] = {}
    try:
        with get_conn() as conn:
            with conn.cursor() as cur:
                cur.execute(f"SELECT post_id, kind, COUNT(*) AS n FROM {TABLE} GROUP BY post_id, kind")
                for row in cur.fetchall():
                    counts.setdefault(row["post_id"], {})[row["kind"]] = row["n"]
    except errors.UndefinedTable:
        pass  # created by the first reaction
    return {"counts": counts}


@router.post("/api/public/newsletter/reactions")
def set_reaction(reaction: Reaction):
    key = (reaction.post, reaction.kind, reaction.visitor)
    with get_conn() as conn:
        with conn.cursor() as cur:
            if reaction.on:
                cur.execute(
                    f"""
                    CREATE TABLE IF NOT EXISTS {TABLE} (
                        post_id VARCHAR(60) NOT NULL,
                        kind VARCHAR(10) NOT NULL,
                        visitor_id VARCHAR(64) NOT NULL,
                        created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
                        PRIMARY KEY (post_id, kind, visitor_id)
                    )
                    """
                )
                cur.execute(
                    f"INSERT INTO {TABLE} (post_id, kind, visitor_id) VALUES (%s, %s, %s) ON CONFLICT DO NOTHING",
                    key,
                )
            else:
                cur.execute(f"DELETE FROM {TABLE} WHERE post_id = %s AND kind = %s AND visitor_id = %s", key)
            cur.execute(f"SELECT COUNT(*) AS n FROM {TABLE} WHERE post_id = %s AND kind = %s", key[:2])
            count = cur.fetchone()["n"]
    return {"post": reaction.post, "kind": reaction.kind, "count": count}
