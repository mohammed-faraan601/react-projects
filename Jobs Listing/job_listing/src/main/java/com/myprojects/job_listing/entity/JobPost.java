package com.myprojects.job_listing.entity;


import lombok.*;
import org.springframework.data.mongodb.core.mapping.Document;

@Data
@Document(collection = "job_posts")
public class JobPost {

    private String profile;
    private String desc;
    private int exp;
    private String techs[];


}
