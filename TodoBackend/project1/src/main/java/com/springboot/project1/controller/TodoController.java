package com.springboot.project1.controller;

import com.springboot.project1.service.TodoService;
import com.springboot.project1.models.Todo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/todo")
public class TodoController {
    @Autowired
    TodoService todoService;



    @PostMapping("/create")
    ResponseEntity<Todo> createUser(@RequestBody Todo todo){
        return new ResponseEntity<>(todoService.createTodo(todo), HttpStatus.CREATED);
    }
    //Path Variable
    @GetMapping("/{id}")
    ResponseEntity<Todo> getTodoByID(@PathVariable Long id){
        try{
            Todo createdTodo= todoService.getTodoById(id);
            return new ResponseEntity<>(createdTodo, HttpStatus.OK);
        } catch (RuntimeException e) {
            return new ResponseEntity<>(HttpStatus.NOT_FOUND);
        }
    }
    @GetMapping
    ResponseEntity<List<Todo>> getAllTodos(){
        return new ResponseEntity<>(todoService.getAllTodos(),HttpStatus.OK);
    }

    @PutMapping
    ResponseEntity<Todo> updateTodo(@RequestBody Todo todo){
        return new ResponseEntity<>(todoService.updateTodo(todo),HttpStatus.OK);
    }
    @GetMapping("/page")
        ResponseEntity<Page<Todo>> getAllTodoByPage(@RequestParam int page, @RequestParam int size){
            return new ResponseEntity<>(todoService.getAllTodoByPage(page, size), HttpStatus.OK);
        }

    @DeleteMapping("/{id}")
    void deleteTodoById(@PathVariable Long id){
        todoService.deleteTodoById(id);
    }
}
