import { studentRepository } from "../Repository/studentRepository";

class studentService {

    repository = new studentRepository();

    getAll() {
        return this.repository.getAll();
    }

    getById(id: number) {
        return this.repository.getById(id);
    }

    create(firstName: string,lastName: string,age: number) {
        return this.repository.create(firstName,lastName,age);
    }

    update(id:number,firstName:string,lastName:string,age:number){
		return this.repository.update(id,firstName,lastName,age);
	}

	patch(id:number,firstName:string,lastName:string,age:number){
		return this.repository.patch(id,firstName,lastName,age);
	}

    delete(id: number) {
        return this.repository.delete(id);
    }
}

export default studentService;
