package com.myprojects.job_listing.repository;

import com.myprojects.job_listing.entity.JobPost;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface JobPostRepo extends MongoRepository<JobPost, String> {
//    List<JobPost> findByText(String text);
}
