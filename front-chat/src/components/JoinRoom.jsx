import { useState } from 'react';
import { MessageSquare, Users, LogIn, PlusCircle } from 'lucide-react';
import { createRoom, getRoom } from '../services/RoomService';
import { useNavigate } from 'react-router-dom'; // correct import
import useChatContext from '../context/ChatContext';
import { toast } from 'react-toastify';

export default function JoinRoom() {
  
  const [error, setError] = useState('');

  const { roomId, username, setRoomId, setUsername, setConnected } = useChatContext();

  const navigate = useNavigate();

  // Create a new room
  const handleCreateRoom = async () => {
    setError('');

    if (!username.trim()) {
      setError('Please enter a username');
      return;
    }

    const newRoomId = Math.random().toString(36).substring(2, 8).toUpperCase();

    try {
      
      const res = await createRoom(newRoomId);
      setRoomId(newRoomId)
      setConnected(true)
      console.log("Created Room:", res.data);
      toast.success("Room Created successfully")

      // Navigate to chat page with room id
      navigate(`/chat/${newRoomId}`);

    } catch (error) {
      setError(error.response?.data || 'Failed to create room');
    }
  };

  // Join an existing room
  const handleJoinRoom = async () => {
    setError('');

    if (!username.trim()) return setError('Please enter a username');
    if (!roomId.trim()) return setError('Please enter a room ID');

    try {
      const res = await getRoom(roomId);


      console.log("Joined Room:", res.data);
      setConnected(true)
      // Navigate to the chat page
      navigate(`/chat/${roomId}`);

    } catch (error) {
      setError(error.response?.data || 'Room does not exist');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-xl p-8 w-full max-w-md">
        
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-indigo-100 rounded-full mb-4">
            <MessageSquare className="w-8 h-8 text-indigo-600" />
          </div>
          <h1 className="text-3xl font-bold text-gray-800 mb-2">Join Chat Room</h1>
          <p className="text-gray-600">Connect with others in real-time</p>
        </div>

        {/* Form */}
        <div className="space-y-5">

          {/* Username Input */}
          <div>
            <label htmlFor="username" className="block text-sm font-medium text-gray-700 mb-2">Username</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Users className="h-5 w-5 text-gray-400" />
              </div>
              <input
                type="text"
                id="username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Enter your username"
                className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition"
              />
            </div>
          </div>

          {/* Room ID Input */}
          <div>
            <label htmlFor="roomId" className="block text-sm font-medium text-gray-700 mb-2">Room ID</label>
            <input
              type="text"
              id="roomId"
              value={roomId}
              onChange={(e) => setRoomId(e.target.value.toUpperCase())}
              placeholder="Enter room ID (optional for create)"
              className="block w-full px-3 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition"
            />
          </div>

          {/* Error Message */}
          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">
              {error}
            </div>
          )}

          {/* Buttons */}
          <div className="space-y-3 pt-2">
            <button
              onClick={handleJoinRoom}
              className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 rounded-lg transition duration-200 flex items-center justify-center gap-2 shadow-md hover:shadow-lg"
            >
              <LogIn className="w-5 h-5" /> Join Room
            </button>

            <button
              onClick={handleCreateRoom}
              className="w-full bg-white hover:bg-gray-50 text-indigo-600 font-semibold py-3 rounded-lg border-2 border-indigo-600 transition duration-200 flex items-center justify-center gap-2"
            >
              <PlusCircle className="w-5 h-5" /> Create New Room
            </button>
          </div>

        </div>

        {/* Footer */}
        <div className="mt-8 text-center">
          <p className="text-sm text-gray-500">Create a room to get started or join with an existing room ID</p>
        </div>
      </div>
    </div>
  );
}
