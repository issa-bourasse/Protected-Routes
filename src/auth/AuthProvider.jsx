import { createContext,useEffect,useState } from "react";
import { useNavigate } from "react-router";

export const AuthContext = createContext();

const STORAGE_KEYS = {
    user:"auth_user",
    token:"auth_token"
}

function read(key,fallback){
    try {
        const raw = localStorage.getItem(key);
        return raw ? JSON.parse(raw) : fallback;
    } catch {
        return fallback;
    }
}

function write(key,value){
    localStorage.setItem(key,JSON.stringify(value));
}

function makethoken(){
    return `token_${Math.random().toString(36).slice(2)}_${Date.now()}`;
}

export function AuthProvider({children}){
    const navigate = useNavigate();
    const [user,setUser] = useState(() => read(null));
    const [token,setToken] = useState(() => read(null));

    useEffect(() => {
        const savedUser = read(STORAGE_KEYS.user,null);
        const savedToken = localStorage.getItem(STORAGE_KEYS.token);

        if(savedUser && savedToken){
            setUser(savedUser);
            setToken(savedToken);
        }
    },[])

    const isAuthenticated = !!user && !!token;

const signup = ({email,password})=>{
    const newUser = {email,password}; 
    const newToken = makethoken(); 
    write(STORAGE_KEYS.user,newUser);
    localStorage.setItem(STORAGE_KEYS.token,makethoken());
    setUser(newUser);
    setToken(newToken);
};

const login = ({email, password}) => {
    const savedUser = read(STORAGE_KEYS.user, null);
    
    if(!savedUser || savedUser.email !== email || savedUser.password !== password) {
        throw new Error("Invalid email or password");
    }
    
    const newToken = makethoken();
    localStorage.setItem(STORAGE_KEYS.token, newToken);
    setToken(newToken);
    setUser(savedUser);
};

const logout = () => {
    localStorage.removeItem(STORAGE_KEYS.user);
    localStorage.removeItem(STORAGE_KEYS.token);
    setUser(null);
    setToken(null);
    navigate("/login");
};

const value = {
    user,
    token,
    isAuthenticated,
    signup,
    login,
    logout
};

return (
    <AuthContext.Provider value={value}>
        {children}
    </AuthContext.Provider>
);
}

