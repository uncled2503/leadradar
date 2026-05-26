"use client";

import React, { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import LeadRadarLogo from "@/components/LeadRadarLogo";
import { supabase } from "@/integrations/supabase/client";
import { showSuccess, showError } from "@/utils/toast";
import { 
  Mail, Lock, User, ArrowRight, Eye, EyeOff, Sparkles, 
  ShieldCheck, AlertCircle, ArrowLeft, Github, Chrome, KeyRound
} from "lucide-react";

export const Auth: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  
  // Tabs: 'login' | 'register' | 'forgot'
  const [activeTab, setActiveTab] = useState<"login" | "register" | "forgot">("login");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  
  // Form fields
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [agreeTerms, setAgreeTerms] = useState(false);
  const [loading, setLoading] = useState(false);

  // Redireciona se o usuário já estiver logado
  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session) {
        navigate("/");
      }
    });
  }, [navigate]);

  useEffect(() => {
    if (location.state && (location.state as any).tab) {
      setActiveTab((location.state as any).tab);
    }
  }, [location]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      if (activeTab === "register") {
        if (!agreeTerms) {
          showError("Você precisa concordar com os Termos e Políticas de Privacidade.");
          setLoading(false);
          return;
        }

        if (password !== confirmPassword) {
          showError("As senhas inseridas não coincidem.");
          setLoading(false);
          return;
        }

        const { data, error } = await supabase.auth.signUp({
          email,
          password,
          options: {
            data: {
              first_name: name,
            }
          }
        });

        if (error) throw error;

        showSuccess("Cadastro realizado com sucesso! Faça login para começar.");
        setActiveTab("login");
      } else if (activeTab === "forgot") {
        const { error } = await supabase.auth.resetPasswordForEmail(email);
        if (error) throw error;

        showSuccess("E-mail de recuperação enviado com sucesso! Verifique sua caixa de entrada.");
        setActiveTab("login");
      } else {
        const { data, error } = await supabase.auth.signInWithPassword({
          email,
          password,
        });

        if (error) throw error;

        showSuccess("Login efetuado com sucesso!");
        navigate("/");
      }
    } catch (err: any) {
      showError(err.message || "Ocorreu um erro ao processar a solicitação.");
    } finally {
      setLoading(false);
    }
  };

  const handleSocialLogin = async (provider: 'google' | 'github') => {
    try {
      const { error } = await supabase.auth.signInWithOAuth({
        provider,
        options: {
          redirectTo: window.location.origin,
        }
      });
      if (error) throw error;
    } catch (err: any) {
      showError(err.message || `Erro ao conectar com ${provider}`);
    }
  };

  return (
    <div className="min-h-screen bg-[#030303] text-white selection:bg-blue-500 flex flex-col justify-between overflow-x-hidden relative font-sans antialiased">
      {/* Background neon glows */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#0f172a_1px,transparent_1px),linear-gradient(to_bottom,#0f172a_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-20 pointer-events-none z-0" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-500/5 rounded-full blur-[140px] pointer-events-none z-0" />

      {/* Mini-header */}
      <header className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 w-full flex items-center justify-between relative z-10">
        <button 
          onClick={() => navigate("/")} 
          className="flex items-center gap-2 text-xs text-neutral-400 hover:text-white transition-colors group"
        >
          <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-0.5" />
          Voltar para Home
        </button>
        <LeadRadarLogo size={28} showText={false} glow={true} />
      </header>

      {/* Main Form Center */}
      <main className="flex-1 flex items-center justify-center p-4 relative z-10 my-8">
        <div className="w-full max-w-[440px] bg-neutral-950 border border-neutral-900 rounded-[32px] p-6 sm:p-8 space-y-6 shadow-2xl relative overflow-hidden">
          
          {/* Accent decoration line */}
          <div className="absolute top-0 left-0 w-full h-[3px] bg-gradient-to-r from-blue-500 via-blue-600 to-transparent" />

          {/* Heading */}
          <div className="space-y-2 text-center">
            <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-white">
              {activeTab === "login" && "Acesse sua conta"}
              {activeTab === "register" && "Comece grátis agora"}
              {activeTab === "forgot" && "Recuperar senha"}
            </h2>
            <p className="text-xs text-neutral-400">
              {activeTab === "login" && "Entre para acessar seus dossiês ativos"}
              {activeTab === "register" && "Inscreva-se em 30 segundos para rodar scans"}
              {activeTab === "forgot" && "Insira seu e-mail para redefinir sua credencial"}
            </p>
          </div>

          {/* Switcher Tab - Hidden when forgot is active */}
          {activeTab !== "forgot" ? (
            <div className="bg-black/60 p-1 rounded-2xl border border-neutral-900 flex gap-1">
              <button
                onClick={() => {
                  setActiveTab("login");
                  setEmail("");
                  setPassword("");
                  setConfirmPassword("");
                }}
                className={`flex-1 py-2.5 rounded-xl text-xs font-bold transition-all ${
                  activeTab === "login"
                    ? "bg-neutral-900 text-blue-400 border border-neutral-800 shadow"
                    : "text-neutral-500 hover:text-neutral-300"
                }`}
              >
                Fazer Login
              </button>
              <button
                onClick={() => {
                  setActiveTab("register");
                  setEmail("");
                  setPassword("");
                  setConfirmPassword("");
                }}
                className={`flex-1 py-2.5 rounded-xl text-xs font-bold transition-all ${
                  activeTab === "register"
                    ? "bg-neutral-900 text-blue-400 border border-neutral-800 shadow"
                    : "text-neutral-500 hover:text-neutral-300"
                }`}
              >
                Criar Conta
              </button>
            </div>
          ) : (
            <button
              onClick={() => {
                setActiveTab("login");
                setEmail("");
              }}
              className="w-full py-2 bg-neutral-900 hover:bg-neutral-850 text-neutral-400 hover:text-white text-xs font-bold rounded-xl border border-neutral-800 flex items-center justify-center gap-1.5 transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Voltar ao Login
            </button>
          )}

          {/* Auth form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            {activeTab === "register" && (
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest block">Nome Completo</label>
                <div className="relative">
                  <User className="absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-500 w-4 h-4" />
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Seu nome completo"
                    className="w-full bg-black border border-neutral-900 focus:border-blue-500 rounded-xl py-3 pl-11 pr-4 text-xs text-white placeholder-neutral-600 transition-all outline-none"
                  />
                </div>
              </div>
            )}

            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest block">E-mail Corporativo</label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-500 w-4 h-4" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="voce@empresa.com"
                  className="w-full bg-black border border-neutral-900 focus:border-blue-500 rounded-xl py-3 pl-11 pr-4 text-xs text-white placeholder-neutral-600 transition-all outline-none"
                />
              </div>
            </div>

            {activeTab !== "forgot" && (
              <div className="space-y-1.5">
                <div className="flex justify-between items-center">
                  <label className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest block">Sua Senha</label>
                  {activeTab === "login" && (
                    <button
                      type="button"
                      onClick={() => {
                        setActiveTab("forgot");
                        setEmail("");
                        setPassword("");
                      }}
                      className="text-[10px] font-bold text-blue-400 hover:text-blue-300 transition-colors focus:outline-none"
                    >
                      Esqueceu a senha?
                    </button>
                  )}
                </div>
                <div className="relative">
                  <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-500 w-4 h-4" />
                  <input
                    type={showPassword ? "text" : "password"}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Mínimo 6 caracteres"
                    className="w-full bg-black border border-neutral-900 focus:border-blue-500 rounded-xl py-3 pl-11 pr-10 text-xs text-white placeholder-neutral-600 transition-all outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-500 hover:text-white p-1"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>
            )}

            {/* Confirm Password field only shown on registration */}
            {activeTab === "register" && (
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest block">Confirmar Senha</label>
                <div className="relative">
                  <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-500 w-4 h-4" />
                  <input
                    type={showConfirmPassword ? "text" : "password"}
                    required
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="Confirme sua senha"
                    className="w-full bg-black border border-neutral-900 focus:border-blue-500 rounded-xl py-3 pl-11 pr-10 text-xs text-white placeholder-neutral-600 transition-all outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-500 hover:text-white p-1"
                  >
                    {showConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>
            )}

            {/* Terms check for register */}
            {activeTab === "register" && (
              <div className="flex items-start gap-2.5 pt-1">
                <input
                  type="checkbox"
                  id="agree"
                  required
                  checked={agreeTerms}
                  onChange={(e) => setAgreeTerms(e.target.checked)}
                  className="mt-1 rounded border-neutral-900 text-blue-500 focus:ring-blue-500/50 bg-black cursor-pointer"
                />
                <label htmlFor="agree" className="text-[10px] text-neutral-400 leading-relaxed cursor-pointer select-none">
                  Eu concordo com os <span className="text-white font-semibold">Termos de Serviço</span> e a <span className="text-white font-semibold">Política de Privacidade</span> do LeadRadar.
                </label>
              </div>
            )}

            {/* Action button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full mt-2 py-3.5 bg-white hover:bg-neutral-200 disabled:bg-neutral-800 text-black rounded-xl font-bold text-xs tracking-wider uppercase transition-all flex items-center justify-center gap-2 shadow-lg disabled:cursor-not-allowed"
            >
              {loading ? (
                <div className="w-5 h-5 border-2 border-black border-t-transparent rounded-full animate-spin" />
              ) : (
                <>
                  {activeTab === "login" && "Entrar na Conta"}
                  {activeTab === "register" && "Criar Meu Cadastro"}
                  {activeTab === "forgot" && "Enviar Link de Recuperação"}
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>

          {/* Social connections separator */}
          <div className="relative flex py-2 items-center">
            <div className="flex-grow border-t border-neutral-900"></div>
            <span className="flex-shrink mx-4 text-neutral-500 text-[10px] uppercase tracking-wider font-bold">Ou continue com</span>
            <div className="flex-grow border-t border-neutral-900"></div>
          </div>

          {/* Social Sign In Buttons */}
          <div className="grid grid-cols-2 gap-3">
            <button
              onClick={() => handleSocialLogin("google")}
              className="py-3 px-4 bg-black hover:bg-neutral-900 border border-neutral-900 hover:border-neutral-800 text-xs text-neutral-300 font-bold rounded-xl transition-all flex items-center justify-center gap-2"
            >
              <Chrome className="w-4 h-4 text-neutral-400" />
              Google
            </button>
            <button
              onClick={() => handleSocialLogin("github")}
              className="py-3 px-4 bg-black hover:bg-neutral-900 border border-neutral-900 hover:border-neutral-800 text-xs text-neutral-300 font-bold rounded-xl transition-all flex items-center justify-center gap-2"
            >
              <Github className="w-4 h-4 text-neutral-400" />
              GitHub
            </button>
          </div>

        </div>
      </main>

      {/* Footer copyright */}
      <footer className="py-6 border-t border-neutral-950 text-center text-[10px] text-neutral-600 relative z-10 bg-black/40">
        &copy; {new Date().getFullYear()} LeadRadar AI. Todos os direitos reservados.
      </footer>
    </div>
  );
};

export default Auth;