import React, { useState } from 'react';
import { LogIn, ArrowLeft, Eye, EyeOff, CheckCircle, AlertCircle } from 'lucide-react';
import { useNavigate, Link } from 'react-router-dom';
import { loginUsuario } from '../../Api/ApiLogin'; 
import { obtenerPerfilUsuario } from '../../Api/ApiPerfil'; // 👈 Importamos la función

const Login = () => {
  const navigate = useNavigate();
  
  const [credentials, setCredentials] = useState({
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [status, setStatus] = useState({ type: "", message: "" });

  const handleChange = (e) => {
    setCredentials({
      ...credentials,
      [e.target.name]: e.target.value,
    });
    if (status.message) setStatus({ type: "", message: "" });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus({ type: "", message: "" });

    try {
      const token = await loginUsuario(credentials);
      
      setStatus({ 
        type: "success", 
        message: "¡Inicio de sesión exitoso! Redirigiendo..." 
      });

      if (typeof token === 'string') {
        localStorage.setItem("token", token);
      } else if (token && token.access_token) {
        localStorage.setItem("token", token.access_token);
      } else {
        console.error("Formato de token no reconocido", token);
      }

      // 👇 REDIRECCIÓN INTELIGENTE SEGÚN EL ROL
 setTimeout(() => {
  const perfil = obtenerPerfilUsuario();
  
  if (perfil?.role === "root") {
    navigate("/admin-root"); // 👈 Nueva ruta para ROOT
  } else if (perfil?.role === "admin") {
    navigate("/admin-entity"); // 👈 Nueva ruta para ADMIN
  } else {
    navigate("/inicio"); // Contactos
  }
}, 1500);
      
    } catch (err) {
      console.error("Error completo del backend:", err);
      
      let errorMessage = "Error de conexión. Intenta de nuevo más tarde.";

      if (err.response) {
        const data = err.response.data;

        if (err.response.status === 422) {
          const detail = data.detail;
          errorMessage = Array.isArray(detail) 
            ? detail[0].msg 
            : "Datos inválidos. Revisa los campos.";
        } else if (data && data.msg) {
          errorMessage = data.msg;
        } else if (data && data.detail && typeof data.detail === 'string') {
          errorMessage = data.detail;
        } else if (err.response.status === 401 || err.response.status === 400) {
           errorMessage = "Credenciales incorrectas o error en los datos.";
        }
      }

      setStatus({ type: "error", message: errorMessage });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      
      <div className="max-w-md w-full bg-white p-6 sm:p-8 rounded-2xl shadow-xl border border-gray-200">
        
        <Link 
          to="/" 
          className="flex items-center text-sm text-slate-600 hover:text-slate-900 transition-colors mb-6 w-fit font-semibold"
        >
          <ArrowLeft size={16} className="mr-2" /> Volver al inicio
        </Link>

        <div className="text-center mb-8">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">Bienvenido de nuevo</h2>
          <p className="mt-2 text-sm text-gray-600">
            Ingresa a tu cuenta de Call Emergency
          </p>
        </div>

        {status.message && (
          <div className={`mb-6 p-4 rounded-lg flex items-start gap-3 border ${
            status.type === "success" 
              ? "bg-green-50 border-green-200 text-green-700" 
              : "bg-red-50 border-red-200 text-red-600"
          }`}>
            {status.type === "success" ? (
              <CheckCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
            ) : (
              <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
            )}
            <p className="font-medium text-sm">{status.message}</p>
          </div>
        )}

        <form className="space-y-5" onSubmit={handleSubmit}>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Correo Electrónico</label>
            <input 
              type="email" 
              name="email" 
              required 
              placeholder="tu@correo.com"
              value={credentials.email} 
              onChange={handleChange} 
              className="block w-full px-3 py-3 sm:py-2.5 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500 text-base sm:text-sm" 
            />
          </div>

          <div>
            <div className="flex justify-between items-center mb-1">
              <label className="block text-sm font-medium text-gray-700">Contraseña</label>
              <a href="#olvido" className="text-xs text-red-600 hover:text-red-700 font-semibold">
                ¿Olvidaste tu contraseña?
              </a>
            </div>
            <div className="relative">
              <input 
                type={showPassword ? "text" : "password"} 
                name="password" 
                required 
                placeholder="••••••••"
                value={credentials.password} 
                onChange={handleChange} 
                className="block w-full px-3 py-3 sm:py-2.5 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500 text-base sm:text-sm pr-10" 
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-500 hover:text-gray-700"
              >
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>
          </div>

          <button 
            type="submit" 
            disabled={loading}
            className="w-full flex justify-center items-center py-3.5 px-4 border border-transparent rounded-lg shadow-md text-base font-bold text-white bg-slate-900 hover:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-slate-900 disabled:opacity-70 transition-all duration-200 active:scale-[0.98] mt-6"
          >
            {loading ? "Ingresando..." : "Iniciar Sesión"}
            {!loading && <LogIn size={20} className="ml-2" />}
          </button>

        </form>

        <div className="mt-6 text-center">
          <p className="text-sm text-gray-600">
            ¿No tienes una cuenta?{" "}
            <button 
              onClick={() => navigate('/', { state: { scrollTo: 'formulario-registro' } })}
              className="font-semibold text-red-600 hover:text-red-700 transition-colors"
            >
              Regístrate aquí
            </button>
          </p>
        </div>

      </div>
    </div>
  );
};

export default Login;