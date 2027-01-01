package pl.estateconnect.propertysubmission;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface PropertySubmissionRepository extends JpaRepository<PropertySubmission, Long> {

    List<PropertySubmission> findAllByOrderByCreatedAtDesc();
}