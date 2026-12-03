
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
    LockKeyholeIcon,
    MailIcon,
    UserPlusIcon
} from "lucide-react";

import { useAuthStore } from "../store/useAuthStore";

function RegisterPage() {
    const [formData, setFormData] = useState({
        email: "",
        password: "",
        confirmPassword: "",
    });

    const [formError, setFormError] = useState("");

    const { register, loading, user } = useAuthStore();
    const navigate = useNavigate();

    useEffect(() => {
        if (user) navigate("/", { replace: true });
    }, [user, navigate]);

    const handleSubmit = async (event) => {
        event.preventDefault();

        const email = formData.email.trim();
        const { password, confirmPassword } = formData;

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            setFormError("Ingresa un correo válido");
            return;
        }

        if (password.length < 8) {
            setFormError(
                "La contraseña debe tener al menos 8 caracteres"
            );
            return;
        }

        if (new TextEncoder().encode(password).length > 72) {
            setFormError(
                "La contraseña no puede superar 72 bytes"
            );
            return;
        }

        if (password !== confirmPassword) {
            setFormError("Las contraseñas no coinciden");
            return;
        }

        setFormError("");

        const registered = await register({
            email,
            password,
        });

        if (registered) {
            navigate("/login", { replace: true });
        }
    };

    return (
        <main className="min-h-[calc(100vh-4rem)] flex items-center justify-center px-4 py-10">
            <div className="card w-full max-w-md bg-base-100 shadow-xl">
                <div className="card-body gap-6">

                    <div className="flex flex-col items-center text-center gap-2">
                        <div className="p-3 rounded-full bg-primary/10 text-primary">
                            <UserPlusIcon className="size-8" />
                        </div>

                        <h1 className="card-title text-2xl">
                            Crear cuenta
                        </h1>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-4">

                        <div className="form-control">
                            <label className="label" htmlFor="register-email">
                                <span className="label-text font-medium">
                                    Correo electrónico
                                </span>
                            </label>

                            <div className="input input-bordered flex items-center gap-2">
                                <MailIcon className="size-4 opacity-70" />

                                <input
                                    id="register-email"
                                    type="email"
                                    required
                                    maxLength={255}
                                    autoComplete="email"
                                    placeholder="usuario@correo.com"
                                    className="grow"
                                    value={formData.email}
                                    onChange={(event) =>
                                        setFormData({
                                            ...formData,
                                            email: event.target.value
                                        })
                                    }
                                />
                            </div>
                        </div>

                        <div className="form-control">
                            <label className="label" htmlFor="register-password">
                                <span className="label-text font-medium">
                                    Contraseña
                                </span>
                            </label>

                            <div className="input input-bordered flex items-center gap-2">
                                <LockKeyholeIcon className="size-4 opacity-70" />

                                <input
                                    id="register-password"
                                    type="password"
                                    required
                                    minLength={8}
                                    maxLength={72}
                                    autoComplete="new-password"
                                    placeholder="Mínimo 8 caracteres"
                                    className="grow"
                                    value={formData.password}
                                    onChange={(event) =>
                                        setFormData({
                                            ...formData,
                                            password: event.target.value
                                        })
                                    }
                                />
                            </div>
                        </div>

                        <div className="form-control">
                            <label className="label" htmlFor="confirm-password">
                                <span className="label-text font-medium">
                                    Confirmar contraseña
                                </span>
                            </label>

                            <div className="input input-bordered flex items-center gap-2">
                                <LockKeyholeIcon className="size-4 opacity-70" />

                                <input
                                    id="confirm-password"
                                    type="password"
                                    required
                                    minLength={8}
                                    maxLength={72}
                                    autoComplete="new-password"
                                    placeholder="Repite tu contraseña"
                                    className="grow"
                                    value={formData.confirmPassword}
                                    onChange={(event) =>
                                        setFormData({
                                            ...formData,
                                            confirmPassword: event.target.value
                                        })
                                    }
                                />
                            </div>
                        </div>

                        {formError && (
                            <div className="alert alert-error py-2 text-sm">
                                {formError}
                            </div>
                        )}

                        <button
                            type="submit"
                            className="btn btn-primary w-full"
                            disabled={loading}
                        >
                            {loading ? (
                                <span className="loading loading-spinner loading-sm" />
                            ) : (
                                "Crear cuenta"
                            )}
                        </button>

                    </form>

                    <p className="text-center text-sm">
                        ¿Ya tienes una cuenta?{" "}
                        <Link to="/login" className="link link-primary">
                            Iniciar sesión
                        </Link>
                    </p>

                    <Link
                        to="/"
                        className="link link-hover text-center text-sm opacity-70"
                    >
                        Volver al catálogo
                    </Link>

                </div>
            </div>
        </main>
    );
}

export default RegisterPage;
