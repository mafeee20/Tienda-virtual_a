//clase usuario pascalCase

class Usuario { //entidad Usuario
    constructor({id, email, password, rol, status}){
        this.id = id;
        this.email = email;
        this.password = password;
        this.rol = rol;
        this.status = status;
    }
}

export default Usuario;