package com.myprojects.job_listing.repository;

import com.myprojects.job_listing.entity.JobPost;

import java.util.List;


public interface SearchRepo {
    List<JobPost> findByText(String text);
}
