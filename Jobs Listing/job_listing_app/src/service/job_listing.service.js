import axios from "axios";

const BASE_API_URL = "http://localhost:8080/job-listing-api";

class JobsService {

    addJob(job) {
        return axios.post(BASE_API_URL + "/addJobPost", job);
    }

    getAllJobs() {
        return axios.get(BASE_API_URL + "/getJobPosts");
    }

    searchJobs(text) {
        return axios.get(BASE_API_URL + "/searchJobs/" + text);
    }

}

export default new JobsService();