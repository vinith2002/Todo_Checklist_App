package com.springboot.project1.controller;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class HelloWorldController {
    @GetMapping("/hello")
    String displayHelloWorld(){
        return "Hello World!!!";
    }
    @GetMapping("/vinith")
    String displayVinith(){
        return "Hello Vinith!!!";
    }
}
