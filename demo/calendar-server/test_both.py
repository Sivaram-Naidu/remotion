import asyncio, sys, inspect
from mcp import Client, StdioServerParameters
print(inspect.signature(Client.__init__))
from mcp.client.stdio import stdio_client
async def go(name, target):
    async with Client(target) as c:
        t = await c.list_tools(); print(name, "tools:", [(x.name, x.description) for x in t.tools])
        r = await c.call_tool("list_events", {"day": "Friday"}); print(name, "result:", r.content, r.structured_content)
async def main():
    await go("stdio", stdio_client(StdioServerParameters(command=sys.executable, args=["server.py"])))
    await go("http", "http://127.0.0.1:8000/mcp")
asyncio.run(main())
