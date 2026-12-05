import React, { useState } from 'react';
import {
  Lock,
  Mail,
  ArrowRight,
  AlertCircle,
  ShieldCheck,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { BrandMark } from '../layout/BrandMark';

export const LoginView: React.FC = () => {
  const { loginWithEmail } = useAuth();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');
    setIsLoading(true);

    try {
      const result = await loginWithEmail(email, password);
      if (!result.success) {
        setErrorMessage(result.error || 'E-mail ou senha incorretos.');
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-slate-950 p-4 sm:p-6 relative overflow-y-auto font-sans">
      {/* Iluminação de fundo */}
      {/* Fundo: grade técnica discreta, como papel de desenho de vidraceiro */}
      <div
        aria-hidden="true"
        className="fixed inset-0 pointer-events-none opacity-[0.07]"
        style={{
          backgroundImage:
            'linear-gradient(#7FD1BF 1px, transparent 1px), linear-gradient(90deg, #7FD1BF 1px, transparent 1px)',
          backgroundSize: '32px 32px',
        }}
      />

      <div className="w-full max-w-md relative z-10 my-6">
        <div className="bg-slate-900 border border-slate-800 bisote-lg p-7 sm:p-9 shadow-2xl">
          {/* Cabeçalho & Marca */}
          <div className="flex flex-col items-center text-center mb-8">
            <BrandMark size={56} className="mb-4" />

            <div className="flex items-center gap-2">
              <span className="text-2xl font-extrabold text-white [font-stretch:120%]">
                VidroGestão<span className="text-amber-500">.</span>
              </span>
              <span className="text-[10px] font-bold tracking-wider uppercase px-2 py-0.5 font-mono bg-transparent text-blue-300 border border-dashed border-blue-400/60">
                PRO
              </span>
            </div>
            <p className="text-xs text-slate-400 mt-1.5">
              Acesso exclusivo para vidraçarias licenciadas
            </p>
          </div>

          {/* Alerta de Erro */}
          {errorMessage && (
            <div className="mb-5 p-3 bg-red-950/60 border border-red-500/40 rounded-xl flex items-center gap-2 text-xs text-red-300">
              <AlertCircle className="w-4 h-4 text-red-400 shrink-0" />
              <span>{errorMessage}</span>
            </div>
          )}

          {/* Formulário de Login */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1.5">
                E-mail Corporativo
              </label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="contato@suavidracaria.com.br"
                  autoCapitalize="none"
                  className="w-full pl-10 pr-4 py-2.5 bg-slate-950/80 border border-slate-700/80 rounded-xl text-sm text-white placeholder:text-slate-600 focus:outline-hidden focus:ring-2 focus:ring-cyan-500/40 focus:border-cyan-500 transition-all"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1.5">
                Senha de Acesso
              </label>
              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-10 pr-4 py-2.5 bg-slate-950/80 border border-slate-700/80 rounded-xl text-sm text-white placeholder:text-slate-600 focus:outline-hidden focus:ring-2 focus:ring-cyan-500/40 focus:border-cyan-500 transition-all"
                />
              </div>
            </div>

            <div className="pt-2">
              <button
                type="submit"
                disabled={isLoading}
                className="w-full flex items-center justify-center gap-2 py-3 bg-blue-600 hover:bg-blue-500 text-white bisote text-sm font-bold active:scale-[0.99] transition-all disabled:opacity-60 cursor-pointer"
              >
                <span>
                  {isLoading ? 'Autenticando acesso...' : 'Entrar no Sistema'}
                </span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </form>

          {/* Rodapé de Segurança */}
          <div className="mt-7 pt-5 border-t border-slate-800/80 text-center">
            <div className="flex items-center justify-center gap-2 text-[11px] text-slate-400 font-medium">
              <ShieldCheck className="w-4 h-4 text-cyan-400 shrink-0" />
              <span>Ambiente Criptografado • Acesso Liberado pelo Administrador</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
