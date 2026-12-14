const API_URL: string =
    import.meta.env.VITE_API_URL ?? "http://localhost:5000/api";

export async function signupRequest(email: string, password:string){
    const res = await fetch(`${API_URL}/signup`, {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({email, password}),
    });

    const data = await res.json();
    if(!res.ok) throw new Error(data.error || 'Signup failed');

    return data;
}

export async function loginRequest(email: string, password:string){
    const res = await fetch(`${API_URL}/login`, {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({email, password}),
    });

    const data = await res.json();
    if(!res.ok) throw new Error(data.error || 'Login failed');

    return data;
}