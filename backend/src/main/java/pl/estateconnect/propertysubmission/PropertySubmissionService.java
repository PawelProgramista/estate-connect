
package pl.estateconnect.propertysubmission;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
public class PropertySubmissionService {

    private final PropertySubmissionRepository propertySubmissionRepository;
    private final PropertySubmissionMapper propertySubmissionMapper;

    public PropertySubmissionResponse create(PropertySubmissionRequest propertySubmissionRequest) {
        PropertySubmission propertySubmission = propertySubmissionMapper.toEntity(propertySubmissionRequest);
        PropertySubmission savedPropertySubmission = propertySubmissionRepository.save(propertySubmission);
        return new PropertySubmissionResponse(savedPropertySubmission.getId());
    }

    @Transactional(readOnly = true)
    public List<PropertySubmissionAdminResponse> getAllForAdmin() {
        return propertySubmissionRepository.findAllByOrderByCreatedAtDesc()
                .stream()
                .map(propertySubmissionMapper::toAdminResponse)
                .toList();
    }
}
