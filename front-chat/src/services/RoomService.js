import api from "../config/Axios";

//Create Room (Post)
export const createRoom = (roomId) => {
    return api.post("",roomId,{
        headers: {"Content-Type" : "text/plain"} // because we are sending raw string
    });
}

//Join /check room (Get)
export const getRoom = (roomId) => {
    return api.get(`/${roomId}`);
}

//getMessages
export const getMessages = async (roomId,size=50,page=0) => {
    const response = await api.get(`/${roomId}/messages?size=${size}&page=${page}`)
    return response.data;
}