"""Edit the narration here, then run: python3 projects/mcp-full/build_scripts.py"""
import json
from pathlib import Path
projects = Path(__file__).resolve().parent.parent
CH = {
"mcp-1": ("Why MCP exists", [
 ("title", "Welcome. In this video, we'll learn the Model Context Protocol, or MCP, from the ground up. We'll take it one step at a time, and you don't need any background in AI."),
 ("roadmap", "There are five short chapters. First, why MCP exists. Then, the three parts of every setup. Next, what a server can offer. After that, local and remote servers. And finally, we'll build one together."),
 ("hook", "Let's start with a familiar situation. You ask an AI assistant to explain something, and it answers beautifully. Then you ask, what's on my calendar this Friday? And it has to say, sorry, I can't see that."),
 ("why", "The reason is simple. A language model knows what it learned in training, plus whatever is in the conversation. Your calendar, your files, and your company's database are all outside that circle."),
 ("custom", "Developers solved this by writing custom integrations. To connect a chat app to your files, somebody wrote code just for that pair. To connect the same app to a database, somebody wrote more."),
 ("twelve", "Now picture three apps and four tools. Every app needs its own link to every tool. That's twelve integrations, and each one can break on its own."),
 ("shared", "The Model Context Protocol takes a different approach. It defines one shared way for apps and tools to talk. Each app adds it just once. Each tool adds it just once. Twelve integrations become seven."),
 ("usb", "If that sounds familiar, think of USB. Before it, printers, keyboards, and cameras often needed different plugs. Afterwards, one kind of port worked for all of them. MCP does a similar job for AI apps."),
 ("open", "MCP is an open standard. Anthropic introduced it in late 2024, and today it's supported by many AI apps, including ones from competing companies. So a server you write once can work in lots of places."),
 ("wrap", "So that's the why. MCP gives AI apps one common way to reach the outside world. Next, let's look at the parts that make it work."),
]),
"mcp-2": ("Host, client, server", [
 ("title", "Chapter two. Every MCP setup has the same three parts: a host, a client, and a server."),
 ("host", "The host is the AI app you actually use. That might be a chat app on your desktop, or an assistant inside your code editor. It talks to you, it talks to the model, and it decides what's allowed."),
 ("client", "Inside the host lives the client. Its job is small and focused. It looks after the connection to one server. So if the host uses three servers, it runs three clients, one for each."),
 ("server", "The server is a small program that sits in front of something useful. One might wrap your files. Another might wrap a database, or a calendar. It knows how to do the real work, so the host doesn't have to."),
 ("restaurant", "Here's an easy way to remember it. Picture a restaurant. The host is the dining room, where you sit and order. The client is the waiter, who carries messages back and forth. And the server is the kitchen, where the work gets done."),
 ("model", "One thing surprises people. The model never calls a server directly. It only asks. The host reads that request, checks it, and passes it along through the client."),
 ("flow", "Let's follow one question all the way through. You ask, what's on Friday? The host sends your question to the model, along with a list of available tools. The model replies, please use the list events tool. The host checks with you if it needs to, and then sends the request to the server."),
 ("back", "The server looks up your calendar, and returns two events. The host hands that result to the model. And the model turns it into a friendly answer. You have a design review at ten, and a team lunch at one."),
 ("json", "Underneath, the messages are plain JSON. This one says, call the tool named list events, with the day set to Friday. It's readable, and almost any programming language can work with it."),
 ("wrap", "Host, client, server. The app, the connection, and the worker. Next, what can a server actually offer?"),
]),
"mcp-3": ("Tools, resources, prompts", [
 ("title", "Chapter three. A server can offer three main things: tools, resources, and prompts. The difference comes down to one question. Who decides when they're used?"),
 ("tools", "Let's start with tools. A tool is an action, like creating an event, sending an email, or searching a database. The model decides when to call one, based on what you asked for."),
 ("anatomy", "Every tool has a name, a description, and a list of inputs. The model reads these to choose the right tool. So a clear description matters. If it's vague, the model has to guess."),
 ("resources", "Next, resources. A resource is information to read, such as a document, a log file, or a table layout. Here, the application decides what to include. For example, you might pick a file from a menu, and the app adds it to the conversation."),
 ("prompts", "Then there are prompts. A prompt is a ready-made template that you choose yourself. You might type, slash plan my week, and the server fills in a well-written set of instructions. You're in control of when it runs."),
 ("side", "Let's put them side by side. Tools are chosen by the model. Resources are chosen by the app. Prompts are chosen by you. If you remember only that, you've got it."),
 ("travel", "Imagine a travel server. Its tools could search flights, and book a hotel. Its resources could hold your itinerary, and a packing checklist. And a prompt called plan a trip could tie them all together."),
 ("discover", "How does the app know what's there? It asks. The client sends a list request, and the server answers with what it offers. Add a new tool to the server, and the app can discover it, with no new code in the app."),
 ("wrap", "Tools act, resources inform, and prompts guide. Now, let's see where a server can live."),
]),
"mcp-4": ("Local and remote servers", [
 ("title", "Chapter four. An MCP server can live in two places. On your own computer, or out on the internet. Let's look at both, step by step."),
 ("local", "A local server runs on your PC, right beside the app. The app starts it for you, using a command such as NPX for JavaScript, or Python for a Python script. There's no website, and no network connection between them. The two programs talk through standard input and output, which is often shortened to standard I O."),
 ("lflow", "Here's the local control flow. Step one, you open the app, and it reads its configuration. Step two, it launches the server as a background process. Step three, the client asks which tools are available, and the server replies. Step four, you ask your question, and the model picks a tool."),
 ("lflow2", "Step five, the client writes a request to the server's input. Step six, the server does the work, perhaps reading a file on your computer. Step seven, it writes the result to its output, and you get your answer. When you close the app, the server stops too."),
 ("remote", "A remote server lives somewhere else, on a company's server, or in the cloud. There's nothing to install. You give the app a web address, and it connects over HTTPS, the same secure connection your browser uses. One remote server can help many people at once."),
 ("rflow", "When the data is private, the remote control flow has one extra part, signing in. Step one, the client sends a request to the web address. Step two, the server says, not yet, please sign in. Step three, your browser opens, and you approve access. Step four, the app receives a token, which is like a temporary key card."),
 ("rflow2", "Step five, the client sends its request again, this time with the token. Step six, the server checks the token, then calls the real service, such as your online calendar. Step seven, the result travels back over HTTPS, and the model writes your answer."),
 ("compare", "Side by side, the differences are clear. Local is started by your app, while remote is already running. Local talks over standard I O, while remote talks over HTTPS. And local usually serves one person, while remote can serve many."),
 ("choose", "So which should you choose? Go local when you need files or programs on your own machine, or when you're just experimenting. Go remote when a whole team needs the same server, or when the data already lives online."),
 ("same", "And here's the nice part. The tools, the resources, and the prompts work the same way in both. Mostly, it's the path between the client and the server that changes."),
 ("wrap", "Local is beside you. Remote is out in the cloud. In the last chapter, let's build one."),
]),
"mcp-5": ("Build one, safely", [
 ("title", "Chapter five. Let's build a small calendar server in Python. It's about ten lines of code, and we'll go through it slowly."),
 ("code1", "First, we import the MCP server class, and give our server a name. Next comes a little sample data, with two events on Friday. A real server would read an actual calendar here."),
 ("code2", "Now, the important part. This line marks the function below it as a tool. The function takes a day, and returns the events. And this short sentence, in quotes, is the description the model reads."),
 ("code3", "The last line starts the server over standard I O. So this is a local server, the first kind we looked at."),
 ("connect", "To use it, we tell the app how to start it. In Claude Code, that's a single command. We give the server a name, calendar, followed by the command that runs it."),
 ("ask", "Now we ask, what's on Friday? The app finds our tool, runs it, and we get a real answer from our own code."),
 ("remote", "Want to make it remote? In our example, just one line changes. We switch the transport to streamable HTTP, and then host it at a web address. For real use, you'd also add HTTPS and signing in, because now other people can reach it."),
 ("safe", "Before you connect anything important, a few habits will keep you safe. Only install servers you trust, because a local server can run with the same access you have. Read the command before you approve it. Give each server only the permissions it needs. And approve actions yourself when they're hard to undo."),
 ("inject", "Also, remember that a tool can return text written by strangers, like an email or a web page. That text might contain hidden instructions. So treat it as information, not as orders, and review anything sensitive before it runs."),
 ("version", "One more tip. MCP is still growing. This video follows the July 2026 version, which simplified how connections start. If an older tutorial looks different, that's probably why."),
 ("recap", "Let's recap. MCP is one shared language between AI apps and tools. A host runs clients, and each client talks to one server. Servers offer tools, resources, and prompts. And they can run locally, or remotely."),
 ("end", "Thank you for watching. Try building one small server of your own this week. It's the best way to make all of this click."),
]),
}
total = 0
for cid, (title, scenes) in CH.items():
    d = projects / cid; d.mkdir(exist_ok=True)
    (d / "script.json").write_text(json.dumps({"id": cid, "title": title, "voice": "am_michael", "speed": 0.97, "gap": 0.75, "scenes": [{"id": a, "text": b} for a, b in scenes]}, indent=1))
    n = sum(len(b.split()) for _, b in scenes); total += n; print(cid, title, n, "words")
print(total, "words")
(projects / "mcp-full" / "SCRIPT.md").write_text("# MCP, from the ground up\n\n" + "\n".join(f"## {i}. {t}\n\n" + "\n\n".join(b for _, b in s) + "\n" for i, (t, s) in enumerate(CH.values(), 1)))
