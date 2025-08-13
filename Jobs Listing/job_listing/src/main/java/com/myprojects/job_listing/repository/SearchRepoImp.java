package com.myprojects.job_listing.repository;

import com.mongodb.client.AggregateIterable;
import com.mongodb.client.MongoClient;
import com.mongodb.client.MongoCollection;
import com.mongodb.client.MongoDatabase;
import com.myprojects.job_listing.entity.JobPost;
import org.bson.Document; // Fixed import for MongoDB's Document
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.mongodb.core.convert.MongoConverter;
import org.springframework.stereotype.Component;

import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;

@Component
public class SearchRepoImp implements SearchRepo {

    @Autowired
    private MongoClient client;

    @Autowired
    private MongoConverter converter;

    @Override
    public List<JobPost> findByText(String text) {

        final List<JobPost> posts = new ArrayList<>();

        MongoDatabase database = client.getDatabase("job_listing");
        MongoCollection<Document> collection = database.getCollection("job_posts");

        AggregateIterable<Document> result = collection.aggregate(Arrays.asList(
                new Document("$search",
                        new Document("text",
                                new Document("query", text)
                                        .append("path", Arrays.asList("techs", "desc", "profile")))),
                new Document("$sort",
                        new Document("exp", 1)),
                new Document("$limit", 5)
        ));

        result.forEach(doc -> posts.add(converter.read(JobPost.class, doc)));

        return posts;
    }
}
