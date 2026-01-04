import React, { useState, useRef, useEffect } from 'react'
import { MdSend } from 'react-icons/md'
import useChatContext from '../context/ChatContext';
import { useNavigate } from 'react-router';
import SockJS from 'sockjs-client';
import { Stomp } from '@stomp/stompjs';
import { toast } from 'react-toastify';
import { getMessages } from '../services/RoomService';




const ChatRoom = () => {

  const { roomId, username, connected, setConnected, setRoomId, setUsername} = useChatContext();
  const navigate = useNavigate()
  useEffect(()=>{
    if(!connected){
      navigate("/");
    }
  },[roomId,username,connected])
  
  const [messages, setMessages] = useState([
    
  ]);

  const [input,setInput] = useState("")
  const inputRef = useRef(null)
  const chatBoxRef = useRef(null)
  const [stompClient, setStompClient] = useState(null)
  const [currentUser,SetCurrentUser] = useState(username)

  //page init:
  //message ko load karne honge
  useEffect(()=>{
    async function loadMessages(){
      try{
        const res = await getMessages(roomId)
        setMessages(res); 
      }catch (error) {
        console.error("Error loading messages", error);
      }
    }
    if(connected){
      loadMessages();
    }
    
  },[roomId])

  //to scroll down (Major.....)
  useEffect(()=>{

    if(chatBoxRef.current){
      chatBoxRef.current.scroll({
        top:chatBoxRef.current.scrollHeight,
        behavior: "smooth",
      })
    }
  },[messages])

  const getAvatarColor = (name) => {
    let hash = 0;
    for (let i = 0; i < name.length; i++) {
      hash = name.charCodeAt(i) + ((hash << 5) - hash);
    }
    const color = Math.floor(Math.abs((Math.sin(hash) * 10000) % 1 * 16777215)).toString(16);
    return '#' + '000000'.substring(0, 6 - color.length) + color;
  };

  //stompClient ko init karne honge
        //subscribe

        useEffect(()=>{
          let client;
          const connectWebSocket=()=>{
            //sockJs
            const sock = new SockJS(`http://localhost:8080/chat`)
            client = Stomp.over(()=>sock)

            client.connect({}, () => {

              setStompClient(client);
              toast.success("connected");

              client.subscribe(`/topic/room/${roomId}`, (message) => {
                const newMessage = JSON.parse(message.body)
                setMessages((prev)=> [...prev, newMessage])
                //rest of the work after success receiving the message
              })
            })
          }

          if(connected){
            connectWebSocket();
          }

          return ()=> {
            if (client) client.disconnect();
          }
        },[roomId])

  //send message handle
    const sendMessage = async ()=> {
      if(stompClient && connected && input.trim()){
        console.log()
        const message = {
          sender:currentUser,
          content:input,
          roomId: roomId
        }

        stompClient.send(`/app/sendMessage/${roomId}`,{},JSON.stringify(message))
        setInput("")
      }
    }

  const leaveRoom = () => {
    if (stompClient) {
      stompClient.disconnect();
      setConnected(false)
      setRoomId("")
      SetCurrentUser("")
      navigate("/")
    }
    toast.error("Left the room");
    navigate('/');
  };


  return (
    <div>
      {/*this is header*/}
      <header className='fixed w-full bg-gray-300 py-5 shadow flex justify-around items-center'>
        <div>
          <h1 className='text-xl font-semibold'>
            Room ID : <span>{roomId}</span>
          </h1>
        </div>
        <div>
          <h1 className='text-xl font-semibold'>
            Your Name : <span>{username}</span>
          </h1>
        </div>
        <div>
          <button onClick={leaveRoom} className='bg-red-500 hover:bg-red-700 text-white px-3 py-2 rounded-full'>
            Leave Room
          </button>
        </div>
      </header>
      
      <main ref={chatBoxRef} className='py-20 px-10 shadow-2xl lg:w-2/3 overflow-auto mx-auto h-screen'>
        {messages.map((message, index) => {
        // Check if the message is from the current user
        const isMe = message.sender === username;
    
        // Determine the color: Off-white for 'me', dynamic for others
        const bubbleBg = isMe ? "#f9f9f9" : getAvatarColor(message.sender) + "20";
        const accentColor = isMe ? "#e2e2e2" : getAvatarColor(message.sender);

        return (
          <div key={index} className={`flex ${isMe ? "justify-end" : "justify-start"}`}>
          <div 
            className="my-2 shadow-xl p-2 max-w-xs rounded-2xl"
            style={{ 
              backgroundColor: bubbleBg,
              borderLeft: `5px solid ${accentColor}`,
              borderBottom: isMe ? "1px solid #ddd" : "none" // Subtle definition for off-white
            }}
          >
            <div className='flex flex-row gap-2'>
              <img className='h-10 w-11 rounded-full' src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTR1ttHm4IjUA-wCsy011bSqSRhr04Uq7OPLA&s" alt="" />
              <div className='px-3 gap-1'>
                <p 
                  className='text-sm font-bold' 
                  style={{ color: isMe ? "#666" : accentColor }}
                >
                  {isMe ? "You" : message.sender}
                </p>
                <p className='text-gray-800'>{message.content}</p>
              </div>
            </div>
            </div>
          </div>
          );
        })}
      </main>
      
      {/*input  Message container*/}
      <div className='fixed bottom-4 w-full h-12'>
        <div className='h-full gap-2 flex items-center justify-between border rounded-full w-2/3 mx-auto bg-gray-200'>
          <input 
            value={input}
            onChange={(e)=>{setInput(e.target.value)}}
            onKeyDown={(e)=>{
              if(e.key === "Enter"){
                sendMessage();
              }
            }}
            type="text" placeholder='Type your Message here...' className='border-gray-800 px-3 py-2 rounded-full w-full h-full ' />
          <button 
            onClick={sendMessage}
            className='bg-green-600 mx-1 px-3 py-2 rounded-2xl'>
            <MdSend size={20} className='text-white'/>
          </button>
        </div>
      </div>
    </div>
  )
}

export default ChatRoom