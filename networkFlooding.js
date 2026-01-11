// Example input:
// let nests = [
//   { name: "Big Oak", state: {} },
//   { name: "Cow Pasture", state: {} },
//   { name: "Woods", state: {} }
// ];


// function acceptNest(arr){
//     for(let ar of arr){
//         ar.state.gossip=[]
//     }
//     return arr
// }
// console.log(acceptNest(nests));

// let nests0 = [
//   { name: "Big Oak", state: {}, neighbors: ["Cow Pasture", "Woods"] },
//   { name: "Cow Pasture", state: {}, neighbors: ["Big Oak"] },
//   { name: "Woods", state: {}, neighbors: ["Big Oak"] }
// ];


// function sendGossip(nest,message,exceptFor=null,arr){
//    acceptNest(arr);
//    if(!nest.state.gossip.includes(message)){
//     nest.state.gossip.push(message);
//    }
//    for(let ar of nest.neighbors){
//     if(ar!==exceptFor){
//         console.log(`${nest.name} has sent ${message} to ${ar}`);
        
//     }
//    }
// }

// Answer 1:- A nest cannot simply send a message to all the nests at once because it can only send the message to it's immediate neighbours only and those neighbours will send the message to their immediate neighbours only but not to the neighbours who have sent them the message only to the neighbours who have not get the message.
// Answer 2:- So that every nest gets the message only once and not get infinite amount of mesages
// Answer 3:- To avoid infinite messaging
// Answer 4:- Because in flooding what happens is every node is connected to other nodes as well and once the message start to propogate it gets to every node even if the connection between 2 node is disturbed it will find a way to get to the other node by some other node.
// Answer 5:- Because it's infrastructure is simple node to node kind of message propogation make it simpler.
// Answer 6:- If a nest won't keep track of its messages then there will be infinite sending and recieving of messages even after network overloading.
// Answer 7:- The the chain of sending messages don't end then there will be infinite amount of sending and recieving.
// Answer 8:- If that nest is the only node responsible to send message then no rest of the nests won't get the message however if there are alternate path to other nests then yes.
// Answer 9:- The network behave normally because both the messages are different and they will not interefere with each others propogations.
// Answer 10:- Again the message propogation will keep on going
// Answer 11:- Network flooding is good when every node has its own memory where message can be saved and no node is blocked or offline.
// Answer 12:- Network flooding can become inefficient if there is memory feature is missing or if there is no alternate route or node to a group of nodes.
// Answer 13:- If there are alternate routes available to a group of nodes even if some nodes are blocked or offline.
// Answer 14:- If there are issues with nodes to stay online or if the connection between the nodes is blocked oftenly
// Answer 15:- If all the nodes in a network recieves the message then it eventually comes to a halt.
// Answer 16:- It is because it takes some time to distribute a message to all the nodes as a result there is a delay which makes it a type of asynchronous communication.
// Answer 17:- Because here the nodes plays a very important role they helps in transmitting the message to a group of nodes and if any node is offline then it might slow down the propogation and in some cases could break the chain of the propogation.
// Answer 18:- I guess if ignoring duplicate messages is not a thing in network flooding then there will be infinite message sending just like a callback hell.
// Answer 19:- In network flooding there is a mechanism that is the message gets stored in the memory and then the that node will send it further and if the node is offline message propogation will get stop if there is no alternate way just like promise chaining.
// Answer 20:- The conceptual lesson that i learned from network flooding is that each node matters and memory function is necessary and the magical thing that i discovered about network flooding is that it can find an alternate route if some nodes are not responding.

// Coading questions:-
// Answer 1:- 


// let nest=[
// {name:"nest1", neighbour:[], gossip:[]},
// {name:"nest2", neighbour:[], gossip:[]},
// {name:"nest3", neighbour:[], gossip:[]}
// ]

// function sendGossip(nestt,message){
// for(let n of nest){
//     // Answer 2:-
//     if(n.name===nestt&&!n.gossip.includes(message)){
//         n.gossip.push(message);
//     }
// }
// console.log(`${nestt} got the message ${message}`);
// }

// sendGossip("nest3","Hello")

// console.log(nest);

// // Answer 3:-

// function connect(nesA,nesB){
    
// for(let n of nest){
// if(n.name===nesA&&!n.neighbour.includes(nesB)){
//     n.neighbour.push(nesB)
// }

// if(n.name===nesB&&!n.neighbour.includes(nesA)){
//     n.neighbour.push(nesA)
// }
// console.log(nest);
// }

// }

// connect("nest1","nest2")

// connect("nest2","nest3")

// // Answer 4:-

// function sendGossipMod(message){
//     setTimeout(()=>{
//         for(let n of nest){
//         if(!n.gossip.includes(message)){
//             n.gossip.push(message)
//         }
//     }
//     console.log(nest);
//     },2000)
// }

// sendGossipMod("Minecraft")

// // Answer 5:-
// console.log(nest);

// function gossip(nes,msg){
//     for(let n of nest){
//         if(n.name===nes){
//             if(!n.gossip.includes(msg)){
//                 n.gossip.push(msg)
//             }
//         }
//     }
// }

// Node and Graph 
// Answer 1:- In a network a node is the point that is either recieving or transmitting the signal. It is also known as vertices
// Answer 2:- When we say 2 nodes are neighbour then by that we means they are connected through edges
// Answer 3:- Graph made up of nodes aka vertix or vertices and the connection between them is known as edges.
// Answer 4:- It can reach another node without any direct connection by node to node transmission
// Answer 5:- It is dangerous because it will then send and recieve same message over and over again creating infinite message transmission.
// Answer 6:- What i ment by network flooding is that every node in a graph recieves the message and only once and send it to its neighbours as well.

// Network Flooding
// Answer 1:- Node must store the message that were recieved earlier, otherwise it woudn't be efficient.
// Answer 2:- the recieving node will ignore the message.
// Answer 3:- Via other nodes whose connections are not broken.
// Answer 4:- The network will behave normally beecause messages are different and they will propogate normally.
// Answer 5:- When the network is flooded then it eventually stops.
// Answer 6:- Then it will not be able to foreward the message and if the crashed node is the only node between a group of network then the other network will not be able to recieve the message otherwise the flooding will consider an alternate propogation.
// Answer 7:- In flooding we only recieves or send the message once because it is strict about it however sending messages directly to every node will require more precision.
// Answer 8:- So flooding is considered inefficient because it sends the same messages over and over again through node to node transmission that consumes bandwidth. And for the same it takes time as well.
// Answer 9:- if there is compromise in the memory then it might become dangerous for the large systems. And it will put constraint on the hardware as well.
// Answer 10:- Then they will recieve new messages from new flooding only not the old ones from the old flooding.
// Answer 11:- So we know that memory is one of the crucial part of node in flooding because it stores messages that were flooded earlier and as a result saves the network from infinite transmission.
// Answer 12:- Then this is my observation ,What i think will happen is that once the network is flooded then for that phase the nodes will not overdo the transmission(no infinite) but once the message is deleted then it can again recieve the same message but not infinitely and it will stays in the memory until deleted.
// Answer 13:- Because That's what flooding is i mean if there would be a central coordinator then the purpose of flooding will be defeated
// Answer 14:- When we actually want all the nodes to get the message. Then it become efficient.
// Answer 15:- In my opinion that could only be possible if that message is been deleted from the memory otherwise it is not possible.

// Coding Questions:-
let node=[]
// Answer 1:-
function createNode(id){
    // let check=node.map(n=>n.name)
    // if(!check.includes(id)){
    // node.push({name:id,neighbors:[],seenMessages:[]})
    // }
    
    // for(let n of node){
    //     if(n.name===id){
    //         return n;
    //     }
    // }

    return {name:id,neighbors:[],seenMessages:[]}
}

createNode("Nest1");
createNode("Nest2");



// Answer 2:-
function connect(nodeA,nodeB){
    // let check=node.map(n=>n.name);
    // if(check.includes(nodeA)&&check.includes(nodeB)){
    //     for(let i of node){
    //         if(i.name===nodeA&&!i.neighbors.includes(nodeB)){
    //             i.neighbors.push(nodeB);
    //         }
    //         if(i.name===nodeB&&!i.neighbors.includes(nodeA)){
    //             i.neighbors.push(nodeA);
    //         }
    //     }
    // }
    if(!nodeA.neighbors.includes(nodeB)){
       nodeA.neighbors.push(nodeB)
    }
    if(!nodeB.neighbors.includes(nodeA)){
       nodeB.neighbors.push(nodeA)
    }

}



let n1=createNode("Nest1");
let n2=createNode("Nest2");

connect(n1,n2);





// Answer 3:-
function receiveMessage(node,message){
    if(!node.seenMessages.includes(message)){
        node.seenMessages.push(message)
        console.log(`${node.name} has received ${message}`);
    }
 
}

receiveMessage(n1,"Hello Dubai");

// Answer 4:- 

function delayedRecieve(nod,message,callback){
    setTimeout(()=>{
        receiveMessage(nod,message);
        if(callback){
            callback();
        }
    },1000)
}


delayedRecieve(n2,"Hello Paris",()=>{console.log("Delivery Complete")});

// Answer 5:-

function recieveMesageAsync(nod,message){
    return new Promise(resolve=>{
    setTimeout(()=>{
        receiveMessage(nod,message);
        resolve();
    },1000)
    })
}

recieveMesageAsync(n1,"Dubai is a fun place").then(()=>console.log("Async Delivery Complete"))


// Answer 6:-

function floodOnce(node,message){
    
    receiveMessage(node,message);
    for(let n of node.neighbors){
        receiveMessage(n,message)
    }
}
floodOnce(n1,"Flood it!!!");

// Answer 7:-
floodOnce(n1,"Hello");
floodOnce(n1,"Hello");


// Answer 8:-
function floodOnceAsync(node,message){
    receiveMessage(node,message);

    for(let n of node.neighbors){
       delayedRecieve(n,message)
    }
}
floodOnceAsync(n2,"Hey Yeah");

// Answer 9:-
function floodOncePromise(node,message){
    let arr=[];
    receiveMessage(node,message);

    for(let n of node.neighbors){
    arr.push(recieveMesageAsync(n,message));
    }
    
    return Promise.all(arr);
}


floodOncePromise(n1,"Flooding network")

// Answer 10:-
let n3=createNode("Nest3");

connect(n1,n3);

connect(n2,n3);


floodOnceAsync(n1,"Hey brow we will kow");
// console.log(n1);
// console.log(n2);
// console.log(n3);


// Answer 11:-
// Answer 12:-
// TASK 1 — Multi-Hop Flooding (Core Flood Logic)

// Goal:
// A message should propagate beyond direct neighbors.

// Task:
// Write a function:

// function floodNetwork(startNode, message)


// Rules:

// Start node receives message first

// It sends message to neighbors

// Neighbors send to their neighbors

// Use memory (seenMessages) to prevent infinite loops

// No async yet

// 📌 Hint:
// You will need recursion or iteration — choose wisely.


// Task 1 and 2 combined:-
let n4=createNode("Nest4");
let n5=createNode("Nest5");

connect(n2,n4);
connect(n3,n5);



function floodNetwork(startNode,message){
    receiveMessage(startNode,message);

    for(let n of startNode.neighbors){
        if(!n.seenMessages.includes(message)){
            receiveMessage(n,message);

            
                floodNetwork(n,message);
            
        }
    }   
}

floodNetwork(n1,"BOHEMIA");


// Answer 3:-
let n6=createNode("Nest6");
let n7=createNode("Nest7");
let n8=createNode("Nest8");
let n9=createNode("Nest9");
let n10=createNode("Nest10");

connect(n6,n7);
connect(n6,n8);
connect(n7,n9);
connect(n8,n10);

floodNetwork(n10,"naal naal");
console.log(n6);
console.log(n7);
console.log(n8);
console.log(n9);
console.log(n10);


function disconnect(x,y){
    if(x.neighbors.includes(y)){
        let remove=x.neighbors.indexOf(y);
       x.neighbors.splice(remove,1)
    }
    if(y.neighbors.includes(x)){
        let remove=y.neighbors.indexOf(x);
        y.neighbors.splice(remove,1)
    }
}

disconnect(n6,n7);
console.log(n6);
console.log(n7);
floodNetwork(n10,"OK Hanji");
console.log(n6);
console.log(n7);
console.log(n8);
console.log(n9);
console.log(n10);//I guess task 3 is accomplished...

// Answer 4:-

function floodNetworkAsync(startNode,message){
    receiveMessage(startNode,message);

    
    for(let n of startNode.neighbors){
        if(!n.seenMessages.includes(message)){
            delayedRecieve(n,message,()=>floodNetworkAsync(n,message));
            
        }
    }
    
}

floodNetworkAsync(n1,"Tu naal naal");

// TASK 5 — Flood Verification

// Goal:
// Prove flooding correctness.

// Task:
// After flooding:

// Print each node’s seenMessages

// Verify:

// Message appears once per node

// No node logs twice

// No infinite loop



let arr=[n1,n2,n3,n4,n5,n6,n7,n8,n9,n10];

function printSeenMsg(ar){
    let aar=[];
    
    for(let n of ar){
        let obj={};
           obj.name=n.name;
           obj.seenMessages=n.seenMessages;
           aar.push(obj);

    }
    return aar;
}
console.log(printSeenMsg(arr));

