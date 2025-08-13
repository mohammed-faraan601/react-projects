import axios from "axios";

const BASE_API_URL = "http://localhost:8080/emp"

class EmployeeService {

    addEmployee(emp) {
        return axios.post(BASE_API_URL+"/add", emp);
    }

    getAllEmployees() {
        return axios.get(BASE_API_URL+"/getAll");
    }

    getEmployeeById(id) {
        return axios.get(BASE_API_URL+"/get/"+id);
    }

    updateEmployee(id, emp) {
        return axios.put(BASE_API_URL+"/update/"+id, emp);
    }

    deleteEmployee(id) {
        return axios.delete(BASE_API_URL+"/delete/"+id);
    }

}

export default new EmployeeService();