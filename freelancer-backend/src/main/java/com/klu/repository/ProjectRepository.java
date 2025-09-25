package com.klu.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.klu.model.Project;

public interface ProjectRepository extends JpaRepository<Project, Long> {
}
