🌐 Network Flooding Simulation in JavaScript
This project is a conceptual and practical implementation of Network Flooding using plain JavaScript. It demonstrates how messages propagate across a graph (network) of nodes while preventing infinite loops using memory.
The implementation gradually evolves from basic message passing to multi-hop flooding, including synchronous, callback-based asynchronous, and Promise-based asynchronous approaches.

📖 What Is Network Flooding?
Network flooding is a communication technique where:
- A message starts at one node
- The node sends the message to all its neighbors
- Each neighbor forwards the message further
- Each node processes a message only once
- The process stops naturally when all reachable nodes have seen the message
- This project simulates that behavior using JavaScript objects and functions.

🧠 Key Concepts Covered
- Nodes and Graphs
- Neighbor relationships (edges)
- Message memory (seenMessages)
- Preventing infinite loops
- Multi-hop propagation
- Asynchronous communication
- Fault tolerance (alternate paths)
- Network disconnection handling

🧩 Node Structure:-

Each node in the network has:
{
  name: "Nest1",
  neighbors: [],
  seenMessages: []
}

- name → Unique node identifier
- neighbors → Connected nodes
- seenMessages → Memory to avoid duplicate message processing

⚙️ Core Functions
1️:- Create a Node
function createNode(id) {
  return { name: id, neighbors: [], seenMessages: [] };
}
Creates a new node with empty neighbors and memory.

2:- Connect Two Nodes
function connect(nodeA, nodeB) {
  if (!nodeA.neighbors.includes(nodeB)) nodeA.neighbors.push(nodeB);
  if (!nodeB.neighbors.includes(nodeA)) nodeB.neighbors.push(nodeA);
}
Creates a bi-directional edge between nodes.

3️⃣ Receive a Message (With Memory)
function receiveMessage(node, message) {
  if (!node.seenMessages.includes(message)) {
    node.seenMessages.push(message);
    console.log(`${node.name} has received ${message}`);
  }
}
Ensures:
- A node receives a message only once
- Prevents infinite loops

🌊 Flooding Implementations
- Single-Hop Flooding
function floodOnce(node, message) {
  receiveMessage(node, message);
  for (let n of node.neighbors) {
    receiveMessage(n, message);
  }
}
- Message goes only to direct neighbors

  🔹 Multi-Hop Flooding (Core Logic)
function floodNetwork(startNode, message) {
  receiveMessage(startNode, message);

  for (let n of startNode.neighbors) {
    if (!n.seenMessages.includes(message)) {
      floodNetwork(n, message);
    }
  }
}


✔ Uses recursion
✔ Prevents re-processing
✔ Propagates through entire network

🔹 Asynchronous Flooding (Callbacks)
function floodNetworkAsync(startNode, message) {
  receiveMessage(startNode, message);

  for (let n of startNode.neighbors) {
    if (!n.seenMessages.includes(message)) {
      delayedRecieve(n, message, () =>
        floodNetworkAsync(n, message)
      );
    }
  }
}


Simulates real-world network delays.

🔹 Promise-Based Flooding
function recieveMesageAsync(node, message) {
  return new Promise(resolve => {
    setTimeout(() => {
      receiveMessage(node, message);
      resolve();
    }, 1000);
  });
}


Shows how flooding can be handled with Promises.

🔌 Network Disconnection Handling
function disconnect(x, y) {
  x.neighbors = x.neighbors.filter(n => n !== y);
  y.neighbors = y.neighbors.filter(n => n !== x);
}


Demonstrates:
- Fault tolerance
- Alternate routing during flooding
- Graceful degradation

✅ Flood Verification

After flooding, verification is done using:

function printSeenMsg(nodes) {
  return nodes.map(n => ({
    name: n.name,
    seenMessages: n.seenMessages
  }));
}

Guarantees:
- Each message appears only once per node
- No infinite loops
- Flooding naturally halts

📌 Learning Outcomes:
- From this project, the following insights were gained:
- Memory is critical in distributed systems
- Flooding can be powerful but bandwidth-heavy
- Nodes play an essential role in message delivery
- Asynchronous propagation introduces delays but mirrors real networks
- Alternate paths improve fault tolerance
- Ignoring duplicate messages is mandatory to avoid infinite loops

🚀 Future Improvements:
- Message IDs instead of raw strings
- Breadth-First flooding using a queue
- Visual graph representation
- Network size & performance analysis
- Failure simulation with random node crashes

🏁 Conclusion
This project is a hands-on exploration of network flooding, graphs, and distributed message propagation. It bridges theory with practice and builds a solid foundation for understanding real-world distributed systems.

Author: Er. Rishabh Sundli
Language: JavaScript
Concepts: Graphs, Networking, Asynchronous Programming

✨ Learning by building is the best way forward.
