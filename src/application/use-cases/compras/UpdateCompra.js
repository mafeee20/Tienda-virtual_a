export default class UpdateCompra {
    constructor(compraRepository) {
       this.compraRepository = compraRepository;
    }

    async execute(id, compraData) {
       return await this.compraRepository.update(id, compraData);
    }
}