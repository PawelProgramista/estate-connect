
package pl.estateconnect.propertysubmission;

import org.springframework.stereotype.Component;

@Component
public class PropertySubmissionMapper {

    public PropertySubmission toEntity(PropertySubmissionRequest propertySubmissionRequest) {
        return PropertySubmission.builder()
                .fullName(propertySubmissionRequest.fullName())
                .phone(propertySubmissionRequest.phone())
                .email(propertySubmissionRequest.email())
                .city(propertySubmissionRequest.city())
                .propertyAddress(propertySubmissionRequest.propertyAddress())
                .area(propertySubmissionRequest.area())
                .numberOfRooms(propertySubmissionRequest.numberOfRooms())
                .preferredContactMethod(propertySubmissionRequest.preferredContactMethod())
                .message(propertySubmissionRequest.message())
                .contactConsent(propertySubmissionRequest.contactConsent())
                .build();
    }

    public PropertySubmissionAdminResponse toAdminResponse(PropertySubmission submission) {
        return new PropertySubmissionAdminResponse(
                submission.getId(),
                submission.getFullName(),
                submission.getPhone(),
                submission.getEmail(),
                submission.getCity(),
                submission.getPropertyAddress(),
                submission.getArea(),
                submission.getNumberOfRooms(),
                submission.getPreferredContactMethod(),
                submission.getMessage(),
                submission.isContactConsent(),
                submission.getCreatedAt()
        );
    }
}
