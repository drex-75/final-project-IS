import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { LockKeyholeIcon, MailIcon, ShoppingCartIcon } from "lucide-react";
import { useAuthStore } from "../store/useAuthStore";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function LoginPage() {
    const [formData, setFormData] = useState({ email: "", password: "" });
    const [formError, setFormError] = useState("");
    const { login, loading, user } = useAuthStore();
    const navigate = useNavigate();

    useEffect(() => {
        if (user) navigate("/", { replace: true });
    }, [user, navigate]);

    const handleSubmit = async (event) => {
        event.preventDefault();

        const email = formData.email.trim();

        if (!EMAIL_REGEX.test(email)) {
            setFormError("Ingresa un correo válido");
            return;
        }

        if (!formData.password) {
            setFormError("La contraseña es obligatoria");
            return;
        }

        setFormError("");
        const loggedIn = await login({ email, password: formData.password });
        if (loggedIn) navigate("/", { replace: true });
    };

    return (
        <main className="min-h-[calc(100vh-4rem)] flex items-center justify-center px-4 py-10">
            <div className="card w-full max-w-md bg-base-100 shadow-xl">
                <div className="card-body gap-6">
                    <div className="flex flex-col items-center text-center gap-2">
                        <div className="p-3 rounded-full bg-primary/10 text-primary">
                            <ShoppingCartIcon className="size-8" />
                        </div>
                        <h1 className="card-title text-2xl">Iniciar sesión</h1>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div className="form-control">
                            <label className="label" htmlFor="login-email">
                                <span className="label-text font-medium">Correo electrónico</span>
                            </label>
                            <div className="input input-bordered flex items-center gap-2">
                                <MailIcon className="size-4 opacity-70" />
                                <input
                                    id="login-email"
                                    type="email"
                                    required
                                    maxLength={255}
                                    autoComplete="email"
                                    placeholder="admin@correo.com"
                                    className="grow"
                                    value={formData.email}
                                    onChange={(event) => setFormData({ ...formData, email: event.target.value })}
                                />
                            </div>
                        </div>

                        <div className="form-control">
                            <label className="label" htmlFor="login-password">
                                <span className="label-text font-medium">Contraseña</span>
                            </label>
                            <div className="input input-bordered flex items-center gap-2">
                                <LockKeyholeIcon className="size-4 opacity-70" />
                                <input
                                    id="login-password"
                                    type="password"
                                    required
                                    minLength={1}
                                    maxLength={72}
                                    autoComplete="current-password"
                                    placeholder="Contraseña"
                                    className="grow"
                                    value={formData.password}
                                    onChange={(event) => setFormData({ ...formData, password: event.target.value })}
                                />
                            </div>
                        </div>

                        {formError && <div className="alert alert-error py-2 text-sm">{formError}</div>}

                        <button type="submit" className="btn btn-primary w-full" disabled={loading}>
                            {loading ? <span className="loading loading-spinner loading-sm" /> : "Entrar"}
                        </button>
                    </form>

                    <p className="text-center text-sm">
                        ¿No tienes una cuenta?{" "}
                        <Link to="/register" className="link link-primary">
                            Crear cuenta
                        </Link>
                    </p>

                    <Link to="/" className="link link-hover text-center text-sm opacity-70">
                        Volver al catálogo
                    </Link>
                </div>
            </div>
        </main>
    );
}

export default LoginPage;
