import { Link, useLocation } from 'react-router-dom';
import { LogInIcon, LogOutIcon, ShoppingBagIcon, ShoppingCartIcon } from 'lucide-react';
import ThemeSelector from './ThemeSelector';
import { useAuthStore } from '../store/useAuthStore';

function Navbar() {
    const { pathname } = useLocation();
    const isHomePage = pathname === "/";
    const { user, logout, loading } = useAuthStore();

    return (
        <div className="bg-base-100/80 backdrop-blur-lg border-b border-base-content/10 sticky top-0 z-50">
            <div className="max-w-7xl mx-auto">
                <div className="navbar px-4 min-h-[4rem] justify-between">
                    <div className="flex-1 lg:flex-none">
                        <Link to="/" className="hover:opacity-80 transition-opacity">
                            <div className="flex items-center gap-2">
                                <ShoppingCartIcon className="size-9 text-primary" />
                                <span
                                    className="font-semibold font-mono tracking-widest text-2xl
                                    bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary"
                                >
                                    POSGRESTORE
                                </span>
                            </div>
                        </Link>
                    </div>

                    <div className="flex items-center gap-4">
                        <ThemeSelector />

                        {isHomePage && (
                            <div className="indicator hidden sm:block">
                                <div className="p-2 rounded-full hover:bg-base-200 transition-colors">
                                    <ShoppingBagIcon className="size-5" />
                                    <span className="badge badge-sm badge-primary indicator-item">
                                        8
                                    </span>
                                </div>
                            </div>
                        )}

                        {user ? (
                            <div className="flex items-center gap-2">
                                <div className="hidden md:flex flex-col items-end leading-tight">
                                    <span className="text-xs font-medium">{user.email}</span>
                                    <span className="badge badge-xs badge-primary">{user.role}</span>
                                </div>
                                <button className="btn btn-ghost btn-sm" onClick={logout} disabled={loading}>
                                    <LogOutIcon className="size-4" />
                                    <span className="hidden sm:inline">Salir</span>
                                </button>
                            </div>
                        ) : (
                            <Link to="/login" className="btn btn-primary btn-sm">
                                <LogInIcon className="size-4" />
                                Iniciar sesión
                            </Link>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Navbar;
