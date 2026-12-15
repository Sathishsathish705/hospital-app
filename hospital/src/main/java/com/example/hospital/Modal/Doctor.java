package com.example.hospital.Modal;

import jakarta.annotation.Generated;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

@Entity
@Table(name = "doctor")
public class Doctor{

    @Id
    @GeneratedValue (strategy = GenerationType.IDENTITY)
    private Long id;

    private String name;
    private String specialization;
    private String availabledays;
    private String phone;


    public Doctor() {
    }

    public Doctor(String name, String specialization, String availabledays, String phone) {
        this.name = name;
        this.specialization = specialization;
        this.availabledays = availabledays;
        this.phone = phone;
    }
    
    public Long getId() {
        return id;
    }
    public void setId(Long id) {
        this.id = id;
    }
    public String getName() { 
        return name;
    }
    public void setName(String name) {
        this.name = name;
    }
    public String getSpecialization() {
        return specialization;
    }
    public void setSpecialization(String specialization) {
        this.specialization = specialization;
    }
    public String getAvailabledays() {
        return availabledays;
    }
    public void setAvailabledays(String availabledays) {
        this.availabledays = availabledays;
    }
    public String getPhone() { 
        return phone;
    }
    public void setPhone(String phone) {
        this.phone = phone;
    }

    @Override
    public String toString() {
        return "Doctor [id=" + id + ", name=" + name + ", specialization=" + specialization + ", availabledays=" + availabledays + ",phone=" + phone + "]";
    }

    
}