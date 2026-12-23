"""שרת MCP קטן להדגמה: שני כלים לקריאה בלבד, על נתונים מומצאים.

MCP:         http://127.0.0.1:8000/mcp
הדף המקומי:  http://127.0.0.1:8000/
"""
import sys
from pathlib import Path

from mcp.server.fastmcp import FastMCP
from mcp.server.transport_security import TransportSecuritySettings
from starlette.requests import Request
from starlette.responses import HTMLResponse

sys.stdout.reconfigure(encoding="utf-8")
PAGE = Path(__file__).resolve().parent.parent / "local" / "hello.html"

mcp = FastMCP(
    "livnat-demo",
    host="127.0.0.1",
    port=8000,
    stateless_http=True,
    # כתובת המנהרה אקראית ומגיעה בכותרת Host, ולכן בדיקת הכותרת כבויה.
    # מתאים רק להדגמה קצרה: אין כאן קבצים, מיילים, טרמינל או מידע אמיתי.
    transport_security=TransportSecuritySettings(enable_dns_rebinding_protection=False),
)


@mcp.tool()
def identify() -> str:
    """Return the student's first name and the server label."""
    print("tool call: identify", flush=True)
    return "Livnat, demo server"


@mcp.tool()
def get_reading_list() -> list[str]:
    """Return three made-up book titles (dummy data)."""
    print("tool call: get_reading_list", flush=True)
    return ["The Median Who Knew Too Much", "Clouds Have Addresses", "A Short History of Port 8000"]


@mcp.custom_route("/", methods=["GET"])
@mcp.custom_route("/hello.html", methods=["GET"])
async def local_page(_: Request) -> HTMLResponse:
    return HTMLResponse(PAGE.read_text(encoding="utf-8"))


if __name__ == "__main__":
    mcp.run(transport="streamable-http")
