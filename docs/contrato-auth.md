# Contrato de autenticación

## Roles

- viewer: puede consultar productos
- admin: puede consultar, crear, editar y eliminar productos

## Endpoints

| Método | Ruta              | Permiso    | Respuesta                                                                                                      |
| ------ | ----------------- | ---------- | -------------------------------------------------------------------------------------------------------------- |
| POST   | /api/auth/login   | Público    | 200 {success, data:{id,email,role}} + cookie `token`. 400 si la validación falla. 401 "Credenciales inválidas" |
| POST   | /api/auth/logout  | Público    | 200, borra la cookie                                                                                           |
| GET    | /api/auth/me      | Con sesión | 200 {success, data:{id,email,role}} o 401                                                                      |
| GET    | /api/products     | Público    | Sin cambios                                                                                                    |
| GET    | /api/products/:id | Público    | Sin cambios                                                                                                    |
| POST   | /api/products     | Solo admin | 401 sin token, 403 si no es admin                                                                              |
| PUT    | /api/products/:id | Solo admin | 401 sin token, 403 si no es admin                                                                              |
| DELETE | /api/products/:id | Solo admin | 401 sin token, 403 si no es admin                                                                              |

## Cookie

- Nombre: `token`
- HttpOnly, SameSite=Strict, Secure solo en producción
- Duración: 1 hora

## Formato de error

{ "success": false, "message": "..." }
