package com.iocl.safetysystem.service;


import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;

@Service
public class EmailService {

    @Autowired
    private JavaMailSender mailSender;

    public void sendAlert(String subject, String body) {

        SimpleMailMessage message =
                new SimpleMailMessage();

        message.setTo("controlroom@refinery.com");
        message.setSubject(subject);
        message.setText(body);

        mailSender.send(message);
    }
}