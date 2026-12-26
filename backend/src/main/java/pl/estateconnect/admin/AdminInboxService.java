package pl.estateconnect.admin;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import pl.estateconnect.offerinquiry.OfferInquiry;
import pl.estateconnect.offerinquiry.OfferInquiryRepository;
import pl.estateconnect.propertysubmission.PropertySubmission;
import pl.estateconnect.propertysubmission.PropertySubmissionRepository;

import java.util.List;

@Service
@RequiredArgsConstructor
public class AdminInboxService {

    private final PropertySubmissionRepository propertySubmissionRepository;
    private final OfferInquiryRepository offerInquiryRepository;

    @Transactional(readOnly = true)
    public List<PropertySubmissionAdminResponse> getPropertySubmissions() {
        return propertySubmissionRepository.findAllByOrderByCreatedAtDesc()
                .stream()
                .map(this::toPropertySubmissionResponse)
                .toList();
    }

    @Transactional(readOnly = true)
    public List<OfferInquiryAdminResponse> getOfferInquiries() {
        return offerInquiryRepository.findAllByOrderByCreatedAtDesc()
                .stream()
                .map(this::toOfferInquiryResponse)
                .toList();
    }

    private PropertySubmissionAdminResponse toPropertySubmissionResponse(
            PropertySubmission submission
    ) {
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

    private OfferInquiryAdminResponse toOfferInquiryResponse(OfferInquiry inquiry) {
        return new OfferInquiryAdminResponse(
                inquiry.getId(),
                inquiry.getOffer().getId(),
                inquiry.getOffer().getTitle(),
                inquiry.getFullName(),
                inquiry.getEmail(),
                inquiry.getPhone(),
                inquiry.getMessage(),
                inquiry.isContactConsent(),
                inquiry.getCreatedAt()
        );
    }
}