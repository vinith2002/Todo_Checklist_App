package com.springboot.project1.service;

import com.springboot.project1.repository.UserRepository;
import com.springboot.project1.models.User;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class UserService {
    @Autowired
    private UserRepository UserRepository;

    public User createUser(User User){
        return UserRepository.save(User);
    }

    public User getUserById(Long id){
        return UserRepository.findById(id).orElseThrow(() -> new RuntimeException("User not found with id: " + id));
    }

}
