package com.myprojects.job_listing;

import com.myprojects.job_listing.entity.JobPost;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication
public class JobListingApplication {

	public static void main(String[] args) {
		JobPost jobPost = new JobPost();
		SpringApplication.run(JobListingApplication.class, args);

	}

}
