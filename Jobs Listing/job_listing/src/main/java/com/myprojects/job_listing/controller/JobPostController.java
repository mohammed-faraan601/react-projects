package com.myprojects.job_listing.controller;

import com.myprojects.job_listing.entity.JobPost;
import com.myprojects.job_listing.repository.JobPostRepo;
import com.myprojects.job_listing.repository.SearchRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@CrossOrigin("*")
@RequestMapping("/job-listing-api/")
public class JobPostController {
    @Autowired
    private JobPostRepo jobPostRepo;

    @Autowired
    private SearchRepo searchRepo;

    @GetMapping("/getJobPosts")
    public List<JobPost> getAllJobPosts() {
        return jobPostRepo.findAll();
    }

    @PostMapping("/addJobPost")
    public ResponseEntity<?> addJobPost(@RequestBody JobPost jobPost) {
        jobPostRepo.save(jobPost);
        return ResponseEntity.ok("JobPost added successfully!");
    }

    @GetMapping("/searchJobs/{text}")
    public List<JobPost> search(@PathVariable String text) {
        return searchRepo.findByText(text);
    }
}
