package com.springboot.project1.repository;


import com.springboot.project1.models.Todo;
import org.springframework.data.jpa.repository.JpaRepository;

//CRUD - Create - read - update - delete
public interface TodoRepository extends JpaRepository<Todo, Long> {



}
