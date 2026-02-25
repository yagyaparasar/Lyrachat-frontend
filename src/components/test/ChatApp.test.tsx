interface ChatAppProps {
  currentUser: {
    id : string;
    name: string;
    email: string;
    avatar?: string;
    rooms?: string[];
  }
}

export function ChatApp(currentUser : ChatAppProps["currentUser"]) {
  

    return(
        <>
        <div>Chat App</div>
        <div>{currentUser.id}</div>
        <div>{currentUser.name}</div>
        <div>{currentUser.email}</div>
        <div>{currentUser.avatar}</div>
        <div>{currentUser.rooms?.join(", ")}</div>
        </>
    );
}