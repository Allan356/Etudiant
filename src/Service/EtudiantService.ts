import EtudiantsRepository from "../Repository/EtudiantsRepository";

class EtudiantsService {

    repository = new EtudiantsRepository();

    findAll() {
        return this.repository.findAll();
    }

    findById(id: number) {
        return this.repository.findById(id);
    }

    create(first_name: string,last_name: string,age: number) {
        return this.repository.create(first_name,last_name,age);
    }

    update(id:number,first_name:string,last_name:string,age:number){
		return this.repository.update(id,first_name,last_name,age);
	}

	patch(id:number,first_name:string,last_name:string,age:number){
		return this.repository.patch(id,first_name,last_name,age);
	}

    delete(id: number) {
        return this.repository.delete(id);
    }
}

export default EtudiantsService;