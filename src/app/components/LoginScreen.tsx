interface LoginScreenProps {
  onLogin: () => void;
}

export function LoginScreen({ onLogin }: LoginScreenProps) {
  return (
    <div className="min-h-screen bg-[#1a2332] flex flex-col items-center justify-center p-6">
      <div className="max-w-md w-full space-y-8">
        <div className="text-center">
          <h1 className="text-5xl text-white mb-2 tracking-tight">AI-ERS</h1>
          <p className="text-[#7b8ca3] text-lg">AI Emergency Response System</p>
        </div>

        <div className="space-y-4 pt-8">
          <button
            onClick={onLogin}
            className="w-full bg-white text-[#1a2332] py-4 px-6 rounded-xl hover:bg-gray-100 transition-colors"
          >
            Continue with Google
          </button>

          <button
            onClick={onLogin}
            className="w-full bg-transparent border-2 border-white/20 text-white py-4 px-6 rounded-xl hover:bg-white/10 transition-colors"
          >
            Emergency Responder Login
          </button>
        </div>

        <p className="text-center text-[#7b8ca3] text-sm pt-4">
          Authorized emergency services personnel only
        </p>
      </div>
    </div>
  );
}
