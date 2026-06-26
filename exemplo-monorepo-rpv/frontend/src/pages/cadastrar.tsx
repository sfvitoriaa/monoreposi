import { api } from "@/api/axiosInstance";
import { AxiosError, AxiosResponse } from "axios";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function Cadastrar() {
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  // 1. Novo estado para controlar a mensagem de erro que vai aparecer na tela
  const [errorMsg, setErrorMsg] = useState(""); 

  const route = useRouter()

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMsg(""); // Limpa o erro ao tentar enviar novamente
    
    console.log('name', name)
    console.log('email', email)
    console.log('password', password)

    try {
      // Como o backend agora responde { data: { user: ... } }, mudei a tipagem para any ou para a estrutura correta
      const response: AxiosResponse<any> = await api.post('/user/register',
        { name, email, password }
      )
      
      // Se der certo, limpa os campos (opcional, pode redirecionar também)
      setName("");
      setEmail("");
      setPassword("");
      alert("Usuário criado com sucesso!");
      
    } catch (error) {
      if (error instanceof AxiosError) {
        // 2. Se o backend responder com erro, pega a mensagem do JSON e joga no estado
        const backendMessage = error.response?.data?.message || "Erro ao realizar operação.";
        setErrorMsg(backendMessage);
        
        console.warn("Erro capturado:", backendMessage);
      }
    }
  }

  return (
    <>
      <div className="flex flex-col gap-10 items-center justify-center min-h-screen w-full">
        <form onSubmit={handleSubmit} className="flex flex-col items-center justify-center max-w-2xl">
          

          <div className="flex flex-col mb-8">
            <label htmlFor="name">Name</label>
            <input className="border boder-slate-800 rounded-sm px-4 py-2 text-lg" placeholder="Enter your name" type="text" name="name" id="name" onChange={(e) => setName(e.target.value)} value={name} required />
          </div>
          <div className="flex flex-col mb-8">
            <label htmlFor="email">E-mail</label>
            <input className="border boder-slate-800 rounded-sm px-4 py-2 text-lg" placeholder="Enter your e-mail address" type="email" name="email" id="email" onChange={(e) => setEmail(e.target.value)} value={email} required />
          </div>
          <div className="flex flex-col mb-8">
            <label htmlFor="password">Password</label>
            <input className="border boder-slate-800 rounded-sm px-4 py-2 text-lg" placeholder="Type your password" type="password" name="password" id="password" onChange={(e) => setPassword(e.target.value)} value={password} required />
          </div>
          <div className="w-full">
            <button className="p-4 w-full rounded-lg bg-sky-900 hover:bg-sky-600 transition text-gray-200 text-lg">Enviar</button>
          </div>
        </form>
      </div>
    </>
  );
}