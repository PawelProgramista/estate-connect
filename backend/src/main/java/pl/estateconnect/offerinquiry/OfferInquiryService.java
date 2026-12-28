
package pl.estateconnect.offerinquiry;

import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;
import pl.estateconnect.offer.Offer;
import pl.estateconnect.offer.OfferRepository;
import pl.estateconnect.offer.OfferStatus;

import java.util.List;

@Service
@RequiredArgsConstructor
public class OfferInquiryService {

    private final OfferInquiryRepository offerInquiryRepository;
    private final OfferRepository offerRepository;

    public OfferInquiryResponse create(Long offerId, OfferInquiryRequest request) {

        Offer offer = offerRepository.findById(offerId)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Offer not found"
                ));

        if (offer.getStatus() == OfferStatus.SOLD) {
            throw new ResponseStatusException(
                    HttpStatus.CONFLICT,
                    "Offer is already sold"
            );
        }

        OfferInquiry offerInquiry = OfferInquiry.builder()
                .offer(offer)
                .fullName(request.fullName())
                .email(request.email())
                .phone(request.phone())
                .message(request.message())
                .contactConsent(request.contactConsent())
                .build();

        OfferInquiry savedInquiry = offerInquiryRepository.save(offerInquiry);

        return new OfferInquiryResponse(savedInquiry.getId());
    }

    @Transactional(readOnly = true)
    public List<OfferInquiryAdminResponse> getAllForAdmin() {
        return offerInquiryRepository.findAllByOrderByCreatedAtDesc()
                .stream()
                .map(inquiry -> new OfferInquiryAdminResponse(
                        inquiry.getId(),
                        inquiry.getOffer().getId(),
                        inquiry.getOffer().getTitle(),
                        inquiry.getFullName(),
                        inquiry.getEmail(),
                        inquiry.getPhone(),
                        inquiry.getMessage(),
                        inquiry.isContactConsent(),
                        inquiry.getCreatedAt()
                ))
                .toList();
    }
}
