from mcp.server import MCPServer

mcp = MCPServer("calendar")

EVENTS = {"friday": ["10:00 Design review", "13:00 Team lunch"]}

@mcp.tool()
def list_events(day: str) -> list[str]:
    """List calendar events for a day."""
    return EVENTS.get(day.lower(), [])

if __name__ == "__main__":
    mcp.run(transport="streamable-http")
