export default class UpdateUsuario {
    constructor(usuarioRepository) {
       this.usuarioRepository = usuarioRepository;
    }

    async execute(id, usuarioData) {
       return await this.usuarioRepository.update(id, usuarioData);
    }
}